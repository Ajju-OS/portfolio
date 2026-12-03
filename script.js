/* Ajar Tripathi portfolio: vanilla JS. Each block is independent. */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } },
                  set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };

  /* Loader */
  addEventListener('load', () => setTimeout(() => $('#loader').classList.add('done'), reduced ? 0 : 600));
  $('#yr').textContent = new Date().getFullYear();

  /* Typing effect for roles */
  const roles = ['for GadgetsNow, Times Auto and TOI Homes', 'in Google AI Mode and AI Overviews', 'for news and Google Discover', 'for YouTube channels'];
  const typed = $('#typed');
  let ri = 0, ci = 0, del = false;
  (function tick() {
    if (reduced) { typed.textContent = roles[0]; return; }
    const w = roles[ri];
    ci += del ? -1 : 1;
    typed.textContent = w.slice(0, ci);
    let d = del ? 25 : 55;
    if (!del && ci === w.length) { d = 1600; del = true; }
    else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; d = 300; }
    setTimeout(tick, d);
  })();

  /* AI answer card types a summary drawn from the resume */
  const ai = 'Ajar Tripathi is an SEO and AEO specialist at Times Internet who works on organic search and AI search visibility, with earlier roles at Network18 and India Today Group.';
  const aiEl = $('#aiText');
  if (reduced) aiEl.textContent = ai;
  else { let i = 0; setTimeout(function t() { aiEl.textContent = ai.slice(0, ++i); if (i < ai.length) setTimeout(t, 22); }, 900); }

  /* Theme toggle (remembers choice) */
  const root = document.documentElement;
  const saved = store.get('theme');
  if (saved) root.dataset.theme = saved;
  $('#theme').onclick = () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    store.set('theme', root.dataset.theme);
  };

  /* Recruiter view: plain layout with every role expanded */
  const rb = $('#recruiter');
  rb.onclick = () => {
    const on = document.body.classList.toggle('plain');
    rb.setAttribute('aria-pressed', on);
  };

  /* Mobile menu */
  const menu = $('#menu'), burger = $('#burger');
  burger.onclick = () => burger.setAttribute('aria-expanded', menu.classList.toggle('open'));
  $$('#menu a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); }));

  /* Active section highlight + reveal on scroll */
  const links = $$('#menu a');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section').forEach(s => spy.observe(s));

  const countUp = el => {
    const n = +el.dataset.n; let v = 0;
    const step = () => { v += Math.max(1, n / 30); el.textContent = Math.min(n, Math.round(v)); if (v < n) requestAnimationFrame(step); };
    reduced ? el.textContent = n : step();
  };
  const rev = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    $$('[data-n]', e.target).forEach(countUp);
    rev.unobserve(e.target);
  }), { threshold: .12 });
  $$('.reveal').forEach(r => rev.observe(r));

  /* Expandable experience cards (one open at a time) */
  $$('.job > button').forEach(b => b.addEventListener('click', () => {
    const job = b.parentElement, open = !job.classList.contains('open');
    $$('#timeline .job.open').forEach(j => { j.classList.remove('open'); $('button', j).setAttribute('aria-expanded', false); });
    job.classList.toggle('open', open);
    b.setAttribute('aria-expanded', open);
  }));
  $('#timeline .job button').click(); // first role open by default

  /* Work filter */
  $$('.filters .chip').forEach(c => c.addEventListener('click', () => {
    $$('.filters .chip').forEach(x => x.classList.toggle('on', x === c));
    $$('.proj').forEach(p => p.classList.toggle('hide', c.dataset.f !== 'all' && p.dataset.cat !== c.dataset.f));
  }));

  /* Project modal */
  const dlg = $('#modal');
  $$('.proj').forEach(p => p.addEventListener('click', () => {
    $('#mT').textContent = p.dataset.t; $('#mD').textContent = p.dataset.d;
    $('#mO').textContent = p.dataset.o; $('#mR').textContent = p.dataset.r;
    dlg.showModal();
  }));
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

  /* Back to top */
  const top = $('#top');
  addEventListener('scroll', () => top.classList.toggle('show', scrollY > 600), { passive: true });
  top.onclick = () => scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });

  /* Custom cursor (desktop only) */
  const cur = $('.cursor');
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    addEventListener('mousemove', e => { cur.style.left = e.clientX + 'px'; cur.style.top = e.clientY + 'px'; });
    $$('a,button').forEach(el => { el.addEventListener('mouseenter', () => cur.classList.add('big')); el.addEventListener('mouseleave', () => cur.classList.remove('big')); });
  }

  /* Background: slow drifting "query" dots, pauses when tab hidden */
  const cv = $('#bg'), cx = cv.getContext('2d');
  let W, H, dots = [];
  const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; dots = Array.from({ length: Math.min(40, W / 30 | 0) }, () => ({ x: Math.random() * W, y: Math.random() * H, v: .1 + Math.random() * .25, r: 1 + Math.random() * 1.5 })); };
  size(); addEventListener('resize', size);
  (function draw() {
    cx.clearRect(0, 0, W, H);
    cx.fillStyle = getComputedStyle(root).getPropertyValue('--signal');
    dots.forEach(d => { d.y -= d.v; if (d.y < -5) { d.y = H + 5; d.x = Math.random() * W; } cx.beginPath(); cx.arc(d.x, d.y, d.r, 0, 6.3); cx.fill(); });
    if (!reduced) requestAnimationFrame(draw);
  })();
})();
