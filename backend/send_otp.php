<?php
/**
 * send_otp.php — Send OTP via AOC Portal SMS API (HARDENED)
 * Ayush EduVibe Backend
 *
 * Security:
 *   - OWASP security headers sent first
 *   - IP rate limiting: 10 per IP per hour (DB) + 5 per phone per hour (session)
 *   - Strict schema validation — only whitelisted fields accepted
 *   - No internal error details exposed to client
 *   - CORS locked to production domain only
 *   - All API keys loaded from ENV (never hardcoded)
 *
 * POST params: phone (10 digits), form_type (eligibility|study_abroad)
 * Returns JSON: { success, message }
 */

session_start();
require_once __DIR__ . '/security.php';

// ── Security headers first ──────────────────────────────────────────────────
sendSecurityHeaders();

// ── CORS — allowed origins (both www and non-www) ─────────────────────────────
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

// ── IP Rate Limit: max 10 OTP requests per IP per hour ─────────────────────
RateLimiter::check($conn, 'send_otp', 10, 3600);

// ── Reject unexpected POST fields ───────────────────────────────────────────
$allowedFields = ['phone', 'form_type'];
foreach (array_keys($_POST) as $key) {
    if (!in_array($key, $allowedFields, true)) {
        http_response_code(422);
        echo json_encode(['success' => false, 'message' => 'Unexpected field submitted.']);
        exit;
    }
}

// ── Strict Input Validation ─────────────────────────────────────────────────
$v = new Validator();
$v->field('phone',     ['type' => 'phone', 'min' => 10, 'max' => 10]);
$v->field('form_type', [
    'required' => false,
    'type'     => 'string',
    'max'      => 20,
    'allowed'  => ['eligibility', 'study_abroad'],
    'default'  => 'eligibility',
]);

if (!$v->passes()) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => $v->firstError()]);
    exit;
}

$phone    = $v->get('phone');
$formType = $v->get('form_type', 'eligibility');

// ── Session-based rate limit: max 5 OTPs per phone per hour ────────────────
$rKey  = 'otp_rate_' . $phone;
$count = (int)($_SESSION[$rKey . '_count'] ?? 0);
$time  = (int)($_SESSION[$rKey . '_time']  ?? 0);

if ($count >= 5 && (time() - $time) < 3600) {
    http_response_code(429);
    header('Retry-After: 3600');
    echo json_encode(['success' => false, 'message' => 'Too many OTP requests for this number. Please wait 1 hour.']);
    exit;
}

// ── Generate OTP (cryptographically secure) ─────────────────────────────────
$otp = (string)random_int(100000, 999999);

// ── Store in session (form-type-specific keys) ───────────────────────────────
$_SESSION['otp_' . $formType]         = $otp;
$_SESSION['otp_phone_' . $formType]   = $phone;
$_SESSION['otp_expires_' . $formType] = time() + 600; // 10 minutes
$_SESSION['otp_form_type']            = $formType;

// ── Update session rate limit counter ───────────────────────────────────────
if ((time() - $time) >= 3600) {
    $_SESSION[$rKey . '_count'] = 1;
    $_SESSION[$rKey . '_time']  = time();
} else {
    $_SESSION[$rKey . '_count'] = $count + 1;
}

// ── Send SMS via AOC Portal (API key from ENV only) ─────────────────────────
$smsText  = str_replace('{OTP}', $otp, SMS_OTP_TEXT);
$toNumber = '91' . $phone;

$payload = json_encode([
    'sender' => SMS_SENDER,
    'to'     => $toNumber,
    'text'   => $smsText,
    'type'   => 'TRANS',
]);

$ch = curl_init(SMS_API_URL);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST           => true,
    CURLOPT_POSTFIELDS     => $payload,
    CURLOPT_HTTPHEADER     => [
        'apikey: ' . SMS_API_KEY,
        'Content-Type: application/json',
    ],
    CURLOPT_TIMEOUT        => 15,
    CURLOPT_SSL_VERIFYPEER => true,  // OWASP: always verify SSL
    CURLOPT_SSL_VERIFYHOST => 2,
]);

$rawResponse = curl_exec($ch);
$curlError   = curl_error($ch);
$httpCode    = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

// ── Handle response — never expose internal errors to client ─────────────────
if ($curlError) {
    error_log('AOC SMS cURL error: ' . $curlError);
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'SMS service temporarily unavailable. Please try again.']);
    exit;
}

$resObj = json_decode($rawResponse, true);

if (!is_array($resObj) || (array_key_exists('error', $resObj) && $resObj['error'] !== null)) {
    error_log('AOC SMS error (' . $httpCode . '): ' . $rawResponse);
    http_response_code(502);
    echo json_encode(['success' => false, 'message' => 'Could not send OTP. Please try again.']);
    exit;
}

// ── Success — mask phone number for privacy ──────────────────────────────────
echo json_encode([
    'success' => true,
    'message' => 'OTP sent to +91 ' . substr($phone, 0, 5) . 'XXXXX.',
]);
