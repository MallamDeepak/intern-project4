/**
 * config.js - Frontend API Configuration
 * Central configuration for all backend API endpoints
 */

const API_CONFIG = {
    // Backend base URL — absolute path works reliably on Hostinger from any page
    BASE_URL: '/backend',

    // API Endpoints
    ENDPOINTS: {
        // OTP & Authentication
        SEND_OTP: '/send_otp.php',
        VERIFY_ELIGIBILITY: '/verify_eligibility.php',
        VERIFY_STUDY_ABROAD: '/verify_study_abroad.php',

        // Form Submissions
        CHECK_ELIGIBILITY: '/check_eligibility.php',
        SAVE_IELTS: '/save_ielts.php',
        SAVE_OFFER: '/save_offer.php',
        STUDY_ABROAD: '/study_abroad.php',

        // Other
        SAVE_REGISTRATION: '/save_registration.php'
    },

    // Helper function to build full endpoint URL
    getEndpoint: function (key) {
        const endpoint = this.ENDPOINTS[key];
        if (!endpoint) {
            console.error(`Endpoint '${key}' not found in config`);
            return null;
        }
        return this.BASE_URL + endpoint;
    },

    // Helper function for POST requests
    post: async function (endpointKey, data) {
        const url = this.getEndpoint(endpointKey);
        if (!url) return { success: false, message: 'Invalid endpoint' };

        try {
            const formData = new FormData();
            Object.keys(data).forEach(key => {
                formData.append(key, data[key]);
            });

            const response = await fetch(url, {
                method: 'POST',
                body: formData
            });

            // Always try to parse JSON — even on 4xx/5xx responses
            const result = await response.json().catch(() => ({
                success: false,
                message: `Server error (HTTP ${response.status}). Please try again.`
            }));

            if (!response.ok) {
                // Return the actual server message (e.g. validation error from PHP)
                return {
                    success: false,
                    message: result.message || `Server error (HTTP ${response.status}).`
                };
            }

            return result;
        } catch (error) {
            console.error(`API Error (${endpointKey}):`, error);
            return {
                success: false,
                message: 'Network error. Please check your connection and try again.'
            };
        }
    }
};

// Make it accessible globally
window.API_CONFIG = API_CONFIG;
