// ----- Core Imports ----- //
import { $, on } from "../core/dom/index.js";

const missingPath = $("missing-path");
if (missingPath) missingPath.textContent = window.location.pathname;

/**
 * 
 */
const btn = /** @type {HTMLButtonElement | null} */ ($("back-btn"));

if (btn) {
    on(btn, "click", () => {
        if (window.history.length > 1) window.history.back();
        else window.location.href = "/";
    });
}
