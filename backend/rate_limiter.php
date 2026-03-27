<?php
/**
 * rate_limiter.php — IP-Based Rate Limiting (OWASP: Throttling)
 * Ayush EduVibe Backend
 *
 * Uses MySQL to track requests per IP (hashed) per endpoint.
 * Call RateLimiter::check() at the top of every public endpoint.
 *
 * IMPORTANT: Run setup_database.sql to create the `rate_limits` table.
 */

class RateLimiter
{
    /**
     * Check if the current IP exceeds the rate limit for a given endpoint.
     * If the limit is exceeded, responds with HTTP 429 and exits.
     *
     * @param mysqli $conn          Active DB connection
     * @param string $endpoint      Short identifier, e.g. 'send_otp'
     * @param int    $maxRequests   Max allowed requests per window
     * @param int    $windowSeconds Time window in seconds (e.g. 3600 = 1 hour)
     */
    public static function check(
        mysqli $conn,
        string $endpoint,
        int    $maxRequests,
        int    $windowSeconds
    ): void {
        // ── Hash the IP for privacy — never store raw IPs ──────────────
        $ip     = $_SERVER['HTTP_X_FORWARDED_FOR']
                ?? $_SERVER['HTTP_X_REAL_IP']
                ?? $_SERVER['REMOTE_ADDR']
                ?? '0.0.0.0';
        $ip     = trim(explode(',', $ip)[0]); // Take first if comma-separated
        $ipHash = hash('sha256', $ip);

        $windowStart = time() - $windowSeconds;

        // ── Prune expired records for this IP+endpoint (housekeeping) ───
        $ep = $conn->real_escape_string($endpoint);
        $conn->query(
            "DELETE FROM `rate_limits`
             WHERE endpoint = '$ep'
               AND ip_hash = '$ipHash'
               AND created_at < FROM_UNIXTIME($windowStart)"
        );

        // ── Count requests within the current window ────────────────────
        $stmt = $conn->prepare(
            "SELECT COUNT(*) AS cnt
             FROM `rate_limits`
             WHERE ip_hash = ? AND endpoint = ? AND created_at >= FROM_UNIXTIME(?)"
        );
        $stmt->bind_param('ssi', $ipHash, $endpoint, $windowStart);
        $stmt->execute();
        $row   = $stmt->get_result()->fetch_assoc();
        $count = (int)($row['cnt'] ?? 0);
        $stmt->close();

        // ── Block if over limit ─────────────────────────────────────────
        if ($count >= $maxRequests) {
            http_response_code(429);
            header('Retry-After: ' . $windowSeconds);
            header('X-RateLimit-Limit: '     . $maxRequests);
            header('X-RateLimit-Remaining: 0');
            echo json_encode([
                'success' => false,
                'message' => 'Too many requests. Please wait before trying again.',
            ]);
            exit;
        }

        // ── Log this request ────────────────────────────────────────────
        $stmt = $conn->prepare(
            "INSERT INTO `rate_limits` (ip_hash, endpoint, created_at) VALUES (?, ?, NOW())"
        );
        $stmt->bind_param('ss', $ipHash, $endpoint);
        $stmt->execute();
        $stmt->close();

        // Send remaining quota headers (useful for debugging)
        $remaining = $maxRequests - $count - 1;
        header('X-RateLimit-Limit: '     . $maxRequests);
        header('X-RateLimit-Remaining: ' . max(0, $remaining));
    }
}
