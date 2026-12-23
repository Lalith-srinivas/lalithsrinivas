/* ========================================
   MANGA PORTFOLIO — script.js
   P. Lalith Srinivas | Gen AI Engineer
   Black & White Manga Style + Santioni Dialogue Telling & Animations
   ======================================== */

"use strict";

/* ===================================================
   PRELOADER WITH SANTIONI-STYLE DIALOGUE TELLING
=================================================== */
(function () {
  const preloader   = document.getElementById('preloader');
  const preBar      = document.getElementById('preBar');
  const prePct      = document.getElementById('prePct');
  const speedLines  = document.getElementById('preSpeedLines');
  const dialogueLines = document.querySelectorAll('.pre-dialogue-line');

  // Generate speed lines SVG inside preloader
  if (speedLines) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 1200 1200');
    svg.style.cssText = 'width:100%;height:100%;position:absolute;inset:0;opacity:0.055;';
    const cx = 600, cy = 600;
    for (let i = 0; i < 90; i++) {
      const angle  = (i / 90) * Math.PI * 2;
      const inner  = 60 + Math.random() * 80;
      const outer  = 800 + Math.random() * 500;
      const spread = 0.008 + Math.random() * 0.018;
      const x1 = cx + Math.cos(angle) * inner;
      const y1 = cy + Math.sin(angle) * inner;
      const x2 = cx + Math.cos(angle + spread) * outer;
      const y2 = cy + Math.sin(angle + spread) * outer;
      const x3 = cx + Math.cos(angle - spread) * outer;
      const y3 = cy + Math.sin(angle - spread) * outer;
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', `M ${x1},${y1} L ${x2},${y2} L ${x3},${y3} Z`);
      path.setAttribute('fill', '#000');
      svg.appendChild(path);
    }
    speedLines.appendChild(svg);
  }

  // Dialogue narration progression
  if (dialogueLines.length > 0) {
    let currentLine = 0;
    const lineInterval = setInterval(() => {
      dialogueLines.forEach(l => l.classList.remove('active'));
      currentLine = (currentLine + 1) % dialogueLines.length;
      dialogueLines[currentLine].classList.add('active');
    }, 900);
    setTimeout(() => clearInterval(lineInterval), 3000);
  }

  // Fake loading progress — smooth, cinematic feel
  let progress = 0;
  const totalMs = 2600;
  const startTime = performance.now();

  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

  function tick(now) {
    const elapsed = now - startTime;
    const raw = Math.min(elapsed / totalMs, 1);
    progress = Math.floor(easeOutCubic(raw) * 100);

    if (preBar) preBar.style.width = progress + '%';
    if (prePct) prePct.textContent  = progress + '%';

    if (raw < 1) {
      requestAnimationFrame(tick);
    } else {
      setTimeout(() => {
        if (preloader) {
          preloader.classList.add('fade-out');
          setTimeout(() => {
            preloader.style.display = 'none';
            document.body.style.overflow = '';
            triggerHeroReveal();
          }, 750);
        }
      }, 250);
    }
  }

  document.body.style.overflow = 'hidden';
  requestAnimationFrame(tick);
})();

/* ===================================================
   CUSTOM CURSOR
=================================================== */
const cursor = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursor-trail');

let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
let trailX = mouseX, trailY = mouseY;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (cursor) {
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  }
});

function animateTrail() {
  trailX += (mouseX - trailX) * 0.15;
  trailY += (mouseY - trailY) * 0.15;
  if (cursorTrail) {
    cursorTrail.style.left = trailX + 'px';
    cursorTrail.style.top = trailY + 'px';
  }
  requestAnimationFrame(animateTrail);
}
animateTrail();

// Scale cursor on interactive elements
document.querySelectorAll('a, button, .skill-card, .project-card, .cert-card, .contact-link').forEach(el => {
  el.addEventListener('mouseenter', () => {
    if (cursor) cursor.style.transform = 'translate(-50%, -50%) scale(1.8) rotate(45deg)';
  });
  el.addEventListener('mouseleave', () => {
    if (cursor) cursor.style.transform = 'translate(-50%, -50%) scale(1) rotate(0deg)';
  });
});

