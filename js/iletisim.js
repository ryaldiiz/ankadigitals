/* =========================================================
   ANKA Digital Studio — İletişim Sayfası Etkileşim & Animasyonlar
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      if (preloader) preloader.classList.add('is-done');
      document.body.classList.add('is-loaded');
    }, 500);
  });
  setTimeout(() => {
    if (preloader) preloader.classList.add('is-done');
    document.body.classList.add('is-loaded');
  }, 1500);

  const progressBar = document.getElementById('scrollProgress');
  const header = document.getElementById('siteHeader');
  const arcGroup = document.getElementById('contactArcGroup');
  const heroBgImg = document.getElementById('contactBgImg');
  const heroContactLink = document.getElementById('heroContactLink');
  const fullNameInput = document.getElementById('fullName');

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) {
      progressBar.style.width = `${docHeight > 0 ? (scrollTop / docHeight) * 100 : 0}%`;
    }
    if (header) {
      header.classList.toggle('is-scrolled', scrollTop > 40);
    }

    if (scrollTop < window.innerHeight * 1.2) {
      if (arcGroup) {
        arcGroup.style.transform = `translate3d(${scrollTop * -0.03}px, ${scrollTop * 0.04}px, 0) rotate(${scrollTop * -0.006}deg)`;
      }
      if (heroBgImg) {
        heroBgImg.style.transform = `translate3d(4%, calc(6% + ${scrollTop * 0.08}px), 0) scale(1.06)`;
      }
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (heroContactLink && fullNameInput) {
    heroContactLink.addEventListener('click', () => {
      setTimeout(() => {
        fullNameInput.focus({ preventScroll: true });
      }, 450);
    });
  }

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

  // Hizmet chip seçimi (çoklu seçim destekli)
  const chips = document.querySelectorAll('.service-chips .chip');
  const hiddenServices = document.getElementById('selectedServices');

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('is-selected');
      const selected = Array.from(chips)
        .filter((c) => c.classList.contains('is-selected'))
        .map((c) => c.dataset.value);
      if (hiddenServices) hiddenServices.value = selected.join(', ');
    });
  });

  // E-posta / Telefon tek tıkla kopyala
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        const oldText = btn.textContent;
        btn.textContent = 'Kopyalandı';
        btn.classList.add('is-copied');
        setTimeout(() => {
          btn.textContent = oldText;
          btn.classList.remove('is-copied');
        }, 1600);
      } catch {
        btn.textContent = 'Seçip kopyala';
      }
    });
  });

  // Form doğrulama & gönderim simülasyonu
  const form = document.getElementById('contactPageForm');
  const feedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('submitBtn');

  if (form && feedback && submitBtn) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        feedback.textContent = 'Lütfen zorunlu (*) alanları eksiksiz doldurun.';
        return;
      }

      const btnSpan = submitBtn.querySelector('span');
      if (btnSpan) btnSpan.textContent = 'Gönderiliyor...';
      submitBtn.disabled = true;

      setTimeout(() => {
        feedback.textContent = 'Mesajınız alındı. En kısa sürede dönüş yapacağız.';
        form.reset();
        chips.forEach((c, idx) => c.classList.toggle('is-selected', idx === 0));
        if (hiddenServices) hiddenServices.value = 'Sosyal Medya Yönetimi';
        if (btnSpan) btnSpan.textContent = 'Mesaj gönder';
        submitBtn.disabled = false;
      }, 650);
    });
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

    document.querySelectorAll('a, button, .chip').forEach((el) => {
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