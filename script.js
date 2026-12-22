// Images: served from /images when present, otherwise from the original site.
const IMG_BASE = 'https://shades-of-deraa--anyanwusuave.replit.app/images/';

const paintings = [
  ['painting-01.jpg', 'Echoes of Deraa'], ['painting-03.jpg', 'Golden Hour'], ['painting-04.jpg', 'The Rift'],
  ['painting-05.jpg', 'Memory in Stone'], ['painting-06.jpg', 'Desert Bloom'], ['painting-07.jpg', 'Amber Dusk'],
  ['painting-08.jpg', 'Whispers of Home'], ['painting-09.jpg', 'Ancient Light'], ['painting-10.jpg', 'Warm Current'],
  ['painting-11.jpg', 'Terracotta Dreams'], ['painting-12.jpg', 'The Journey'], ['painting-13.jpg', 'Fading Walls'],
  ['painting-15.jpg', 'Quiet Storm'], ['painting-17.jpg', 'Clay & Fire'], ['painting-18.jpg', 'Silhouette'],
  ['painting-19.jpg', 'The Return'], ['painting-20.jpg', 'Woven Light'], ['painting-22.jpg', 'Sacred Geometry'],
  ['painting-23.jpg', 'Homebound'], ['painting-24.jpg', 'Dust & Gold'],
];

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

// Static images
$$('img[data-img]').forEach(img => { img.src = IMG_BASE + img.dataset.img; });

// Gallery
const grid = $('#gallery-grid');
grid.innerHTML = paintings.map(([file, title], i) => `
  <div class="gallery-item relative group overflow-hidden rounded-sm bg-background break-inside-avoid mb-4 cursor-zoom-in hover-trigger" style="transition-delay:${(i % 4) * 80}ms">
    <img alt="${title.replace(/&/g, '&amp;')}" loading="lazy" class="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105 opacity-85 group-hover:opacity-100" src="${IMG_BASE + file}" />
  </div>`).join('');

// Intro loader
const word = 'ShadesOfDeraa';
$('#loader-text').innerHTML = [...word].map((c, i) => `<span style="animation-delay:${i * 90}ms">${c}</span>`).join('');
const loaderTime = word.length * 90 + 900;
setTimeout(() => $('#loader').classList.add('done'), loaderTime);
setTimeout(() => $('#loader').remove(), loaderTime + 900);

// Scroll reveal
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.12 });
$$('.reveal, .gallery-item').forEach(el => io.observe(el));
setTimeout(() => $$('#home .reveal').forEach(el => el.classList.add('in')), loaderTime + 300);

// Nav background on scroll
const nav = $('#nav');
const onScroll = () => {
  const s = window.scrollY > 50;
  nav.classList.toggle('bg-transparent', !s);
  nav.classList.toggle('py-6', !s);
  nav.classList.toggle('bg-background/80', s);
  nav.classList.toggle('backdrop-blur-sm', s);
  nav.classList.toggle('py-4', s);
  nav.classList.toggle('border-b', s);
  nav.classList.toggle('border-border/50', s);
};
window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

// Explore button
$('#explore').addEventListener('click', () => $('#gallery').scrollIntoView({ behavior: 'smooth' }));

// Mobile menu
const menu = $('#mobile-menu'), btn = $('#menu-btn');
const setMenu = open => {
  menu.classList.toggle('hidden', !open); menu.classList.toggle('flex', open);
  btn.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
};
btn.addEventListener('click', () => setMenu(menu.classList.contains('hidden')));
$$('.m-link').forEach(a => a.addEventListener('click', () => setMenu(false)));

// Custom cursor
const dot = $('#cursor-dot'), ring = $('#cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx - 6}px, ${my - 6}px)`; });
(function loop() {
  rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15;
  const size = ring.classList.contains('hovering') ? 32 : 24;
  ring.style.transform = `translate(${rx - size}px, ${ry - size}px)`;
  requestAnimationFrame(loop);
})();
document.addEventListener('mouseover', e => ring.classList.toggle('hovering', !!e.target.closest('a, button, .hover-trigger, input, textarea')));

// Lightbox
const lb = $('#lightbox'), lbImg = $('#lightbox-img');
grid.addEventListener('click', e => {
  const img = e.target.closest('.gallery-item')?.querySelector('img'); if (!img) return;
  lbImg.src = img.src; lbImg.alt = img.alt; lb.classList.remove('hidden'); lb.classList.add('flex');
});
const closeLb = () => { lb.classList.add('hidden'); lb.classList.remove('flex'); };
lb.addEventListener('click', closeLb);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeLb(); setMenu(false); } });

// Inquiry form: opens the visitor's email app addressed to the studio
$('#inquiry').addEventListener('submit', e => {
  e.preventDefault();
  const v = id => $('#' + id).value.trim();
  const body = `${v('message')}\n\nName: ${v('name')}\nEmail: ${v('email')}${v('phone') ? '\nPhone: ' + v('phone') : ''}`;
  window.location.href = `mailto:chideraaejiaga@gmail.com?subject=${encodeURIComponent('Inquiry from ' + v('name'))}&body=${encodeURIComponent(body)}`;
});
