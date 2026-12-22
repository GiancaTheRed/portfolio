// =====================================================================
// TRAVEL DATA: every trip has a polaroid and its own travel journal page
// (/travel/slug) with the story and the roll of film.
// Original photos go in assets-src/<slug>/ and are optimized with "npm run images".
// =====================================================================

import type { ImageData } from './types';

export type Travel = {
  slug: string;
  // Name of the trip, written on the white border of the polaroid
  name: string;
  // Photo of the polaroid (cover)
  cover: ImageData;
  // Story of the trip, one item per paragraph
  story: string[];
  // true if the story is a poem: handwritten lines instead of paragraphs
  verse?: boolean;
  // Note below the story (e.g. the source of a quote)
  note?: string;
  // Sequence of photos on the roll
  photos: ImageData[];
};

// Base paths of the optimized photos (see scripts/optimize-images.mjs)
const iceland = (name: string) => `/images/iceland-summer-2026/${name}`;
const japan = (name: string) => `/images/japan-january-2026/${name}`;

// Opening line of the travel journal (home and /travel)
export const travelIntro = 'Every trip is a search for a slightly better version of myself.';

export const travels: Travel[] = [
  {
    // Photos in shooting order
    slug: 'iceland-summer-2026',
    name: 'Iceland · Summer 2026',
    cover: { base: iceland('dsf1481'), alt: 'A bright orange lighthouse on green grass by the sea, under a violet sky' },
    // One item per stanza, with \n between lines
    verse: true,
    story: [
      'A lighthouse beam clears the path\nto venture deep into a land of ice and fire,\nruled by the deepest colours in the world.',
      'Where water shapes breathtaking landscapes\nand you can walk among giants and powerful gods,\nthrough peaceful villages.',
      'I lived incredible adventures with wonderful people,\nfinally realising that the most important step\na man can take is always the next one.*',
    ],
    note: "* The last line is a tribute to Oathbringer by Brandon Sanderson.",
    photos: [
      { base: iceland('dsf1481'), alt: 'A bright orange lighthouse on green grass by the sea, under a violet sky', caption: 'Stafnesviti', ratio: '3 / 4', focus: 0.5 },
      { base: iceland('dsf1611'), alt: 'A white lighthouse on a hill covered in purple lupins and tall grass, under a blue sky', caption: 'Reykjanesviti', ratio: '3 / 4', focus: 0.4 },
      { base: iceland('dsf1802'), alt: 'The Icelandic flag on a pole above mossy lava rocks and a bright green field', caption: 'Þingvellir', ratio: '3 / 4', focus: 0.3 },
      { base: iceland('dsf1883'), alt: 'A huge waterfall plunging into a narrow canyon, with mist rising over green cliffs', caption: 'Gullfoss', ratio: '3 / 4', focus: 0.5 },
      { base: iceland('dsf2007'), alt: 'A tall, wide waterfall falling from a green cliff onto a dark pebble riverbed', caption: 'Skógafoss', ratio: '4 / 3', focus: 0.55 },
      { base: iceland('dsf2062'), alt: 'A long black sand beach stretching into the mist between the ocean and green fields', caption: 'Dyrhólaey', ratio: '4 / 3', focus: 0.35 },
      { base: iceland('dsf2070'), alt: 'A massive rock arch over turquoise sea, with sea stacks in the distance', caption: 'Dyrhólaey', ratio: '4 / 3', focus: 0.45 },
      { base: iceland('dsf2189'), alt: 'The ridged surface of a glacier, white ice streaked with black volcanic ash', caption: 'Vatnajökull', ratio: '4 / 3', focus: 0.5 },
      { base: iceland('dsf2373'), alt: 'A steaming fumarole of piled stones in an ochre geothermal field', caption: 'Hverir', ratio: '3 / 4', focus: 0.4 },
      { base: iceland('dsf2406'), alt: 'Twin waterfalls in front of a cone shaped green mountain under a blue sky', caption: 'Kirkjufell', ratio: '4 / 3', focus: 0.35 },
    ],
  },
  {
    // Photos in shooting order
    slug: 'japan-january-2026',
    name: 'Japan · January 2026',
    cover: { base: japan('dsf0785'), alt: 'A path running through a tunnel of orange torii gates at dusk' },
    // A haiku (5-7-5)
    verse: true,
    story: ['Frost breathes through bamboo\nJanuary holds us lost,\nwonder right ahead.'],
    photos: [
      { base: japan('dsf0098'), alt: 'A dark wooden pavilion among pine trees, reflected in a still pond', caption: 'Ginkaku-ji, Kyoto', ratio: '3 / 4', focus: 0.3 },
      { base: japan('dsf0431'), alt: 'A golden pavilion on the edge of a pond, surrounded by pine trees', caption: 'Kinkaku-ji, Kyoto', ratio: '4 / 3', focus: 0.95 },
      { base: japan('dsf0616'), alt: 'A white castle with stacked curved roofs rising behind a stone wall', caption: 'Himeji Castle', ratio: '3 / 4', focus: 0.25 },
      { base: japan('dsf0696'), alt: 'A giant white statue of a seated figure against trees and a cloudy sky', caption: 'Ryozen Kannon, Kyoto', ratio: '3 / 4', focus: 0.55 },
      { base: japan('dsf0785'), alt: 'A path running through a tunnel of orange torii gates at dusk', caption: 'Fushimi Inari, Kyoto', ratio: '4 / 3', focus: 0.45 },
      { base: japan('dsf1171'), alt: 'A building covered in bright signs, with a huge Pac-Man and ghost on a lit screen', caption: 'Akihabara, Tokyo', ratio: '3 / 4', focus: 0.75 },
      { base: japan('dsf1173'), alt: 'A crowded shopping street under tall buildings covered in colourful signs', caption: 'Akihabara, Tokyo', ratio: '3 / 4', focus: 0.7 },
      { base: japan('dsf1241'), alt: 'Rows of white sake barrels decorated with Japanese calligraphy', caption: 'Meiji Jingu, Tokyo', ratio: '4 / 3', focus: 0.5 },
      { base: japan('dsf1329'), alt: 'A stone path crossing a dense bamboo forest', caption: 'Hokoku-ji, Kamakura', ratio: '4 / 3', focus: 0.65 },
      { base: japan('dsf1352'), alt: 'Tall bamboo above a small garden with a low fence and stepping stones', caption: 'Hokoku-ji, Kamakura', ratio: '3 / 4', focus: 0.8 },
    ],
  },
];

export const getTravel = (slug: string | undefined) => travels.find((t) => t.slug === slug);