/* ===================================================
   SMOOTH SCROLL TO SECTION
=================================================== */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

/* ===================================================
   HERO REVEAL & SANTIONI STORYTELLING
=================================================== */
function triggerHeroReveal() {
  const heroReveal = document.querySelector('#hero .reveal-panel');
  if (heroReveal) {
    heroReveal.classList.add('is-visible');
  }

  // Typewriter / dialogue pop for hero speech bubble
  const heroBubble = document.getElementById('heroDialogue');
  if (heroBubble) {
    heroBubble.style.opacity = '0';
    heroBubble.style.transform = 'scale(0.8) translateY(20px)';
    setTimeout(() => {
      heroBubble.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
      heroBubble.style.opacity = '1';
      heroBubble.style.transform = 'scale(1) translateY(0)';
    }, 400);
  }
}

/* ===================================================
   INTERSECTION OBSERVER: REVEAL PANELS & DIALOGUES
=================================================== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');

      // If this is the about section, trigger dialogue telling sequence
      if (entry.target.classList.contains('about-panel-right')) {
        const bubbles = entry.target.querySelectorAll('.story-bubble');
        bubbles.forEach((b, idx) => {
          setTimeout(() => {
            b.style.opacity = '1';
            b.style.transform = 'scale(1) translateY(0)';
          }, idx * 300);
        });
      }
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('.reveal-panel').forEach(panel => {
  revealObserver.observe(panel);
});

// Skill bar observer
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const cards = entry.target.querySelectorAll('.skill-card');
      cards.forEach((card, i) => {
        const power = parseInt(card.dataset.power || 80);
        const fill = card.querySelector('.skill-power-fill');
        if (fill) {
          setTimeout(() => {
            fill.style.width = power + '%';
          }, i * 100);
        }
        setTimeout(() => {
          card.classList.add('is-visible');
        }, i * 80);
      });
    }
  });
}, { threshold: 0.2 });

const skillsGrid = document.querySelector('.skills-grid');
if (skillsGrid) skillObserver.observe(skillsGrid);

/* ===================================================
   SPEED LINES IN HERO
=================================================== */
function generateSpeedLines() {
  const container = document.getElementById('speedLines');
  if (!container) return;

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 1000 1000');
  svg.style.cssText = 'width:100%;height:100%;position:absolute;inset:0;opacity:0.07;';

  const cx = 500, cy = 500;
  const lineCount = 80;

  for (let i = 0; i < lineCount; i++) {
    const angle = (i / lineCount) * Math.PI * 2;
    const innerR = 80 + Math.random() * 60;
    const outerR = 600 + Math.random() * 400;
    const spread = 0.01 + Math.random() * 0.02;

    const x1 = cx + Math.cos(angle) * innerR;
    const y1 = cy + Math.sin(angle) * innerR;
    const x2 = cx + Math.cos(angle + spread) * outerR;
    const y2 = cy + Math.sin(angle + spread) * outerR;
    const x3 = cx + Math.cos(angle - spread) * outerR;
    const y3 = cy + Math.sin(angle - spread) * outerR;

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', `M ${x1},${y1} L ${x2},${y2} L ${x3},${y3} Z`);
    path.setAttribute('fill', '#000');
    svg.appendChild(path);
  }

  container.appendChild(svg);
}
generateSpeedLines();

