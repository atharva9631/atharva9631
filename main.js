// ---------- Matrix falling-code background ----------
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion) {
  const canvas = document.getElementById('matrix');
  const ctx = canvas.getContext('2d');
  const CHARS = '01アイウエオカキクケコサシスセソタチツテトナニヌネノｦｧｨｩｪｫﾊﾋﾌﾍホﾏﾐﾑﾒﾓﾔﾕﾗﾘ0123456789+=<>{}[]$#@'.split('');
  const FONT = 15;
  let cols = 0;
  let drops = [];

  const CHARSET = '01$#@%+=<>';

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    cols = Math.floor(canvas.width / FONT);
    drops = Array.from({ length: cols }, () => Math.floor(Math.random() * -40));
  }

  resize();
  window.addEventListener('resize', resize);

  let visible = true;
  document.addEventListener('visibilitychange', () => {
    visible = !document.hidden;
    if (visible) requestAnimationFrame(draw);
  });

  function draw() {
    if (!document.hidden) {
      ctx.fillStyle = 'rgba(5, 8, 7, 0.12)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = FONT + 'px "JetBrains Mono", monospace';

      for (let i = 0; i < drops.length; i++) {
        const x = i * FONT;
        const y = drops[i] * FONT;
        const ch = CHARS[Math.floor(Math.random() * CHARS.length)];

        // bright head
        ctx.fillStyle = '#baffdf';
        ctx.shadowColor = '#00ff9d';
        ctx.shadowBlur = 8;
        ctx.fillText(ch, x, y);
        // dimmer trail character just above
        ctx.shadowBlur = 0;
        ctx.fillStyle = 'rgba(0, 255, 157, 0.55)';
        ctx.fillText(CHARS[Math.floor(Math.random() * CHARS.length)], x, y - FONT);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }
    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

// ---------- Mobile menu ----------
const burger = document.getElementById('burger');
const links = document.querySelector('.nav__links');
if (burger) {
  burger.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => links.classList.remove('open'))
  );
}

// ---------- Scroll reveal ----------
const io = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);

document
  .querySelectorAll('.job, .project, .skills__group, .stat, .edu, .section__title, .section__kicker')
  .forEach(el => {
    el.classList.add('reveal');
    io.observe(el);
  });

// ---------- Terminal typing effect ----------
const dump = document.getElementById('codeDump');
if (dump && !reduceMotion) {
  const lines = dump.querySelectorAll('.line');
  lines.forEach((line, i) => {
    line.style.opacity = '0';
    line.style.transform = 'translate3d(0, 10px, 0)';
    setTimeout(() => {
      line.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      line.style.opacity = '1';
      line.style.transform = 'translate3d(0, 0, 0)';
    }, 300 + i * 240);
  });
}

