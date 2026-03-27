<?php
/**
 * save_registration.php — Registration Form Handler (HARDENED)
 * Ayush EduVibe Backend
 *
 * Security: IP rate limiting, strict validation, OWASP headers
 * CORS locked to production domain.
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
require_once __DIR__ . '/rate_limiter.php';

// ── IP Rate Limit: 5 registrations per hour (strict — prevent account farming) ─
RateLimiter::check($conn, 'save_registration', 5, 3600);

// ── Strict Schema Validation ────────────────────────────────────────────────
$v = new Validator();
$v->field('name',           ['type' => 'alpha',  'min' => 2,   'max' => 150]);
$v->field('email',          ['type' => 'email',  'max' => 200]);
$v->field('phone',          ['type' => 'phone',  'min' => 10,  'max' => 10]);
$v->field('qualification',  ['type' => 'string', 'min' => 2,   'max' => 255]);
$v->field('interest',       ['required' => false, 'type' => 'string', 'max' => 255, 'default' => '']);
$v->field('specialization', ['required' => false, 'type' => 'string', 'max' => 255, 'default' => '']);

if (!$v->passes()) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => $v->firstError()]);
    exit;
}

// ── Password: validate separately (don't HTML-encode passwords) ─────────────
$password = $_POST['password'] ?? '';
if (empty($password) || strlen($password) < 8) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Password must be at least 8 characters.']);
    exit;
}
if (strlen($password) > 128) {
    // Silently cap — bcrypt only uses the first 72 bytes but we cap for DB safety
    $password = substr($password, 0, 128);
}

$name           = $v->get('name');
$email          = $v->get('email');
$phone          = $v->get('phone');
$qualification  = $v->get('qualification');
$interest       = $v->get('interest');
$specialization = $v->get('specialization');

// ── Check if user already exists ────────────────────────────────────────────
$checkStmt = $conn->prepare("SELECT id FROM users WHERE email = ? OR phone = ? LIMIT 1");
if (!$checkStmt) {
    error_log('DB prepare error (save_registration check): ' . $conn->error);
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database error.']);
    exit;
}

$checkStmt->bind_param('ss', $email, $phone);
$checkStmt->execute();
if ($checkStmt->get_result()->num_rows > 0) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Email or phone number already registered.']);
    $checkStmt->close(); $conn->close(); exit;
}
$checkStmt->close();

// ── Hash password (bcrypt, NEVER store plain text) ──────────────────────────
$hashedPassword = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);

// ── Save to Database ────────────────────────────────────────────────────────
$stmt = $conn->prepare(
    "INSERT INTO users (name, email, phone, qualification, interest, specialization, password_hash, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, NOW())"
);

if (!$stmt) {
    error_log('DB prepare error (save_registration insert): ' . $conn->error);
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database error. Please try again.']);
    exit;
}

$stmt->bind_param('sssssss', $name, $email, $phone, $qualification, $interest, $specialization, $hashedPassword);

if (!$stmt->execute()) {
    error_log('DB execute error (save_registration insert): ' . $stmt->error);
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to save registration. Please try again.']);
    $stmt->close(); $conn->close(); exit;
}

$stmt->close();
$conn->close();

echo json_encode([
    'success'  => true,
    'message'  => 'Registration successful! You can now log in.',
    'redirect' => 'portal-dashboard.html',
]);