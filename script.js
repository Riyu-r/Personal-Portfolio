// script.js

// ── Typewriter effect ──
const roles = ['Fullstack Developer', 'UI/UX Designer', 'Cyclist', 'Gamer', 'Gymrat'];
let ri = 0, ci = 0, deleting = false;
const el = document.getElementById('typed');

function type() {
  if (!el) return;
  const word = roles[ri];
  if (!deleting) {
    el.textContent = word.slice(0, ++ci);
    if (ci === word.length) { 
      deleting = true; 
      setTimeout(type, 1600); 
      return; 
    }
  } else {
    el.textContent = word.slice(0, --ci);
    if (ci === 0) { 
      deleting = false; 
      ri = (ri + 1) % roles.length; 
    }
  }
  setTimeout(type, deleting ? 50 : 90);
}
type();

// ── Scroll reveal & skill bars animation ──
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      const bars = entry.target.querySelectorAll('.skill-bar-fill');
      bars.forEach(bar => {
        const widthVal = bar.getAttribute('data-width');
        if (widthVal && !bar.style.width) {
          bar.style.width = widthVal + '%';
        }
      });
    }
  });
}, { threshold: 0.2 });

revealEls.forEach(el => observer.observe(el));

// Fallback for initial visible sections
window.addEventListener('load', () => {
  revealEls.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      section.classList.add('visible');
      const bars = section.querySelectorAll('.skill-bar-fill');
      bars.forEach(bar => {
        const widthVal = bar.getAttribute('data-width');
        if (widthVal && !bar.style.width) bar.style.width = widthVal + '%';
      });
    }
  });
});

// ── Active nav highlight on scroll ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
  let current = '';
  const scrollPos = window.scrollY + 150;
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionBottom = sectionTop + section.offsetHeight;
    if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === '#' + current) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNav);
updateActiveNav();