// =====================================================================
// PHOTO: an optimized image. With srcset the browser picks the 640px or 1280px version,
// based on the width it is shown at and the density of the screen.
// Images load only when they are about to enter the viewport (loading="lazy"),
// except the ones marked "priority" (e.g. the main image at the top of a page).
// =====================================================================
import type { ImageData } from '../data/types';

type Props = {
  image: ImageData;
  ratio: string;
  // Width the image is shown at, used to pick the right version
  sizes?: string;
  priority?: boolean;
  className?: string;
  // Which part of the photo stays visible when it is cropped (CSS object-position)
  position?: string;
};

export function Photo({ image, ratio, sizes = '(max-width: 760px) 100vw, 50vw', priority, className, position }: Props) {
  return (
    <img
      src={`${image.base}-1280.webp`}
      srcSet={`${image.base}-640.webp 640w, ${image.base}-1280.webp 1280w`}
      sizes={sizes}
      alt={image.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={className}
      style={{ aspectRatio: ratio, width: '100%', height: 'auto', objectFit: 'cover', objectPosition: position }}
    />
  );
}
