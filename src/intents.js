import { profile, contact, skills, projects } from './content.js';

// Ordered: first match wins. Each intent either runs a tool, replies, or both.
const INTENTS = [
  { words: ['resume', 'cv', 'download'], tool: 'download_resume', reply: 'Opening the resume (PDF) in a new tab.' },
  { words: ['contact', 'email', 'mail', 'hire', 'phone', 'call', 'reach', 'touch', 'linkedin'], tool: 'open_contact_channel', reply: `You can email him at ${contact.email} or call ${contact.phone}.` },
  { words: ['project', 'work', 'portfolio', 'built', 'build', 'app', 'site', 'client', 'demo'], tool: 'fetch_projects', reply: `Here are ${projects.length} projects: client builds first, then personal ones.` },
  { words: ['skill', 'stack', 'tech', 'react', 'webflow', 'node', 'mongo', 'sql', 'tailwind', 'javascript', 'know'], tool: 'list_skills', reply: `${skills.length} skills, from React and Tailwind to Node.js and MongoDB.` },
  { words: ['experience', 'education', 'journey', 'job', 'career', 'ebr', 'aspirent', 'degree', 'mca', 'college', 'study'], tool: 'build_timeline', reply: `He’s currently ${profile.current}. Full timeline below.` },
  { words: ['about', 'who', 'yourself', 'profile', 'intro', 'bio'], tool: 'load_profile', reply: `${profile.name}, a web developer in ${profile.location}.` },
  { words: ['where', 'location', 'based', 'live', 'mumbai'], reply: `He’s based in ${profile.location}, India.` },
  { words: ['hello', 'hi', 'hey', 'yo', 'namaste'], reply: 'Hi! Ask me about projects, skills, experience or how to contact him.' },
  { words: ['help', 'command', 'what can'], reply: 'Try: “projects”, “skills”, “experience”, “contact” or “resume”.' },
  { words: ['3d', 'classic', 'old'], tool: 'open_3d', reply: 'Opening the 3D version of the portfolio.' },
];

export function matchIntent(input) {
  const text = input.toLowerCase();
  const tokens = text.split(/[^a-z0-9]+/).filter(Boolean);
  for (const intent of INTENTS) {
    const hit = intent.words.some((w) => (w.includes(' ') ? text.includes(w) : tokens.some((t) => t === w || (w.length > 3 && t.startsWith(w)))));
    if (hit) return intent;
  }
  return { reply: 'I can’t answer that one yet. I only know what’s in this portfolio. Try one of these:', fallback: true };
}

export const CHIPS = [
  { label: 'Projects', q: 'projects' },
  { label: 'Skills', q: 'skills' },
  { label: 'Experience', q: 'experience' },
  { label: 'Contact', q: 'contact' },
  { label: 'Resume', q: 'resume' },
];