// ---------- Interactive data visualization (right-side) ----------
const vizCanvas = document.getElementById('dataViz');
if (vizCanvas && !reduceMotion) {
  const vctx = vizCanvas.getContext('2d');
  let vizWidth, vizHeight;
  let nodes = [];
  let connections = [];
  let particles = [];
  let mouse = { x: -1000, y: -1000 };
  let animId;

  const NODE_COUNT = 24;
  const PARTICLE_COUNT = 60;
  const CONNECTION_DIST = 220;
  const NEON = '#00ff9d';
  const NEON_DIM = 'rgba(0, 255, 157, 0.4)';
  const NEON_FAINT = 'rgba(0, 255, 157, 0.15)';
  const BG_DARK = 'rgba(4, 10, 7, 0.88)';

  function resizeViz() {
    const rect = vizCanvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    vizWidth = rect.width;
    vizHeight = rect.height;
    vizCanvas.width = vizWidth * dpr;
    vizCanvas.height = vizHeight * dpr;
    vctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initNodes();
  }

  function initNodes() {
    nodes = [];
    connections = [];
    particles = [];

    const padding = 40;
    const labels = [
      'BQ', 'TD', 'GCS', 'AF', 'SPARK', 'DP', 'JENKINS', 'GENIE',
      'DAG', 'CDC', 'SCD', 'ELT', 'S3', 'PY', 'SQL', 'GCP',
      'CLOUD\nRUN', 'AIR\nFLOW', 'BQML', 'IOT', 'NLP', 'ETL', 'NOS', 'PAR'
    ];

    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: padding + Math.random() * (vizWidth - padding * 2),
        y: padding + Math.random() * (vizHeight - padding * 2),
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: 10 + Math.random() * 14,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.02 + Math.random() * 0.03,
        label: labels[i] || 'N' + i,
        labelLines: (labels[i] || '').split('\n'),
      });
    }

    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
        if (dist < CONNECTION_DIST) {
          connections.push({ from: i, to: j, dist });
        }
      }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * vizWidth,
        y: Math.random() * vizHeight,
        vx: (Math.random() - 0.5) * 1.0,
        vy: (Math.random() - 0.5) * 1.0,
        size: 1.5 + Math.random() * 3,
        alpha: 0.3 + Math.random() * 0.6,
      });
    }
  }

  vizCanvas.addEventListener('mousemove', (e) => {
    const rect = vizCanvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  vizCanvas.addEventListener('mouseleave', () => {
    mouse.x = -1000;
    mouse.y = -1000;
  });

  vizCanvas.addEventListener('click', (e) => {
    const rect = vizCanvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    const count = 15 + Math.floor(Math.random() * 15);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: clickX,
        y: clickY,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6,
        size: 2 + Math.random() * 3,
        alpha: 0.9,
        life: 80,
      });
    }
  });

  let time = 0;
  function drawViz() {
    time += 0.016;
    vctx.fillStyle = BG_DARK;
    vctx.fillRect(0, 0, vizWidth, vizHeight);

    // Update nodes
    nodes.forEach(node => {
      node.x += node.vx;
      node.y += node.vy;
      node.pulse += node.pulseSpeed;

      // Bounce off edges
      if (node.x < 35 || node.x > vizWidth - 35) node.vx *= -1;
      if (node.y < 35 || node.y > vizHeight - 35) node.vy *= -1;

      // Mouse repulsion
      const dx = node.x - mouse.x;
      const dy = node.y - mouse.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 150) {
        const force = (150 - dist) / 150;
        node.vx += (dx / dist) * force * 0.5;
        node.vy += (dy / dist) * force * 0.5;
      }

      // Clamp velocity
      const speed = Math.hypot(node.vx, node.vy);
      if (speed > 2) {
        node.vx = (node.vx / speed) * 2;
        node.vy = (node.vy / speed) * 2;
      }
    });

    // Draw connections
    connections.forEach(conn => {
      const a = nodes[conn.from];
      const b = nodes[conn.to];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);

      if (dist < CONNECTION_DIST) {
        const alpha = (1 - dist / CONNECTION_DIST) * 0.5;
        vctx.strokeStyle = `rgba(0, 255, 157, ${alpha})`;
        vctx.lineWidth = 1.2;
        vctx.beginPath();
        vctx.moveTo(a.x, a.y);
        vctx.lineTo(b.x, b.y);
        vctx.stroke();

        // Data pulse along connection
        const t = ((time * 0.6 + conn.from * 0.2) % 1);
        const pulseX = a.x + (b.x - a.x) * t;
        const pulseY = a.y + (b.y - a.y) * t;
        vctx.fillStyle = NEON;
        vctx.shadowColor = NEON;
        vctx.shadowBlur = 12;
        vctx.beginPath();
        vctx.arc(pulseX, pulseY, 3, 0, Math.PI * 2);
        vctx.fill();
        vctx.shadowBlur = 0;
      }
    });

    // Draw particles
    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.life !== undefined) p.life--;

      if (p.x < 0 || p.x > vizWidth) p.vx *= -1;
      if (p.y < 0 || p.y > vizHeight) p.vy *= -1;

      const alpha = p.life !== undefined ? Math.max(0, (p.life / 80) * p.alpha) : p.alpha;
      vctx.fillStyle = `rgba(0, 255, 157, ${alpha})`;
      vctx.shadowColor = NEON;
      vctx.shadowBlur = 6;
      vctx.beginPath();
      vctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      vctx.fill();
      vctx.shadowBlur = 0;

      // Remove dead particles
      if (p.life !== undefined && p.life <= 0) particles.splice(i, 1);
    });

    // Draw nodes
    nodes.forEach(node => {
      const glow = 0.5 + Math.sin(node.pulse) * 0.35;

      // Outer glow
      const gradient = vctx.createRadialGradient(
        node.x, node.y, node.radius * 0.3,
        node.x, node.y, node.radius * 4
      );
      gradient.addColorStop(0, `rgba(0, 255, 157, ${glow * 0.5})`);
      gradient.addColorStop(0.5, `rgba(0, 255, 157, ${glow * 0.15})`);
      gradient.addColorStop(1, 'rgba(0, 255, 157, 0)');
      vctx.fillStyle = gradient;
      vctx.beginPath();
      vctx.arc(node.x, node.y, node.radius * 4, 0, Math.PI * 2);
      vctx.fill();

      // Node core
      vctx.fillStyle = NEON;
      vctx.shadowColor = NEON;
      vctx.shadowBlur = 16;
      vctx.beginPath();
      vctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      vctx.fill();
      vctx.shadowBlur = 0;

      // Inner highlight
      const innerGrad = vctx.createRadialGradient(
        node.x - node.radius * 0.3, node.y - node.radius * 0.3, 0,
        node.x, node.y, node.radius
      );
      innerGrad.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
      innerGrad.addColorStop(1, 'rgba(0, 255, 157, 0)');
      vctx.fillStyle = innerGrad;
      vctx.beginPath();
      vctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      vctx.fill();

      // Node label
      vctx.fillStyle = NEON_DIM;
      vctx.font = 'bold 11px "JetBrains Mono", monospace';
      vctx.textAlign = 'center';
      vctx.textBaseline = 'top';

      if (node.labelLines.length > 1) {
        node.labelLines.forEach((line, li) => {
          vctx.fillText(line, node.x, node.y + node.radius + 8 + li * 14);
        });
      } else {
        vctx.fillText(node.label, node.x, node.y + node.radius + 8);
      }
      vctx.textAlign = 'start';
      vctx.textBaseline = 'alphabetic';
    });

    // Keep particle count bounded
    if (particles.length > 150) {
      particles.splice(0, particles.length - 150);
    }

    animId = requestAnimationFrame(drawViz);
  }

  resizeViz();
  window.addEventListener('resize', resizeViz);
  drawViz();
}
