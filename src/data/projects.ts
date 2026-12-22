// =====================================================================
// PROJECT DATA: every project has its own view (/slug) generated from this data.
// To add a project, add an object to the array:
// card, hexagon and case study page are created automatically.
// =====================================================================
import type { HiveItem } from '../components/Hive';
import type { ImageData } from './types';

// A block of the case study: title on the left, content on the right.
// The content can be paragraphs, a list, numbered steps and/or the team hive.
export type ProjectBlock = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  // Numbered steps shown as a vertical timeline
  steps?: { title: string; text: string }[];
  // People of the team shown as a hive (to look at, not clickable)
  team?: HiveItem[];
};

export type Project = {
  slug: string;
  title: string;
  // CSS variable of the project color (defined in tokens.css)
  colorVar: string;
  // Short sentence for the card and the page header
  summary: string;
  tags: string[];
  // Quick facts shown at the top of the case study
  facts: { label: string; value: string }[];
  blocks: ProjectBlock[];
  link?: { label: string; href: string };
  // Video (e.g. the trailer on YouTube), shown above the gallery
  video?: { label: string; youtubeId: string; poster: ImageData };
  // Public posts and articles about the project (external links, no embeds)
  mentions?: { source: string; date: string; title: string; href: string }[];
  // The first image is the cover (card and top of the case study), the others go in the gallery
  images: ImageData[];
};

// Base path of the images of a project (see scripts/optimize-images.mjs)
const img = (folder: string, name: string) => `/images/${folder}/${name}`;

