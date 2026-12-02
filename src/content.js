// Single source of truth for the portfolio content.
// Source: Pradyumna_Resume.pdf (newest), plus earlier projects from the 3D portfolio.

export const profile = {
  name: 'Pradyumna Vishwakarma',
  short: 'Pradyumna',
  roles: ['Web Developer', 'Frontend Developer', 'React Developer', 'Webflow Developer'],
  bio: 'Web developer building fast, responsive web applications with React, Tailwind CSS, Webflow and Node.js. I care about clean code, performance and interfaces that feel effortless.',
  location: 'Mumbai, Maharashtra',
  current: 'Web Developer at EBR',
  avatar: '/avatar.webp',
  portrait: '/portrait.webp',
};

export const about = [
  'I’m a <strong>web developer</strong> based in Mumbai, currently building production web apps at <strong>EBR</strong>. I hold a Master’s in Computer Applications from IGNOU and a BCA from the University of Allahabad.',
  'My work spans <strong>React</strong> and <strong>Tailwind CSS</strong> frontends, <strong>Node.js / Express</strong> APIs backed by <strong>MongoDB</strong>, and custom <strong>Webflow</strong> builds with CMS collections, API integrations and custom JavaScript.',
  'Away from the keyboard I play chess for strategic thinking and listen to audiobooks to keep learning.',
];

export const skills = [
  { name: 'HTML', group: 'Frontend', color: '#e34f26' },
  { name: 'CSS', group: 'Frontend', color: '#2965f1' },
  { name: 'JavaScript', group: 'Frontend', color: '#f7df1e' },
  { name: 'React.js', group: 'Frontend', color: '#61dafb' },
  { name: 'Tailwind CSS', group: 'Frontend', color: '#38bdf8' },
  { name: 'Webflow', group: 'Frontend', color: '#4353ff' },
  { name: 'Node.js', group: 'Backend', color: '#5fa04e' },
  { name: 'Express', group: 'Backend', color: '#cfcfcf' },
  { name: 'REST APIs', group: 'Backend', color: '#ff6c37' },
  { name: 'MySQL', group: 'Databases', color: '#4479a1' },
  { name: 'MongoDB', group: 'Databases', color: '#47a248' },
  { name: 'Git & GitHub', group: 'Tools', color: '#f05032' },
];

export const projects = [
  {
    title: 'Aertrip Holidays',
    kind: 'Client work',
    description: 'Frontend features across multiple travel sections of a holiday booking platform, with responsive components for itineraries and package management.',
    tech: ['React', 'JavaScript', 'CSS'],
    live: 'https://holidays.aertrip.com/',
  },
  {
    title: 'Mintverse Travel',
    kind: 'Client work',
    description: 'Webflow platform integrated with several third-party REST APIs for dynamic data, with custom JavaScript and optimised asset delivery.',
    tech: ['Webflow', 'REST APIs', 'JavaScript'],
    live: 'https://mintversetravel.com/',
  },
  {
    title: 'YFDC',
    kind: 'Client work',
    description: 'Custom responsive Webflow website with fluid animations and structured CMS collections for easy content updates.',
    tech: ['Webflow', 'CMS', 'Interactions'],
    live: 'https://www.yfdc.ca/',
  },
  {
    title: 'Imagify',
    kind: 'Personal',
    description: 'AI image generation tool that turns text prompts into visuals.',
    tech: ['React', 'AI API', 'Node.js'],
    live: 'https://imagify-1.onrender.com/',
  },
  {
    title: 'Prescripto',
    kind: 'Personal',
    description: 'Healthcare platform for doctor appointments, patient management and prescriptions.',
    tech: ['React', 'MongoDB', 'Node.js'],
    live: 'https://prescrriptoo.netlify.app/',
  },
  {
    title: 'StudyBridge LMS',
    kind: 'Personal',
    description: 'Learning management system with course management, student dashboards and progress tracking.',
    tech: ['React', 'CSS', 'JavaScript'],
    code: 'https://github.com/pradyumn8/Learning-Management-System.git',
  },
  {
    title: 'E-Commerce Store',
    kind: 'Personal',
    description: 'Online store with product listings, cart, checkout and payment integration.',
    tech: ['React', 'MongoDB', 'Express'],
    code: 'https://github.com/pradyumn8/E-commerce.git',
  },
  {
    title: 'VidTube',
    kind: 'Personal',
    description: 'Video platform with streaming, search and a responsive UI, powered by a public video API.',
    tech: ['React', 'API', 'CSS'],
    live: 'https://vvidtube.netlify.app/',
  },
  {
    title: 'Real Estate Platform',
    kind: 'Personal',
    description: 'Property listings with search filters, property details and responsive design.',
    tech: ['React', 'CSS', 'JavaScript'],
    live: 'https://estatedev.netlify.app/',
  },
  {
    title: 'Pokedex',
    kind: 'Personal',
    description: 'Searchable Pokémon database with stats, abilities and types fetched live from an external API.',
    tech: ['JavaScript', 'API', 'CSS'],
    live: 'https://pokeddexx.netlify.app/',
  },
];

export const journey = [
  {
    period: 'Jul 2025 – Present',
    title: 'Web Developer',
    where: 'EBR, Mumbai',
    type: 'work',
    points: [
      'Builds scalable web applications with React.js and Tailwind CSS, improving rendering speed.',
      'Engineers REST APIs with Node.js and Express on MongoDB, with tuned queries and indexing.',
      'Leads frontend feature releases in Agile sprints, with code reviews and Git workflows.',
    ],
  },
  {
    period: 'Mar 2023 – Sep 2023',
    title: 'Junior Web Developer',
    where: 'Aspirent Solutions, Mumbai',
    type: 'work',
    points: [
      'Built dynamic, fully responsive web apps with React.js and Tailwind CSS.',
      'Integrated REST APIs on Node.js and managed data in MongoDB.',
      'Fixed frontend bugs with Chrome DevTools, improving UI responsiveness by 25%.',
    ],
  },
  { period: '2022 – 2024', title: 'Master of Computer Applications', where: 'IGNOU', type: 'education' },
  { period: '2019 – 2022', title: 'Bachelor of Computer Applications', where: 'University of Allahabad', type: 'education' },
];

export const achievements = ['5-star MySQL proficiency on HackerRank'];

export const contact = {
  email: 'pradyumnv8@gmail.com',
  phone: '+91 63893 19125',
  phoneHref: 'tel:+916389319125',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pradyumna-web-developer/' },
    { label: 'GitHub', href: 'https://github.com/pradyumn8' },
    { label: 'HackerRank', href: 'https://www.hackerrank.com/profile/pradyumnv8' },
    { label: '3D portfolio', href: 'https://pradyumna-portfollio-3js.netlify.app/' },
  ],
  resume: '/resume.pdf',
};

export const stats = [
  { value: `${projects.length}`, label: 'Projects shipped' },
  { value: '2+', label: 'Years of experience' },
  { value: 'MCA', label: 'Degree' },
];
