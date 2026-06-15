/* ===== Scroll Fade-in (Intersection Observer) ===== */
const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealElements.forEach((el) => observer.observe(el));

/* ===== Staggered children animation ===== */
document.querySelectorAll('[data-stagger]').forEach((parent) => {
  const children = parent.children;
  Array.from(children).forEach((child, i) => {
    child.style.transitionDelay = `${i * 0.1}s`;
  });
});

/* ===== Header scroll style ===== */
const header = document.querySelector('.site-header');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header.style.borderBottomColor = y > 60
    ? 'rgba(255,255,255,0.1)'
    : 'rgba(255,255,255,0.08)';
}, { passive: true });

/* ===== Filter buttons (works page) ===== */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('[data-filter]').querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});
