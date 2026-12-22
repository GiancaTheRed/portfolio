// =====================================================================
// FILM STRIP: the photos of a trip framed in a vertical strip of film,
// with perforations on both sides, scrolling with the page.
// Every photo is shown square, like a 6x6 medium format frame, cropped around
// the focal point chosen for it (the "focus" field). The original is not modified.
// =====================================================================
import type { ImageData } from '../data/types';
import { Photo } from './Photo';
import styles from './FilmStrip.module.css';

type Props = { photos: ImageData[]; label: string };

// Part of the photo to keep in the square crop: it only moves along the long side
function cropPosition({ ratio = '3 / 2', focus = 0.5 }: ImageData) {
  const [width, height] = ratio.split('/').map(Number);
  const along = `${focus * 100}%`;
  return width < height ? `50% ${along}` : `${along} 50%`;
}

export function FilmStrip({ photos, label }: Props) {
  return (
    <div className={styles.wrap}>
      {/* data-theme="dark": film is dark in both themes */}
      <ul className={styles.strip} data-theme="dark" aria-label={label}>
        {photos.map((photo, i) => (
          <li key={photo.base} className={styles.frame}>
            <figure>
              {/* Frame number printed on the edge, as on real film */}
              <span className={styles.number} aria-hidden="true">
                {i + 1}
                <span className={styles.arrow}>▸</span>
                {i + 1}A
              </span>
              <Photo
                image={photo}
                ratio="1 / 1"
                position={cropPosition(photo)}
                sizes="(max-width: 760px) 90vw, 680px"
                priority={i === 0}
              />
              {photo.caption && <figcaption className={styles.caption}>{photo.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
