<?php
/**
 * verify_study_abroad.php — OTP Verify + Save Study Abroad Lead (HARDENED)
 * Ayush EduVibe Backend
 *
 * Security: IP rate limiting, OTP attempt cap, hash_equals, strict validation
 * CORS locked to production domain. All keys from ENV.
 *
 * POST params:
 *   action=verify_otp : otp (6 digits)
 *   action=submit     : name, email, phone, country_code, country, degree, course, intake
 */

session_start();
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
RateLimiter::check($conn, 'verify_study_abroad', 10, 3600);

// ── Validate action ─────────────────────────────────────────────────────────
$v = new Validator();
$v->field('action', ['type' => 'string', 'max' => 20, 'allowed' => ['verify_otp', 'submit']]);

if (!$v->passes()) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid action.']);
    exit;
}

$action = $v->get('action');

// ═══════════════════════════════════════════════════════════════════════════
// ACTION: verify_otp
// ═══════════════════════════════════════════════════════════════════════════
if ($action === 'verify_otp') {

    $attempts = (int)($_SESSION['sa_otp_attempts'] ?? 0);
    if ($attempts >= 5) {
        unset($_SESSION['otp'], $_SESSION['otp_expires']);
        http_response_code(429);
        echo json_encode(['success' => false, 'message' => 'Too many incorrect attempts. Please request a new OTP.']);
        exit;
    }

    $v2 = new Validator();
    $v2->field('otp', ['type' => 'otp']);

    if (!$v2->passes()) {
        echo json_encode(['success' => false, 'message' => $v2->firstError()]);
        exit;
    }

    $enteredOTP = $v2->get('otp');

    if (empty($_SESSION['otp_study_abroad'])) {
        echo json_encode(['success' => false, 'message' => 'OTP session expired. Please request a new OTP.']);
        exit;
    }

    if (time() > (int)($_SESSION['otp_expires_study_abroad'] ?? 0)) {
        unset($_SESSION['otp_study_abroad'], $_SESSION['otp_expires_study_abroad']);
        echo json_encode(['success' => false, 'message' => 'OTP has expired. Please request a new one.']);
        exit;
    }

    // ── Timing-safe comparison ─────────────────────────────────────────────
    if (!hash_equals((string)$_SESSION['otp_study_abroad'], $enteredOTP)) {
        $_SESSION['sa_otp_attempts'] = $attempts + 1;
        echo json_encode(['success' => false, 'message' => 'Invalid OTP. Please try again.']);
        exit;
    }

    $_SESSION['sa_otp_verified']  = true;
    $_SESSION['sa_otp_attempts']  = 0;
    echo json_encode(['success' => true, 'message' => 'Mobile number verified successfully!']);
    exit;
}

// ═══════════════════════════════════════════════════════════════════════════
// ACTION: submit
// ═══════════════════════════════════════════════════════════════════════════
if ($action === 'submit') {

    if (empty($_SESSION['sa_otp_verified'])) {
        http_response_code(403);
        echo json_encode(['success' => false, 'message' => 'Please verify your mobile number first.']);
        exit;
    }

    $v3 = new Validator();
    $v3->field('name',         ['type' => 'alpha',  'min' => 2,  'max' => 100]);
    $v3->field('email',        ['type' => 'email',  'max' => 200]);
    $v3->field('phone',        ['type' => 'phone',  'min' => 10, 'max' => 10]);
    $v3->field('country_code', ['required' => false, 'type' => 'string', 'max' => 10,  'default' => '+91']);
    $v3->field('country',      ['required' => false, 'type' => 'string', 'max' => 100, 'default' => '']);
    $v3->field('degree',       ['required' => false, 'type' => 'string', 'max' => 100, 'default' => '']);
    $v3->field('course',       ['required' => false, 'type' => 'string', 'max' => 200, 'default' => '']);
    $v3->field('intake',       ['required' => false, 'type' => 'string', 'max' => 50,  'default' => '']);
    $v3->field('university',   ['required' => false, 'type' => 'string', 'max' => 255, 'default' => '']);

    if (!$v3->passes()) {
        http_response_code(422);
        echo json_encode(['success' => false, 'message' => $v3->firstError()]);
        exit;
    }

    $name        = $v3->get('name');
    $email       = $v3->get('email');
    $phone       = $v3->get('phone');
    $countryCode = $v3->get('country_code', '+91');
    $country     = $v3->get('country');
    $degree      = $v3->get('degree');
    $course      = $v3->get('course');
    $intake      = $v3->get('intake');
    $university  = $v3->get('university');
    $fullPhone   = $countryCode . $phone;
    $fullCourse  = trim($degree . ($course ? ' - ' . $course : ''));

    $stmt = $conn->prepare(
        "INSERT INTO `study_abroad_leads` (name, email, phone, country, course, intake, university, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, NOW())"
    );

    if (!$stmt) {
        error_log('DB prepare error (verify_study_abroad submit): ' . $conn->error);
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Database error. Please try again.']);
        exit;
    }

    $stmt->bind_param('sssssss', $name, $email, $fullPhone, $country, $fullCourse, $intake, $university);

    if (!$stmt->execute()) {
        error_log('DB execute error (verify_study_abroad submit): ' . $stmt->error);
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Failed to save your data. Please try again.']);
        $stmt->close(); $conn->close(); exit;
    }

    $stmt->close();
    $conn->close();

    unset($_SESSION['otp_study_abroad'], $_SESSION['otp_expires_study_abroad'], $_SESSION['sa_otp_verified'], $_SESSION['sa_otp_attempts']);

    $emailSent = false;
    try {
        $mail = getMailer();
        $mail->addAddress(MAIL_TO, 'Ayush EduVibe');
        $mail->Subject = '✈️ New Study Abroad Enquiry - ' . $name . ' → ' . $country;
        $mail->Body    = buildStudyAbroadEmail($name, $email, $fullPhone, $country, $degree, $course, $intake, $university);
        $mail->AltBody = "New Study Abroad Enquiry\n\nName: $name\nEmail: $email\nPhone: $fullPhone\nCountry: $country\nCourse: $fullCourse\nIntake: $intake\nTime: " . date('d M Y, h:i A');
        $mail->send();
        $emailSent = true;
    } catch (Exception $e) {
        error_log('Study abroad email error: ' . $e->getMessage());
    }

    echo json_encode([
        'success'    => true,
        'message'    => 'Thank you! Your enquiry has been submitted. Our expert counsellors will contact you shortly.',
        'email_sent' => $emailSent,
    ]);
    exit;
}

