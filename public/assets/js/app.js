// ----- Core Imports ----- //
import { $, on } from "./shared/core/dom/index.js";

/**
 * 
 */
const btn = /** @type {HTMLButtonElement | null} */ ($("copy-btn"));

if (btn) {
    on(btn, "click", async () => {
        const installCmd = $("install-cmd");

        if (!installCmd) {
            return;
        }

        await navigator.clipboard.writeText(installCmd.textContent ?? "");
        btn.textContent = "Copied";
        setTimeout(() => (btn.textContent = "Copy"), 1500);
    });
}