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
  // Throttle to ~30fps
  let last = 0;
  function loop(t) {
    if (t - last > 33) {
      draw();
      last = t;
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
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
    setTimeout(() => {
      line.style.transition = 'opacity 0.35s ease';
      line.style.opacity = '1';
    }, 300 + i * 240);
  });
}
