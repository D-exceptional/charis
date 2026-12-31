// @ts-check

// ----- Core Imports ----- //
import { cloudinaryConfig } from "../config/index.js";
import { fileValidationRules } from "../config/index.js";
import { displayMessage } from "../ui/index.js";

/**
 * @typedef {Object} FileValidationRule
 * @property {boolean} preview
 * @property {"image" | "video" | "document"} previewType
 * @property {boolean} required
 * @property {string} label
 * @property {string} message
 * @property {string[]} extensions
 * @property {string[]} mimes
 * @property {number} maxSizeMB
 * @property {unknown} cloudinary
 */

/**
 * @typedef {Object} PreviewFileSuccess
 * @property {true} ok
 * @property {string} message
 * @property {"success"} type
 * @property {File} file
 * @property {unknown} cloudinary
 */

/**
 * @typedef {Object} PreviewFileFailure
 * @property {false} ok
 * @property {string} message
 * @property {"warning" | "info"} type
 */

/**
 * @typedef {PreviewFileSuccess | PreviewFileFailure} PreviewFileResult
 */

/**
 * @param {File} file
 * @param {Pick<FileValidationRule, "preview" | "previewType">} rule
 * @param {HTMLElement | null} container
 * @returns {void}
 */
function renderPreview(file, rule, container) {
  if (!rule.preview || !container) return;

  container.innerHTML = "";

  const url = URL.createObjectURL(file);

  if (rule.previewType === "image") {
    const img = document.createElement("img");
    img.src = url;
    img.style.maxWidth = "100%";
    img.style.borderRadius = "8px";
    container.appendChild(img);
  }

  if (rule.previewType === "video") {
    const video = document.createElement("video");
    video.src = url;
    video.controls = true;
    video.style.maxWidth = "100%";
    container.appendChild(video);
  }
}

/**
 * @param {HTMLInputElement} input
 * @param {keyof typeof fileValidationRules} [ruleKey]
 * @param {HTMLElement | null} [previewContainer]
 */
export function previewFile(input, ruleKey = "image", previewContainer = null) {
  const rule = fileValidationRules[ruleKey];

  if (!rule) {
    return { ok: false, message: "Invalid file rule", type: "warning" };
  }

  const previewConfig = {
    preview: rule.preview,
    previewType:
      "previewType" in rule
        ? /** @type {FileValidationRule["previewType"]} */ (rule.previewType)
        : "image",
  };

  if (!input.files || !input.files[0]) {
    if (rule.required) {
      return {
        ok: false,
        message: `${rule.label} is required`,
        type: "warning",
      };
    }

    return { ok: true, message: "No file selected", type: "info" };
  }

  const file = input.files[0];
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  const mimeType = file.type;
  const sizeInMB = file.size / (1024 * 1024);

  if (!rule.extensions.includes(extension) || !rule.mimes.includes(mimeType)) {
    input.value = "";
    return { ok: false, message: rule.message, type: "warning" };
  }

  if (sizeInMB > rule.maxSizeMB) {
    input.value = "";
    return {
      ok: false,
      message: `${rule.label} too large. Max ${rule.maxSizeMB} MB`,
      type: "warning",
    };
  }

  // 🔥 Auto preview
  renderPreview(file, previewConfig, previewContainer);

  return {
    ok: true,
    message: `${rule.label} supported (${sizeInMB.toFixed(2)} MB)`,
    type: "success",
    file,
    cloudinary: rule.cloudinary,
  };
}

// ---------------------------------------------------------------
// Upload File To Cloudinary
// ------------------------------------------------------------------

/**
 * @typedef {{ [key: string]: string }} CloudinaryUploadPresets
 */

/**
 * @typedef {Object} CloudinaryUploadResponse
 * @property {string} secure_url
 * @property {{ message: string } | undefined} [error]
 */

/**
 * @param {File} file
 * @param {string} folderName
 * @returns {Promise<string>}
 */
export function uploadToCloudinary(file, folderName) {
  /** @type {CloudinaryUploadPresets} */
  const uploadPresets = {
    // Define your presets here
    // For example,
    documents: "preset_documents",
  };

  const preset = uploadPresets[folderName];
  if (!preset) {
    displayMessage(
      `No upload preset found for this folder: ${folderName}`,
      "warning",
    );
    return Promise.reject(
      `No upload preset found for this folder: ${folderName}`,
    );
  }

  const url = `https://api.cloudinary.com/v1_1/${cloudinaryConfig.name}/upload`;
  const formData = new FormData();
  formData.append("upload_preset", preset);
  formData.append("file", file);

  return fetch(url, { method: "POST", body: formData })
    .then((res) => {
      if (!res.ok) throw new Error("Upload failed");
      return res.json();
    })
    .then((data) => {
      if (data.error) throw new Error(data.error.message);
      return data.secure_url;
    })
    .catch((err) => {
      displayMessage(`Upload error occured: ${err}`, "warning");
      throw err;
    });
}