http_response_code(400);
echo json_encode(['success' => false, 'message' => 'Invalid action.']);

function buildStudyAbroadEmail(string $name, string $email, string $phone, string $country, string $degree, string $course, string $intake, string $university = ''): string {
    $fullCourse = trim($degree . ($course ? ' - ' . $course : ''));
    return '<!DOCTYPE html><html><head><meta charset="UTF-8"><style>
        body{font-family:Arial,sans-serif;background:#f4f4f4;margin:0;padding:20px}
        .wrap{max-width:600px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 15px rgba(0,0,0,.1)}
        .hdr{background:linear-gradient(135deg,#6366f1,#0ea5e9);padding:30px;text-align:center;color:#fff}
        .hdr h1{margin:0;font-size:1.6rem}
        .hl{background:#eff6ff;border-left:4px solid #0ea5e9;padding:12px 16px;border-radius:0 8px 8px 0;margin:16px 0}
        .body{padding:28px}
        .row{display:flex;border-bottom:1px solid #f0f0f0;padding:10px 0}
        .lbl{font-weight:700;color:#555;width:150px;flex-shrink:0}
        .val{color:#222}
        .ftr{background:#f9f9f9;text-align:center;padding:14px;color:#999;font-size:.85rem}
    </style></head><body><div class="wrap">
    <div class="hdr"><h1>✈️ Study Abroad Enquiry</h1><p style="margin:5px 0 0;opacity:.9">Destination: <strong>' . htmlspecialchars($country ?: 'Global') . '</strong></p></div>
    <div class="body">
        <div class="hl"><strong>' . htmlspecialchars($name) . '</strong> — ' . htmlspecialchars($fullCourse ?: 'General Enquiry') . ($intake ? ' | <strong>' . htmlspecialchars($intake) . '</strong>' : '') . '</div>
        <div class="row"><span class="lbl">👤 Name</span><span class="val">' . htmlspecialchars($name) . '</span></div>
        <div class="row"><span class="lbl">📧 Email</span><span class="val"><a href="mailto:' . htmlspecialchars($email) . '">' . htmlspecialchars($email) . '</a></span></div>
        <div class="row"><span class="lbl">📞 Phone</span><span class="val">' . htmlspecialchars($phone) . '</span></div>
        <div class="row"><span class="lbl">🌍 Destination</span><span class="val">' . (empty($country) ? '<em>Not specified</em>' : htmlspecialchars($country)) . '</span></div>
        <div class="row"><span class="lbl">🎓 Degree</span><span class="val">' . (empty($degree) ? '<em>Not specified</em>' : htmlspecialchars($degree)) . '</span></div>
        <div class="row"><span class="lbl">📚 Course</span><span class="val">' . (empty($course) ? '<em>Not specified</em>' : htmlspecialchars($course)) . '</span></div>
        <div class="row"><span class="lbl">📅 Intake</span><span class="val">' . (empty($intake) ? '<em>Not specified</em>' : htmlspecialchars($intake)) . '</span></div>
        <div class="row"><span class="lbl">🏛️ University</span><span class="val">' . (empty($university) ? '<em>Not specified</em>' : htmlspecialchars($university)) . '</span></div>
        <div class="row" style="border:none"><span class="lbl">⏰ Time</span><span class="val">' . date('d M Y, h:i A') . '</span></div>
    </div>
    <div class="ftr">Automated notification from <strong>Ayush EduVibe</strong> &mdash; <a href="mailto:info@aevibe.in">info@aevibe.in</a></div>
    </div></body></html>';
}