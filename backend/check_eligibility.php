<?php
/**
 * check_eligibility.php — Eligibility Form Handler (HARDENED)
 * Ayush EduVibe Backend
 *
 * Security: IP rate limiting, strict schema validation, OWASP headers
 * CORS locked to production domain. All keys from ENV.
 *
 * POST params: name, email, phone, qualification, country_code
 */

require_once __DIR__ . '/security.php';

sendSecurityHeaders();

// -- CORS: allowed origins (both www and non-www)
$allowedOrigins = ['https://ayusheduvibe.in', 'https://www.ayusheduvibe.in'];
$origin         = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $allowedOrigins, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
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

require_once __DIR__ . '/config.php';
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/mail_config.php';
require_once __DIR__ . '/rate_limiter.php';

// ── IP Rate Limit ───────────────────────────────────────────────────────────
RateLimiter::check($conn, 'check_eligibility', 10, 3600);

// ── Strict Schema Validation ────────────────────────────────────────────────
$v = new Validator();
$v->field('name',          ['type' => 'alpha',  'min' => 2,  'max' => 100]);
$v->field('email',         ['type' => 'email',  'max' => 200]);
$v->field('phone',         ['type' => 'phone',  'min' => 10, 'max' => 10]);
$v->field('qualification', ['required' => false, 'type' => 'string', 'max' => 255, 'default' => '']);
$v->field('country_code',  ['required' => false, 'type' => 'string', 'max' => 10,  'default' => '+91']);

if (!$v->passes()) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => $v->firstError()]);
    exit;
}

$name          = $v->get('name');
$email         = $v->get('email');
$phone         = $v->get('phone');
$qualification = $v->get('qualification');
$countryCode   = $v->get('country_code', '+91');
$fullPhone     = $countryCode . $phone;

// ── Save to Database ────────────────────────────────────────────────────────
$stmt = $conn->prepare(
    "INSERT INTO `eligibility_leads` (name, email, phone, qualification, created_at)
     VALUES (?, ?, ?, ?, NOW())"
);

if (!$stmt) {
    error_log('DB prepare error (check_eligibility): ' . $conn->error);
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database error. Please try again.']);
    exit;
}

$stmt->bind_param('ssss', $name, $email, $fullPhone, $qualification);

if (!$stmt->execute()) {
    error_log('DB execute error (check_eligibility): ' . $stmt->error);
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to save your data. Please try again.']);
    $stmt->close(); $conn->close(); exit;
}

$stmt->close();
$conn->close();

// ── Email Notification ──────────────────────────────────────────────────────
$emailSent = false;
try {
    $mail = getMailer();
    $mail->addAddress(MAIL_TO, 'Ayush EduVibe');
    $mail->Subject = '🎓 New Eligibility Check - ' . $name;
    $mail->Body    = buildEligibilityHtml($name, $email, $fullPhone, $qualification);
    $mail->AltBody = "New Eligibility Check\n\nName: $name\nEmail: $email\nPhone: $fullPhone\nQualification: $qualification\nTime: " . date('d M Y, h:i A');
    $mail->send();
    $emailSent = true;
} catch (\Exception $e) {
    error_log('Eligibility email error: ' . $e->getMessage());
}

echo json_encode([
    'success'    => true,
    'message'    => 'Your eligibility check has been submitted successfully! Our team will contact you within 24 hours.',
    'email_sent' => $emailSent,
]);

function buildEligibilityHtml(string $name, string $email, string $phone, string $qual): string {
    return '<!DOCTYPE html><html><head><meta charset="UTF-8"><style>
        body{font-family:Arial,sans-serif;background:#f4f4f4;margin:0;padding:20px}
        .wrap{max-width:600px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 15px rgba(0,0,0,.1)}
        .hdr{background:linear-gradient(135deg,#0ea5e9,#6366f1);padding:30px;text-align:center;color:#fff}
        .hdr h1{margin:0;font-size:1.6rem}.body{padding:28px}
        .row{display:flex;border-bottom:1px solid #f0f0f0;padding:10px 0}
        .lbl{font-weight:700;color:#555;width:150px;flex-shrink:0}.val{color:#222}
        .ftr{background:#f9f9f9;text-align:center;padding:14px;color:#999;font-size:.85rem}
    </style></head><body><div class="wrap">
    <div class="hdr"><h1>🎓 New Eligibility Check</h1><p style="margin:5px 0 0;opacity:.9">Student submitted eligibility form</p></div>
    <div class="body">
        <div class="row"><span class="lbl">👤 Name</span><span class="val">' . htmlspecialchars($name) . '</span></div>
        <div class="row"><span class="lbl">📧 Email</span><span class="val"><a href="mailto:' . htmlspecialchars($email) . '">' . htmlspecialchars($email) . '</a></span></div>
        <div class="row"><span class="lbl">📞 Phone</span><span class="val">' . htmlspecialchars($phone) . '</span></div>
        <div class="row"><span class="lbl">🎓 Qualification</span><span class="val">' . (empty($qual) ? '<em>Not specified</em>' : htmlspecialchars($qual)) . '</span></div>
        <div class="row" style="border:none"><span class="lbl">⏰ Time</span><span class="val">' . date('d M Y, h:i A') . '</span></div>
    </div>
    <div class="ftr">From <strong>Ayush EduVibe</strong> &mdash; <a href="mailto:info@aevibe.in">info@aevibe.in</a></div>
    </div></body></html>';
}