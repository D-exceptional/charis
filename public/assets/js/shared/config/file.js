// ----- Core Imports ----- //
import { mediaConfig } from "./media.js";

export const fileValidationRules = {
  image: {
    label: "Image",
    required: true,
    preview: false, // Set to true to enable auto preview
    previewType: "image",
    extensions: mediaConfig.supportedExtensions.image,
    mimes: mediaConfig.supportedMimes.image,
    maxSizeMB: mediaConfig.maxSizes.image,
    message: "Select a valid image file (JPG, JPEG, PNG)",
    cloudinary: {
      resource_type: "image",
      folder: "uploads/images",
    },
  },

  video: {
    label: "Video",
    required: false,
    preview: false, // Set to true to enable auto preview
    previewType: "video",
    extensions: mediaConfig.supportedExtensions.video,
    mimes: mediaConfig.supportedMimes.video,
    maxSizeMB: mediaConfig.maxSizes.video,
    message: "Select a valid video file (MP4, MOV, AVI, MKV)",
    cloudinary: {
      resource_type: "video",
      folder: "uploads/videos",
    },
  },

  document: {
    label: "Document",
    required: true,
    preview: false,
    extensions: mediaConfig.supportedExtensions.document,
    mimes: mediaConfig.supportedMimes.document,
    maxSizeMB: mediaConfig.maxSizes.document,
    message: "Select a valid document (PDF, DOCX)",
    cloudinary: {
      resource_type: "raw",
      folder: "uploads/documents",
    },
  },
};
