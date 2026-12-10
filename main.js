// Mobile menu
const burger = document.getElementById('burger');
const links = document.querySelector('.nav__links');
if (burger) {
  burger.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => links.classList.remove('open'))
  );
}

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('is-visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.job, .project, .skills__group, .stat, .edu, .section__title, .section__kicker').forEach(el => {
  el.classList.add('reveal');
  io.observe(el);
});

// Terminal code-dump typing effect (signature of the Fine Thought look)
const dump = document.getElementById('codeDump');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (dump && !reduceMotion) {
  // Split into lines while preserving markup
  const lines = dump.querySelectorAll('.line');
  lines.forEach((line, i) => {
    line.style.opacity = '0';
    setTimeout(() => {
      line.style.transition = 'opacity 0.35s ease';
      line.style.opacity = '1';
    }, 350 + i * 220);
  });
}
