export const mediaConfig = {
  // Max sizees in MB
  maxSizes: {
    image: 5,
    video: 50,
    document: 5,
  },
  // Supported extensions
  supportedExtensions: {
    image: ["jpg", "jpeg", "png"],
    video: ["mp4", "mov", "avi", "mkv"],
    document: ["jpg", "jpeg", "png", "pdf", "docx"],
  },
  // Supported mime types
  supportedMimes: {
    image: ["image/jpeg", "image/png", "image/jpg"],
    video: [
      "video/mp4",
      "video/quicktime",
      "video/x-msvideo",
      "video/x-matroska",
    ],
    document: [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ],
  },
};
