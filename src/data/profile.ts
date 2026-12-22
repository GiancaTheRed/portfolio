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

// Work experience.
// previousRole: earlier title in the same company, shown below the current one.
export const experience: { role: string; previousRole?: string; company: string; team?: string; place: string }[] = [
  {
    role: 'AR & VR Innovation Senior Specialist',
    previousRole: 'Software Developer',
    company: 'Sisal / Flutter SEA',
    team: 'Innovation Lab',
    place: 'Turin / Milan, Italy',
  },
  { role: 'Junior Software Developer', company: 'MCA Engineering', place: 'Turin, Italy' },
  { role: 'Junior Developer & Media Creator', company: 'Engineered Arts Ltd.', place: 'Falmouth, UK' },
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
