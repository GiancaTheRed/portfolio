// =====================================================================
// TYPES SHARED by projects, trips and videos.
// =====================================================================

export type ImageData = {
  // Base path of the optimized image, without size and extension
  // (e.g. "/images/escape-nexus/cover" → cover-640.webp and cover-1280.webp)
  base: string;
  // Alternative text for screen readers: describes what is in the picture
  alt: string;
  caption?: string;
  // Proportions of the image (galleries default to 16 / 9)
  ratio?: string;
  // Focal point for square crops, along the long side of the photo:
  // 0 = start (top or left), 0.5 = center, 1 = end (bottom or right). Default 0.5.
  focus?: number;
};
