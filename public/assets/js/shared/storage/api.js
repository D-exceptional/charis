const STORAGE_KEY = "api_token_key";

export class ApiToken {
  /**
   * Get the api token data from the localStorage
   * @returns {string | null}
   */
  static get() {
    try {
      const token = localStorage.getItem(STORAGE_KEY);

      return token ? JSON.parse(token) : null;
    } catch (error) {
      console.error("[ApiToken] Failed to retrieve token data: ", error);
      return null;
    }
  }

  /**
   * Check if api token exists in the localStorage
   * @returns {boolean}
   */
  static exists() {
    const token = this.get();

    // @ts-ignore
    const isExists = ![null, ""].includes(token?.token);

    // @ts-ignore
    return Boolean(isExists);
  }

  /**
   * Clear api token data from the localStorage
   * @returns {void}
   */
  static clear() {
    localStorage.removeItem(STORAGE_KEY);
  }

  /**
   * Save api token data in the localStorage
   * `data` should be supplied as object
   * @param {*} data
   * @returns {boolean}
   */
  static save(data) {
    if (!data || typeof data !== "object") {
      return false;
    }

    const token = {
      token: data.key?.trim() || "",
      type: data.type?.trim() || "api",
      store: data.store || true,
    };

    if (!token.token) {
      return false;
    }

    try {
      if (token.store === true) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(token));
        return true;
      }
      return false;
    } catch (error) {
      console.error("[ApiToken] Failed to save token data: ", error);
      return false;
    }
  }

  /**
   * Retrieve actual api token from the localStorage
   * @returns {string | null}
   */
  static token() {
    try {
      const token = this.get();

      // @ts-ignore
      return token ? token.token : null;
    } catch (error) {
      console.error("[ApiToken] Failed to retrieve token: ", error);
      return null;
    }
  }
}
