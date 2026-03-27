<?php
/**
 * save_ielts.php — Save IELTS Enquiry Lead (HARDENED)
 * Ayush EduVibe Backend
 *
 * Security: IP rate limiting, strict validation, OWASP headers
 *
 * POST params: name (required), phone (required, 10 digits), city, email
 */

require_once __DIR__ . '/security.php';

sendSecurityHeaders();

// ── CORS — allowed origins (both www and non-www) ───────────────────────────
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
require_once __DIR__ . '/rate_limiter.php';

// ── IP Rate Limit: 15 requests per hour (IELTS has no OTP, be a bit generous) ─
RateLimiter::check($conn, 'save_ielts', 15, 3600);

// ── Reject unexpected POST fields (Mass Assignment Protection) ──────────────
$allowedFields = ['name', 'phone', 'city', 'email'];
foreach (array_keys($_POST) as $key) {
    if (!in_array($key, $allowedFields, true)) {
        http_response_code(422);
        echo json_encode(['success' => false, 'message' => 'Unexpected field submitted.']);
        exit;
    }
}

// ── Strict Schema Validation ────────────────────────────────────────────────
$v = new Validator();
$v->field('name',  ['type' => 'alpha',  'min' => 2,   'max' => 100]);
$v->field('phone', ['type' => 'phone',  'min' => 10,  'max' => 10]);
$v->field('city',  ['required' => false, 'type' => 'string', 'max' => 100, 'default' => '']);
$v->field('email', ['required' => false, 'type' => 'email',  'max' => 200, 'default' => '']);

if (!$v->passes()) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => $v->firstError()]);
    exit;
}

$name  = $v->get('name');
$phone = $v->get('phone');
$city  = $v->get('city');
$email = $v->get('email');

// ── Save to Database ────────────────────────────────────────────────────────
$stmt = $conn->prepare(
    "INSERT INTO `ielts_leads` (name, phone, city, email, created_at)
     VALUES (?, ?, ?, ?, NOW())"
);

if (!$stmt) {
    error_log('DB prepare error (save_ielts): ' . $conn->error);
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database error. Please try again.']);
    exit;
}

$stmt->bind_param('ssss', $name, $phone, $city, $email);

if (!$stmt->execute()) {
    error_log('DB execute error (save_ielts): ' . $stmt->error);
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to save your data. Please try again.']);
    $stmt->close(); $conn->close(); exit;
}

$stmt->close();
$conn->close();

echo json_encode([
    'success' => true,
    'message' => 'Thank you! You have been registered for the IELTS fee sponsorship. We will contact you shortly.',
]);
