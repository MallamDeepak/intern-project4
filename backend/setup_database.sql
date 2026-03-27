-- ============================================================
--  Ayush EduVibe — Database Setup
--  Database : u163552644_ayush
--
--  HOW TO USE IN HOSTINGER:
--  1. Log in to Hostinger → hPanel → Databases → phpMyAdmin
--  2. Click your database name in the left panel
--  3. Click the "SQL" tab at the top
--  4. Paste this ENTIRE file and click "Go"
--
--  3 FORMS SUPPORTED:
--    ✅  Are You Eligible  (OTP → save → email)
--    ✅  Study Abroad      (OTP → save → email)
--    ✅  IELTS Registration (direct save — no OTP)
--
--  SAFE TO RUN MULTIPLE TIMES — uses CREATE TABLE IF NOT EXISTS
--  so it will NOT overwrite or delete any existing data.
-- ============================================================

SET NAMES utf8mb4;
SET time_zone = '+05:30';

-- ─────────────────────────────────────────────────────────────
-- TABLE 1: eligibility_leads
-- Form   : "Are You Eligible?" (eligibility.html + index.html modal)
-- Flow   : Student fills form → OTP sent to phone → OTP verified
--          → Data saved here → Email alert sent to counselor
-- Fields : name, email, phone, country, education level
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `eligibility_leads` (
    `id`            INT UNSIGNED    NOT NULL AUTO_INCREMENT,
    `name`          VARCHAR(150)    NOT NULL              COMMENT 'Student full name',
    `email`         VARCHAR(255)    NOT NULL              COMMENT 'Student email address',
    `phone`         VARCHAR(20)     NOT NULL              COMMENT 'Phone with country code e.g. +919876543210',
    `qualification` VARCHAR(255)    DEFAULT NULL          COMMENT 'Format: Country | Education Level e.g. UK | Masters',
    `created_at`    DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    INDEX `idx_email`      (`email`),
    INDEX `idx_phone`      (`phone`),
    INDEX `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='Leads from the Are You Eligible form';


-- ─────────────────────────────────────────────────────────────
-- TABLE 2: study_abroad_leads
-- Form   : Study Abroad (study-abroad.html)
-- Flow   : Student selects country → fills details → OTP sent
--          → OTP verified → Data saved here → Email to counselor
-- Fields : name, email, phone, destination country, course, intake
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `study_abroad_leads` (
    `id`          INT UNSIGNED    NOT NULL AUTO_INCREMENT,
    `name`        VARCHAR(150)    NOT NULL              COMMENT 'Student full name',
    `email`       VARCHAR(255)    NOT NULL              COMMENT 'Student email address',
    `phone`       VARCHAR(20)     NOT NULL              COMMENT 'Phone with country code',
    `country`     VARCHAR(100)    DEFAULT NULL          COMMENT 'Destination country e.g. USA, UK, Canada',
    `course`      VARCHAR(255)    DEFAULT NULL          COMMENT 'Degree + course e.g. Masters - Computer Science',
    `intake`      VARCHAR(50)     DEFAULT NULL          COMMENT 'Intake period e.g. Sep 2025, Jan 2026',
    `university`  VARCHAR(255)    DEFAULT NULL          COMMENT 'University name selected by student',
    `created_at`  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    INDEX `idx_email`      (`email`),
    INDEX `idx_phone`      (`phone`),
    INDEX `idx_country`    (`country`),
    INDEX `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='Leads from the Study Abroad form';

-- Add university column to existing study_abroad_leads tables (safe to run on existing DBs)
ALTER TABLE `study_abroad_leads`
  ADD COLUMN IF NOT EXISTS `university` VARCHAR(255) DEFAULT NULL
    COMMENT 'University name selected by student'
    AFTER `intake`;


-- ─────────────────────────────────────────────────────────────
-- TABLE 3: ielts_leads
-- Form   : IELTS Registration (register for IELTS exam prep)
-- Flow   : Student fills form → Data saved directly — NO OTP
-- Fields : name, phone, city, email
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `ielts_leads` (
    `id`          INT UNSIGNED    NOT NULL AUTO_INCREMENT,
    `name`        VARCHAR(150)    NOT NULL              COMMENT 'Student full name',
    `phone`       VARCHAR(20)     NOT NULL              COMMENT 'Student phone number',
    `city`        VARCHAR(100)    DEFAULT NULL          COMMENT 'Student city',
    `email`       VARCHAR(255)    DEFAULT NULL          COMMENT 'Student email (optional)',
    `created_at`  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    INDEX `idx_phone`      (`phone`),
    INDEX `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='Leads from the IELTS Registration form';


-- ─────────────────────────────────────────────────────────────
-- TABLE 4: offer_leads
-- Form   : IELTS / Offer Registration (REGISTER/index.html)
-- Flow   : User fills registration form → Data saved directly
-- Fields : full_name, email, phone, student_status, country,
--          timeline, destination_country, test_location,
--          graduation_year, college
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `offer_leads` (
    `id`                  INT UNSIGNED  NOT NULL AUTO_INCREMENT,
    `full_name`           VARCHAR(150)  NOT NULL              COMMENT 'Full name of student',
    `email`               VARCHAR(255)  NOT NULL              COMMENT 'Email address',
    `phone`               VARCHAR(20)   NOT NULL              COMMENT 'Phone number',
    `student_status`      VARCHAR(50)   DEFAULT NULL          COMMENT 'e.g. Graduate, Undergraduate, Working',
    `student_other_text`  VARCHAR(255)  DEFAULT NULL          COMMENT 'Custom student status text',
    `current_country`     VARCHAR(100)  DEFAULT NULL          COMMENT 'Current country of residence',
    `country_other_text`  VARCHAR(100)  DEFAULT NULL          COMMENT 'Custom country text',
    `timeline`            VARCHAR(50)   DEFAULT NULL          COMMENT 'Study timeline e.g. In 6 months',
    `timeline_other_text` VARCHAR(255)  DEFAULT NULL          COMMENT 'Custom timeline text',
    `destination_country` VARCHAR(100)  DEFAULT NULL          COMMENT 'Target country for IELTS/study',
    `test_location`       VARCHAR(100)  DEFAULT NULL          COMMENT 'Preferred IELTS test location',
    `graduation_year`     VARCHAR(20)   DEFAULT NULL          COMMENT 'Year of graduation',
    `college`             VARCHAR(255)  DEFAULT NULL          COMMENT 'College/Department name',
    `created_at`          DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    INDEX `idx_email`      (`email`),
    INDEX `idx_phone`      (`phone`),
    INDEX `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='Leads from the IELTS/Offer Registration form';


-- ─────────────────────────────────────────────────────────────
-- TABLE 5: rate_limits
-- Purpose: Tracks requests per IP to prevent spam/abuse
-- Used by: rate_limiter.php (included in all backend files)
-- SECURITY: Stores SHA-256 hash of IP — raw IP never saved
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `rate_limits` (
    `id`         INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `ip_hash`    CHAR(64)     NOT NULL  COMMENT 'SHA-256 of client IP address',
    `endpoint`   VARCHAR(50)  NOT NULL  COMMENT 'e.g. send_otp, save_ielts, verify_eligibility',
    `created_at` DATETIME     NOT NULL  DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    INDEX `idx_ip_endpoint` (`ip_hash`, `endpoint`),
    INDEX `idx_created_at`  (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='IP-based rate limiting tracker';


-- ============================================================
--  ✅ DONE! 4 tables created successfully.
--
--  In phpMyAdmin you should now see:
--    ✅  eligibility_leads   — Are You Eligible form data
--    ✅  study_abroad_leads  — Study Abroad form data
--    ✅  ielts_leads         — IELTS Registration form data
--    ✅  rate_limits         — Anti-spam protection
--
--  Backend PHP files that use these tables:
--    send_otp.php          → Sends OTP (for eligibility + study abroad)
--    verify_eligibility.php → Saves to eligibility_leads
--    verify_study_abroad.php → Saves to study_abroad_leads
--    save_ielts.php        → Saves to ielts_leads
--    rate_limiter.php      → Reads/writes rate_limits
-- ============================================================
