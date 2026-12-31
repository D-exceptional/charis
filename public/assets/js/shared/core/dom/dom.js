/**
 * Select first element matching selector.
 *
 * @param {string} sel - CSS selector, like ".nav-home" or "#spinner"
 * @param {ParentNode} [parent=document] - Search inside this element only.
 *   Defaults to whole page.
 * @returns {HTMLElement|null} First match, or null if nothing matches.
 *
 * @example
 * const bell = $(".notification-bell");
 * const price = $(".item-price", row);
 * $(".missing")?.classList.add("hidden"); // ?. guard against null
 */
export const $ = (sel, parent = document) =>
  /** @type {HTMLElement|null} */ (parent.querySelector(sel));

/**
 * Select all elements matching selector.
 *
 * @param {string} sel - CSS selector
 * @param {ParentNode} [parent=document] - Search inside this element only
 * @returns {HTMLElement[]} Real array (empty if no match), so map/filter work.
 *
 * @example
 * $$(".nav-item").forEach(el => el.classList.remove("active"));
 * const prices = $$(".item-price").map(el => extractAmount(el.textContent));
 */
export const $$ = (sel, parent = document) =>
  /** @type {HTMLElement[]} */ ([...parent.querySelectorAll(sel)]);

/**
 * Attach event listener, silently skip if element na null.
 *
 * @param {Element|null} el
 * @param {string} event - Like "click" or "input"
 * @param {(e: Event) => void} handler
 * @returns {void}
 * 
 * @example
 * on($(".back-to-top"), "click", (e) => {
 *    e.preventDefault();
 *    window.scrollTo({ top: 0, behavior: "smooth" });
 * });
 *  
 * on($(".checkout-btn"), "click", handleCheckout);
 */
export const on = (el, event, handler) => el?.addEventListener(event, handler);

/**
 * Delegated listener: one listener on document, catches matching
 * elements even if dem load later via AJAX.
 *
 * @param {string} event - Must bubble. Use focusin/focusout, not focus/blur.
 * @param {string} selector - Element to match via closest()
 * @param {(e: Event, target: HTMLElement) => void} handler
 * @returns {void}
 *
 * @example
 * delegate("click", ".quantity button", (e, button) => {
 *   const row = button.closest("tr.cart-item");
 * });
 */
export const delegate = (event, selector, handler) => {
  document.addEventListener(event, (e) => {
    const target = /** @type {Element} */ (e.target).closest(selector);
    if (target) handler(e, /** @type {HTMLElement} */ (target));
  });
};