const STORAGE_KEY = "device_token_key";

export class DeviceToken {
  /**
   * Get the device token data from the localStorage
   * @returns {string | null}
   */
  static get() {
    try {
      const token = localStorage.getItem(STORAGE_KEY);

      return token ? token.trim() : null;
    } catch (error) {
      console.error("[DeviceToken] Failed to retrieve device token: ", error);
      return null;
    }
  }

  /**
   * Save device token data in the localStorage
   * @param {string} token
   */
  static save(token) {
    if (!token || typeof token !== "string") {
      return false;
    }

    try {
      localStorage.setItem(STORAGE_KEY, token);
      return true;
    } catch (error) {
      console.error("[DeviceToken] Failed to save device token: ", error);
      return false;
    }
  }

  /**
   * Clear device token data from the localStorage
   * @returns {void}
   */
  static clear() {
    localStorage.removeItem(STORAGE_KEY);
  }

  /**
   * Check if device token exists in the localStorage
   * @returns {boolean}
   */
  static exists() {
    const token = this.get();
    const isExists = ![null,""].includes(token);

    return Boolean(isExists);
  }
}
