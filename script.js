/* ============================================================
   DAR TIKIOUINE — page behaviour
   Plain JavaScript, no libraries. Nothing here is required to
   read the page: it only adds polish (sticky bar, mobile menu,
   the "today" row in the hours table, and scroll animations).
   ============================================================ */
(function () {
  'use strict';

  // Tell the CSS that JavaScript is running, so the scroll animations
  // can start hidden. Without JS the page is fully visible.
  document.documentElement.classList.add('js-anim');

  /* ---------- 1. Sticky navigation background + floating button ---------- */
  var nav = document.getElementById('nav');
  var hero = document.querySelector('.hero');
  var waFloat = document.querySelector('.wa-float');
  function onScroll() {
    if (window.scrollY > 40) {
      nav.classList.add('nav--solid');
    } else {
      nav.classList.remove('nav--solid');
    }
    // The round WhatsApp button only appears once the hero is mostly
    // scrolled past, so it never covers the hero text or the rating row.
    if (waFloat) {
      var limit = (hero ? hero.offsetHeight : 600) * 0.7;
      waFloat.classList.toggle('is-visible', window.scrollY > limit);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 2. Mobile menu (drawer) ---------- */
  var drawer = document.getElementById('drawer');
  var openBtn = document.getElementById('navToggle');
  var closeBtn = document.getElementById('drawerClose');

  function openDrawer() {
    drawer.setAttribute('data-open', 'true');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    drawer.setAttribute('data-open', 'false');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  openBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);

  // every link inside the drawer closes it after navigating
  drawer.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeDrawer);
  });

  // Escape closes the drawer
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer.getAttribute('data-open') === 'true') {
      closeDrawer();
    }
  });

  /* ---------- 3. Highlight today in the opening-hours table ----------
     Each <tr> in the hours table has data-day="0-6" (0 = Sunday).
     Change the hours text in index.html; this only adds the badge. */
  var today = new Date().getDay();
  document.querySelectorAll('.hours tr').forEach(function (row) {
    if (Number(row.getAttribute('data-day')) === today) {
      row.setAttribute('data-today', 'true');
    }
  });

  /* ---------- 4. Fade sections in as they scroll into view ---------- */
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach(function (item) { io.observe(item); });
  } else {
    // very old browsers: show everything
    revealItems.forEach(function (item) { item.classList.add('is-in'); });
  }

  // Safety net: if the observer never fires (old browser, print, screenshot),
  // show everything after a couple of seconds anyway.
  window.setTimeout(function () {
    document.querySelectorAll('.reveal:not(.is-in)').forEach(function (el) {
      el.classList.add('is-in');
    });
  }, 2200);

  /* ---------- 5. Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  /* ---------- 6. Portfolio demo markings ---------- */
  // Keep the fixed "Portfolio concept" bar's real height in a CSS variable,
  // so the navbar and the hero always sit below it (the bar wraps on phones).
  var demoBar = document.getElementById('demoBar');
  function measureDemoBar() {
    if (!demoBar) { return; }
    document.documentElement.style.setProperty('--demo-h', demoBar.offsetHeight + 'px');
  }
  measureDemoBar();
  window.addEventListener('resize', measureDemoBar);
  if (demoBar && window.ResizeObserver) { new ResizeObserver(measureDemoBar).observe(demoBar); }

  // The booking buttons open a small in-page note instead of a real WhatsApp
  // number: this demo is not a real restaurant, so there is nobody to message.
  var demoNote = document.getElementById('demo-note');
  if (demoNote) {
    var openNote = function (event) {
      event.preventDefault();
      demoNote.setAttribute('data-open', 'true');
      demoNote.setAttribute('aria-hidden', 'false');
      var closeBtn = demoNote.querySelector('[data-demo-close]');
      if (closeBtn) { closeBtn.focus(); }
    };
    var closeNote = function () {
      demoNote.setAttribute('data-open', 'false');
      demoNote.setAttribute('aria-hidden', 'true');
    };
    document.querySelectorAll('[data-demo-note]').forEach(function (el) {
      el.addEventListener('click', openNote);
    });
    demoNote.addEventListener('click', function (event) {
      if (event.target === demoNote || event.target.closest('[data-demo-close]')) { closeNote(); }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && demoNote.getAttribute('data-open') === 'true') { closeNote(); }
    });
  }
})();