export const projects: Project[] = [
  {
    slug: 'escape-nexus',
    title: 'Escape Nexus',
    colorVar: '--project-escape-nexus',
    summary: 'VR escape room game for Meta Quest, free on the Meta Quest Store.',
    tags: ['Game design', 'UI', 'Coordination', 'VR'],
    // Public facts from the Meta Quest Store page
    facts: [
      { label: 'Genre', value: 'Puzzle, single player' },
      { label: 'Platforms', value: 'Meta Quest 2, 3, 3S, Pro' },
      { label: 'Released', value: 'January 2026' },
      { label: 'Price', value: 'Free' },
      { label: 'Team', value: '9 people' },
    ],
    blocks: [
      {
        heading: 'The concept',
        paragraphs: [
          "An arcade-style VR escape game. You start in the Arcade Hall, an endless room of arcade cabinets. Pick a machine and you are teleported into a themed escape room: a mad scientist's lab, a haunted house or an abandoned video rental store. Solve the puzzles to find your way out.",
        ],
      },
      {
        heading: 'My role',
        list: [
          'Game design and concept',
          'Puzzle design, together with the rest of the team',
          'User interface: controls and credits screens',
          'Team coordination and planning',
          'Git repository setup and its costs',
          'Managed budget',
          'Testing',
          'Meta Quest Store preparation, validation and release',
        ],
      },
      {
        heading: 'The team',
        paragraphs: [
          'Nine people across studios and countries: three 3D artists, one 2D artist, two developers in Istanbul and three developers from external vendors. I was the link between all of them.',
        ],
        // Team hive: the orange hexagon is my role
        team: [
          { label: '3 × 3D artists' },
          { label: 'Design & coordination (me)', variant: 'accent' },
          { label: '1 × 2D artist' },
          { label: '2 × developers, Istanbul' },
          { label: '3 × external developers', variant: 'strong' },
        ],
      },
      {
        heading: 'How it came together',
        steps: [
          {
            title: 'Designing the experience',
            text: 'We defined the structure of the game: a central Arcade Hall leading to separate escape rooms. Early prototypes used existing assets, which we then replaced with assets made specifically for the game.',
          },
          {
            title: 'The first room',
            text: 'We built the first escape room end to end, while the other two were already designed.',
          },
          {
            title: 'Making the case for more rooms',
            text: 'The hardest part was getting approval to produce the remaining two rooms. I pushed for it: a single room felt too thin for a public store release.',
          },
          {
            title: 'Production at 72 fps',
            text: 'With three detailed rooms, keeping the game at a steady 72 fps on Quest was a real challenge. The credit for the optimization goes to the developers.',
          },
          {
            title: 'Store validation and release',
            text: "I took the game through the Meta Quest Store publishing checklist, the part of the project that kept me up at night, until it was approved and released.",
          },
        ],
      },
      {
        heading: 'Puzzles',
        paragraphs: [
          'The puzzles were designed together with the team. A couple of them are mine, including the cryptex in the haunted house. I will not say more: no spoilers, go and play it.',
        ],
      },
    ],
    link: {
      label: 'Play it free on the Meta Quest Store',
      href: 'https://www.meta.com/experiences/escape-nexus/28249065951408160/',
    },
    video: {
      label: 'Escape Nexus trailer',
      youtubeId: 'rWGeynWNAKU',
      // Thumbnail served by this site, not by YouTube
      poster: { base: img('escape-nexus', 'trailer'), alt: 'Escape Nexus trailer' },
    },
    // Official screenshots from the Meta Quest Store.
    // Cover at the top, then one image for each environment: the hall and the three rooms
    images: [
      {
        base: img('escape-nexus', 'cover'),
        alt: "Escape Nexus key art: the mad scientist's lab with two glowing tubes and the game logo",
      },
      {
        base: img('escape-nexus', 'store-1'),
        alt: 'The Arcade Hall: three glowing arcade cabinets, each one the entrance to a different escape room',
      },
      {
        base: img('escape-nexus', 'haunted-house'),
        alt: 'The haunted house: a dim Victorian room with damask wallpaper, framed paintings, a grandfather clock and an armchair with a violin',
      },
      {
        base: img('escape-nexus', 'video-store'),
        alt: 'The abandoned video rental store: horror VHS shelves, retro movie posters and a pink neon cassette sign',
      },
      {
        base: img('escape-nexus', 'store-3'),
        alt: "The mad scientist's lab: glowing tubes, a control console and a desk with a microscope",
      },
    ],
  },
  {
    slug: 'immersive-museum',
    title: 'Sisal Immersive Museum',
    colorVar: '--project-immersive-museum',
    summary: "A VR journey through the company's history, built on its historical archive.",
    tags: ['XR', '3D', 'Technical consulting'],
    // Facts from the public posts linked in the mentions
    facts: [
      { label: 'Format', value: 'VR experience with live guides' },
      { label: 'Opened', value: 'November 2024' },
      { label: 'Test sessions', value: '200+ people' },
      { label: 'Presented at', value: 'ICA-SBA conference, Dearborn, October 2025' },
    ],
    blocks: [
      {
        heading: 'The project',
        paragraphs: [
          "A virtual museum that takes visitors through the key moments of the company's history and its impact on Italian culture. Wearing XR headsets, visitors explore exclusive documents from the company's historical archive, guided by human performers who make each visit personal.",
          'The virtual space was built by an external studio. I worked on the company side, as the technical bridge between the communications team and the production.',
        ],
      },
      {
        heading: 'My role',
        list: [
          'Technical consultant for the communications team',
          '3D assets for the museum',
          'Technical support during test sessions with more than 200 people',
        ],
      },
      {
        heading: 'ICA conference',
        paragraphs: [
          'In October 2025 I was part of the team that presented the project at the Sustainable Modernization Conference, organized by the Business Archives Section of the International Council on Archives (ICA-SBA) and hosted by Ford at the Ford Experience Center in Dearborn, Michigan.',
        ],
      },
    ],
    // Public LinkedIn posts about the project
    mentions: [
      {
        source: 'Sisal on LinkedIn',
        date: 'November 2024',
        title: 'Launch of the Sisal Immersive Museum, with video',
        href: 'https://www.linkedin.com/posts/sisalimmersivemuseum-sisal-ugcPost-7262414617249783808-F1V3/',
      },
      {
        source: 'Michela Di Giorgio on LinkedIn',
        date: 'October 2025',
        title: 'Presenting the Sisal Immersive Museum at the ICA-SBA conference in Dearborn',
        href: 'https://www.linkedin.com/posts/michela-di-giorgio_sisalimmersivemuseum-archiviostoricosisal-ugcPost-7387876060186574848-B7jA/',
      },
    ],
    // Official video by Sisal
    video: {
      label: 'Sisal Immersive Museum video',
      youtubeId: 'XHreWNt2SaY',
      // Thumbnail served by this site, not by YouTube
      poster: { base: '/images/immersive-museum/video', alt: 'Sisal Immersive Museum video' },
    },
    // Official cover at the top, then photos taken at the presentation events
    images: [
      {
        base: '/images/immersive-museum/cover',
        alt: 'Sisal Immersive Museum cover: curved walls covered in historical posters from the company archive, above the project name',
      },
      {
        base: '/images/immersive-museum/event-1',
        alt: 'A visitor wearing a Meta Quest 3 headset points into the virtual museum, in front of a large screen showing the Sisal Immersive Museum logo',
        ratio: '4 / 3',
      },
      {
        base: '/images/immersive-museum/event-2',
        alt: 'A visitor smiles while exploring the museum in a Meta Quest 3 headset with over-ear headphones',
        ratio: '4 / 3',
      },
    ],
  },
  {
    slug: 'quest-for-verdurbo',
    title: 'Quest for Verdurbo',
    colorVar: '--project-world-building',
    summary: 'An original game world where robots inherit the job of repairing a world their creators left behind.',
    tags: ['Story', 'World building', 'Game design'],
    facts: [
      { label: 'My role', value: 'Story, characters, game mechanics' },
      { label: 'Genre', value: 'Eco adventure with puzzles' },
      { label: 'Stage', value: 'Concept and Roblox prototype' },
      { label: 'Art', value: 'Günışığı Cihangir, Hazal Sarısaltık' },
    ],
    blocks: [
      {
        heading: 'The premise',
        paragraphs: [
          'Verdurbo, Esperanto for green city, was once a thriving island, where technology and nature lived side by side. Uncontrolled growth buried it under waste, and one day its people left without explanation.',
          'The Ecobots stayed. Built to clean up and bring life back, they keep doing their job, with a bigger purpose: to prove to their makers that balance between nature and technology is still possible.',
        ],
      },
      {
        heading: 'Open questions',
        paragraphs: ['The story is built on mysteries that the player uncovers piece by piece:'],
        list: [
          'Why did the humans leave so suddenly?',
          'Will they ever come back?',
          'What happened to the AI that ran the landfill?',
          'Can the past be rebuilt? The Ecobots carry a digital scan of the island in its golden age, a constant reminder of what was lost.',
        ],
      },
      {
        heading: 'The characters',
        list: [
          'Ecobots S1-S and S4-L: the protagonists, with complementary roles. S1-S is fast and agile, S4-L is tough and strong.',
          'The Gatherbots, Janks and SeedOS: two merchant robots who hoard human objects, hoping to sell them back to their owners when they return. They give quests, trade upgrades and seeds, and bring the humour.',
          'RO-6: the recycling robot. It worked nonstop even before the humans left, and now it refuses to go on. The Ecobots have to convince it to start again.',
          'Inquinator: the last of the landfill sentinels, a robot like the others that went haywire when the control AI broke down. It spreads trash across the island and destroys the other robots, rusting the metal it touches.',
        ],
      },
      {
        heading: 'The world as a system',
        paragraphs: [
          'The island reacts to what the player does. Three risk indicators are linked to each other, so every action has a consequence:',
        ],
        steps: [
          { title: 'More trash, more CO₂', text: 'Waste left on the ground raises the CO₂ level. At night Inquinator spreads more of it.' },
          { title: 'More CO₂, higher temperature', text: 'Rising temperature brings extreme weather and makes water scarce.' },
          { title: 'Trees fight back', text: 'Planting trees lowers CO₂ and temperature, but they need water: every choice is a trade-off.' },
          { title: 'Recycling drives progress', text: 'Each material gives a different reward: plastic unlocks cosmetics, metal and glass give upgrades, and paper becomes books that reveal the story of the island.' },
        ],
      },
      {
        heading: 'My role',
        list: [
          'Story and lore of the world',
          'Characters and their roles in the game',
          'Environmental and gameplay mechanics',
        ],
      },
      {
        heading: 'Credits',
        paragraphs: [
          'Character design and 3D art are by Günışığı Cihangir and Hazal Sarısaltık, the 3D artists of the team: the credit for the look of the world goes to them.',
        ],
      },
      {
        heading: 'Where it went next',
        paragraphs: [
          'The concept became a prototype on Roblox, with the main characters, the first 3D assets and the UI. A later expansion took the same idea from the island to the whole planet.',
        ],
      },
    ],
    // Renders made by the team
    images: [
      {
        base: img('quest-for-verdurbo', 'chase'),
        alt: 'S1-S, the fastest Ecobot, runs down a night street of empty skyscrapers, chased by Inquinator, a huge rusty orange sphere with claws and glowing red eyes',
      },
      {
        base: img('quest-for-verdurbo', 'seedos-closeup'),
        alt: 'Close-up in the plant shop at night: SeedOS, with flowers growing from his head, holds a bunch of leaves while S4-L, the strong Ecobot, looks at a seedling',
      },
      {
        base: img('quest-for-verdurbo', 'portal'),
        alt: 'At night, Inquinator emerges from a glowing green tunnel in a wall of pipes and stone, its red eyes lit, surrounded by discarded human objects',
      },
      {
        base: img('quest-for-verdurbo', 'recycle-shop'),
        alt: 'Close-up of Janks, the Gatherbot who trades in human junk: a smiling screen face and a claw arm, behind his recycling stall with Save the Planet signs',
      },
      {
        base: img('quest-for-verdurbo', 'plant-shop'),
        alt: 'SeedOS, the Gatherbot who sells plants, waves in a gardening apron, with flowers growing from his head, in front of his shop under a Go Green sign',
      },
    ],
  },
];

// Finds a project by its slug (used by the case study view)
export const getProject = (slug: string | undefined) => projects.find((p) => p.slug === slug);
