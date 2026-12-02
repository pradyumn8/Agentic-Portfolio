import { tools, PLAN } from './tools.js';
import { profile } from './content.js';

const $ = (s, r = document) => r.querySelector(s);
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export class Agent {
  constructor({ stream, planList, planFoot, status }) {
    this.stream = stream;
    this.planList = planList;
    this.planFoot = planFoot;
    this.status = status;
    this.fast = reduced;
    this.follow = true;
    this.cards = new Map();
    this.waiters = new Set();
    this.running = null;

    // If the visitor scrolls up while the run is going, stop auto-following.
    const stop = () => { if (this.running) this.follow = false; };
    window.addEventListener('wheel', (e) => { if (e.deltaY < 0) stop(); }, { passive: true });
    window.addEventListener('touchmove', stop, { passive: true });
  }

  /* ---------- timing ---------- */
  wait(ms) {
    if (this.fast) return Promise.resolve();
    return new Promise((res) => {
      const t = setTimeout(() => { this.waiters.delete(w); res(); }, ms);
      const w = () => { clearTimeout(t); res(); };
      this.waiters.add(w);
    });
  }
  skip() {
    this.fast = true;
    this.waiters.forEach((w) => w());
    this.waiters.clear();
  }

  setStatus(text, state = 'run') {
    this.status.dataset.state = state;
    $('span', this.status).textContent = text;
  }

  async type(el, text, speed = 14) {
    if (this.fast) { el.textContent = text; return; }
    el.classList.add('typing');
    for (let i = 1; i <= text.length; i++) {
      if (this.fast) { el.textContent = text; break; }
      el.textContent = text.slice(0, i);
      await this.wait(speed);
    }
    el.classList.remove('typing');
  }

  scroll(el, block = 'end') {
    if (!this.follow && this.running) return;
    el.scrollIntoView({ behavior: this.fast ? 'auto' : 'smooth', block });
  }

  /* ---------- stream primitives ---------- */
  add(el) {
    this.stream.appendChild(el);
    return el;
  }
  async log(text, cls = '') {
    const line = this.add(Object.assign(document.createElement('div'), { className: `log ${cls}` }));
    await this.type(line, text, 6);
    return line;
  }
  async say(text, { html } = {}) {
    const msg = this.add(document.createElement('div'));
    msg.className = 'msg agent';
    msg.innerHTML = `<img src="${profile.avatar}" alt="" width="28" height="28" /><div class="bubble"></div>`;
    const bubble = $('.bubble', msg);
    await this.type(bubble, text);
    if (html) bubble.insertAdjacentHTML('beforeend', html);
    this.scroll(msg);
    return msg;
  }
  user(text) {
    const msg = this.add(document.createElement('div'));
    msg.className = 'msg user';
    const b = document.createElement('div');
    b.className = 'bubble';
    b.textContent = text;
    msg.appendChild(b);
    this.scroll(msg);
  }

  /* ---------- plan ---------- */
  renderPlan() {
    this.planList.innerHTML = PLAN.map(
      (name) => `<li data-tool="${name}" data-state="pending"><button type="button"><span class="box" aria-hidden="true"></span><code>${tools[name].call.replace(/\(.*\)/, '()')}</code><span class="sr-state">pending</span></button></li>`,
    ).join('');
    this.planList.addEventListener('click', (e) => {
      const li = e.target.closest('li');
      if (li) this.focusCard(li.dataset.tool);
    });
  }
  planState(name, state) {
    const li = this.planList.querySelector(`[data-tool="${name}"]`);
    if (!li) return;
    li.dataset.state = state;
    li.querySelector('.sr-state').textContent = state;
  }

  /* ---------- tool cards ---------- */
  async runTool(name) {
    const tool = tools[name];
    const t0 = performance.now();
    this.planState(name, 'running');
    this.setStatus(`running ${tool.call.replace(/\(.*\)/, '()')}`);

    const card = this.add(document.createElement('div'));
    card.className = 'card running';
    card.id = tool.id;
    card.innerHTML = `
      <button class="card-head" type="button" aria-expanded="true" aria-controls="${tool.id}-body">
        <span class="chev" aria-hidden="true"></span>
        <span class="fn"><span class="kw">tool</span> ${tool.call}</span>
        <span class="card-status"><i class="spin" aria-hidden="true"></i><span>running</span></span>
      </button>
      <div class="card-body" id="${tool.id}-body">
        <div class="trace"></div>
        <div class="output"></div>
      </div>`;
    this.cards.set(name, card);
    $('.card-head', card).addEventListener('click', () => {
      const open = card.classList.toggle('collapsed');
      $('.card-head', card).setAttribute('aria-expanded', String(!open));
    });
    this.scroll(card, 'start');

    const trace = $('.trace', card);
    for (const line of tool.thinking) {
      const l = trace.appendChild(Object.assign(document.createElement('div'), { className: 'think' }));
      await this.type(l, line, 10);
      await this.wait(180);
    }
    if (tool.json) {
      const pre = trace.appendChild(Object.assign(document.createElement('pre'), { className: 'json' }));
      await this.type(pre, `→ ${tool.json()}`, 4);
      await this.wait(200);
    }

    const out = tool.render();
    out.classList.add('reveal');
    $('.output', card).appendChild(out);
    requestAnimationFrame(() => out.classList.add('in'));

    const ms = Math.max(1, Math.round(performance.now() - t0));
    card.classList.remove('running');
    $('.card-status', card).innerHTML = `<i class="ok" aria-hidden="true">✓</i><span>${tool.result}</span><span class="ms">${this.fast ? '' : `${(ms / 1000).toFixed(1)}s`}</span>`;
    this.planState(name, 'done');
    if (name === 'load_profile') this.startRoles(out);
    await this.wait(350);
    return card;
  }

  focusCard(name) {
    const card = this.cards.get(name);
    if (!card) return false;
    card.classList.remove('collapsed');
    $('.card-head', card).setAttribute('aria-expanded', 'true');
    card.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    card.classList.remove('flash');
    void card.offsetWidth;
    card.classList.add('flash');
    $('.card-head', card).focus({ preventScroll: true });
    return true;
  }

  startRoles(root) {
    const el = root.querySelector('.role-type');
    if (!el || reduced) return;
    let i = 0;
    const roles = profile.roles;
    const cycle = async () => {
      i = (i + 1) % roles.length;
      const word = roles[i];
      for (let n = el.textContent.length; n >= 0; n--) { el.textContent = el.textContent.slice(0, n); await sleep(28); }
      for (let n = 1; n <= word.length; n++) { el.textContent = word.slice(0, n); await sleep(55); }
      setTimeout(cycle, 2200);
    };
    setTimeout(cycle, 2200);
  }

  /* ---------- the run ---------- */
  run() {
    this.running = (async () => {
      this.renderPlan();
      this.setStatus('booting', 'boot');
      const boot = this.add(Object.assign(document.createElement('div'), { className: 'boot' }));
      const bootLines = [
        '$ agent start --profile pradyumna',
        '✓ runtime ready · 5 tools registered',
        '✓ content loaded from content.js',
      ];
      for (const l of bootLines) {
        const line = boot.appendChild(Object.assign(document.createElement('div'), { className: 'log' }));
        await this.type(line, l, 8);
        await this.wait(120);
      }

      await this.say(`Hi, I’m ${profile.short}’s agent. I’ll build his portfolio for you. Here’s the plan:`);
      this.setStatus('planning', 'plan');
      this.planFoot.textContent = `0 / ${PLAN.length} steps`;
      document.body.classList.add('has-plan');
      await this.wait(500);

      let done = 0;
      for (const name of PLAN) {
        await this.runTool(name);
        this.planFoot.textContent = `${++done} / ${PLAN.length} steps`;
      }

      this.setStatus('ready', 'done');
      await this.say('Portfolio ready. Ask me anything about Pradyumna, or tap a suggestion below.');
      this.running = null;
      this.follow = true;
      document.body.classList.add('run-done');
    })();
    return this.running;
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