/* ===================================================
   SKETCH CANVAS CHART
=================================================== */
function drawSketchChart() {
  const canvas = document.getElementById('sketchChart');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;

  const skills = [
    { label: 'Python', val: 92 },
    { label: 'SQL', val: 88 },
    { label: 'NumPy', val: 85 },
    { label: 'Pandas', val: 90 },
    { label: 'Matplotlib', val: 83 },
    { label: 'Excel', val: 87 },
    { label: 'Git', val: 78 },
  ];

  ctx.clearRect(0, 0, W, H);
  ctx.font = 'bold 13px "Bangers", cursive';
  ctx.textAlign = 'center';
  ctx.strokeStyle = '#0a0a0a';
  ctx.fillStyle = '#0a0a0a';
  ctx.lineWidth = 2;

  const pad = 40;
  const chartW = W - pad * 2;
  const chartH = H - 55;
  const barW = chartW / skills.length - 8;

  function sketchLine(x1, y1, x2, y2, wobble = 2) {
    ctx.beginPath();
    ctx.moveTo(x1 + (Math.random() - 0.5) * wobble, y1 + (Math.random() - 0.5) * wobble);
    for (let i = 1; i <= 4; i++) {
      const t = i / 4;
      const wx = x1 + (x2 - x1) * t + (Math.random() - 0.5) * wobble;
      const wy = y1 + (y2 - y1) * t + (Math.random() - 0.5) * wobble;
      ctx.lineTo(wx, wy);
    }
    ctx.stroke();
  }

  let animPct = 0;

  function animBars() {
    ctx.clearRect(0, 0, W, H);

    // Axes
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#0a0a0a';
    sketchLine(pad, 10, pad, chartH);
    sketchLine(pad, chartH, W - pad, chartH);

    ctx.beginPath();
    ctx.moveTo(pad - 5, 15); ctx.lineTo(pad, 5); ctx.lineTo(pad + 5, 15);
    ctx.fillStyle = '#0a0a0a';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(W - pad - 10, chartH - 5); ctx.lineTo(W - pad, chartH); ctx.lineTo(W - pad - 10, chartH + 5);
    ctx.fill();

    // Grid
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#ccc';
    ctx.lineWidth = 1;
    for (let v = 20; v <= 100; v += 20) {
      const y = chartH - (v / 100) * (chartH - 20);
      sketchLine(pad, y, W - pad, y, 0.5);
      ctx.fillStyle = '#999';
      ctx.font = '10px "Caveat", cursive';
      ctx.textAlign = 'right';
      ctx.fillText(v + '%', pad - 6, y + 4);
    }
    ctx.setLineDash([]);

    // Bars
    skills.forEach((skill, i) => {
      const x = pad + i * (barW + 8) + 4;
      const fullH = (skill.val / 100) * (chartH - 20);
      const currentH = fullH * animPct;
      const y = chartH - currentH;

      ctx.save();
      ctx.beginPath();
      ctx.rect(x, y, barW, currentH);
      ctx.clip();

      ctx.strokeStyle = '#0a0a0a';
      ctx.lineWidth = 1;
      for (let h = -currentH; h < barW; h += 6) {
        ctx.beginPath();
        ctx.moveTo(x + h, y);
        ctx.lineTo(x + h + currentH, y + currentH);
        ctx.stroke();
      }
      ctx.restore();

      ctx.lineWidth = 2;
      ctx.strokeStyle = '#0a0a0a';
      sketchLine(x, y, x + barW, y, 1.5);
      sketchLine(x, y, x, chartH, 1.5);
      sketchLine(x + barW, y, x + barW, chartH, 1.5);

      ctx.fillStyle = '#0a0a0a';
      ctx.font = 'bold 11px "Bangers", cursive';
      ctx.textAlign = 'center';
      ctx.fillText(skill.label, x + barW / 2, chartH + 16);

      if (animPct >= 0.8) {
        ctx.font = 'bold 10px "Caveat", cursive';
        ctx.fillText(Math.round(skill.val * animPct) + '%', x + barW / 2, y - 5);
      }
    });

    if (animPct < 1) {
      animPct = Math.min(1, animPct + 0.03);
      requestAnimationFrame(animBars);
    }
  }

  const chartObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      animPct = 0;
      animBars();
      chartObserver.disconnect();
    }
  }, { threshold: 0.4 });
  chartObserver.observe(canvas);
}
drawSketchChart();

