// ----- Firebase Core ----- //
import {
  initializeApp,
  getApps,
  getApp,
// @ts-ignore
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
  // @ts-ignore
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-analytics.js";

// ----- Messaging ----- //
// @ts-ignore
import { getMessaging } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-messaging.js";

// ----- Core Imports ----- //
import { firebaseConfig } from "../../shared/config/index.js";

// ----- Initialize Firebase Only Once ----- //
export function initFirebase() {
  const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  const messaging = getMessaging(app);
  const analytics = getAnalytics(app);

  return { app, messaging, analytics };
}
