const STORAGE_KEY = "push_token_key";

export class PushToken {
  /**
   * Get the push token data from the localStorage
   * @returns {string | null}
   */
  static get() {
    try {
      const token = localStorage.getItem(STORAGE_KEY);

      return token ? token.trim() : null;
    } catch (error) {
      console.error("[PushToken] Failed to retrieve push token: ", error);
      return null;
    }
  }

  /**
   * Save push token data in the localStorage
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
      console.error("[PushToken] Failed to save push token: ", error);
      return false;
    }
  }

  /**
   * Clear push token data from the localStorage
   * @returns {void}
   */
  static clear() {
    localStorage.removeItem(STORAGE_KEY);
  }

  /**
   * Check if push token exists in the localStorage
   * @returns {boolean}
   */
  static exists() {
    const token = this.get();
    const isExists = ![null,""].includes(token);

    return Boolean(isExists);
  }
}
