export class HttpResponse {
  /**
   * Attributes
   */
  ok = false;
  status = 0;
  statusText = "";
  message = null;
  error = null;
  /** @type {any} */
  data = null;
  /** @type {Record<string, string>} */
  headers = {};
  type = "text";
  /** @type {string | null} */
  filename = null;
  redirected = false;
  /** @type {string | null} */
  location = null;
  url = "";
  /** @type {Response | null} */
 raw = null;
    
  /** @param {Record<string, any>} response */
  constructor(response = {}) {
    Object.assign(this, response);
  }

  isSuccessful() {
    return this.ok === true
      && this.status >= 200
      && this.status < 400;
  }

  hasFailed() {
    return !this.ok;
  }

  hasClientError() {
    return this.status >= 400 && this.status < 500;
  }

  hasServerError() {
    return this.status >= 500;
  }

  isJson() {
    return this.type === "json";
  }

  isHtml() {
    return this.type === "html";
  }

  isText() {
    return this.type === "text";
  }

  isDownload() {
    return this.type === "download";
  }

  isBlob() {
    return this.type === "blob";
  }

  isEmpty() {
    return this.type === "empty";
  }

  isNetworkError() {
    return this.type === "network";
  }

  isValidationError() {
    return this.status === 422;
  }

  isUnauthorized() {
    return this.status === 401;
  }

  isForbidden() {
    return this.status === 403;
  }

  isNotFound() {
    return this.status === 404;
  }

  isTimeout() {
    return this.error === "Timeout";
  }

  isBadRequest() {
    return this.status === 400;
  }

  isTooManyRequests() {
    return this.status === 429;
  }

  isConflict() {
    return this.status === 409;
  }

  isInternalServerError() {
    return this.status === 500;
  }

  isServiceUnavailable() {
    return this.status === 503;
  }

  isGatewayTimeout() {
    return this.status === 504;
  }

  isBadGateway() {
    return this.status === 502;
  }

  isMaintenance() {
    return this.status === 503;
  }

  body() {
    return this.data;
  }

  json() {
    return this.data;
  }

  html() {
    return this.data;
  }

  text() {
    return this.data;
  }

  blob() {
    return this.data;
  }

  allHeaders() {
    return this.headers ?? {};
  }

  /** @param {string} name */
  header(name) {
    return this.headers?.[name.toLowerCase()] ?? null;
  }

  /** @param {string} name */
  hasHeader(name) {
    return this.header(name) !== null;
  }

  statusCode() {
    return this.status;
  }

  statusTextValue() {
    return this.statusText;
  }

  fileName() {
    return this.filename;
  }

  redirectUrl() {
    return this.data?.redirect ?? this.header("location");
  }

  isRedirect() {
    return this.redirectUrl() != null;
  }

  /** @param {number} [delay] */
  redirectToPage(delay = 100) {
    const url = this.redirectUrl();
    if (!url) return false;
    setTimeout(() => {
      window.location.href = url;
    }, delay);
    return true;
  }
}
