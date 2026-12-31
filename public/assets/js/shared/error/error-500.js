// ----- Core Imports ----- //
import { $, on } from "../core/dom/index.js";

const missingPath = $("missing-path");
if (missingPath) missingPath.textContent = window.location.pathname;

/**
 * 
 */
const btn = /** @type {HTMLButtonElement | null} */ ($("retry-btn"));

if (btn) {
    on(btn, "click", () => window.location.reload());
}
