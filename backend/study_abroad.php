<?php
/**
 * study_abroad.php — Study Abroad Form Handler (HARDENED)
 * Ayush EduVibe Backend
 *
 * Security:
 *   - OWASP security headers sent first
 *   - IP rate limiting: 10 requests per IP per hour (DB-backed)
 *   - Strict schema validation via Validator class
 *   - Unexpected POST fields are rejected (whitelist-only)
 *   - CORS locked to production domain
 *   - No internal error details exposed to client
 *
 * POST params: name, email, phone, country, course, degree, intake
 */

// ── Security headers FIRST (before any output) ─────────────────────────────
require_once __DIR__ . '/security.php';
sendSecurityHeaders();

// ── CORS — allowed origins (both www and non-www) ───────────────────────────
$allowedOrigins = ['https://ayusheduvibe.in', 'https://www.ayusheduvibe.in'];
$origin         = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $allowedOrigins, true) || PHP_SAPI === 'cli') {
    header('Access-Control-Allow-Origin: ' . ($origin ?: 'https://ayusheduvibe.in'));
    header('Vary: Origin');
}
header('Content-Type: application/json');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}

// ── Load dependencies ───────────────────────────────────────────────────────
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/mail_config.php';
require_once __DIR__ . '/rate_limiter.php';

// ── IP Rate Limit: 10 study-abroad submissions per IP per hour ──────────────
RateLimiter::check($conn, 'study_abroad', 10, 3600);

// ── Reject unexpected POST fields (OWASP: Mass Assignment Protection) ───────
$allowedFields = ['name', 'email', 'phone', 'country', 'course', 'degree', 'intake'];
foreach (array_keys($_POST) as $key) {
    if (!in_array($key, $allowedFields, true)) {
        http_response_code(422);
        echo json_encode(['success' => false, 'message' => 'Unexpected field: ' . htmlspecialchars($key)]);
        exit;
    }
}

// ── Strict Schema Validation ────────────────────────────────────────────────
$v = new Validator();
$v->field('name',    ['type' => 'alpha',  'min' => 2,   'max' => 100]);
$v->field('email',   ['type' => 'email',  'max' => 200]);
$v->field('phone',   ['type' => 'phone',  'min' => 10,  'max' => 10]);
$v->field('country', ['required' => false, 'type' => 'string', 'max' => 100, 'default' => '']);
$v->field('course',  ['required' => false, 'type' => 'string', 'max' => 200, 'default' => '']);
$v->field('degree',  [
    'required' => false,
    'type'     => 'string',
    'max'      => 50,
    'allowed'  => ['Bachelors', 'Masters', 'PhD', 'Diploma', 'Other', ''],
    'default'  => '',
]);
$v->field('intake',  ['required' => false, 'type' => 'string', 'max' => 50, 'default' => '']);

if (!$v->passes()) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => $v->firstError()]);
    exit;
}

$name       = $v->get('name');
$email      = $v->get('email');
$phone      = $v->get('phone');
$country    = $v->get('country');
$course     = $v->get('course');
$degree     = $v->get('degree');
$intake     = $v->get('intake');
$fullCourse = trim($degree . ($course ? ' - ' . $course : ''));

// ── Save to Database (prepared statement — SQL injection safe) ──────────────
$stmt = $conn->prepare(
    "INSERT INTO `study_abroad_leads` (name, email, phone, country, course, created_at)
     VALUES (?, ?, ?, ?, ?, NOW())"
);

if (!$stmt) {
    error_log('DB prepare error (study_abroad): ' . $conn->error);
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database error. Please try again.']);
    exit;
}

$stmt->bind_param('sssss', $name, $email, $phone, $country, $fullCourse);

if (!$stmt->execute()) {
    error_log('DB execute error (study_abroad): ' . $stmt->error);
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to save your data. Please try again.']);
    $stmt->close();
    $conn->close();
    exit;
}

$stmt->close();
$conn->close();

