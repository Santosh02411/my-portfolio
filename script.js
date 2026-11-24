// ===== Theme toggle =====
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');

function setTheme(theme) {
  root.setAttribute('data-theme', theme);
  localStorage.setItem('santosh-theme', theme);
}

themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
});

// ===== Mobile nav =====
const navBurger = document.getElementById('navBurger');
navBurger.addEventListener('click', () => {
  document.body.classList.toggle('nav-open');
});
document.querySelectorAll('.main-nav a').forEach(link => {
  link.addEventListener('click', () => document.body.classList.remove('nav-open'));
});

// ===== Smooth scroll with header offset =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href').substring(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      const headerOffset = 90;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== Scroll reveal =====
const revealTargets = document.querySelectorAll(
  '.about-grid, .timeline-item, .project-card, .skill-category, .cert-card, .contact-grid'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

revealTargets.forEach(el => io.observe(el));

// ===== Project card cursor-follow glow =====
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
});

// ===== Sticky header shrink on scroll =====
const header = document.querySelector('.site-header');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header.style.boxShadow = y > 40 ? '0 10px 30px -20px rgba(0,0,0,0.4)' : 'none';
  lastScroll = y;
}, { passive: true });

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Site-wide particle network background =====
(function () {
  const canvas = document.getElementById('siteCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2);
  let particles = [];
  let anchors = [];
  let mouse = { x: -9999, y: -9999, active: false };
  let colors = {};

  function readColors() {
    const cs = getComputedStyle(document.documentElement);
    colors = {
      dim: cs.getPropertyValue('--text-dimmer').trim() || '#666',
      accent: cs.getPropertyValue('--accent').trim() || '#FFB020',
      accent2: cs.getPropertyValue('--accent-2').trim() || '#4CD9C4',
    };
  }

  function hexToRgb(hex) {
    hex = hex.replace('#', '');
    if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
    const num = parseInt(hex, 16);
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
  }

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * DPR;
    canvas.height = H * DPR;
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    initParticles();
  }

  function initParticles() {
    const count = Math.max(60, Math.min(150, Math.floor((W * H) / 12000)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: 1.6 + Math.random() * 2,
    }));
    anchors = [
      { baseX: W * 0.78, baseY: H * 0.18, r: 5, color: 'accent', t: 0 },
      { baseX: W * 0.18, baseY: H * 0.42, r: 4.5, color: 'accent2', t: 2.1 },
      { baseX: W * 0.55, baseY: H * 0.68, r: 4, color: 'accent2', t: 4.2 },
      { baseX: W * 0.85, baseY: H * 0.85, r: 4, color: 'accent', t: 1.4 },
      { baseX: W * 0.32, baseY: H * 0.9, r: 4, color: 'accent2', t: 3.3 },
    ];
  }

  function step(a) {
    a.t += 0.006;
    a.x = a.baseX + Math.cos(a.t) * 18;
    a.y = a.baseY + Math.sin(a.t * 1.3) * 18;
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const dimRgb = hexToRgb(colors.dim);
    const accentRgb = hexToRgb(colors.accent);
    const accent2Rgb = hexToRgb(colors.accent2);

    anchors.forEach(step);
    const nodes = particles.concat(anchors);

    // connections
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const isAnchorLink = a.color || b.color;
        const maxDist = isAnchorLink ? 210 : 120;
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * (isAnchorLink ? 0.32 : 0.14);
          const c = isAnchorLink ? accent2Rgb : dimRgb;
          ctx.strokeStyle = `rgba(${c.r},${c.g},${c.b},${alpha})`;
          ctx.lineWidth = isAnchorLink ? 2 : 1.4;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      // link to mouse
      if (mouse.active) {
        const a = nodes[i];
        const dx = a.x - mouse.x, dy = a.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 140) {
          const alpha = (1 - dist / 140) * 0.45;
          ctx.strokeStyle = `rgba(${accentRgb.r},${accentRgb.g},${accentRgb.b},${alpha})`;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }

    // particles
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;

      if (mouse.active) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 90 && dist > 0.01) {
          const force = (90 - dist) / 90 * 0.6;
          p.x += (dx / dist) * force;
          p.y += (dy / dist) * force;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${dimRgb.r},${dimRgb.g},${dimRgb.b},0.55)`;
      ctx.fill();
    });

    // anchors
    anchors.forEach(a => {
      const c = a.color === 'accent' ? accentRgb : accent2Rgb;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgb(${c.r},${c.g},${c.b})`;
      ctx.shadowColor = `rgb(${c.r},${c.g},${c.b})`;
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.shadowBlur = 0;
    });
  }

  function loop() {
    draw();
    if (!reduceMotion) requestAnimationFrame(loop);
  }

  readColors();
  resize();
  loop();

  window.addEventListener('resize', () => { readColors(); resize(); }, { passive: true });
  themeToggle.addEventListener('click', () => setTimeout(readColors, 50));

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  });
  document.addEventListener('mouseleave', () => { mouse.active = false; });
})();

