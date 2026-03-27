<?php
/**
 * save_offer.php — Save Offer/IELTS Enquiry Lead (HARDENED)
 * Ayush EduVibe Backend
 *
 * Security: IP rate limiting, strict validation, security headers
 *
 * POST params: fullName, email, phone, studentStatus, studentOtherText,
 *              country, countryOtherText, timeline, timelineOtherText,
 *              destinationCountry, testLocation, graduationYear, college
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

// ── IP Rate Limit ───────────────────────────────────────────────────────────
RateLimiter::check($conn, 'save_offer', 10, 3600);

// ── Reject unexpected POST fields (Mass Assignment Protection) ──────────────
$allowedFields = [
    'fullName','email','phone','studentStatus','studentOtherText',
    'country','countryOtherText','timeline','timelineOtherText',
    'destinationCountry','testLocation','graduationYear','college'
];
foreach (array_keys($_POST) as $key) {
    if (!in_array($key, $allowedFields, true)) {
        http_response_code(422);
        echo json_encode(['success' => false, 'message' => 'Unexpected field submitted.']);
        exit;
    }
}

// ── Strict Schema Validation ────────────────────────────────────────────────
$v = new Validator();
$v->field('fullName',          ['type' => 'alpha',  'min' => 2,  'max' => 150]);
$v->field('email',             ['type' => 'email',  'max' => 200]);
$v->field('phone',             ['type' => 'phone',  'min' => 10, 'max' => 10]);
$v->field('studentStatus',     ['required' => false, 'type' => 'string', 'max' => 50,  'default' => '']);
$v->field('studentOtherText',  ['required' => false, 'type' => 'string', 'max' => 255, 'default' => '']);
$v->field('country',           ['required' => false, 'type' => 'string', 'max' => 100, 'default' => '']);
$v->field('countryOtherText',  ['required' => false, 'type' => 'string', 'max' => 100, 'default' => '']);
$v->field('timeline',          ['required' => false, 'type' => 'string', 'max' => 50,  'default' => '']);
$v->field('timelineOtherText', ['required' => false, 'type' => 'string', 'max' => 255, 'default' => '']);
$v->field('destinationCountry',['required' => false, 'type' => 'string', 'max' => 100, 'default' => '']);
$v->field('testLocation',      ['required' => false, 'type' => 'string', 'max' => 100, 'default' => '']);
$v->field('graduationYear',    ['required' => false, 'type' => 'string', 'max' => 20,  'default' => '']);
$v->field('college',           ['required' => false, 'type' => 'string', 'max' => 255, 'default' => '']);

if (!$v->passes()) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => $v->firstError()]);
    exit;
}

$d = $v->all();

// ── Save to Database ────────────────────────────────────────────────────────
$stmt = $conn->prepare(
    "INSERT INTO `offer_leads` (
        full_name, email, phone, student_status, student_other_text,
        current_country, country_other_text, timeline, timeline_other_text,
        destination_country, test_location, graduation_year, college, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())"
);

if (!$stmt) {
    error_log('DB prepare error (save_offer): ' . $conn->error);
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database error. Please try again.']);
    exit;
}

$stmt->bind_param(
    'sssssssssssss',
    $d['fullName'], $d['email'], $d['phone'],
    $d['studentStatus'], $d['studentOtherText'],
    $d['country'], $d['countryOtherText'],
    $d['timeline'], $d['timelineOtherText'],
    $d['destinationCountry'], $d['testLocation'],
    $d['graduationYear'], $d['college']
);

if (!$stmt->execute()) {
    error_log('DB execute error (save_offer): ' . $stmt->error);
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to save your data. Please try again.']);
    $stmt->close(); $conn->close(); exit;
}

$stmt->close();
$conn->close();

echo json_encode([
    'success' => true,
    'message' => 'Thank you! Your form has been submitted successfully.',
]);
