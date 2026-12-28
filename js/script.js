/* =========================================================
   ANKA Digital Studio — Diamond Cursor + Hero Slide + Strip Tabs + Metrics + Horizontal Scroll
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  const finishPreloader = () => {
    if (preloader) preloader.classList.add('is-done');
    document.body.classList.add('is-loaded');
  };
  window.addEventListener('load', () => setTimeout(finishPreloader, 600));
  setTimeout(finishPreloader, 1600);

  const progressBar = document.getElementById('scrollProgress');
  const header = document.getElementById('siteHeader');
  const heroWrapper = document.getElementById('top');
  const slides = document.querySelectorAll('.hero-slide');
  const heroLinks = document.querySelectorAll('.hero-slide .editorial-link');
  const railButtons = document.querySelectorAll('.rail-num');
  let currentSlide = 0;

  if (heroWrapper) {
    heroWrapper.setAttribute('data-active-slide', '0');
  }

  const hSection = document.querySelector('.projects-horizontal-wrapper');
  const hTrack = document.getElementById('projectsTrack');
  const hFill = document.getElementById('hProgressFill');
  const hCounter = document.getElementById('projectsCounter');
  const hCards = document.querySelectorAll('.h-project-card');
  let maxHorizontalMove = 0;

  const updateHorizontalHeight = () => {
    if (!hSection || !hTrack) return;
    maxHorizontalMove = Math.max(0, hTrack.scrollWidth - window.innerWidth + 140);
    hSection.style.height = `${window.innerHeight + maxHorizontalMove}px`;
  };

  window.addEventListener('resize', updateHorizontalHeight);
  window.addEventListener('load', updateHorizontalHeight);
  updateHorizontalHeight();

  const setActiveSlide = (nextIndex) => {
    if (nextIndex === currentSlide || !slides[nextIndex]) return;

    const prevEl = slides[currentSlide];
    const nextEl = slides[nextIndex];

    prevEl.classList.remove('is-active');
    prevEl.classList.add('is-exit');
    setTimeout(() => prevEl.classList.remove('is-exit'), 650);

    nextEl.classList.add('is-active');
    railButtons.forEach((btn, idx) => btn.classList.toggle('active', idx === nextIndex));

    if (heroWrapper) {
      heroWrapper.setAttribute('data-active-slide', String(nextIndex));
    }
    currentSlide = nextIndex;
  };

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) {
      progressBar.style.width = `${docHeight > 0 ? (scrollTop / docHeight) * 100 : 0}%`;
    }

    if (header) {
      header.classList.toggle('is-scrolled', scrollTop > 40);
    }

    if (heroWrapper && slides.length > 0) {
      const scrollableHeroHeight = heroWrapper.offsetHeight - window.innerHeight;
      if (scrollableHeroHeight > 0) {
        const ratio = Math.min(Math.max(scrollTop / scrollableHeroHeight, 0), 1);
        const clampedRatio = Math.min(ratio, 0.999);
        setActiveSlide(Math.floor(clampedRatio * slides.length));

        const lineFill = (0.25 + ratio * 0.75).toFixed(3);
        heroLinks.forEach((link) => link.style.setProperty('--line-progress', lineFill));
      }
    }

    if (hSection && hTrack) {
      const sectionTop = hSection.offsetTop;
      const scrollable = hSection.offsetHeight - window.innerHeight;
      if (scrollable > 0) {
        const progress = Math.min(Math.max((scrollTop - sectionTop) / scrollable, 0), 1);
        hTrack.style.transform = `translate3d(${-progress * maxHorizontalMove}px, 0, 0)`;
        if (hFill) hFill.style.width = `${progress * 100}%`;

        if (hCounter && hCards.length > 0) {
          const activeCardIndex = Math.min(hCards.length, Math.floor(progress * hCards.length) + 1);
          const pad = (n) => String(n).padStart(2, '0');
          hCounter.textContent = `${pad(activeCardIndex)} / ${pad(hCards.length)}`;
        }
      }
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  railButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!heroWrapper) return;
      const targetIndex = Number(btn.dataset.slide);
      const scrollableHeroHeight = heroWrapper.offsetHeight - window.innerHeight;
      const step = scrollableHeroHeight / slides.length;
      window.scrollTo({ top: Math.round(step * targetIndex + 10), behavior: 'smooth' });
    });
  });

  // Hizmetler Sekmeleri
  const stripTabs = document.querySelectorAll('.strip-tab');
  const stripPanels = document.querySelectorAll('.strip-panel');
  const activateStripService = (id) => {
    stripTabs.forEach((tab) => {
      const active = tab.dataset.service === id;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    stripPanels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.dataset.detail === id);
    });
  };
  stripTabs.forEach((tab) => {
    tab.addEventListener('click', () => activateStripService(tab.dataset.service));
    tab.addEventListener('mouseenter', () => activateStripService(tab.dataset.service));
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
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // Rakamlarla Anka Sayacı (Tek seferlik, sabit genişlikli, takılmayan sayım)
  const metricsList = document.querySelector('.metrics-compact-list');
  if (metricsList) {
    const metricItems = metricsList.querySelectorAll('.metric-mini');
    let metricsStarted = false;
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const animateMetrics = () => {
      if (metricsStarted) return;
      metricsStarted = true;
      metricsList.classList.add('is-animated');

      const duration = 950;
      const start = performance.now();

      metricItems.forEach((item) => {
        const target = Number(item.dataset.target || 0);
        const suffix = item.dataset.suffix || '';
        const numEl = item.querySelector('strong');
        if (!numEl) return;

        let lastText = '';
        const tick = (now) => {
          const t = Math.min((now - start) / duration, 1);
          const current = t >= 1 ? target : Math.round(target * easeOutCubic(t));
          const nextText = `${current}${suffix}`;

          if (nextText !== lastText) {
            numEl.textContent = nextText;
            lastText = nextText;
          }
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    };

    if ('IntersectionObserver' in window) {
      const metricsObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            animateMetrics();
            metricsObserver.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      metricsObserver.observe(metricsList);
    } else {
      animateMetrics();
    }
  }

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
      el.addEventListener('mouseenter', () => { halo.classList.add('is-label'); core.classList.add('is-hidden'); if (label) label.textContent = el.dataset.cursor; });
      el.addEventListener('mouseleave', () => { halo.classList.remove('is-label'); core.classList.remove('is-hidden'); if (label) label.textContent = ''; });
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
  const setMenuState = (isOpen) => {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    document.body.classList.toggle('menu-open', isOpen);
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      setMenuState(!mobileMenu.classList.contains('is-open'));
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuState(false));
    });
  }

  // Modals
  const PROJECT_SLUGS = {
    'Başarı Hastanesi': 'ozel-basari-hastanesi',
    'Bahadır Group': 'bahadir-group',
    'Öz Börek': 'oz-borek',
    'Dr. Recep Ceviz': 'dr-recep-ceviz-klinigi',
    'Tekirdağ Perde Sarayı': 'tekirdag-perde-sarayi',
  };

  const projectModal = document.getElementById('projectModal');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalMeta = document.getElementById('modalMeta');
  const modalDesc = document.getElementById('modalDesc');
  const modalDetailLink = document.getElementById('modalDetailLink');

  hCards.forEach((card) => {
    card.addEventListener('click', () => {
      if (!projectModal) return;
      const title = card.dataset.title || '';
      const slug = PROJECT_SLUGS[title] || 'bahadir-group';

      if (modalImg) { modalImg.src = card.dataset.img; modalImg.alt = title; }
      if (modalTitle) modalTitle.textContent = title;
      if (modalMeta) modalMeta.textContent = `${card.dataset.category} — ${card.dataset.year}`;
      if (modalDesc) modalDesc.textContent = card.dataset.desc;
      if (modalDetailLink) modalDetailLink.href = `proje-detay.html?proje=${slug}`;

      projectModal.classList.add('is-open');
      projectModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeProjectModal = () => {
    if (!projectModal) return;
    projectModal.classList.remove('is-open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  document.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeProjectModal));

  const contactModal = document.getElementById('contactModal');
  const openContactBtn = document.getElementById('openContactModal');
  const headerContactBtn = document.getElementById('headerContactBtn');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  const openContactModal = () => {
    if (!contactModal) return;
    contactModal.classList.add('is-open');
    contactModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  if (openContactBtn) openContactBtn.addEventListener('click', openContactModal);
  if (headerContactBtn) {
    headerContactBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openContactModal();
    });
  }

  const closeContactModal = () => {
    if (!contactModal) return;
    contactModal.classList.remove('is-open');
    contactModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  document.querySelectorAll('[data-close-contact]').forEach((el) => el.addEventListener('click', closeContactModal));

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (formStatus) formStatus.textContent = 'Mesajınız alındı. En kısa sürede dönüş yapacağız.';
      contactForm.reset();
      setTimeout(closeContactModal, 1800);
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeProjectModal(); closeContactModal(); setMenuState(false); }
  });
});