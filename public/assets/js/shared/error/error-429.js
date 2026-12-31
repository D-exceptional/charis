// ----- Core Imports ----- //
import { $, on } from "../core/dom/index.js";

const missingPath = $("missing-path");
if (missingPath) missingPath.textContent = window.location.pathname;

/**
 * 
 */
const btn = /** @type {HTMLButtonElement | null} */ ($("retry-btn"));
const label = $("countdown");

if (btn && label) {
    let seconds = 30;

    const timer = setInterval(() => {
        seconds--;
        label.textContent = `${seconds} seconds`;
        if (seconds <= 0) {
            clearInterval(timer);
            btn.disabled = false;
            btn.textContent = "Try Again";
        }
    }, 1000);

    on(btn, "click", () => window.location.reload());
}
