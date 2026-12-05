/* Calicut Sky Tech — shared site script */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WA = '919961510000';

  /* missing photos fall back to the mesh pattern */
  $$('.ph img').forEach(img => {
    const fail = () => img.closest('.ph').classList.add('gone');
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) fail();
    img.addEventListener('error', fail);
  });

  /* hero video: 4K on large / high-density screens, 1080p elsewhere */
  const hv = $('#heroVid');
  if (hv) {
    if (reduce) { hv.removeAttribute('autoplay'); hv.pause(); }
    else {
      const px = Math.max(screen.width, screen.height) * (devicePixelRatio || 1);
      const saver = navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || ''));
      if (px >= 2560 && !saver) { hv.src = hv.dataset.uhd; hv.load(); }
      const p = hv.play(); if (p) p.catch(() => {});
    }
  }

  /* mobile nav */
  const nav = $('#nav'), burger = $('#burger');
  if (nav && burger) {
    burger.addEventListener('click', () => { const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
    nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });
  }

  /* reveal on scroll */
  const revealObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(el => revealObs.observe(el));

  /* statement: words light up as you scroll */
  $$('.stmt .words').forEach(p => {
    p.innerHTML = p.textContent.split(' ').map(w => `<span class="w">${esc(w)}</span>`).join(' ');
  });
  const words = $$('.stmt .w');
  const steps = $$('.step');
  const onScroll = () => {
    const vh = innerHeight;
    words.forEach(w => w.classList.toggle('lit', w.getBoundingClientRect().top < vh * 0.62));
    steps.forEach(s => s.classList.toggle('on', s.getBoundingClientRect().top < vh * 0.55));
  };
  let tick = false;
  if (words.length || steps.length) {
    const req = () => { if (tick) return; tick = true; requestAnimationFrame(() => { onScroll(); tick = false; }); };
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); onScroll();
  }

  /* hero card rotation (home) */
  const hcImg = $('#hcImg');
  if (hcImg && !reduce) {
    const hc = [
      ['window', 'Skilled Installation', 'Made-to-measure frames fitted cleanly to every opening.'],
      ['door', 'HDPE & Steel Mesh', 'Washable, detachable, rustproof options for every room.'],
      ['pergola', 'Free Site Estimate', 'We measure, advise and quote at no cost to you.']
    ];
    let hi = 0;
    setInterval(() => {
      hi = (hi + 1) % hc.length; const [im, t, p] = hc[hi];
      hcImg.closest('.ph').classList.remove('gone'); hcImg.src = `images/${im}.jpg`;
      $('#hcT').textContent = t; $('#hcP').textContent = p;
      $$('#hcD i').forEach((d, j) => d.classList.toggle('on', j === hi));
    }, 4200);
  }

  /* work slider (home) */
  const track = $('#track');
  if (track) {
    const slides = $$('.slide', track);
    const bars = $$('#bars button');
    let cur = 0;
    const show = i => {
      cur = i; const s = slides[i];
      $('#fT').textContent = s.dataset.t; $('#fS').textContent = s.dataset.s; $('#fD').textContent = s.dataset.d;
      $('#count').textContent = `0${i + 1} / 0${slides.length}`;
      bars.forEach((b, j) => b.classList.toggle('on', j === i));
    };
    const go = i => { i = (i + slides.length) % slides.length; track.scrollTo({ left: track.clientWidth * i, behavior: 'smooth' }); show(i); };
    $('#prev').addEventListener('click', () => go(cur - 1));
    $('#next').addEventListener('click', () => go(cur + 1));
    bars.forEach((b, i) => b.addEventListener('click', () => go(i)));
    track.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
    });
    let st;
    track.addEventListener('scroll', () => { clearTimeout(st); st = setTimeout(() => { const i = Math.round(track.scrollLeft / track.clientWidth); if (i !== cur) show(i); }, 80); });
    show(0);
  }

  /* promise quotes */
  const qs = $$('.q'), qd = $$('#qd i');
  if (qs.length) {
    let qi = 0;
    const showQ = i => { qi = i; qs.forEach((q, j) => q.classList.toggle('on', j === i)); qd.forEach((d, j) => d.classList.toggle('on', j === i)); };
    qd.forEach((d, i) => {
      d.addEventListener('click', () => showQ(i));
      d.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showQ(i); } });
    });
    if (!reduce) setInterval(() => showQ((qi + 1) % qs.length), 6500);
  }

  /* estimate forms -> WhatsApp message */
  $$('form.wa-form').forEach(form => {
    const ok = $('.ok', form), err = $('.err', form), link = $('.ok a', form);
    form.addEventListener('submit', e => {
      e.preventDefault();
      const fields = $$('[name]', form);
      const missing = fields.filter(f => f.required && !f.value.trim());
      if (missing.length) { err.classList.add('show'); ok.classList.remove('show'); missing[0].focus(); return; }
      err.classList.remove('show');
      const lines = [form.dataset.intro || 'Hi Calicut Sky Tech, I would like a free site estimate.'];
      fields.forEach(f => { const v = f.value.trim(); if (v) lines.push(`${f.dataset.label || f.name}: ${v}`); });
      link.href = `https://wa.me/${WA}?text=` + encodeURIComponent(lines.join('\n'));
      ok.classList.add('show');
    });
  });

  /* gallery filter + lightbox */
  const gal = $('#gal');
  if (gal) {
    const figs = $$('figure', gal);
    $$('.filters button').forEach(b => b.addEventListener('click', () => {
      $$('.filters button').forEach(x => x.classList.toggle('on', x === b));
      const f = b.dataset.f;
      figs.forEach(fg => fg.classList.toggle('hide', f !== 'all' && fg.dataset.c !== f));
    }));
    const lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
    let li = 0;
    const visible = () => figs.filter(f => !f.classList.contains('hide'));
    const open = i => {
      const v = visible(); li = (i + v.length) % v.length; const f = v[li];
      lbImg.src = $('img', f).src; lbImg.alt = $('img', f).alt; lbCap.textContent = $('figcaption', f).textContent;
      lb.classList.add('open'); $('.x', lb).focus();
    };
    const close = () => lb.classList.remove('open');
    figs.forEach(f => {
      f.tabIndex = 0;
      f.addEventListener('click', () => open(visible().indexOf(f)));
      f.addEventListener('keydown', e => { if (e.key === 'Enter') open(visible().indexOf(f)); });
    });
    $('.x', lb).addEventListener('click', close);
    $('.pv', lb).addEventListener('click', () => open(li - 1));
    $('.nx', lb).addEventListener('click', () => open(li + 1));
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    addEventListener('keydown', e => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') open(li + 1);
      if (e.key === 'ArrowLeft') open(li - 1);
    });
  }

  /* footer year */
  $$('.yr').forEach(y => { y.textContent = new Date().getFullYear(); });
})();
