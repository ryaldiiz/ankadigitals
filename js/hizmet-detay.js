/* =========================================================
   ANKA Digital Studio — Hizmet Detay Şablon Motoru
   Kullanım: hizmet-detay.html?hizmet=sosyal-medya
   ========================================================= */

const SERVICES_DATA = {
  'sosyal-medya': {
    titleLines: ['Sosyal Medya', 'Yönetimi'],
    subtitle: 'Markanızın dijital dünyadaki sesini, kimliğini ve iletişimini birlikte oluşturuyoruz.',
    heroImg: 'img/hizmet-detay/sosyal-medya-hero.webp',
    heroPos: 'right center',
    heroOrigin: 'right center',
    heroHeight: '104%',
    heroX: '3%',
    heroY: '-1%',
    heroScale: 1.04,
    scopeImg: 'img/hizmet-detay/sosyal-medya-scope.webp',
    mediaLeft: true,
    scopeItems: [
      'İçerik stratejisi',
      'Sosyal medya tasarımı',
      'Reels ve kısa video',
      'Hesap yönetimi',
      'İçerik planlama',
      'Performans raporlama',
    ],
    steps: [
      { num: '01', title: 'Markayı tanıyoruz' },
      { num: '02', title: 'İçerik planını oluşturuyoruz' },
      { num: '03', title: 'Üretiyor, yönetiyor, ölçüyoruz' },
    ],
    cta: 'Markanızın sesini duyuralım',
  },

  'kreatif-produksiyon': {
    titleLines: ['Kreatif', 'Prodüksiyon'],
    subtitle: 'Hikâyeleri güçlü görsellere, fikirleri iz bırakan içeriklere dönüştürüyoruz.',
    heroImg: 'img/hizmet-detay/kreatif-produksiyon-hero.webp',
    heroPos: 'right bottom',
    heroOrigin: 'right bottom',
    heroHeight: '106%',
    heroX: '2%',
    heroY: '2%',
    heroScale: 1.05,
    scopeImg: 'img/hizmet-detay/kreatif-produksiyon-scope.webp',
    mediaLeft: true,
    scopeItems: [
      'Reklam filmi',
      'Reels ve TikTok',
      'Kurumsal tanıtım',
      'Profesyonel fotoğraf',
      'Drone çekimi',
      'Kurgu ve post prodüksiyon',
    ],
    steps: [
      { num: '01', title: 'Konsept ve senaryo' },
      { num: '02', title: 'Profesyonel çekim' },
      { num: '03', title: 'Kurgu ve teslim' },
    ],
    cta: 'Hikâyenizi birlikte anlatalım',
  },

  'grafik-tasarim': {
    titleLines: ['Grafik', 'Tasarım'],
    subtitle: 'Markanızın karakterini yansıtan özgün ve tutarlı bir görsel dil tasarlıyoruz.',
    heroImg: 'img/hizmet-detay/grafik-tasarim-hero.webp',
    heroPos: 'right center',
    heroOrigin: 'right center',
    heroHeight: '105%',
    heroX: '1%',
    heroY: '0%',
    heroScale: 1.06,
    scopeImg: 'img/hizmet-detay/grafik-tasarim-scope.webp',
    mediaLeft: true,
    scopeItems: [
      'Kurumsal kimlik',
      'Logo tasarımı',
      'Sosyal medya tasarımları',
      'Dijital kampanya görselleri',
      'Katalog ve sunum',
      'Basılı tasarımlar',
    ],
    steps: [
      { num: '01', title: 'Marka analizi' },
      { num: '02', title: 'Kreatif tasarım' },
      { num: '03', title: 'Revizyon ve teslim' },
    ],
    cta: 'Görsel kimliğinizi birlikte kuralım',
  },

  'dijital-reklam': {
    titleLines: ['Dijital', 'Reklam'],
    subtitle: 'Markanızı doğru kitleyle, doğru zamanda, doğru içerikle buluşturuyoruz.',
    heroImg: 'img/hizmet-detay/dijital-reklam-hero.webp',
    heroPos: 'right center',
    heroOrigin: 'right center',
    heroHeight: '105%',
    heroX: '2%',
    heroY: '0%',
    heroScale: 1.05,
    scopeImg: 'img/hizmet-detay/dijital-reklam-scope.webp',
    mediaLeft: false,
    scopeItems: [
      'Meta reklam yönetimi',
      'Hedef kitle stratejisi',
      'Reklam kreatifleri',
      'Kampanya optimizasyonu',
      'Performans takibi',
      'Raporlama',
    ],
    steps: [
      { num: '01', title: 'Hedefleri belirliyoruz' },
      { num: '02', title: 'Kampanyayı kurguluyoruz' },
      { num: '03', title: 'Ölçüyor ve optimize ediyoruz' },
    ],
    cta: 'Görünürlüğü birlikte büyütelim',
  },

  'web-yazilim': {
    titleLines: ['Web Tasarım &', 'Yazılım'],
    subtitle: 'Estetik, hızlı ve işlevsel dijital deneyimler geliştiriyoruz.',
    heroImg: 'img/hizmet-detay/web-yazilim-hero.webp',
    heroPos: 'right bottom',
    heroOrigin: 'right bottom',
    heroHeight: '106%',
    heroX: '3%',
    heroY: '3%',
    heroScale: 1.04,
    scopeImg: 'img/hizmet-detay/web-yazilim-scope.webp',
    mediaLeft: true,
    scopeItems: [
      'Kurumsal web siteleri',
      'Arayüz tasarımı',
      'Özel web geliştirme',
      'WordPress entegrasyonu',
      'Mobil uyum',
      'Performans ve SEO altyapısı',
    ],
    steps: [
      { num: '01', title: 'İhtiyaç analizi' },
      { num: '02', title: 'Tasarım ve geliştirme' },
      { num: '03', title: 'Test ve yayına alma' },
    ],
    cta: 'Dijital deneyiminizi birlikte tasarlayalım',
  },

  'influencer-marketing': {
    titleLines: ['Influencer', 'Marketing'],
    subtitle: 'Markaları, doğru içerik üreticileri ve yaratıcı iş birlikleriyle buluşturuyoruz.',
    heroImg: 'img/hizmet-detay/influencer-marketing-hero.webp',
    heroPos: 'right center',
    heroOrigin: 'right center',
    heroHeight: '104%',
    heroX: '2%',
    heroY: '-1%',
    heroScale: 1.04,
    scopeImg: 'img/hizmet-detay/influencer-marketing-scope.webp',
    mediaLeft: true,
    scopeItems: [
      'İçerik üreticisi seçimi',
      'İş birliği stratejisi',
      'Kreatif konsept',
      'İçerik prodüksiyonu',
      'Kampanya koordinasyonu',
      'Performans takibi',
    ],
    steps: [
      { num: '01', title: 'Marka ile eşleştiriyoruz' },
      { num: '02', title: 'İçeriği birlikte üretiyoruz' },
      { num: '03', title: 'Kampanyayı takip ediyoruz' },
    ],
    cta: 'Doğru iş birliklerini birlikte kuralım',
  },
};

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('hizmet');
  const data = SERVICES_DATA[slug] || SERVICES_DATA['sosyal-medya'];

  document.title = `${data.titleLines.join(' ')} — ANKA Digital Studio`;

  const titleEl = document.getElementById('detailTitle');
  if (titleEl) {
    const [first, second] = data.titleLines;
    titleEl.innerHTML = `
      <span class="line-mask"><span class="line">${first}</span></span>
      <span class="line-mask"><span class="line">${second}<span class="accent-square"></span></span></span>
    `;
  }

  const subEl = document.getElementById('detailSubtitle');
  if (subEl) subEl.textContent = data.subtitle;

  const heroImg = document.getElementById('detailHeroImg');
  if (heroImg) {
    heroImg.src = data.heroImg;
    heroImg.alt = `${data.titleLines.join(' ')} görseli`;
    heroImg.style.setProperty('--hero-pos', data.heroPos || 'right center');
    heroImg.style.setProperty('--hero-origin', data.heroOrigin || 'right center');
    heroImg.style.setProperty('--hero-height', data.heroHeight || '100%');
    heroImg.style.setProperty('--hero-x', data.heroX || '0%');
    heroImg.style.setProperty('--hero-y', data.heroY || '0%');
    heroImg.style.setProperty('--hero-scale', String(data.heroScale || 1));
  }

  const scopeGrid = document.getElementById('detailScopeGrid');
  if (scopeGrid) {
    scopeGrid.classList.toggle('is-media-left', Boolean(data.mediaLeft));
  }

  const scopeList = document.getElementById('detailScopeList');
  if (scopeList) {
    scopeList.innerHTML = data.scopeItems
      .map((item) => `<li><span>${item}</span></li>`)
      .join('');
  }

  const scopeImg = document.getElementById('detailScopeImg');
  if (scopeImg) {
    scopeImg.src = data.scopeImg;
    scopeImg.alt = data.titleLines.join(' ');
  }

  const stepsGrid = document.getElementById('detailStepsGrid');
  if (stepsGrid) {
    stepsGrid.innerHTML = data.steps
      .map(
        (step, idx) => `
          <article class="detail-step" style="transition-delay: ${idx * 0.1}s">
            <span class="detail-step-num">${step.num}</span>
            <h3>${step.title}</h3>
          </article>
        `
      )
      .join('');
  }

  const ctaTitle = document.getElementById('detailCtaTitle');
  if (ctaTitle) {
    ctaTitle.innerHTML = `${data.cta}<span class="accent-square large"></span>`;
  }

  // Preloader & Scroll
  const preloader = document.getElementById('preloader');
  const finishLoad = () => {
    if (preloader) preloader.classList.add('is-done');
    document.body.classList.add('is-loaded');
  };
  window.addEventListener('load', () => setTimeout(finishLoad, 450));
  setTimeout(finishLoad, 1400);

  const progressBar = document.getElementById('scrollProgress');
  const header = document.getElementById('siteHeader');
  const arcGroup = document.getElementById('detailArcGroup');

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) {
      progressBar.style.width = `${docHeight > 0 ? (scrollTop / docHeight) * 100 : 0}%`;
    }
    if (header) header.classList.toggle('is-scrolled', scrollTop > 40);

    if (scrollTop < 900) {
      if (arcGroup) {
        arcGroup.style.transform = `translate3d(${scrollTop * -0.025}px, ${scrollTop * 0.03}px, 0) rotate(${scrollTop * -0.005}deg)`;
      }
      if (heroImg) {
        const baseX = data.heroX || '0%';
        const baseY = data.heroY || '0%';
        const baseScale = data.heroScale || 1;
        heroImg.style.transform = `translate3d(${baseX}, calc(${baseY} + ${scrollTop * 0.05}px), 0) scale(${baseScale})`;
      }
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal Observer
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

  if (stepsGrid) {
    const stepsObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          stepsGrid.classList.add('is-visible');
          stepsObserver.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    stepsObserver.observe(stepsGrid);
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