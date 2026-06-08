/* ===================== PRELOADER ===================== */
window.addEventListener('load', () => setTimeout(() => document.getElementById('preloader').classList.add('hidden'), 800));

/* ===================== CURSOR ===================== */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0, followX = 0, followY = 0;
document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; cursor.style.left = mouseX + 'px'; cursor.style.top = mouseY + 'px'; });
(function animate() { followX += (mouseX - followX) * 0.12; followY += (mouseY - followY) * 0.12; follower.style.left = followX + 'px'; follower.style.top = followY + 'px'; requestAnimationFrame(animate); })();
document.querySelectorAll('a,button,.project-card,.stat-card,.cert-card').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.style.transform = 'translate(-50%,-50%) scale(2.5)'; cursor.style.background = 'var(--accent)'; });
  el.addEventListener('mouseleave', () => { cursor.style.transform = 'translate(-50%,-50%) scale(1)'; cursor.style.background = 'var(--primary)'; });
});

/* ===================== TYPEWRITER ===================== */
const roles = ['Data Science Engineer', 'AI & Deep Learning Dev', 'IoT & Embedded Builder', 'Flutter Developer', 'LLM & GenAI Explorer'];
let ri = 0, ci = 0, del = false;
const tw = document.getElementById('typewriter');
function type() {
  const cur = roles[ri];
  tw.textContent = del ? cur.substring(0, ci - 1) : cur.substring(0, ci + 1);
  del ? ci-- : ci++;
  let d = del ? 55 : 95;
  if (!del && ci === cur.length) { d = 2000; del = true; }
  else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; d = 400; }
  setTimeout(type, d);
}
type();

/* ===================== NAVBAR ===================== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 60));

/* ===================== HAMBURGER ===================== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => { navLinks.classList.toggle('open'); hamburger.classList.toggle('open'); });
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => { navLinks.classList.remove('open'); hamburger.classList.remove('open'); }));

/* ===================== ACTIVE NAV ===================== */
document.querySelectorAll('section[id]').forEach(s => {
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
        const a = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
        if (a) a.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' }).observe(s);
});

/* ===================== SCROLL REVEAL ===================== */
const ro = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('visible'), e.target.dataset.delay || 0); ro.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.projects-grid,.certs-grid,.skills-wrapper,.stat-grid').forEach(g => {
  Array.from(g.children).forEach((c, i) => { c.dataset.reveal = ''; c.dataset.delay = i * 80; });
});
document.querySelectorAll('[data-reveal]').forEach(el => ro.observe(el));

/* ===================== PROJECT FILTER ===================== */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(c => {
      (f === 'all' || (c.dataset.category || '').includes(f)) ? c.classList.remove('hidden') : c.classList.add('hidden');
    });
  });
});

/* ===================== SCREENSHOT SLIDER ===================== */
const sliderState = {};

function slideScreenshots(trackId, dir) {
  const track = document.getElementById(trackId);
  if (!track) return;
  const total = track.children.length;
  if (!sliderState[trackId]) sliderState[trackId] = 0;
  sliderState[trackId] = (sliderState[trackId] + dir + total) % total;
  track.style.transform = `translateX(-${sliderState[trackId] * 100}%)`;

  // Update dots
  const dotsId = trackId.replace('-track', '-dots');
  const dots = document.querySelectorAll(`#${dotsId} .ss-dot`);
  dots.forEach((d, i) => d.classList.toggle('active', i === sliderState[trackId]));
}

// Auto-play sliders
document.querySelectorAll('.screenshots-track').forEach(track => {
  const id = track.id;
  setInterval(() => slideScreenshots(id, 1), 3500);
});

/* ===================== BACK TO TOP ===================== */
const backBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => backBtn.classList.toggle('show', window.scrollY > 400));
backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ===================== CONTACT FORM ===================== */
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const orig = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...'; btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
    btn.style.background = '#10b981'; btn.style.borderColor = '#10b981';
    setTimeout(() => { btn.innerHTML = orig; btn.style.background = ''; btn.style.borderColor = ''; btn.disabled = false; e.target.reset(); }, 3500);
  }, 1500);
});

/* ===================== SMOOTH SCROLL ===================== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});
