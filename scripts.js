document.addEventListener('DOMContentLoaded', function () {

  // ── HEADER SCROLL ─────────────────────────────
  const header = document.querySelector('.site-header');
  function updateHeader() {
    header && header.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // ── HAMBURGER MENU ────────────────────────────
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      const open = hamburger.classList.toggle('active');
      mobileNav.classList.toggle('open', open);
    });
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('open');
      });
    });
    document.addEventListener('click', function (e) {
      if (!header.contains(e.target) && !mobileNav.contains(e.target)) {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('open');
      }
    });
  }

  // ── HERO MOUSE PARALLAX ───────────────────────
  const heroSection = document.querySelector('.hero-section');
  const heroPlayer = document.querySelector('.hero-section .hero-player');
  const heroBgOverlay = document.querySelector('.hero-bg-overlay');

  if (heroSection && heroPlayer) {
    heroSection.addEventListener('mousemove', function (e) {
      const rect = heroSection.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
      heroPlayer.style.transform =
        'perspective(1200px) rotateY(' + (x * 8) + 'deg) rotateX(' + (-y * 8) + 'deg)';
      if (heroBgOverlay) {
        heroBgOverlay.style.transform =
          'translate(' + (-x * 20) + 'px,' + (-y * 15) + 'px)';
      }
    });
    heroSection.addEventListener('mouseleave', function () {
      heroPlayer.style.transform = '';
      if (heroBgOverlay) heroBgOverlay.style.transform = '';
    });
  }

  // ── SCROLL-BASED SPIN ─────────────────────────
  const spinEls = document.querySelectorAll('.fg-spin, .fg-spin2');
  window.addEventListener('scroll', function () {
    const s = window.scrollY;
    spinEls.forEach(function (el, i) {
      const dir = i % 2 === 0 ? 1 : -1;
      el.style.transform = 'rotate(' + (s * 0.15 * dir) + 'deg)';
    });
  }, { passive: true });

  // ── TESTIMONIALS CAROUSEL ─────────────────────
  const carousel = document.querySelector('.carousel');
  if (carousel) {
    const track = carousel.querySelector('.carousel-track');
    const slides = carousel.querySelectorAll('.carousel-slide');
    const dotsWrap = document.querySelector('.carousel-dots');
    const dots = dotsWrap ? dotsWrap.querySelectorAll('.carousel-dot') : [];
    let current = 0;
    let timer;

    function goTo(idx) {
      current = (idx + slides.length) % slides.length;
      track.style.transform = 'translateX(-' + (current * 100) + '%)';
      dots.forEach(function (d, i) { d.classList.toggle('active', i === current); });
    }

    function next() { goTo(current + 1); }

    function startAuto() { timer = setInterval(next, 7000); }
    function stopAuto() { clearInterval(timer); }

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () { stopAuto(); goTo(i); startAuto(); });
    });

    let tx = 0;
    carousel.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; stopAuto(); }, { passive: true });
    carousel.addEventListener('touchend', function (e) {
      const diff = tx - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) goTo(current + (diff > 0 ? 1 : -1));
      startAuto();
    });

    carousel.addEventListener('mouseenter', stopAuto);
    carousel.addEventListener('mouseleave', startAuto);

    goTo(0);
    startAuto();
  }

  // ── SCROLL REVEAL ─────────────────────────────
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { obs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('revealed'); });
  }

  // ── ACTIVE NAV LINK ───────────────────────────
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a, .mobile-nav a').forEach(function (a) {
    const href = a.getAttribute('href') || '';
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // ── CONTACT FORM ──────────────────────────────
  document.querySelectorAll('.contact-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      const orig = btn.textContent;
      btn.textContent = 'Message Sent!';
      btn.style.background = '#000';
      form.reset();
      setTimeout(function () { btn.textContent = orig; btn.style.background = ''; }, 3000);
    });
  });

});
