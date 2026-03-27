<?php
/**
 * security.php — Shared Security Utilities
 * Ayush EduVibe Backend
 *
 * Provides:
 *   1. sendSecurityHeaders()  — OWASP-recommended HTTP headers
 *   2. Validator class        — Schema-based strict input validation
 *
 * Include at the top of every public PHP endpoint:
 *   require_once __DIR__ . '/security.php';
 *   sendSecurityHeaders();
 */

// ═══════════════════════════════════════════════════════════
// 1. SECURITY HEADERS (OWASP Secure Headers Project)
// ═══════════════════════════════════════════════════════════
function sendSecurityHeaders(): void
{
    // Prevent the response from being framed (clickjacking defense)
    header('X-Frame-Options: DENY');

    // Prevent MIME-type sniffing attacks
    header('X-Content-Type-Options: nosniff');

    // Enable browser XSS filter (older browsers)
    header('X-XSS-Protection: 1; mode=block');

    // Control referrer information leakage
    header('Referrer-Policy: strict-origin-when-cross-origin');

    // Never cache API responses
    header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
    header('Pragma: no-cache');

    // Remove server fingerprint
    header_remove('X-Powered-By');
    header_remove('Server');
}

// ═══════════════════════════════════════════════════════════
// 2. STRICT INPUT VALIDATOR
// ═══════════════════════════════════════════════════════════
class Validator
{
    private array $errors  = [];
    private array $cleaned = [];

    /**
     * Validate and sanitize a single field against a schema rule.
     *
     * Schema options:
     *   type        string | email | phone | int | alpha | alphanumeric
     *   required    bool     (default true)
     *   min         int      minimum length / value
     *   max         int      maximum length / value
     *   pattern     string   custom regex (without delimiters)
     *   allowed     array    whitelist of exact allowed values
     *   default     mixed    used when field is missing and not required
     *
     * @param string $field   POST key
     * @param array  $rules   Schema rules array
     */
    public function field(string $field, array $rules): self
    {
        $raw      = $_POST[$field] ?? null;
        $required = $rules['required'] ?? true;

        // ── Missing field handling ──────────────────────────────────
        if ($raw === null || $raw === '') {
            if ($required) {
                $label = ucfirst(str_replace('_', ' ', $field));
                $this->errors[] = "$label is required.";
            } elseif (isset($rules['default'])) {
                $this->cleaned[$field] = $rules['default'];
            } else {
                $this->cleaned[$field] = '';
            }
            return $this;
        }

        // ── Basic sanitization (trim + strip tags only — NOT htmlspecialchars yet) ─
        $value = strip_tags(trim((string)$raw));

        // ── Length checks (on raw sanitized value) ──────────────────
        if (isset($rules['min']) && strlen($value) < $rules['min']) {
            $label = ucfirst(str_replace('_', ' ', $field));
            $this->errors[] = "$label must be at least {$rules['min']} characters.";
            return $this;
        }
        if (isset($rules['max']) && strlen($value) > $rules['max']) {
            $value = substr($value, 0, $rules['max']);
        }

        // ── Type-specific validation ────────────────────────────────
        $type = $rules['type'] ?? 'string';

        switch ($type) {
            case 'email':
                if (!filter_var($value, FILTER_VALIDATE_EMAIL)) {
                    $this->errors[] = 'Please enter a valid email address.';
                    return $this;
                }
                $value = strtolower($value);
                break;

            case 'phone':
                $value = preg_replace('/[^0-9]/', '', $value);
                $len   = strlen($value);
                $min   = $rules['min'] ?? 10;
                $max   = $rules['max'] ?? 10;
                if ($len < $min || $len > $max) {
                    $this->errors[] = 'Please enter a valid ' . $min . '-digit phone number.';
                    return $this;
                }
                break;

            case 'int':
                if (!ctype_digit($value)) {
                    $label = ucfirst(str_replace('_', ' ', $field));
                    $this->errors[] = "$label must be a number.";
                    return $this;
                }
                $value = (int)$value;
                break;

            case 'alpha':
                // Letters, spaces, apostrophes, hyphens, dots (for real names)
                if (!preg_match('/^[\p{L}\s\'\-\.]+$/u', $value)) {
                    $label = ucfirst(str_replace('_', ' ', $field));
                    $this->errors[] = "$label contains invalid characters (letters and spaces only).";
                    return $this;
                }
                break;

            case 'otp':
                $value = preg_replace('/[^0-9]/', '', $value);
                if (strlen($value) !== 6) {
                    $this->errors[] = 'Please enter a valid 6-digit OTP.';
                    return $this;
                }
                break;

            case 'string':
            default:
                // No extra type check — already sanitized
                break;
        }

        // ── Whitelist check — reject if not in allowed list (unless has default) ─
        if (!empty($rules['allowed'])) {
            if (!in_array($value, $rules['allowed'], true)) {
                // If optional with a default, silently use the default
                if (!($rules['required'] ?? true) && isset($rules['default'])) {
                    $value = $rules['default'];
                } else {
                    $label = ucfirst(str_replace('_', ' ', $field));
                    $this->errors[] = "$label has an invalid value.";
                    return $this;
                }
            }
        }

        // ── Custom regex pattern ────────────────────────────────────
        if (!empty($rules['pattern']) && !preg_match('/' . $rules['pattern'] . '/u', (string)$value)) {
            $label = ucfirst(str_replace('_', ' ', $field));
            $this->errors[] = "$label has an invalid format.";
            return $this;
        }

        // ── NOW apply htmlspecialchars for safe output/storage ──────
        if ($type !== 'int' && $type !== 'phone' && $type !== 'otp') {
            $value = htmlspecialchars((string)$value, ENT_QUOTES, 'UTF-8');
        }

        $this->cleaned[$field] = $value;
        return $this;
    }

    /** Returns true if validation passed with no errors */
    public function passes(): bool
    {
        return empty($this->errors);
    }

    /** Get first error message */
    public function firstError(): string
    {
        return $this->errors[0] ?? 'Validation failed.';
    }

    /** Get all error messages as an array */
    public function errors(): array
    {
        return $this->errors;
    }

    /** Get cleaned/validated value for a field */
    public function get(string $field, $default = '')
    {
        return $this->cleaned[$field] ?? $default;
    }

    /** Get all cleaned fields as an array */
    public function all(): array
    {
        return $this->cleaned;
    }
}
