// Scroll reveals
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 0.08 + 's';
  io.observe(el);
});

// Nav: shrink on scroll, mobile toggle, active link
const nav = document.getElementById('nav');
const toggle = nav.querySelector('.nav__toggle');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
  toggle.textContent = open ? 'Close' : 'Menu';
});
nav.querySelectorAll('.nav__links a').forEach((a) => a.addEventListener('click', () => {
  nav.classList.remove('open'); toggle.textContent = 'Menu';
}));
const links = [...nav.querySelectorAll('.nav__links a')];
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
  let current = '';
  document.querySelectorAll('section[id]').forEach((s) => { if (window.scrollY >= s.offsetTop - 200) current = s.id; });
  links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
}, { passive: true });

// Subtle parallax on the hero photo
const heroImg = document.querySelector('.hero__photo img');
window.addEventListener('scroll', () => {
  if (window.scrollY < window.innerHeight) heroImg.style.transform = `translateY(${window.scrollY * 0.12}px)`;
}, { passive: true });
