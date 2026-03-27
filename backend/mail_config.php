<?php
/**
 * mail_config.php - PHPMailer SMTP Configuration
 * Ayush EduVibe Backend
 *
 * PHPMailer loaded via Composer autoload (vendor/autoload.php).
 * SSL options bypass Hostinger peer verification errors.
 */

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

require_once __DIR__ . '/vendor/autoload.php';
require_once __DIR__ . '/config.php';

/**
 * Returns a configured, ready-to-use PHPMailer instance.
 *
 * @return PHPMailer
 * @throws Exception
 */
function getMailer(): PHPMailer
{
    $mail = new PHPMailer(true);

    // Server settings
    $mail->isSMTP();
    $mail->Host       = SMTP_HOST;
    $mail->SMTPAuth   = true;
    $mail->Username   = SMTP_USER;
    $mail->Password   = SMTP_PASS;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = SMTP_PORT;

    // ── Bypass Hostinger SSL peer verification errors ──────────────
    $mail->SMTPOptions = [
        'ssl' => [
            'verify_peer'       => false,
            'verify_peer_name'  => false,
            'allow_self_signed' => true,
        ],
    ];

    // Sender
    $mail->setFrom(MAIL_FROM, MAIL_FROM_NAME);

    // Encoding
    $mail->CharSet = 'UTF-8';
    $mail->isHTML(true);

    return $mail;
}
