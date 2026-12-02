import { profile, about, skills, projects, journey, achievements, contact, stats } from './content.js';

const h = (html) => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
};
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const ext = 'target="_blank" rel="noopener"';

/**
 * Each tool: id (section anchor), call (signature shown), label (plan text),
 * thinking (lines streamed before running), result (short summary), render() → element.
 */
export const tools = {
  load_profile: {
    id: 'about',
    call: 'load_profile()',
    label: 'Load profile',
    thinking: ['Reading profile…', `Found: ${profile.name}, ${profile.location}`],
    result: `1 profile · ${about.length} paragraphs`,
    render() {
      return h(`
        <section class="sec hero" aria-labelledby="h-about">
          <div class="hero-text">
            <p class="eyebrow">${esc(profile.current)} · ${esc(profile.location)}</p>
            <h1 id="h-about">Hi, I’m ${esc(profile.short)}.<br /><span class="grad">I build for the web.</span></h1>
            <p class="roles" aria-label="Roles: ${esc(profile.roles.join(', '))}"><span class="role-type" aria-hidden="true">${esc(profile.roles[0])}</span><span class="caret" aria-hidden="true"></span></p>
            <p class="lede">${esc(profile.bio)}</p>
            ${about.map((p) => `<p>${p}</p>`).join('')}
            <dl class="stats">${stats.map((s) => `<div><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`).join('')}</dl>
            <div class="cta-row">
              <a class="btn primary" href="#contact" data-run="open_contact_channel">Get in touch</a>
              <a class="btn ghost" href="${contact.resume}" ${ext}>Resume (PDF)</a>
            </div>
          </div>
          <figure class="hero-photo">
            <img src="${profile.portrait}" alt="Pradyumna standing by the seafront in Mumbai" width="600" height="800" />
          </figure>
        </section>`);
    },
  },

  list_skills: {
    id: 'skills',
    call: 'list_skills()',
    label: 'List skills',
    thinking: ['Querying stack…', `${skills.length} skills across ${new Set(skills.map((s) => s.group)).size} groups`],
    result: `${skills.length} skills`,
    json: () => JSON.stringify(skills.slice(0, 3).map(({ name, group }) => ({ name, group })), null, 1).replace(/\n\s*/g, ' ').replace(/\]$/, `, … +${skills.length - 3} ]`),
    render() {
      const groups = [...new Set(skills.map((s) => s.group))];
      return h(`
        <section class="sec" aria-labelledby="h-skills">
          <h2 id="h-skills">Skills</h2>
          <div class="skill-groups">
            ${groups
              .map(
                (g) => `<div class="skill-group"><h3>${esc(g)}</h3><ul class="chips-list">${skills
                  .filter((s) => s.group === g)
                  .map((s) => `<li class="skill" style="--c:${s.color}"><i></i>${esc(s.name)}</li>`)
                  .join('')}</ul></div>`,
              )
              .join('')}
          </div>
          <p class="note">★ ${esc(achievements[0])}</p>
        </section>`);
    },
  },

  fetch_projects: {
    id: 'projects',
    call: 'fetch_projects({ limit: 10 })',
    label: 'Fetch projects',
    thinking: ['Fetching repositories and client work…', `${projects.filter((p) => p.kind === 'Client work').length} client builds, ${projects.filter((p) => p.kind !== 'Client work').length} personal projects`],
    result: `${projects.length} projects`,
    render() {
      return h(`
        <section class="sec" aria-labelledby="h-projects">
          <h2 id="h-projects">Projects</h2>
          <div class="proj-grid">
            ${projects
              .map((p, i) => {
                const host = p.live ? new URL(p.live).hostname.replace(/^www\./, '') : 'github.com';
                return `<article class="proj ${p.kind === 'Client work' ? 'client' : ''}">
                  <div class="proj-head"><span class="proj-idx">${String(i + 1).padStart(2, '0')}</span><span class="tag kind">${esc(p.kind)}</span></div>
                  <h3>${esc(p.title)}</h3>
                  <p>${esc(p.description)}</p>
                  <ul class="tech">${p.tech.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
                  <div class="proj-links">
                    ${p.live ? `<a href="${p.live}" ${ext}>Live ↗<span class="host">${esc(host)}</span></a>` : ''}
                    ${p.code ? `<a href="${p.code}" ${ext}>Code ↗</a>` : ''}
                  </div>
                </article>`;
              })
              .join('')}
          </div>
        </section>`);
    },
  },

  build_timeline: {
    id: 'journey',
    call: 'build_timeline()',
    label: 'Build timeline',
    thinking: ['Sorting experience and education…', `${journey.filter((j) => j.type === 'work').length} roles, ${journey.filter((j) => j.type === 'education').length} degrees`],
    result: `${journey.length} entries`,
    render() {
      return h(`
        <section class="sec" aria-labelledby="h-journey">
          <h2 id="h-journey">Experience &amp; education</h2>
          <ol class="timeline">
            ${journey
              .map(
                (j) => `<li class="tl ${j.type}">
                  <div class="tl-meta"><span class="tl-period">${esc(j.period)}</span><span class="tag">${j.type === 'work' ? 'Work' : 'Education'}</span></div>
                  <h3>${esc(j.title)}</h3>
                  <p class="tl-where">${esc(j.where)}</p>
                  ${j.points ? `<ul>${j.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>` : ''}
                </li>`,
              )
              .join('')}
          </ol>
        </section>`);
    },
  },

  open_contact_channel: {
    id: 'contact',
    call: 'open_contact_channel()',
    label: 'Open contact channel',
    thinking: ['Opening channels…', 'Email, phone, resume and profiles ready'],
    result: `${contact.links.length + 3} channels open`,
    render() {
      return h(`
        <section class="sec contact" aria-labelledby="h-contact">
          <h2 id="h-contact">Let’s work together</h2>
          <p class="lede">Email is the fastest way to reach Pradyumna. Phone, resume and profiles are below.</p>
          <div class="contact-grid">
            <a class="contact-card" href="mailto:${contact.email}"><span>Email</span><strong>${esc(contact.email)}</strong></a>
            <a class="contact-card" href="${contact.phoneHref}"><span>Phone</span><strong>${esc(contact.phone)}</strong></a>
            <a class="contact-card" href="${contact.resume}" ${ext}><span>Resume</span><strong>Download PDF ↓</strong></a>
          </div>
          <ul class="link-row">${contact.links.map((l) => `<li><a href="${l.href}" ${ext}>${esc(l.label)} ↗</a></li>`).join('')}</ul>
          <button class="btn ghost copy" type="button" data-copy="${contact.email}">Copy email</button>
        </section>`);
    },
  },
};

export const PLAN = ['load_profile', 'list_skills', 'fetch_projects', 'build_timeline', 'open_contact_channel'];
