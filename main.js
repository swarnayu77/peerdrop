const burgerBtn = document.getElementById('burgerBtn');
const menuOverlay = document.getElementById('menuOverlay');
const mobileMenu = document.getElementById('mobileMenu');
const bgVideo = document.querySelector('.bg-video');
const navLinks = document.querySelectorAll('.nav-link, .mobile-link');
const logoLink = document.querySelector('.logo');
const mobileSignIn = document.querySelector('.mobile-sign-in');
const statsGrid = document.getElementById('statsGrid');
const statValues = document.querySelectorAll('.stat-value');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Mobile menu state */
function setMenuOpen(open) {
  if (!burgerBtn || !menuOverlay || !mobileMenu) return;
  burgerBtn.classList.toggle('is-open', open);
  burgerBtn.setAttribute('aria-expanded', String(open));
  burgerBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menuOverlay.hidden = !open;
  mobileMenu.hidden = !open;
  document.body.classList.toggle('menu-open', open);
}

if (burgerBtn) {
  burgerBtn.addEventListener('click', () => {
    const isOpen = burgerBtn.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });
}

if (menuOverlay) {
  menuOverlay.addEventListener('click', () => setMenuOpen(false));
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && document.body.classList.contains('menu-open')) {
    setMenuOpen(false);
    if (burgerBtn) burgerBtn.focus();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 720 && document.body.classList.contains('menu-open')) {
    setMenuOpen(false);
  }
});

function setActiveNav(target) {
  if (!target) return;
  navLinks.forEach((el) => {
    el.classList.toggle('is-active', el.getAttribute('data-nav') === target);
  });
}

/* Active nav state + close mobile menu on link click */
navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    setActiveNav(link.getAttribute('data-nav'));
    setMenuOpen(false);

    if (link.getAttribute('href') === '#home') {
      event.preventDefault();
    }
  });
});

if (logoLink) {
  logoLink.addEventListener('click', (event) => {
    setActiveNav('home');
    setMenuOpen(false);
    if (logoLink.getAttribute('href') === '#home') {
      event.preventDefault();
    }
  });
}

if (mobileSignIn) {
  mobileSignIn.addEventListener('click', () => setMenuOpen(false));
}

/* Release forwards-filled entrance animations so hover states transition natively */
document.querySelectorAll('.anim').forEach((el) => {
  if (el.classList.contains('headline')) return;
  if (prefersReducedMotion) {
    el.classList.add('is-settled');
    return;
  }
  el.addEventListener('animationend', function onEnd(event) {
    if (event.target !== el) return;
    el.classList.add('is-settled');
    el.removeEventListener('animationend', onEnd);
  });
});

/* Stats count-up (easeOutCubic, duration 1500 + i*80ms, offset 480 + i*90ms) */
function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function formatStat(value, decimals, suffix) {
  return `${value.toFixed(decimals)}${suffix}`;
}

function runStatsCountUp() {
  statValues.forEach((el, index) => {
    const target = parseFloat(el.dataset.target || '0');
    const suffix = el.dataset.suffix || '';
    const decimals = parseInt(el.dataset.decimals || '0', 10);

    if (prefersReducedMotion) {
      el.textContent = formatStat(target, decimals, suffix);
      return;
    }

    const duration = 1500 + index * 80;
    const delay = 480 + index * 90;
    const startAt = performance.now() + delay;

    function tick(now) {
      if (now < startAt) {
        requestAnimationFrame(tick);
        return;
      }
      const progress = Math.min((now - startAt) / duration, 1);
      const current = target * easeOutCubic(progress);
      el.textContent = formatStat(current, decimals, suffix);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = formatStat(target, decimals, suffix);
      }
    }

    el.textContent = formatStat(0, decimals, suffix);
    requestAnimationFrame(tick);
  });
}

if (statsGrid && statValues.length > 0) {
  if ('IntersectionObserver' in window) {
    let hasRun = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (hasRun) return;
        if (entries.some((entry) => entry.isIntersecting)) {
          hasRun = true;
          runStatsCountUp();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(statsGrid);
  } else {
    runStatsCountUp();
  }
}

/* Smooth autoplay safeguard for the muted background video */
if (bgVideo) {
  bgVideo.muted = true;
  const tryPlay = () => {
    const promise = bgVideo.play();
    if (promise && typeof promise.catch === 'function') {
      promise.catch(() => {});
    }
  };
  tryPlay();
  window.addEventListener('pointerdown', tryPlay, { once: true, passive: true });
}
