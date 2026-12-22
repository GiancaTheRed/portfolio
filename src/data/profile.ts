// =====================================================================
// PROFILE DATA: contacts, skills, experience, education.
// All the texts about me live here, separate from the components:
// fixing a text does not require touching the interface code.
// =====================================================================

export const profile = {
  name: 'Giancarlo Avalle',
  // Positioning (what I do) and the line below it (who I am)
  title: 'Frontend Engineer · Creative Technologist',
  tagline: 'I build interfaces, and the worlds and stories behind them.',
  // Base64, decoded in src/email.ts: in plain text spam bots would collect it
  emailEncoded: 'Z2lhbmNhLmF2YWxsZUBnbWFpbC5jb20=',
  linkedin: 'https://www.linkedin.com/in/giancarlo-a-290951183/',
  github: 'https://github.com/GiancaTheRed',
  location: 'Based in Italy, willing to relocate',
};

// "About" text: background, current focus, direction
export const about: string[] = [
  'I studied Cinema and Media Engineering, and since then I have worked where code meets images. At Engineered Arts I wrote software and made media for humanoid robots. At Sisal I joined the Innovation Lab as a Software Developer and grew into AR and VR innovation, where I explored new technologies and turned the promising ones into products. There I shipped a VR game to the Meta Quest Store and a virtual museum built on the company archive.',
  'Today I focus on the frontend: React, TypeScript, data visualization and 3D on the web. I like the moment a design becomes something people can use, and I still pick up a camera when I can.',
  "What I enjoy most is telling stories. I wrote the world and characters of Quest for Verdurbo, I designed a VR escape room around the player's curiosity, and I direct short films. I am looking for work where code and storytelling meet.",
];

// Skills grouped by area (plain lists, no numeric ratings)
export const skills: { group: string; items: string[] }[] = [
  {
    group: 'Frontend',
    items: ['React', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'three.js', 'd3.js', 'Webpack', 'Storybook', 'REST APIs', 'Chrome extensions', 'WordPress'],
  },
  {
    group: 'XR & 3D',
    items: ['Godot', 'Roblox Studio', 'Meta Quest', 'Apple Vision Pro', 'Blender', 'Photogrammetry', '3D printing', 'Unity and Unreal (prototyping)'],
  },
  {
    group: 'Design & process',
    items: ['Figma', 'Git', 'Jira', 'Scrum / Agile', 'AI-assisted development (Claude Code)'],
  },
  {
    group: 'Languages',
    items: ['Italian (native)', 'English: C1, professional working proficiency'],
  },
];

// Other professional work, shown in the Developer section
export type WorkItem = { text: string; detail?: string; link?: { label: string; href: string } };

export const otherWork: WorkItem[] = [
  {
    text: 'DILETTA, winning project of All Innovators (1st of 50 ideas)',
    detail:
      'All Innovators is the first edition of the Flutter SEA intrapreneurship programme. DILETTA reimagines how marketing teams plan, create and manage content, with the support of AI. Our team took part in workshops with entrepreneurs and business leaders in New York, thanks to I³/NYC (Italian Innovators Initiative) and Fondazione Giacomo Brodolini.',
    link: {
      label: 'Read the post on LinkedIn',
      href: 'https://www.linkedin.com/posts/all-innovator-2026-ugcPost-7539344036843732992-itaU/',
    },
  },
  { text: 'React and d3.js data visualization dashboards' },
  { text: 'React + three.js web app combining a 3D model and an AI chatbot' },
  { text: 'Chrome extension that speeds up everyday actions on internal company systems' },
  { text: 'Solo AI-assisted development of a VR app for Meta Quest 3' },
];

// Work experience, most recent first. Several roles in the same company show how the career evolved there.
export type Role = { title: string; start: string; end: string };
export const experience: { company: string; team?: string; place: string; roles: Role[] }[] = [
  {
    company: 'Sisal / Flutter SEA',
    team: 'Innovation Lab',
    place: 'Turin / Milan, Italy',
    roles: [
      { title: 'AR & VR Innovation Senior Specialist', start: 'Jul 2025', end: 'present' },
      { title: 'AR & VR Innovation Specialist', start: 'Oct 2024', end: 'Jul 2025' },
      { title: 'Software Developer', start: 'Feb 2022', end: 'Oct 2024' },
    ],
  },
  {
    company: 'MCA Engineering',
    place: 'Turin, Italy',
    roles: [{ title: 'Junior Software Developer', start: 'May 2020', end: 'Feb 2022' }],
  },
  {
    company: 'Engineered Arts Ltd.',
    place: 'Falmouth, UK',
    roles: [{ title: 'Junior Developer & Media Creator', start: 'Aug 2019', end: 'Feb 2020' }],
  },
];

export const education: { degree: string; school: string }[] = [
  {
    degree: 'MSc in Cinema and Media Engineering (Computer Engineering degree class, LM-32)',
    school: 'Politecnico di Torino',
  },
  {
    degree: 'BSc in Cinema and Media Engineering (Information Engineering degree class, L-8)',
    school: 'Politecnico di Torino',
  },
];

// Scientific publications
export type Publication = { title: string; authors: string[]; venue: string; summary: string; contribution: string; href: string };
export const publications: Publication[] = [
  {
    title: 'An Augmented Reality System to Support Fault Visualization in Industrial Robotic Tasks',
    authors: ['G. Avalle', 'F. De Pace', 'C. Fornaro', 'F. Manuri', 'A. Sanna'],
    venue: 'IEEE Access, vol. 7, 2019',
    summary: 'An adaptive AR system that shows faults of industrial robots on a Microsoft HoloLens, tested with 34 participants.',
    contribution:
      '3D modelling and development of the HoloLens app in Unity, in collaboration with a researcher who developed the computer vision part.',
    href: 'https://ieeexplore.ieee.org/abstract/document/8832130',
  },
];

// Public profiles, shown as logos in the Contact section and in the footer
export type SocialName = 'LinkedIn' | 'GitHub' | 'Instagram' | 'Letterboxd';
export const socials: { name: SocialName; href: string }[] = [
  { name: 'LinkedIn', href: profile.linkedin },
  { name: 'GitHub', href: profile.github },
  { name: 'Instagram', href: 'https://www.instagram.com/avallegiancarlo/' },
  { name: 'Letterboxd', href: 'https://letterboxd.com/redgianca/' },
];
