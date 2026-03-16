/* ===========================
   Header scroll effect
=========================== */
const header = document.getElementById('header');

function updateHeader() {
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

/* ===========================
   Hamburger / Mobile Menu
=========================== */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileOverlay = document.getElementById('mobileOverlay');
const mobileClose = document.getElementById('mobileClose');

function openMenu() {
  hamburger.classList.add('active');
  mobileMenu.classList.add('active');
  mobileOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  hamburger.classList.remove('active');
  mobileMenu.classList.remove('active');
  mobileOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  if (mobileMenu.classList.contains('active')) {
    closeMenu();
  } else {
    openMenu();
  }
});

mobileClose.addEventListener('click', closeMenu);
mobileOverlay.addEventListener('click', closeMenu);

// Close menu when a link is clicked
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMenu);
});

/* ===========================
   Scroll reveal
=========================== */
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

reveals.forEach(el => revealObserver.observe(el));

/* ===========================
   Floating LINE button visibility
=========================== */
const floatLine = document.getElementById('floatLine');
const lineCta = document.getElementById('line-booking');

const floatObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      floatLine.classList.add('hidden');
    } else {
      floatLine.classList.remove('hidden');
    }
  });
}, { threshold: 0.3 });

if (lineCta) floatObserver.observe(lineCta);

/* ===========================
   Smooth anchor scroll
=========================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ===========================
   Counter animation (badges)
=========================== */
function animateCounter(el, target, suffix, duration = 1200) {
  const start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(start + (target - start) * eased);
    el.textContent = value.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const badgesEl = document.querySelector('.hero-badges');
let badgeAnimated = false;

if (badgesEl) {
  const badgeObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !badgeAnimated) {
      badgeAnimated = true;
      const nums = badgesEl.querySelectorAll('.badge-num');
      // 1,200名以上
      const n0 = nums[0];
      const n0Text = n0.innerHTML;
      animateCounter({ set textContent(v) { n0.innerHTML = v + '<small>名以上</small>'; } }, 1200, '', 1500);
      badgeObs.unobserve(badgesEl);
    }
  }, { threshold: 0.5 });
  badgeObs.observe(badgesEl);
}
