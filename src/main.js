import './style.css';
import { Agent } from './agent.js';
import { matchIntent, CHIPS } from './intents.js';
import { contact } from './content.js';

const $ = (s) => document.querySelector(s);

const agent = new Agent({
  stream: $('#stream'),
  planList: $('#plan-list'),
  planFoot: $('#plan-foot'),
  status: $('#status'),
});

/* ---------- chips ---------- */
const chipsEl = $('#chips');
const chipHtml = (list) => list.map((c) => `<button type="button" class="chip" data-q="${c.q}">${c.label}</button>`).join('');
chipsEl.innerHTML = chipHtml(CHIPS);

/* ---------- commands ---------- */
async function handle(q) {
  q = q.trim();
  if (!q) return;
  agent.user(q);

  // A command during the build finishes the build instantly first.
  if (agent.running) {
    agent.skip();
    await agent.running;
  }

  const intent = matchIntent(q);
  await agent.say(intent.reply, intent.fallback ? { html: `<div class="inline-chips">${chipHtml(CHIPS)}</div>` } : {});

  if (intent.tool === 'download_resume') window.open(contact.resume, '_blank', 'noopener');
  else if (intent.tool === 'open_3d') window.open(contact.links.find((l) => l.label === '3D portfolio').href, '_blank', 'noopener');
  else if (intent.tool) setTimeout(() => agent.focusCard(intent.tool), 250);
}

$('#cmdbar').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = $('#cmd');
  handle(input.value);
  input.value = '';
});

document.addEventListener('click', async (e) => {
  const chip = e.target.closest('.chip');
  if (chip) return handle(chip.dataset.q);

  const run = e.target.closest('[data-run]');
  if (run) {
    e.preventDefault();
    if (agent.running) { agent.skip(); await agent.running; }
    return agent.focusCard(run.dataset.run);
  }

  const copy = e.target.closest('[data-copy]');
  if (copy) {
    try {
      await navigator.clipboard.writeText(copy.dataset.copy);
      copy.textContent = 'Copied ✓';
    } catch {
      copy.textContent = copy.dataset.copy;
    }
    setTimeout(() => (copy.textContent = 'Copy email'), 2000);
  }
});

/* ---------- skip ---------- */
const skipBtn = $('#skip');
skipBtn.addEventListener('click', async () => {
  agent.skip();
  skipBtn.disabled = true;
  await agent.running;
  window.scrollTo({ top: 0 });
});

// "/" focuses the command bar.
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
    e.preventDefault();
    $('#cmd').focus();
  }
});

// Deep links (#projects etc.) build instantly and jump to the section.
const deep = { '#about': 'load_profile', '#skills': 'list_skills', '#projects': 'fetch_projects', '#journey': 'build_timeline', '#contact': 'open_contact_channel' }[location.hash];
if (deep) agent.skip();

agent.run().then(() => {
  skipBtn.disabled = true;
  if (deep) agent.focusCard(deep);
  else if (!matchMedia('(pointer: coarse)').matches) $('#cmd').focus({ preventScroll: true });
});
