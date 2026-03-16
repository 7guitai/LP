'use strict';

// ── Sample badge ──────────────────────────────────────────────
document.getElementById('sampleBadgeClose').addEventListener('click', () => {
  document.getElementById('sampleBadge').classList.add('hidden');
});

// ── Header scroll ─────────────────────────────────────────────
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ── Mobile drawer ─────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const drawer    = document.getElementById('drawer');

hamburger.addEventListener('click', () => {
  const open = drawer.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
  drawer.setAttribute('aria-hidden', !open);
  document.body.style.overflow = open ? 'hidden' : '';
});

drawer.querySelectorAll('.drawer__link').forEach(link => {
  link.addEventListener('click', closeDrawer);
});

function closeDrawer() {
  drawer.classList.remove('open');
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Close on backdrop click
drawer.addEventListener('click', e => {
  if (e.target === drawer) closeDrawer();
});

// ── Smooth scroll with header offset ─────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const id = anchor.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    closeDrawer();
    const top = target.getBoundingClientRect().top + window.scrollY - header.offsetHeight - 8;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ── Scroll reveal ─────────────────────────────────────────────
const revealObs = new IntersectionObserver(
  entries => entries.forEach((entry, i) => {
    if (!entry.isIntersecting) return;
    setTimeout(() => entry.target.classList.add('visible'), i * 90);
    revealObs.unobserve(entry.target);
  }),
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.fade-up').forEach(el => revealObs.observe(el));

// ── FAQ accordion ─────────────────────────────────────────────
document.querySelectorAll('.faq-item__q').forEach(btn => {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    const answer = btn.nextElementSibling;

    // Close all others
    document.querySelectorAll('.faq-item__q').forEach(b => {
      if (b !== btn) {
        b.setAttribute('aria-expanded', 'false');
        b.nextElementSibling.style.maxHeight = null;
      }
    });

    btn.setAttribute('aria-expanded', !expanded);
    if (expanded) {
      answer.style.maxHeight = null;
    } else {
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

// ── LINE FAB: hide when hero is visible ───────────────────────
const lineFab = document.getElementById('lineFab');
const hero = document.querySelector('.hero');

new IntersectionObserver(
  ([entry]) => lineFab.classList.toggle('hidden', entry.isIntersecting),
  { threshold: 0.2 }
).observe(hero);