/* =========================================================
   v2 UPGRADE
========================================================= */
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- scroll progress + back-to-top
  const bar = document.getElementById('scrollProgress');
  const back = document.getElementById('backTop');
  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    if (back) back.classList.toggle('is-shown', window.scrollY > 700);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (back) back.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // ---- cursor spotlight
  const spot = document.getElementById('cursorSpotlight');
  if (spot && !reduce) {
    window.addEventListener('mousemove', (e) => {
      spot.style.setProperty('--sx', e.clientX + 'px');
      spot.style.setProperty('--sy', e.clientY + 'px');
    }, { passive: true });
  }

  // ---- typed role rotator
  const typed = document.getElementById('roleTyped');
  if (typed) {
    let roles = [];
    try { roles = JSON.parse(typed.dataset.roles); } catch (_) {}
    if (roles.length && !reduce) {
      let r = 0, c = roles[0].length, del = true;
      const tick = () => {
        const word = roles[r];
        typed.textContent = word.slice(0, c);
        let wait = del ? 45 : 85;
        if (!del && c === word.length) { del = true; wait = 1700; }
        else if (del && c === 0) { del = false; r = (r + 1) % roles.length; wait = 350; }
        else c += del ? -1 : 1;
        // first pass: wait before deleting the initial word
        setTimeout(tick, wait);
      };
      setTimeout(tick, 1800);
    }
  }

  // ---- count-up stats
  const nums = document.querySelectorAll('.stat-num[data-count]');
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target, target = +el.dataset.count;
      countIO.unobserve(el);
      if (reduce) { el.textContent = target; return; }
      const t0 = performance.now(), dur = 1300;
      (function step(now) {
        const p = Math.min((now - t0) / dur, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    });
  }, { threshold: 0.6 });
  nums.forEach((n) => countIO.observe(n));

  // ---- nav scroll-spy
  const links = [...document.querySelectorAll('.main-nav a')];
  const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        links.forEach((l) => l.classList.remove('is-active'));
        const a = map.get(en.target.id);
        if (a) a.classList.add('is-active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

  // ---- staggered reveal for grids
  document.querySelectorAll('.project-grid, .skills-grid, .cert-grid, .principles').forEach((grid) => {
    [...grid.children].forEach((child, i) => {
      child.style.transitionDelay = Math.min(i * 60, 360) + 'ms';
      child.addEventListener('transitionend', () => { child.style.transitionDelay = ''; }, { once: true });
    });
  });
  document.querySelectorAll('.principle').forEach((p) => {
    p.classList.add('reveal');
    io.observe(p);
  });

  // ---- 3D tilt on featured project cards
  if (!reduce && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.project-card.featured').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty('--ry', (px * 5).toFixed(2) + 'deg');
        card.style.setProperty('--rx', (-py * 5).toFixed(2) + 'deg');
      });
      card.addEventListener('mouseleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  // ---- project filter
  const chips = document.querySelectorAll('.chip');
  const cards = document.querySelectorAll('.project-card');
  const count = document.getElementById('filterCount');
  const moreTitle = document.getElementById('moreTitle');
  function applyFilter(f) {
    let shown = 0, miniShown = 0;
    cards.forEach((card) => {
      const ok = f === 'all' || card.dataset.cat.split(' ').includes(f);
      card.classList.toggle('is-hidden', !ok);
      if (ok) {
        shown++;
        if (!card.classList.contains('featured')) miniShown++;
        card.classList.add('is-visible');
      }
    });
    if (moreTitle) moreTitle.classList.toggle('is-hidden', miniShown === 0);
    if (count) count.textContent = `${shown} project${shown === 1 ? '' : 's'}`;
  }
  chips.forEach((chip) => chip.addEventListener('click', () => {
    chips.forEach((c) => { c.classList.remove('is-active'); c.setAttribute('aria-selected', 'false'); });
    chip.classList.add('is-active');
    chip.setAttribute('aria-selected', 'true');
    applyFilter(chip.dataset.filter);
  }));
  applyFilter('all');

  // ---- certifications show-all toggle
  const certGrid = document.getElementById('certGrid');
  const certBtn = document.getElementById('certToggle');
  if (certGrid && certBtn) {
    const total = certGrid.children.length;
    certBtn.addEventListener('click', () => {
      const open = certGrid.classList.toggle('is-open');
      certBtn.setAttribute('aria-expanded', String(open));
      certBtn.firstChild.textContent = open ? 'Show fewer ' : `Show all ${total} `;
      certGrid.querySelectorAll('.cert-card').forEach((c) => c.classList.add('is-visible'));
    });
  }

  // ---- contact form (AJAX, with graceful fallback to normal POST)
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const btn = document.getElementById('formBtn');
  if (form && window.fetch) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.className = 'form-status';
      status.textContent = 'Sending…';
      btn.disabled = true;
      try {
        const res = await fetch('https://formsubmit.co/ajax/santoshmadannavar@gmail.com', {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(form),
        });
        if (!res.ok) throw new Error('bad status');
        status.classList.add('ok');
        status.textContent = "Thanks — message sent. I'll get back to you soon.";
        form.reset();
      } catch (_) {
        status.classList.add('err');
        status.textContent = 'Could not send. Please email me directly at santoshmadannavar@gmail.com.';
      } finally {
        btn.disabled = false;
      }
    });
  }
})();
