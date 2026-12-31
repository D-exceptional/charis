// ----- Core Imports ----- //
import { HttpResponse } from "./response.js";
import { ApiToken } from "../../storage/index.js";

export class ApiClient {
  #baseUrl;
  #timeout;
  #onResponse;

  /**
   * @param {object} [options]
   * @param {string} [options.baseUrl]
   * @param {number} [options.timeout]
   * @param {(response: HttpResponse) => void} [options.onResponse]
   */
  constructor({ baseUrl = "", timeout = 60000, onResponse = () => {} } = {}) {
    this.#baseUrl = baseUrl.replace(/\/$/, "");
    this.#timeout = timeout;
    this.#onResponse = onResponse;
  }

  /**
   * @param {string} url
   * @param {any} [payload]
   * @param {object} [options]
   */
  get(url, payload = null, options = {}) {
    return this.request(url, "GET", payload, options);
  }

  /**
   * @param {string} url
   * @param {any} [payload]
   * @param {object} [options]
   */
  post(url, payload = null, options = {}) {
    return this.request(url, "POST", payload, options);
  }

  /**
   * @param {string} url
   * @param {any} [payload]
   * @param {object} [options]
   */
  put(url, payload = null, options = {}) {
    return this.request(url, "PUT", payload, options);
  }

  /**
   * @param {string} url
   * @param {any} [payload]
   * @param {object} [options]
   */
  patch(url, payload = null, options = {}) {
    return this.request(url, "PATCH", payload, options);
  }

  /**
   * @param {string} url
   * @param {any} [payload]
   * @param {object} [options]
   */
  delete(url, payload = null, options = {}) {
    return this.request(url, "DELETE", payload, options);
  }

  /**
   * Always returns HttpResponse, never throws for network failure.
   * @param {string} url
   * @param {string} [method]
   * @param {any} [payload]
   * @param {{headers?: Record<string,string>, timeout?: number}} [options]
   * @returns {Promise<HttpResponse>}
   */
  async request(url = "/", method = "GET", payload = null, options = {}) {
    method = method.toUpperCase();
    const headers = this.#buildHeaders(method, options.headers ?? {});
    const endpoint = this.#baseUrl + this.#buildUrl(url, method, payload);
    const body = this.#buildBody(method, payload, headers);

    const controller = new AbortController();
    const timeoutId = setTimeout(
      () => controller.abort(),
      options.timeout ?? this.#timeout,
    );

    let response;
    try {
      const res = await fetch(endpoint, {
        method,
        headers,
        body,
        signal: controller.signal,
        redirect: "manual",
      });
      response = await this.#parseResponse(res);
    } catch (err) {
      response = this.#networkError(err, endpoint);
    } finally {
      clearTimeout(timeoutId);
    }

    this.#onResponse(response);
    return response;
  }

  /**
   * @param {HttpResponse} response
   */
  download(response) {
    if (!response.isDownload()) return;

    const url = URL.createObjectURL(response.blob());
    const link = document.createElement("a");
    link.href = url;
    link.download = response.fileName() ?? "download";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  #csrfToken() {
    return (
      document
        .querySelector('meta[name="csrf-token"]')
        ?.getAttribute("content") ?? null
    );
  }

  /**
   * @param {string} method
   * @param {Record<string,string>} customHeaders
   */
  #buildHeaders(method, customHeaders) {
    const headers = { ...customHeaders };

    if (["POST", "PUT", "PATCH", "DELETE"].includes(method)) {
      const token = this.#csrfToken();
      if (token) headers["X-CSRF-TOKEN"] = token;
    }

    const apiToken = ApiToken.token();
    if (apiToken) headers["Authorization"] = `Bearer ${apiToken}`;

    return headers;
  }

  /** @param {string} url @param {string} method @param {any} payload */
  #buildUrl(url, method, payload) {
    if (method !== "GET" || !payload || typeof payload !== "object") {
      return url;
    }
    const query = new URLSearchParams(payload).toString();
    if (!query) return url;
    return url + (url.includes("?") ? "&" : "?") + query;
  }

  /**
   * @param {string} method
   * @param {any} payload
   * @param {Record<string,string>} headers
   */
  #buildBody(method, payload, headers) {
    if (method === "GET" || method === "HEAD") return null;

    if (payload instanceof FormData) {
      delete headers["Content-Type"];
      delete headers["content-type"];
      return payload;
    }
    if (payload instanceof URLSearchParams) {
      headers["Content-Type"] = "application/x-www-form-urlencoded";
      return payload.toString();
    }
    if (payload && typeof payload === "object") {
      headers["Content-Type"] = "application/json";
      return JSON.stringify(payload);
    }
    return payload;
  }

  /**
   * @param {Record<string,string>} headers
   */
  #detectType(headers) {
    const contentType = headers["content-type"] ?? "";
    const disposition = headers["content-disposition"] ?? "";

    if (disposition.includes("attachment")) return "download";
    if (contentType.includes("application/json")) return "json";
    if (contentType.includes("text/html")) return "html";
    if (contentType.includes("text/plain")) return "text";
    if (/^(image|video|audio)\//.test(contentType)) return "blob";
    if (contentType.includes("application/pdf")) return "blob";
    if (contentType.includes("application/octet-stream")) return "blob";
    return "text";
  }

  /**
   * @param {Record<string,string>} headers
   */
  #filename(headers) {
    const match = headers["content-disposition"]?.match(/filename="?([^"]+)"?/);
    return match ? match[1] : null;
  }

  /**
   * @param {Response} res
   */
  async #parseResponse(res) {
    const headers = Object.fromEntries(res.headers.entries());
    const type = this.#detectType(headers);

    if (res.status === 204 || res.status === 205) {
      return new HttpResponse({
        ok: true,
        status: res.status,
        statusText: res.statusText,
        headers,
        type: "empty",
        filename: null,
        redirected: false,
        location: null,
        url: res.url,
        data: null,
        raw: res,
      });
    }

    if (res.status >= 300 && res.status < 400) {
      return new HttpResponse({
        ok: true,
        status: res.status,
        statusText: res.statusText,
        headers,
        type: "redirect",
        location: headers.location ?? null,
        filename: null,
        redirected: true,
        url: res.url,
        data: null,
        raw: res,
      });
    }

    let data = null;
    try {
      if (type === "json") data = await res.json();
      else if (type === "html" || type === "text") data = await res.text();
      else data = await res.blob();
    } catch {
      data = null;
    }

    const body =
      type === "json" && data && typeof data === "object" ? data : null;

    return new HttpResponse({
      ok: body?.ok ?? res.ok,
      status: body?.status ?? res.status,
      statusText: res.statusText,
      message: body?.message ?? null,
      error: body?.error ?? null,
      data: body?.data ?? data,
      headers,
      type,
      filename: this.#filename(headers),
      redirected: res.redirected,
      location: headers.location ?? null,
      url: res.url,
      raw: res,
    });
  }

  /**
   * @param {any} err
   * @param {string} endpoint
   */
  #networkError(err, endpoint) {
    const isTimeout = err.name === "AbortError";
    return new HttpResponse({
      ok: false,
      status: 0,
      statusText: "",
      headers: {},
      type: "network",
      filename: null,
      redirected: false,
      location: null,
      url: endpoint,
      data: null,
      raw: null,
      error: isTimeout ? "Timeout" : "NetworkError",
      message: isTimeout ? "Request timed out" : err.message,
    });
  }
}
