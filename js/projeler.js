/* =========================================================
   ANKA Digital Studio — Projeler Sayfası Etkileşim & Filtre
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  const finishLoad = () => {
    if (preloader) preloader.classList.add('is-done');
    document.body.classList.add('is-loaded');
  };
  window.addEventListener('load', () => setTimeout(finishLoad, 450));
  setTimeout(finishLoad, 1400);

  const progressBar = document.getElementById('scrollProgress');
  const header = document.getElementById('siteHeader');
  const arcGroup = document.getElementById('projectsArcGroup');
  const heroBgImg = document.getElementById('projectsBgImg');

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) {
      progressBar.style.width = `${docHeight > 0 ? (scrollTop / docHeight) * 100 : 0}%`;
    }
    if (header) header.classList.toggle('is-scrolled', scrollTop > 40);

    if (scrollTop < window.innerHeight * 1.2) {
      if (arcGroup) {
        arcGroup.style.transform = `translate3d(${scrollTop * -0.03}px, ${scrollTop * 0.04}px, 0) rotate(${scrollTop * -0.006}deg)`;
      }
      if (heroBgImg && window.innerWidth > 820) {
        heroBgImg.style.transform = `translate3d(0, ${scrollTop * 0.06}px, 0) scale(1.04)`;
      }
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Sektör Filtreleme
  const tabs = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('.project-card');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      cards.forEach((card) => {
        const cats = (card.dataset.categories || '').split(' ');
        const match = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !match);
        if (match) {
          requestAnimationFrame(() => card.classList.add('is-visible'));
        }
      });
    });
  });

  // Scroll Reveal
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // Diamond Cursor
  const core = document.querySelector('.cursor-core');
  const halo = document.querySelector('.cursor-halo');
  const label = document.querySelector('.cursor-label');

  if (core && halo && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = 0, mouseY = 0, haloX = 0, haloY = 0;
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      core.style.opacity = '1'; halo.style.opacity = '1';
      core.style.left = `${mouseX}px`; core.style.top = `${mouseY}px`;
    });
    const animateHalo = () => {
      haloX += (mouseX - haloX) * 0.12; haloY += (mouseY - haloY) * 0.12;
      halo.style.left = `${haloX}px`; halo.style.top = `${haloY}px`;
      requestAnimationFrame(animateHalo);
    };
    animateHalo();

    document.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('mouseenter', () => { halo.classList.add('is-link'); core.classList.add('is-link'); });
      el.addEventListener('mouseleave', () => { halo.classList.remove('is-link'); core.classList.remove('is-link'); });
    });
    document.querySelectorAll('[data-cursor]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        halo.classList.add('is-label');
        core.classList.add('is-hidden');
        if (label) label.textContent = el.dataset.cursor;
      });
      el.addEventListener('mouseleave', () => {
        halo.classList.remove('is-label');
        core.classList.remove('is-hidden');
        if (label) label.textContent = '';
      });
    });
  }

  // Magnetic Buttons
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.magnetic').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - rect.left - rect.width / 2) * 0.2}px, ${(e.clientY - rect.top - rect.height / 2) * 0.2}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = 'translate(0, 0)'; });
    });
  }

  // Mobile Menu
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
});