// ── Send Email Notification (non-fatal) ─────────────────────────────────────
$emailSent = false;
try {
    $mail = getMailer();
    $mail->addAddress(MAIL_TO, 'Ayush EduVibe');
    $mail->Subject = '✈️ New Study Abroad Enquiry - ' . $name . ' → ' . ($country ?: 'Unspecified');
    $mail->Body    = buildStudyAbroadHtml($name, $email, $phone, $country, $degree, $course, $intake, $fullCourse);
    $mail->AltBody = "New Study Abroad Enquiry\n\nName: $name\nEmail: $email\nPhone: $phone\nCountry: $country\nCourse: $fullCourse\nIntake: $intake\nTime: " . date('d M Y, h:i A');
    $mail->send();
    $emailSent = true;
} catch (\Exception $e) {
    // Email failure is non-fatal — data is already saved
    error_log('Study abroad email error: ' . $e->getMessage());
}

// ── Success Response ──────────────────────────────────────────────────────────
echo json_encode([
    'success'    => true,
    'message'    => 'Thank you! Your enquiry has been submitted successfully. Our expert counsellors will contact you shortly.',
    'email_sent' => $emailSent,
]);

// ── Email HTML Builder ────────────────────────────────────────────────────────
function buildStudyAbroadHtml(
    string $name, string $email, string $phone,
    string $country, string $degree, string $course,
    string $intake, string $fullCourse
): string {
    $e = fn($s) => htmlspecialchars($s, ENT_QUOTES, 'UTF-8');
    return '<!DOCTYPE html><html><head><meta charset="UTF-8"><style>
        body{font-family:Arial,sans-serif;background:#f4f4f4;margin:0;padding:20px}
        .wrap{max-width:600px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 15px rgba(0,0,0,.1)}
        .hdr{background:linear-gradient(135deg,#6366f1,#0ea5e9);padding:30px;text-align:center;color:#fff}
        .hdr h1{margin:0;font-size:1.8rem}.body{padding:28px}
        .row{display:flex;border-bottom:1px solid #f0f0f0;padding:10px 0}
        .lbl{font-weight:700;color:#555;width:150px;flex-shrink:0}.val{color:#222}
        .ftr{background:#f9f9f9;text-align:center;padding:14px;color:#999;font-size:.85rem}
    </style></head><body><div class="wrap">
    <div class="hdr"><h1>✈️ Study Abroad Enquiry</h1>
    <p style="margin:5px 0 0;opacity:.9">Destination: <strong>' . ($country ? $e($country) : 'Not specified') . '</strong></p></div>
    <div class="body">
        <div class="row"><span class="lbl">👤 Name</span><span class="val">' . $e($name) . '</span></div>
        <div class="row"><span class="lbl">📧 Email</span><span class="val"><a href="mailto:' . $e($email) . '">' . $e($email) . '</a></span></div>
        <div class="row"><span class="lbl">📞 Phone</span><span class="val">' . $e($phone) . '</span></div>
        <div class="row"><span class="lbl">🌍 Destination</span><span class="val">' . ($country ? $e($country) : '<em>Not specified</em>') . '</span></div>
        <div class="row"><span class="lbl">🎓 Degree</span><span class="val">' . ($degree ? $e($degree) : '<em>Not specified</em>') . '</span></div>
        <div class="row"><span class="lbl">📚 Course</span><span class="val">' . ($course ? $e($course) : '<em>Not specified</em>') . '</span></div>
        <div class="row"><span class="lbl">📅 Intake</span><span class="val">' . ($intake ? $e($intake) : '<em>Not specified</em>') . '</span></div>
        <div class="row" style="border:none"><span class="lbl">⏰ Time</span><span class="val">' . date('d M Y, h:i A') . '</span></div>
    </div>
    <div class="ftr">From <strong>Ayush EduVibe</strong> &mdash; <a href="mailto:info@aevibe.in">info@aevibe.in</a></div>
    </div></body></html>';
}
