// ----- Core Imports ----- //
import { api } from "./api.js";

// GET: /api/products?page=2
async function loadProducts(page = 1) {
  const response = await api.get("/products", { page });
  console.log("loadProducts:", response);
  if (response.hasFailed()) return;
  console.log("products:", response.data);
}

// POST JSON
/** @param {number} productId */
async function addToCart(productId) {
  const response = await api.post("/cart/add", { id: productId, qty: 1 });
  console.log("addToCart:", response);

  if (response.isValidationError()) {
    console.log("validation errors:", response.data.errors);
    return;
  }
  if (response.isSuccessful()) {
    console.log("cart count:", response.data.count);
  }
}

// PUT / PATCH / DELETE
/**
 * @param {number} itemId
 * @param {number} qty
 */
async function updateQty(itemId, qty) {
  const response = await api.patch(`/cart/items/${itemId}`, { qty });
  console.log("updateQty:", response);
  if (response.isSuccessful()) console.log("cart:", response.data);
}

/** @param {number} itemId */
async function removeItem(itemId) {
  const response = await api.delete(`/cart/items/${itemId}`);
  console.log("removeItem:", response);
  if (response.isSuccessful()) console.log("cart:", response.data);
}

// POST FormData (file upload)
/** @param {HTMLFormElement} form */
async function uploadAvatar(form) {
  const response = await api.post("/profile/avatar", new FormData(form));
  console.log("uploadAvatar:", response);
  if (response.isSuccessful()) console.log("avatar url:", response.data.url);
}

// Custom header + custom timeout for one call
async function slowReport() {
  const response = await api.get("/reports/monthly", null, {
    headers: { "X-Report-Format": "full" },
    timeout: 120000,
  });
  console.log("slowReport:", response);
  if (response.isSuccessful()) console.log("report:", response.data);
}

// Download
async function exportOrders() {
  const response = await api.get("/orders/export");
  console.log("exportOrders:", response);
  if (response.isDownload()) api.download(response);
}

// Demo calls, uncomment any you wish to test:
// loadProducts(2);
// addToCart(1);
// updateQty(1, 3);
// removeItem(1);
// slowReport();
// exportOrders();
