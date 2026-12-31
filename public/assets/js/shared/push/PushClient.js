// @ts-check

// -----------------------------------------------------
// PushClient.js (Hardened, Multi-device Safe)
// -----------------------------------------------------

// ----- Firebase Bootstrap ----- //
import { initFirebase } from "./firebaseConfig.js";

// ----- Firebase Messaging ----- //
import {
  getToken,
  deleteToken,
  onMessage,
// @ts-ignore
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-messaging.js";

// ----- Core Imports ----- //
import { firebaseConfig } from "../config/index.js";
import { PushToken, DeviceToken } from "../storage/index.js";
import { api } from "../core/http/index.js";
import { $ } from "../core/dom/index.js";
import { displayMessage } from "../ui/index.js";
import { HttpResponse } from "../core/http/response.js";

export default class PushClient {
  static messaging = null;
  /** @type {ServiceWorkerRegistration|null} */
  static swRegistration = null;
  static initialized = false;

  static enabled = false;
  /** @type {ReturnType<typeof setInterval>|null} */
  static permissionWatcher = null;

  // ----- Persist Token Across Reloads ----- //
  static get lastToken() {
    return PushToken.get();
  }

  static set lastToken(token) {
    if (token) {
      PushToken.save(token);
    } else {
      PushToken.clear();
    }
  }

  /* =====================================================
    PHASE 1: BOOTSTRAP (ONCE PER SESSION)
  ===================================================== */
  static async bootstrap() {
    if (this.initialized) return;

    if (!("serviceWorker" in navigator) || !("Notification" in window)) {
      return;
    }

    // ----- Ensure Service Worker Is Ready (do NOT register again) ----- //
    this.swRegistration = await navigator.serviceWorker.ready;

    await navigator.serviceWorker.ready;

    const { messaging } = initFirebase();
    this.messaging = messaging;

    // ----- Foreground Message Handler (optional UX) ----- //
    onMessage(this.messaging, () => {
      console.log("[PushClient] Foreground message received");
    });

    // ----- Sync State From Permission + Token ----- //
    await this.sync(true);

    this.watchPermission();
    this.toggleButton($(".notification-bell"));

    this.initialized = true;
    console.log("[PushClient] Bootstrap complete");
  }

  /* =====================================================
    PHASE 2: DEVICE IDENTIFIER
  ===================================================== */
  static getDeviceId() {
    let id = DeviceToken.get();
    if (!id) {
      id = crypto.randomUUID();
      DeviceToken.save(id);
    }
    return id;
  }

  /* =====================================================
    PHASE 3A: USER-INITIATED SUBSCRIBE
  ===================================================== */
  static async subscribe() {
    if (!this.messaging) return;

    if (Notification.permission === "denied") {
      displayMessage(
        "Notifications are blocked in browser settings. Enable them manually to continue.",
        "warning",
      );
      return;
    }

    const permission = await Notification.requestPermission();
    if (permission !== "granted") return;

    await this.sync(true);
  }

  /* =====================================================
    PHASE 3B: AUTO SYNC (LOGIN / LOAD / TOKEN ROTATE)
  ===================================================== */
  static async sync(silent = true) {
    if (!this.messaging) return;
    if (Notification.permission !== "granted") return;

    let token;
    try {
      token = await getToken(this.messaging, {
        vapidKey: firebaseConfig.vapidKey,
        serviceWorkerRegistration: this.swRegistration,
      });
    } catch (e) {
      return;
    }

    if (!token) return;

    // ----- Do Not Aggressively Unsubscribe Old Token ----- //
    if (this.lastToken && this.lastToken === token) {
      this.enabled = true;
      this.toggleButton($(".notification-bell"));
      return;
    }

    // ----- Register Token With Backend ----- //
    const result = await this.request(
      "user/subscribe",
      "POST",
      { token, device_id: this.getDeviceId() },
      silent,
    );

    if (result?.isSuccessful()) {
      this.lastToken = token;
      this.enabled = true;
      this.toggleButton($(".notification-bell"));
      console.log("[PushClient] Token synced");
    }
  }

  /* =====================================================
    PHASE 4: MANUAL DISABLE / LOGOUT
  ===================================================== */
  static async unsubscribe() {
    if (!this.messaging) return;

    const token = this.lastToken;
    if (!token) return;

    await this.request("user/unsubscribe", "DELETE", {
      token,
      device_id: this.getDeviceId(),
    });

    try {
      await deleteToken(this.messaging);
    } catch (_) {}

    this.lastToken = null;
    this.enabled = false;
    this.toggleButton($(".notification-bell"));

    console.log("[PushClient] Push disabled");
  }

  /* =====================================================
    PHASE 5: PERMISSION CHANGE WATCHER
    (Event-based, not aggressive polling)
  ===================================================== */
  static watchPermission(interval = 10000) {
    if (this.permissionWatcher) return;

    let lastPermission = Notification.permission;

    this.permissionWatcher = setInterval(async () => {
      if (Notification.permission === lastPermission) return;
      lastPermission = Notification.permission;

      if (lastPermission === "denied") {
        await this.handlePermissionRevoked();
      }

      if (lastPermission === "granted") {
        await this.sync(true);
      }

      this.toggleButton($(".notification-bell"));
    }, interval);
  }

  /* =====================================================
    PHASE 6: CLEANUP ON PERMISSION REVOKE
  ===================================================== */
  static async handlePermissionRevoked() {
    const token = this.lastToken;
    if (!token) return;

    await this.request(
      "user/unsubscribe",
      "DELETE",
      { token, device_id: this.getDeviceId() },
      true,
    );

    try {
      await deleteToken(this.messaging);
    } catch (_) {}

    this.lastToken = null;
    this.enabled = false;

    console.log("[PushClient] Permission revoked — token cleaned");
  }

  /* =====================================================
    PHASE 7: NETWORK REQUEST HELPER
  ===================================================== */
  /**
   * Returns the API response or null after a failed API call.
   * @param {string} endpoint
   * @param {string} [method]
   * @param {any} [payload]
   * @param {boolean} silent
   * @returns {Promise<HttpResponse|null>}
   */
  static async request(endpoint, method = "GET", payload = {}, silent = true) {
    try {
      const result = await api.request(endpoint, method, payload);

      if (!silent && result.message) {
        displayMessage(
          result.message,
          result.status === 200 ? "success" : "info",
        );
      }

      return result;
    } catch (_) {
      if (!silent) {
        displayMessage("Network error occurred", "warning");
      }
      return null;
    }
  }

  /* =====================================================
  PHASE 8: SOURCE OF TRUTH — PUSH STATE
  ==================================================== */
  static async state() {
    if (!("serviceWorker" in navigator)) return "unsupported";

    let reg;
    try {
      reg = await navigator.serviceWorker.ready;
    } catch (_) {
      return "unsubscribed";
    }

    if (!reg || !reg.pushManager) {
      return "unsubscribed";
    }

    if (Notification.permission === "denied") return "blocked";

    const sub = await reg.pushManager.getSubscription();
    if (sub) return "subscribed";

    return "unsubscribed";
  }

  /* =====================================================
    UI HELPER
  ===================================================== */

  /**
   * @param {HTMLElement | null} button
   */
  static toggleButton(button) {
    if (!button) return;

    button.textContent = `
      <i class="fa fa-bell ${
        this.enabled ? "bell-active" : "bell-inactive"
      }" aria-hidden="true"></i>
    `;
  }
}

/* =====================================================
  END OF PushClient.js
===================================================== */