/* ===================================================
   FLOATING MANGA PARTICLES
=================================================== */
function createParticles() {
  const container = document.getElementById('mangaParticles');
  if (!container) return;

  const symbols = ['★', '✦', '◆', '○', '△', '☆', '✧', '◇', '⊕', '⊗', '※', '❋'];
  const sfxWords = ['POW!', 'ZAP!', 'GEN AI!', '★', 'ZOOM!', 'AI!', '⚡'];

  setInterval(() => {
    if (Math.random() > 0.6) return;
    const el = document.createElement('div');
    el.className = 'manga-particle';
    el.textContent = Math.random() > 0.7
      ? sfxWords[Math.floor(Math.random() * sfxWords.length)]
      : symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.animationDuration = (6 + Math.random() * 8) + 's';
    el.style.animationDelay = (Math.random() * 2) + 's';
    el.style.fontSize = (10 + Math.random() * 14) + 'px';
    container.appendChild(el);

    el.addEventListener('animationend', () => el.remove());
  }, 700);
}
createParticles();

/* ===================================================
   CLICK COMIC EXPLOSION EFFECT
=================================================== */
const explosionWords = ['POW!', 'BAM!', 'ZAP!', 'BOOM!', 'GEN AI!', '★★★', 'CHIDORI!', '⚡'];

document.addEventListener('click', (e) => {
  const el = document.createElement('div');
  el.className = 'comic-explosion';
  el.textContent = explosionWords[Math.floor(Math.random() * explosionWords.length)];
  el.style.left = e.clientX + 'px';
  el.style.top = e.clientY + 'px';
  el.style.position = 'fixed';
  document.body.appendChild(el);
  el.addEventListener('animationend', () => el.remove());
});

/* ===================================================
   PARALLAX ON SCROLL (SFX & CHARACTERS)
=================================================== */
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  document.querySelectorAll('.sfx').forEach(sfx => {
    const rect = sfx.closest('section')?.getBoundingClientRect();
    if (rect && rect.top < window.innerHeight && rect.bottom > 0) {
      const rate = 0.12;
      const offset = (scrollY - sfx.closest('section').offsetTop) * rate;
      sfx.style.transform = `translateY(${offset}px)`;
    }
  });
});

/* ===================================================
   SANTIONI-INSPIRED 3D PERSPECTIVE TILT ON HERO PANEL
=================================================== */
const heroPanel = document.querySelector('.hero-panel');
if (heroPanel) {
  heroPanel.addEventListener('mousemove', (e) => {
    const rect = heroPanel.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    heroPanel.style.transform = `perspective(1000px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px)`;
  });
  heroPanel.addEventListener('mouseleave', () => {
    heroPanel.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
  });
}

/* ===================================================
   SKILL CARD HOVER DETAILS
=================================================== */
document.querySelectorAll('.skill-card').forEach(card => {
  const power = card.dataset.power;
  const badge = card.querySelector('.skill-badge');
  const originalText = badge ? badge.textContent : '';

  card.addEventListener('mouseenter', () => {
    if (badge) badge.textContent = power + '%';
  });
  card.addEventListener('mouseleave', () => {
    if (badge) badge.textContent = originalText;
  });
});

/* ===================================================
   KEYBOARD NAVIGATION (1-7 for chapters)
=================================================== */
const sections = ['hero', 'about', 'skills', 'projects', 'certifications', 'resume', 'contact'];
document.addEventListener('keydown', (e) => {
  const n = parseInt(e.key);
  if (n >= 1 && n <= sections.length) {
    scrollToSection(sections[n - 1]);
  }
});

/* ===================================================
   CONSOLE BRANDING
=================================================== */
console.log(`
╔═══════════════════════════════════════════════════╗
║  MANGA SAGA // P. LALITH SRINIVAS                 ║
║  Gen AI Engineer                                  ║
║  Type keys 1-7 to jump directly to any chapter!   ║
╚═══════════════════════════════════════════════════╝
`);
