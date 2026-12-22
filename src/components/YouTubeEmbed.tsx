// =====================================================================
// LIGHTWEIGHT YOUTUBE EMBED: until clicked it only shows the thumbnail
// (served by this site, not by YouTube) and a play button.
// On click it loads the player from youtube-nocookie.com, already playing.
// This way the page neither downloads the player (~1 MB) nor contacts YouTube without a reason.
// =====================================================================
import { useState } from 'react';
import type { ImageData } from '../data/types';
import { Photo } from './Photo';
import styles from './YouTubeEmbed.module.css';

type Props = {
  youtubeId: string;
  title: string; // readable title, used for the button and for the iframe
  poster: ImageData; // local thumbnail
  sizes?: string;
};

export function YouTubeEmbed({ youtubeId, title, poster, sizes }: Props) {
  const [playing, setPlaying] = useState(false);

  // Player loaded: iframe with autoplay (allowed by the visitor's click)
  if (playing) {
    return (
      <div className={styles.frame}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }

  // Thumbnail: the whole area is a button
  return (
    <button type="button" className={styles.frame} onClick={() => setPlaying(true)}>
      <Photo image={poster} ratio="16 / 9" sizes={sizes} className={styles.poster} />
      <span className={styles.play} aria-hidden="true">
        <svg viewBox="0 0 24 24" width="28" height="28">
          <path d="M8 5v14l11-7z" fill="currentColor" />
        </svg>
      </span>
      <span className="sr-only">Play video: {title}</span>
    </button>
  );
}
