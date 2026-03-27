export const API_CONFIG = {
  // Backend base URL — absolute path works reliably
  BASE_URL: '/backend',

  // API Endpoints
  ENDPOINTS: {
    SEND_OTP: '/send_otp.php',
    VERIFY_ELIGIBILITY: '/verify_eligibility.php',
    VERIFY_STUDY_ABROAD: '/verify_study_abroad.php',
    CHECK_ELIGIBILITY: '/check_eligibility.php',
    SAVE_IELTS: '/save_ielts.php',
    SAVE_OFFER: '/save_offer.php',
    STUDY_ABROAD: '/study_abroad.php',
    SAVE_REGISTRATION: '/save_registration.php'
  },

  getEndpoint(key) {
    const endpoint = this.ENDPOINTS[key];
    if (!endpoint) {
      console.error(`Endpoint '${key}' not found in config`);
      return null;
    }
    return this.BASE_URL + endpoint;
  },

  async post(endpointKey, data) {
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

      const result = await response.json().catch(() => ({
        success: false,
        message: `Server error (HTTP ${response.status}). Please try again.`
      }));

      if (!response.ok) {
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
