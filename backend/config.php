<?php
/**
 * config.php — Central Configuration (SECURE VERSION)
 * Ayush EduVibe Backend
 *
 * All credentials are loaded from the .env file (not hardcoded here).
 * The .env file is blocked from web access via backend/.htaccess.
 *
 * OWASP: Sensitive Data Exposure — never hardcode secrets in source files.
 */

// ─── Load .env file ────────────────────────────────────────────────────────────
$envFile = __DIR__ . '/.env';

if (!file_exists($envFile)) {
    http_response_code(500);
    header('Content-Type: application/json');
    echo json_encode([
        'success' => false,
        'message' => 'Server configuration error. Please contact support.'
    ]);
    error_log('CRITICAL: .env file not found at ' . $envFile);
    exit;
}

// Parse .env: skip comments (#) and blank lines, split on first '=' only
foreach (file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
    $line = trim($line);
    if ($line === '' || $line[0] === '#') continue;
    [$key, $val] = array_map('trim', explode('=', $line, 2));
    if (!defined($key)) define($key, $val);
}

// ─── Database ─────────────────────────────────────────────────────────────────
// Values come from .env — no credentials in this file
// DB_HOST, DB_USER, DB_PASS, DB_NAME

// ─── AOC Portal SMS API ────────────────────────────────────────────────────────
// SMS_API_URL, SMS_API_KEY, SMS_SENDER

// ─── OTP Message Template ──────────────────────────────────────────────────────
if (!defined('SMS_OTP_TEXT')) {
    define(
        'SMS_OTP_TEXT',
        'Dear User, Your OTP to verify your mobile number for AYUSH EDUVIBE enquiry is {OTP}. ' .
        'This OTP is valid for 10 minutes. Do not share this code with anyone.'
    );
}

// ─── Email (Mailtrap SMTP) ─────────────────────────────────────────────────────
// SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_FROM_NAME, MAIL_TO

// ─── Verify all required constants are defined ─────────────────────────────────
$required = ['DB_HOST', 'DB_USER', 'DB_PASS', 'DB_NAME', 'SMS_API_KEY', 'SMTP_HOST', 'MAIL_FROM', 'MAIL_TO'];
foreach ($required as $const) {
    if (!defined($const) || empty(constant($const))) {
        http_response_code(500);
        header('Content-Type: application/json');
        echo json_encode([
            'success' => false,
            'message' => 'Server configuration error. Please contact support.'
        ]);
        error_log("CRITICAL: Required constant '$const' missing from .env");
        exit;
    }
}
