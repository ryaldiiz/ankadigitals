/* =========================================================
   ANKA Digital Studio — Hakkımızda Sayfası Etkileşim & Animasyonlar
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  const finishLoad = () => {
    if (preloader) preloader.classList.add('is-done');
    document.body.classList.add('is-loaded');
  };
  window.addEventListener('load', () => setTimeout(finishLoad, 500));
  setTimeout(finishLoad, 1500);

  const progressBar = document.getElementById('scrollProgress');
  const header = document.getElementById('siteHeader');
  const arcGroup = document.getElementById('aboutArcGroup');
  const heroBgImg = document.getElementById('aboutBgImg');
  const stageLight = document.getElementById('aboutStageLight');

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
      if (heroBgImg) {
        heroBgImg.style.transform = `translate3d(0, ${scrollTop * 0.07}px, 0) scale(1.04)`;
      }
      if (stageLight) {
        stageLight.style.transform = `translate3d(${scrollTop * -0.02}px, ${scrollTop * 0.03}px, 0)`;
      }
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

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
    { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // Rakamlarla Anka Sayacı (Ana sayfadaki sakin kademeli eğri)
  const metricsList = document.querySelector('.about-metrics-list');
  if (metricsList) {
    const metricItems = metricsList.querySelectorAll('.about-metric');
    let metricsStarted = false;
    const easeOutQuint = (t) => 1 - Math.pow(1 - t, 5);

    const animateMetrics = () => {
      if (metricsStarted) return;
      metricsStarted = true;
      metricsList.classList.add('is-animated');

      metricItems.forEach((item, idx) => {
        const target = Number(item.dataset.target || 0);
        const suffix = item.dataset.suffix || '';
        const numEl = item.querySelector('strong');
        if (!numEl) return;

        const delay = idx * 170;
        const duration = 1850;
        let lastText = '';

        setTimeout(() => {
          const start = performance.now();
          const tick = (now) => {
            const rawP = Math.min((now - start) / duration, 1);
            const blended = rawP * 0.25 + easeOutQuint(rawP) * 0.75;
            const current = rawP >= 1 ? target : Math.round(target * blended);
            const nextText = `${current}${suffix}`;
            if (nextText !== lastText) {
              numEl.textContent = nextText;
              lastText = nextText;
            }
            if (rawP < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }, delay);
      });
    };

    const checkMetricsInView = () => {
      if (metricsStarted) return;
      const rect = metricsList.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) animateMetrics();
    };

    if ('IntersectionObserver' in window) {
      const metricsObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            animateMetrics();
            metricsObserver.disconnect();
          }
        },
        { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
      );
      metricsObserver.observe(metricsList);
    }

    window.addEventListener('scroll', checkMetricsInView, { passive: true });
    window.addEventListener('resize', checkMetricsInView, { passive: true });
    requestAnimationFrame(checkMetricsInView);
  }

  // Diamond Cursor
  const core = document.querySelector('.cursor-core');
  const halo = document.querySelector('.cursor-halo');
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