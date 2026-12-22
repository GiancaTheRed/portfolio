// Videos of the Video section.
// Thumbnails are served by this site, not by YouTube (npm run images, "videos" folder).
import type { ImageData } from './types';

export type Video = {
  title: string;
  caption: string;
  youtubeId: string;
  poster: ImageData;
};

export const videos: Video[] = [
  {
    title: 'Showreel',
    caption: 'Director, director of photography and editor',
    youtubeId: '0TmwX1D7CVc',
    poster: { base: '/images/videos/reel', alt: 'Showreel by Giancarlo Avalle, director and director of photography' },
  },
  {
    title: 'Revenge of The Flies',
    caption: 'Director of photography',
    youtubeId: '_1LU9iduo3E',
    poster: { base: '/images/videos/revenge-of-the-flies', alt: 'Revenge of The Flies, short film' },
  },
];
