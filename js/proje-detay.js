/* =========================================================
   ANKA Digital Studio — Proje Detay Şablon Motoru
   - image: projeler.html kart görseli (varsayılan yedek)
   - heroImage: proje-detay.html hero arka planı
   - detailImage: proje-detay.html vaka section'ındaki ek görsel
   - Web sitesi linki: bahadir-group, kyt-insaat, star-cephe-sistemleri, ewa-hair-art
   ========================================================= */

const WEB_ENABLED_SLUGS = new Set([
  'bahadir-group',
  'kyt-insaat',
  'star-cephe-sistemleri',
  'ewa-hair-art',
]);

const PROJECTS_DATA = {
  'ozel-basari-hastanesi': {
    title: 'Özel Başarı Hastanesi',
    sector: 'Sağlık Sektörü',
    summary: 'Sosyal medya yönetimi, profesyonel video prodüksiyonu, grafik tasarım ve kurumsal dijital iletişim.',
    client: 'Özel Başarı Hastanesi',
    scope: 'Sosyal Medya, Prodüksiyon, Grafik Tasarım, Google İşletme',
    location: 'Tekirdağ / İstanbul',
    overview: 'Doktor bilgilendirme videoları, Reels kapakları, kurumsal sunumlar, LED ekran içerikleri, dijital reklam kreatifleri ve Google İşletme Profili yönetimi bütüncül bir dille yürütüldü.',
    deliverables: [
      'Sosyal medya & Google İşletme yönetimi',
      'Doktor bilgilendirme videoları & Reels kapakları',
      'Kurumsal tasarım, sunum & LED ekran içerikleri',
    ],
    image: 'img/projeler/basari-hastanesi.webp',
    heroImage: 'img/projeler/basari-hastanesi.webp',
    detailImage: 'img/projeler/detail/basari-hastanesi.webp',
    socialUrl: 'https://www.instagram.com/basarihastanesiofficial/',
    socialLabel: 'Instagram',
    nextSlug: 'dr-recep-ceviz-klinigi',
    nextTitle: 'Dr. Recep Ceviz Kliniği →',
  },

  'dr-recep-ceviz-klinigi': {
    title: 'Dr. Recep Ceviz Kliniği',
    sector: 'Sağlık Sektörü',
    summary: 'İçerik stratejisi, profesyonel video çekimi, kurgu, grafik tasarım ve medikal estetik içerikleri.',
    client: 'Dr. Recep Ceviz Kliniği',
    scope: 'Sosyal Medya Yönetimi, Video Prodüksiyon, Grafik Tasarım',
    location: 'Türkiye',
    overview: 'Klinik uzmanlığını anlaşılır ve güven veren bir görsel anlatımla buluşturan medikal estetik içerik kurgusu hazırlandı.',
    deliverables: [
      'İçerik stratejisi & hesap yönetimi',
      'Profesyonel çekim ve kurgu',
      'Medikal estetik görsel tasarımları',
    ],
    image: 'img/projeler/dr-recep-ceviz.webp',
    heroImage: 'img/projeler/dr-recep-ceviz.webp',
    detailImage: 'img/projeler/detail/dr-recep-ceviz.webp',
    socialUrl: 'https://www.instagram.com/drrecepceviz/',
    socialLabel: 'Instagram',
    nextSlug: 'fzt-bengisu-usta',
    nextTitle: 'Fzt. Bengisu Usta →',
  },

  'fzt-bengisu-usta': {
    title: 'Fzt. Bengisu Usta',
    sector: 'Sağlık Sektörü',
    summary: 'Sosyal medya yönetimi, grafik tasarım, fizyoterapi bilgilendirme ve Reels planlaması.',
    client: 'Fzt. Bengisu Usta',
    scope: 'Sosyal Medya, Grafik Tasarım, Reels Planlama',
    location: 'Türkiye',
    overview: 'Fizyoterapi bilgilendirme serileri ve düzenli Reels kurgusuyla danışan eğitimini destekleyen sade bir yayın akışı kuruldu.',
    deliverables: [
      'Fizyoterapi bilgilendirme içerikleri',
      'Reels içerik planlaması',
      'Grafik tasarım setleri',
    ],
    image: 'img/projeler/bengisu-usta.webp',
    heroImage: 'img/projeler/bengisu-usta.webp',
    detailImage: 'img/projeler/detail/bengisu-usta.webp',
    socialUrl: 'https://www.instagram.com/fzt_bengisuusta/',
    socialLabel: 'Instagram',
    nextSlug: 'op-dr-zafer-soyuk',
    nextTitle: 'Op. Dr. Zafer Söyük →',
  },

  'op-dr-zafer-soyuk': {
    title: 'Op. Dr. Zafer Söyük',
    sector: 'Sağlık Sektörü',
    summary: 'Profesyonel video çekimi, kurgu, Reels tasarımı, göz sağlığı içerikleri ve dijital marka yönetimi.',
    client: 'Op. Dr. Zafer Söyük',
    scope: 'Video Prodüksiyon, Carousel & Reels, Marka Yönetimi',
    location: 'Türkiye',
    overview: 'Göz sağlığı bilgilendirme içerikleri, carousel tasarımları ve dijital marka yönetimi tek çizgide toplandı.',
    deliverables: [
      'Video çekimi & kurgu',
      'Reels ve carousel tasarımları',
      'Dijital marka yönetimi',
    ],
    image: 'img/projeler/op-dr-zafer-soyuk.webp',
    heroImage: 'img/projeler/op-dr-zafer-soyuk.webp',
    detailImage: 'img/projeler/op-dr-zafer-soyuk.webp',
    socialUrl: 'https://www.instagram.com/',
    socialLabel: 'Instagram',
    nextSlug: 'bahadir-group',
    nextTitle: 'Bahadır Group →',
  },

  'bahadir-group': {
    title: 'Bahadır Group',
    sector: 'İnşaat ve Gayrimenkul',
    summary: 'Sosyal medya yönetimi, gayrimenkul tanıtım videoları, lansman içerikleri ve kurumsal röportajlar.',
    client: 'Bahadır Group',
    scope: 'Web, Sosyal Medya, Tanıtım Filmleri, Reklam',
    location: 'Tekirdağ / Süleymanpaşa',
    overview: 'Meva Konakları, Green Suit, Lotus Suit, Lidya Suit, Meşe Konakları, Bahçelievler ve Beyazköy villa projeleri, Hürriyet Mahallesi portföyleri, kurumsal ofis tanıtımı ve Ömer Bahadır ile Eyüp Bahadır röportajlarını kapsayan bütüncül çalışma.',
    deliverables: [
      'Meva Konakları, Green Suit, Lotus Suit, Lidya Suit & Meşe Konakları',
      'Bahçelievler & Beyazköy villa projeleri, Hürriyet Mah. portföyleri',
      'Kurumsal ofis tanıtımı & Ömer Bahadır / Eyüp Bahadır röportajları',
    ],
    image: 'img/projeler/bahadir-group.webp',
    heroImage: 'img/projeler/bahadir-group.webp',
    detailImage: 'img/projeler/detail/bahadir-group.webp',
    webUrl: 'https://bahadirgroup.com.tr',
    socialUrl: 'https://www.instagram.com/',
    socialLabel: 'Instagram',
    nextSlug: 'kyt-insaat',
    nextTitle: 'KYT İnşaat →',
  },

  'kyt-insaat': {
    title: 'KYT İnşaat',
    sector: 'İnşaat ve Gayrimenkul',
    summary: 'Sosyal medya yönetimi, web tasarım, video prodüksiyonu, grafik tasarım ve içerik üretimi.',
    client: 'KYT İnşaat',
    scope: 'Web Tasarım, Sosyal Medya, Video, Grafik Tasarım',
    location: 'Tekirdağ / Süleymanpaşa',
    overview: 'Markanın dijital vitrini, proje sunumları ve sosyal medya içerik üretimi tek sistemde kurgulandı.',
    deliverables: [
      'Web tasarım & yayın altyapısı',
      'Video prodüksiyonu & grafik tasarım',
      'Sosyal medya & içerik üretimi',
    ],
    image: 'img/projeler/kyt-insaat.webp',
    heroImage: 'img/projeler/kyt-insaat.webp',
    detailImage: 'img/projeler/detail/kyt-insaat.webp',
    webUrl: 'https://kytinsaattekirdag.com.tr',
    socialUrl: 'https://www.instagram.com/',
    socialLabel: 'Instagram',
    nextSlug: 'oz-borek',
    nextTitle: 'Öz Börek →',
  },

  'oz-borek': {
    title: 'Öz Börek',
    sector: 'Gastronomi ve Organizasyon · Başarı Hikâyesi',
    summary: '1M+ organik video izlenmesi ve Anka TikTok hesabında 2,5M+ izlenme ile viral içerik stratejisi.',
    client: 'Öz Börek',
    scope: 'Viral İçerik, Video Prodüksiyon, Şube Açılış & Google İşletme',
    location: 'Tekirdağ',
    overview: 'Sosyal medya yönetimi, viral içerik üretimi, video prodüksiyonu, grafik tasarım, şube açılış ve çekiliş kampanyaları ile Google İşletme Profili çalışmaları bir araya geldi.',
    deliverables: [
      'Başarı Hikâyesi: 1M+ organik video izlenmesi',
      'Başarı Hikâyesi: 2,5M+ Anka TikTok izlenmesi',
      'Şube açılış, çekiliş kampanyaları & Google İşletme',
    ],
    image: 'img/projeler/oz-borek.webp',
    heroImage: 'img/projeler/oz-borek.webp',
    detailImage: 'img/projeler/detail/oz-borek.webp',
    socialUrl: 'https://www.instagram.com/ozborektekirdag/',
    socialLabel: 'Instagram',
    nextSlug: 'satori-cafe',
    nextTitle: 'Satori Cafe →',
  },

  'satori-cafe': {
    title: 'Satori Cafe',
    sector: 'Gastronomi ve Organizasyon',
    summary: 'Sosyal medya içerikleri, influencer iş birliği ve dijital reklam yönetimi.',
    client: 'Satori Cafe',
    scope: 'Sosyal Medya, Influencer İş Birliği, Dijital Reklam',
    location: 'Türkiye',
    overview: 'Mekân atmosferini öne çıkaran içerik üretimi, influencer koordinasyonu ve reklam kampanyaları kurgulandı.',
    deliverables: [
      'Sosyal medya içerikleri',
      'Influencer iş birliği',
      'Dijital reklam yönetimi',
    ],
    image: 'img/projeler/satori-cafe.webp',
    heroImage: 'img/projeler/satori-cafe.webp',
    detailImage: 'img/projeler/satori-cafe.webp',
    nextSlug: 'lilyum-garden',
    nextTitle: 'Lilyum Garden →',
  },

  'lilyum-garden': {
    title: 'Lilyum Garden',
    sector: 'Gastronomi ve Organizasyon · Geçmiş Müşteri',
    summary: 'Sosyal medya içerik üretimi, grafik tasarım ve sinematik video prodüksiyonu — geçmiş müşteri.',
    client: 'Lilyum Garden',
    scope: 'Sinematik Video, Grafik Tasarım, Sosyal Medya',
    location: 'Türkiye',
    overview: 'Tamamlanan dönem boyunca davet ve mekân estetiğini yansıtan sinematik video ve tasarım içerikleri üretildi.',
    deliverables: [
      'Sinematik video prodüksiyonu',
      'Grafik tasarım',
      'Sosyal medya içerik üretimi',
    ],
    image: 'img/projeler/lilyum-garden.webp',
    heroImage: 'img/projeler/lilyum-garden.webp',
    detailImage: 'img/projeler/detail/lilyum-garden.webp',
    socialUrl: 'https://www.instagram.com/lilyum.garden/',
    socialLabel: 'Instagram',
    nextSlug: 'ewa-hair-art',
    nextTitle: 'EWA Hair Art →',
  },

  'ewa-hair-art': {
    title: 'EWA Hair Art',
    sector: 'Güzellik, Moda ve Yaşam',
    summary: 'Sosyal medya yönetimi, reklam filmi, profesyonel video prodüksiyonu, grafik tasarım ve içerik stratejisi.',
    client: 'EWA Hair Art',
    scope: 'Web, Reklam Filmi, Prodüksiyon, Sosyal Medya',
    location: 'İstanbul',
    overview: 'Marka kimliğini güçlendiren reklam filmi, video prodüksiyonu, içerik stratejisi ve web sunumu hazırlandı.',
    deliverables: [
      'Reklam filmi & video prodüksiyonu',
      'İçerik stratejisi & sosyal medya',
      'Grafik tasarım',
    ],
    image: 'img/projeler/ewa-hair-art.webp',
    heroImage: 'img/projeler/ewa-hair-art.webp',
    detailImage: 'img/projeler/detail/ewa-hair-art.webp',
    webUrl: 'https://ankadigitalstudio.com/ewahairart/',
    socialUrl: 'https://www.instagram.com/ewahairart?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw==',
    socialLabel: 'Instagram',
    nextSlug: 'tekirdag-perde-sarayi',
    nextTitle: 'Tekirdağ Perde Sarayı →',
  },

  'tekirdag-perde-sarayi': {
    title: 'Tekirdağ Perde Sarayı',
    sector: 'Güzellik, Moda ve Yaşam',
    summary: 'Sosyal medya içerik üretimi, profesyonel video çekimi, grafik tasarım ve ürün tanıtım içerikleri.',
    client: 'Tekirdağ Perde Sarayı',
    scope: 'Sosyal Medya, Video Çekimi, Grafik Tasarım',
    location: 'Tekirdağ',
    overview: 'Ürün tanıtım içerikleri, çekim ve grafik tasarım desteğiyle düzenli yayın kurgusu oluşturuldu.',
    deliverables: [
      'Ürün tanıtım içerikleri',
      'Profesyonel video çekimi',
      'Sosyal medya & grafik tasarım',
    ],
    image: 'img/projeler/tekirdag-perde-sarayi.webp',
    heroImage: 'img/projeler/tekirdag-perde-sarayi.webp',
    detailImage: 'img/projeler/tekirdag-perde-sarayi.webp',
    socialUrl: 'https://www.instagram.com/',
    socialLabel: 'Instagram',
    nextSlug: 'ozel-baslangic-akademi',
    nextTitle: 'Özel Başlangıç Akademi →',
  },

  'ozel-baslangic-akademi': {
    title: 'Özel Başlangıç Akademi',
    sector: 'Eğitim',
    summary: 'Profesyonel video çekimi ve video prodüksiyonu.',
    client: 'Özel Başlangıç Akademi',
    scope: 'Video Çekimi & Prodüksiyon',
    location: 'Türkiye',
    overview: 'Kurum tanıtımı ve eğitim iletişimi için profesyonel video çekimi ve prodüksiyon teslimleri yapıldı.',
    deliverables: [
      'Profesyonel video çekimi',
      'Video prodüksiyonu',
    ],
    image: 'img/projeler/baslangic-akademi.webp',
    heroImage: 'img/projeler/baslangic-akademi.webp',
    detailImage: 'img/projeler/baslangic-akademi.webp',
    nextSlug: 'aer-motors',
    nextTitle: 'Aer Motors →',
  },

  'aer-motors': {
    title: 'Aer Motors',
    sector: 'Otomotiv',
    summary: 'Profesyonel video çekimi ve marka tanıtım prodüksiyonu.',
    client: 'Aer Motors',
    scope: 'Video Çekimi & Marka Tanıtım Prodüksiyonu',
    location: 'Türkiye',
    overview: 'Araç ve marka karakterini öne çıkaran dinamik çekim ve tanıtım prodüksiyonu hazırlandı.',
    deliverables: [
      'Profesyonel video çekimi',
      'Marka tanıtım prodüksiyonu',
    ],
    image: 'img/projeler/aer-motors.webp',
    heroImage: 'img/projeler/aer-motors.webp',
    detailImage: 'img/projeler/aer-motors.webp',
    nextSlug: 'ozel-basari-hastanesi',
    nextTitle: 'Özel Başarı Hastanesi →',
  },

  'star-cephe-sistemleri': {
    title: 'Star Cephe Sistemleri',
    sector: 'İnşaat ve Cephe Sistemleri',
    summary: 'Uygulama referanslarını ve teknik çözümleri netleştiren kurumsal web ve sosyal medya sunumu.',
    client: 'Star Cephe Sistemleri',
    scope: 'Web Tasarım & Yazılım, Sosyal Medya',
    location: 'Tekirdağ',
    overview: 'Cephe sistemleri ve tamamlanan projelerin sade, güven veren dijital vitrini.',
    deliverables: [
      'Kurumsal web sitesi',
      'Uygulama vitrini',
      'Sosyal medya & iletişim akışı',
    ],
    image: 'img/projeler/star-cephe.webp',
    heroImage: 'img/projeler/star-cephe.webp',
    detailImage: 'img/projeler/detail/star-cephe-sistemleri.webp',
    webUrl: 'https://starcephesistemleri.com',
    socialUrl: 'https://www.instagram.com/',
    socialLabel: 'Instagram',
    nextSlug: 'bahadir-group',
    nextTitle: 'Bahadır Group →',
  },
};

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('proje') || 'bahadir-group';
  const data = PROJECTS_DATA[slug] || PROJECTS_DATA['bahadir-group'];

  document.title = `${data.title} — ANKA Digital Studio`;

  const sectorEl = document.getElementById('pdetailSector');
  if (sectorEl) sectorEl.textContent = data.sector;

  const titleEl = document.getElementById('pdetailTitle');
  if (titleEl) {
    titleEl.innerHTML = `<span class="line-mask"><span class="line">${data.title}<span class="accent-square"></span></span></span>`;
  }

  const summaryEl = document.getElementById('pdetailSummary');
  if (summaryEl) summaryEl.textContent = data.summary;

  // Hero görseli (ayrı alan, yoksa image yedeği)
  const heroImg = document.getElementById('pdetailHeroImg');
  const heroSrc = data.heroImage || data.image;
  if (heroImg && heroSrc) {
    heroImg.src = heroSrc;
    heroImg.alt = data.title;
  }

  // Vaka section'ındaki ek görsel (ayrı alan, yoksa image yedeği)
  const galleryBox = document.querySelector('.pdetail-case-media');
  const galleryImg = document.getElementById('pdetailGalleryImg');
  const detailSrc = data.detailImage || data.image;
  if (galleryBox && galleryImg && detailSrc) {
    galleryBox.classList.remove('is-hidden');
    galleryImg.src = detailSrc;
    galleryImg.alt = `${data.title} detay görseli`;
  } else if (galleryBox) {
    galleryBox.classList.add('is-hidden');
  }

  const metaGrid = document.getElementById('pdetailMetaGrid');
  if (metaGrid) {
    metaGrid.innerHTML = `
      <div class="pdetail-meta-item"><span>Müşteri</span><strong>${data.client}</strong></div>
      <div class="pdetail-meta-item"><span>Kapsam</span><strong>${data.scope}</strong></div>
      <div class="pdetail-meta-item"><span>Lokasyon</span><strong>${data.location}</strong></div>
    `;
  }

  const overviewEl = document.getElementById('pdetailOverview');
  if (overviewEl) overviewEl.textContent = data.overview;

  const delivEl = document.getElementById('pdetailDeliverables');
  if (delivEl) {
    delivEl.innerHTML = data.deliverables.map((d) => `<li>${d}</li>`).join('');
  }

  // Dijital Bağlantılar (Web Sitesi ve/veya Sosyal Medya)
  const linksSection = document.getElementById('pdetailLinksSection');
  const linksActions = document.getElementById('pdetailLinksActions');

  if (linksSection && linksActions) {
    const buttons = [];

    if (WEB_ENABLED_SLUGS.has(slug) && typeof data.webUrl === 'string' && data.webUrl.trim()) {
      buttons.push(
        `<a href="${data.webUrl}" target="_blank" rel="noopener noreferrer" class="pdetail-channel-btn is-primary magnetic">Web Sitesini Aç ↗</a>`
      );
    }

    if (typeof data.socialUrl === 'string' && data.socialUrl.trim()) {
      buttons.push(
        `<a href="${data.socialUrl}" target="_blank" rel="noopener noreferrer" class="pdetail-channel-btn magnetic">${data.socialLabel || 'Sosyal Medya'} ↗</a>`
      );
    }

    if (buttons.length > 0) {
      linksActions.innerHTML = buttons.join('');
      linksSection.classList.remove('is-hidden');
    } else {
      linksSection.classList.add('is-hidden');
    }
  }

  const nextLink = document.getElementById('pdetailNextLink');
  const nextTitle = document.getElementById('pdetailNextTitle');
  if (nextLink) nextLink.href = `proje-detay.html?proje=${data.nextSlug}`;
  if (nextTitle) nextTitle.textContent = data.nextTitle;

  const preloader = document.getElementById('preloader');
  const finishLoad = () => {
    if (preloader) preloader.classList.add('is-done');
    document.body.classList.add('is-loaded');
  };
  window.addEventListener('load', () => setTimeout(finishLoad, 450));
  setTimeout(finishLoad, 1400);

  const progressBar = document.getElementById('scrollProgress');
  const header = document.getElementById('siteHeader');
  const arcGroup = document.getElementById('pdetailArcGroup');

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.width = `${docHeight > 0 ? (scrollTop / docHeight) * 100 : 0}%`;
    if (header) header.classList.toggle('is-scrolled', scrollTop > 40);
    if (arcGroup && scrollTop < 800) {
      arcGroup.style.transform = `translate3d(${scrollTop * -0.025}px, ${scrollTop * 0.03}px, 0) rotate(${scrollTop * -0.005}deg)`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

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

  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.magnetic').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - rect.left - rect.width / 2) * 0.2}px, ${(e.clientY - rect.top - rect.height / 2) * 0.2}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = 'translate(0, 0)'; });
    });
  }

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