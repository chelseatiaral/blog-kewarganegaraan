/* ==========================================================================
   BLOG STUDI KEWARGANEGARAAN — INTERACTIVE SCRIPTS
   Fitur: Data Pertemuan, Accordion Aksesibel, Showcase Karya & Modal Bersama,
          Mobile Navigation, Smooth Scroll, Fade-In Observer, Active Nav
   ========================================================================== */

/* ==================== DATA: 6 MATERI KEWARGANEGARAAN ====================
   GANTI: Seluruh data di bawah ini adalah placeholder realistis.
   Silakan ubah ringkasan, poinPenting, dan insight sesuai
   catatan perkuliahan dan refleksi pribadi Anda.
   ========================================================================== */
const pertemuan = [
  {
    // GANTI
    minggu: 1,
    topik: 'Negara, Hukum, dan Rakyat',
    tema: 'Negara dan Kekuasaan',
    ringkasan:
      'Di pertemuan awal ini, kami membahas hubungan antara negara, hukum, dan rakyat. Ketiganya saling berkaitan supaya kekuasaan tidak berjalan seenaknya sendiri dan pemerintahan tetap berjalan terbuka serta adil bagi masyarakat.',
    poinPenting: [
      'Negara, hukum, dan rakyat saling melengkapi dan mengawasi satu sama lain.',
      'Pemerintahan yang baik membutuhkan transparansi, aturan yang jelas, serta keterlibatan warga.',
      'Sebagai mahasiswa, kita perlu belajar melihat persoalan publik secara kritis.',
    ],
    insight:
      'Dari materi ini saya sadar bahwa belajar Kewarganegaraan bukan cuma soal menghafal teori, tetapi memahami posisi kita sebagai warga negara.',
  },
  {
    // GANTI
    minggu: 2,
    topik: 'Negara dan Kekuasaan',
    tema: 'Negara dan Kekuasaan',
    ringkasan:
      'Materi ini membahas dari mana asal kekuasaan negara dan bagaimana kekuasaan itu dibatasi. Karena kekuasaan berasal dari kepercayaan rakyat, lembaga negara dibagi menjadi legislatif, eksekutif, dan yudikatif agar saling mengontrol.',
    poinPenting: [
      'Kekuasaan negara hadir karena adanya kesepakatan bersama untuk menjaga ketertiban.',
      'Pembagian kekuasaan mencegah satu pihak memegang kendali penuh tanpa pengawasan.',
      'Pemerintah yang sah harus bisa mempertanggungjawabkan kebijakannya kepada rakyat.',
    ],
    insight:
      'Saya jadi mengerti kenapa pengawasan dari masyarakat dan lembaga lain sangat penting supaya kekuasaan tidak disalahgunakan.',
  },
  {
    // GANTI
    minggu: 3,
    topik: 'Rule of Law dan Konstitusi',
    tema: 'Rule of Law dan Konstitusi',
    ringkasan:
      'Di bagian ini kami mempelajari konsep negara hukum, di mana semua orang memiliki kedudukan yang sama di mata hukum. Kami juga membahas UUD 1945 sebagai aturan tertinggi dan peran Mahkamah Konstitusi dalam menguji undang-undang.',
    poinPenting: [
      'Tidak ada pejabat maupun warga biasa yang kebal di hadapan hukum.',
      'Konstitusi dibuat untuk membatasi kewenangan pemerintah dan melindungi hak warga.',
      'Warga negara punya jalur hukum resmi untuk menguji aturan yang dianggap merugikan.',
    ],
    insight:
      'Menurut saya, tantangan terbesar di Indonesia bukan kurangnya aturan tertulis, melainkan bagaimana hukum diterapkan secara adil untuk semua orang.',
  },
  {
    // GANTI
    minggu: 4,
    topik: 'Demokrasi',
    tema: 'Demokrasi',
    ringkasan:
      'Materi demokrasi membahas bahwa kedaulatan berada di tangan rakyat. Demokrasi bukan hanya soal ikut pemilu lima tahun sekali, tetapi juga bagaimana warga ikut mengawal kebijakan, menjaga kebebasan pers, dan bijak di media sosial.',
    poinPenting: [
      'Demokrasi yang sehat membutuhkan partisipasi warga, bukan sekadar proses pemilu.',
      'Kebebasan berpendapat dan media yang independen membantu mengawasi jalannya pemerintahan.',
      'Di era digital, warga perlu kritis menyaring informasi agar tidak mudah terpecah.',
    ],
    insight:
      'Saya merasa kualitas demokrasi sangat dipengaruhi oleh sikap pemilih dan seberapa teliti kita memeriksa informasi sebelum ikut menyebarkannya.',
  },
  {
    // GANTI
    minggu: 5,
    topik: 'Hak Asasi Manusia (HAM)',
    tema: 'HAM',
    ringkasan:
      'Pada materi ini kami belajar tentang hak dasar yang dimiliki setiap manusia sejak lahir. Negara wajib menghormati, melindungi, dan memenuhi hak tersebut, termasuk memberi perlindungan bagi kelompok rentan serta menyediakan lembaga pengaduan.',
    poinPenting: [
      'HAM melekat pada setiap orang tanpa memandang latar belakang apa pun.',
      'Negara bertanggung jawab melindungi hak warga, baik hak sipil maupun hak sosial.',
      'Lembaga seperti Komnas HAM hadir sebagai tempat masyarakat melapor jika terjadi pelanggaran.',
    ],
    insight:
      'Membahas contoh kasus di sekitar kampus membuat saya sadar bahwa menghargai hak orang lain dimulai dari hal sederhana sehari-hari.',
  },
  {
    // GANTI
    minggu: 6,
    topik: 'Multikulturalisme',
    tema: 'Multikulturalisme',
    ringkasan:
      'Materi terakhir membahas keberagaman suku, agama, bahasa, dan budaya di Indonesia. Multikulturalisme mengajarkan kita untuk hidup berdampingan secara setara, menjaga sikap toleran, dan menyelesaikan perbedaan lewat dialog yang baik.',
    poinPenting: [
      'Setiap budaya dan identitas memiliki kedudukan yang setara di dalam negara.',
      'Persatuan tumbuh dari rasa saling menghargai, bukan dengan memaksakan keseragaman.',
      'Dialog dan empati menjadi kunci utama untuk mencegah konflik sosial.',
    ],
    insight:
      'Saya belajar bahwa keberagaman adalah kekuatan yang harus dirawat bersama agar semua warga merasa aman dan dihargai.',
  },
];

/* ==================== DATA: SHOWCASE KARYA ====================
   GANTI: Ubah path file (PDF/audio/gambar), thumbnail, dan URL di bawah
   sesuai karya asli Anda. Untuk Podcast, Anda bisa memakai file audio lokal
   (`file`) ATAU link embed YouTube/Spotify (`url`).
   ========================================================================== */
const karya = [
  {
    kategori: 'Proposal',
    judul: 'Analisis Fenomena Pembakaran Hutan terhadap Hak Warga Negara atas Lingkungan Hidup yang Sehat',
    deskripsi:
      'Proposal penelitian kelompok yang mengkaji pembakaran hutan dan lahan untuk pembukaan kebun kelapa sawit, serta dampaknya terhadap hak warga atas lingkungan hidup yang sehat, tanggung jawab negara, dan penegakan hukum.',
    tanggal: '18 Okt 2026',
    // GANTI: Ganti path thumbnail jika ingin menggunakan gambar sampul lain
    thumbnail: 'assets/images/karya-proposal.jpg',
    file: 'assets/docs/proposal-penelitian.pdf',
  },
  {
    kategori: 'Podcast',
    judul: 'Podcast PKN - Kelompok 1 SI',
    deskripsi:
      'Video podcast kelompok 1 Program Studi Sistem Informasi (Audrey, Fathur, Chelsea, Adinnitya, dan Bayu) untuk mata kuliah Pendidikan Kewarganegaraan.',
    tanggal: '04 Nov 2026',
    thumbnail: 'assets/images/karya-podcast.jpg',
    url: 'https://www.youtube.com/embed/oVwMQmJey2Y',
    externalUrl: 'https://youtu.be/oVwMQmJey2Y?si=aHbdvFGZypNB4vqd',
  },
  {
    kategori: 'Laporan Akhir',
    judul: 'Analisis Fenomena Pembakaran Hutan terhadap Hak Warga Negara atas Lingkungan Hidup yang Sehat',
    deskripsi:
      'Laporan akhir lengkap hasil penelitian dan wawancara bersama dosen Pancasila serta narasumber dari Kalimantan mengenai dampak karhutla, tanggung jawab negara, dan penegakan hukum.',
    tanggal: '02 Des 2026',
    thumbnail: 'assets/images/karya-laporan.jpg',
    file: 'assets/docs/laporan-akhir.pdf',
  },
  {
    kategori: 'Infografis',
    judul: 'Infografis: Analisis Fenomena Pembakaran Hutan terhadap Hak Warga Negara atas Lingkungan Hidup yang Sehat',
    deskripsi:
      'Ringkasan visual penelitian Kelompok 1 Sistem Informasi yang memuat data karhutla 2026, metode penelitian, hasil wawancara, dampak terhadap hak warga negara, penegakan hukum, serta kontribusi mahasiswa.',
    tanggal: '25 Sep 2026',
    thumbnail: 'assets/images/infografis-1.jpg',
    file: 'assets/docs/infografis-karhutla.pdf',
  },
];

(() => {
  'use strict';

  /* ==================== 1. KONFIGURASI KATEGORI KARYA ==================== */
  const KARYA_CATEGORIES = [
    { label: 'Semua', tabClass: 'karya-tab--all', tagClass: '' },
    { label: 'Proposal', tabClass: 'karya-tab--pink', tagClass: 'tag--pink' },
    { label: 'Podcast', tabClass: 'karya-tab--lavender', tagClass: 'tag--lavender' },
    { label: 'Laporan Akhir', tabClass: 'karya-tab--sky', tagClass: 'tag--sky' },
    { label: 'Infografis', tabClass: 'karya-tab--sage', tagClass: 'tag--sage' },
  ];

  const KARYA_TAG_MAP = new Map(
    KARYA_CATEGORIES.filter((c) => c.label !== 'Semua').map((c) => [c.label, c.tagClass])
  );

  /* ==================== 2. ELEMEN DOM ==================== */
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main > section[id]'));
  const yearEl = document.getElementById('current-year');
  const accordionContainer = document.getElementById('pertemuan-list');
  const karyaTabsContainer = document.getElementById('karya-tabs');
  const karyaGridContainer = document.getElementById('karya-grid');
  const modalEl = document.getElementById('karya-modal');
  const modalTagEl = document.getElementById('modal-tag');
  const modalDateEl = document.getElementById('modal-date');
  const modalTitleEl = document.getElementById('modal-title');
  const modalBodyEl = document.getElementById('modal-body');
  const modalFooterEl = document.getElementById('modal-footer');
  const modalCloseBtn = document.getElementById('modal-close');
  const backToTopBtn = document.getElementById('back-to-top');

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  /* ==================== 2. HAMBURGER MENU (MOBILE) ==================== */
  function setMenuState(isOpen) {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute(
      'aria-label',
      isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
    );
    navMenu.classList.toggle('is-open', isOpen);
  }

  function initMobileNav() {
    if (!navToggle || !navMenu) return;

    navToggle.addEventListener('click', () => {
      const currentlyOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuState(!currentlyOpen);
    });

    // Tutup menu ketika klik di luar navbar
    document.addEventListener('click', (event) => {
      const isOpen = navMenu.classList.contains('is-open');
      if (!isOpen) return;
      if (header && !header.contains(event.target)) {
        setMenuState(false);
      }
    });

    // Tutup menu dengan tombol Escape
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
        setMenuState(false);
        navToggle.focus();
      }
    });

    // Reset state menu ketika layar diperbesar ke tablet/desktop
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const handleViewportChange = (event) => {
      if (event.matches) {
        setMenuState(false);
      }
    };

    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', handleViewportChange);
    }
  }

  /* ==================== 3. SMOOTH SCROLL ==================== */
  function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach((link) => {
      link.addEventListener('click', (event) => {
        const targetId = link.getAttribute('href');
        if (!targetId || targetId === '#') return;

        const targetEl = document.querySelector(targetId);
        if (!targetEl) return;

        event.preventDefault();
        setMenuState(false);

        targetEl.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });

        // Perbarui hash URL tanpa melompat secara paksa
        if (window.history && typeof window.history.pushState === 'function') {
          window.history.pushState(null, '', targetId);
        }
      });
    });
  }

  /* ==================== 4. INTERSECTION OBSERVER: .fade-in ==================== */
  function initFadeInObserver() {
    const fadeElements = document.querySelectorAll('.fade-in');
    if (fadeElements.length === 0) return;

    // Fallback jika browser tidak mendukung IntersectionObserver atau user reduce motion
    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
      fadeElements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const fadeObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.12,
      }
    );

    fadeElements.forEach((el) => fadeObserver.observe(el));
  }

  /* ==================== 5. INTERSECTION OBSERVER: ACTIVE NAV ==================== */
  function setActiveNavLink(sectionId) {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${sectionId}`;
      link.classList.toggle('is-active', isMatch);

      if (isMatch) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function initActiveNavObserver() {
    if (sections.length === 0 || navLinks.length === 0) return;
    if (!('IntersectionObserver' in window)) return;

    const visibleSections = new Map();

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        // Pilih section dengan proporsi tampilan terbesar di viewport
        if (visibleSections.size > 0) {
          let topSectionId = null;
          let maxRatio = -1;

          visibleSections.forEach((ratio, id) => {
            if (ratio > maxRatio) {
              maxRatio = ratio;
              topSectionId = id;
            }
          });

          if (topSectionId) {
            setActiveNavLink(topSectionId);
          }
        }
      },
      {
        root: null,
        rootMargin: '-20% 0px -45% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  /* ==================== 6. STATE NAVBAR SAAT SCROLL ==================== */
  function initHeaderScrollState() {
    if (!header) return;

    const updateHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /* ==================== 7. TAHUN DINAMIS FOOTER ==================== */
  function initFooterYear() {
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ==================== 8. CATATAN PERTEMUAN: ACCORDION ==================== */
  function createChevronIcon() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');

    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', 'M6 9L12 15L18 9');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '2');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');

    svg.appendChild(path);
    return svg;
  }

  function setAccordionItemState(itemEl, isOpen) {
    const trigger = itemEl.querySelector('.accordion__trigger');
    const panel = itemEl.querySelector('.accordion__panel');
    if (!trigger || !panel) return;

    itemEl.classList.toggle('is-open', isOpen);
    trigger.setAttribute('aria-expanded', String(isOpen));
    panel.setAttribute('aria-hidden', String(!isOpen));

    if ('inert' in panel) {
      panel.inert = !isOpen;
    }
  }

  function toggleAccordionItem(targetItem) {
    if (!accordionContainer) return;

    const wasOpen = targetItem.classList.contains('is-open');
    const allItems = accordionContainer.querySelectorAll('.accordion-item');

    // Tutup semua item lain agar hanya satu terbuka pada satu waktu
    allItems.forEach((item) => {
      if (item !== targetItem && item.classList.contains('is-open')) {
        setAccordionItemState(item, false);
      }
    });

    setAccordionItemState(targetItem, !wasOpen);
  }

  function renderPertemuanAccordion() {
    if (!accordionContainer) return;

    const fragment = document.createDocumentFragment();

    pertemuan.forEach((item) => {
      const article = document.createElement('article');
      article.className = 'accordion-item';

      const triggerId = `trigger-materi-${item.minggu}`;
      const panelId = `panel-materi-${item.minggu}`;

      // Heading & Trigger Button
      const heading = document.createElement('h3');
      heading.className = 'accordion__heading';

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'accordion__trigger';
      trigger.id = triggerId;
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute('aria-controls', panelId);

      const headerMain = document.createElement('span');
      headerMain.className = 'accordion__header-main';

      const meta = document.createElement('span');
      meta.className = 'accordion__meta';

      const weekBadge = document.createElement('span');
      weekBadge.className = 'accordion__week';
      weekBadge.textContent = `Materi ${String(item.minggu).padStart(2, '0')}`;

      meta.appendChild(weekBadge);

      const topicEl = document.createElement('span');
      topicEl.className = 'accordion__topic';
      topicEl.textContent = item.topik;

      headerMain.append(meta, topicEl);

      const iconWrap = document.createElement('span');
      iconWrap.className = 'accordion__icon';
      iconWrap.setAttribute('aria-hidden', 'true');
      iconWrap.appendChild(createChevronIcon());

      trigger.append(headerMain, iconWrap);
      heading.appendChild(trigger);

      // Panel Konten Accordion
      const panel = document.createElement('div');
      panel.className = 'accordion__panel';
      panel.id = panelId;
      panel.setAttribute('role', 'region');
      panel.setAttribute('aria-labelledby', triggerId);
      panel.setAttribute('aria-hidden', 'true');
      if ('inert' in panel) {
        panel.inert = true;
      }

      const panelInner = document.createElement('div');
      panelInner.className = 'accordion__panel-inner';

      const body = document.createElement('div');
      body.className = 'accordion__body';

      // Blok Ringkasan
      const summaryBlock = document.createElement('div');
      const summaryHeading = document.createElement('p');
      summaryHeading.className = 'accordion__block-title';
      summaryHeading.textContent = 'Ringkasan Materi';

      const summaryText = document.createElement('p');
      summaryText.className = 'accordion__summary';
      summaryText.textContent = item.ringkasan;

      summaryBlock.append(summaryHeading, summaryText);

      // Blok Poin Penting
      const pointsBlock = document.createElement('div');
      const pointsHeading = document.createElement('p');
      pointsHeading.className = 'accordion__block-title';
      pointsHeading.textContent = 'Poin Penting';

      const pointsList = document.createElement('ul');
      pointsList.className = 'accordion__points';
      item.poinPenting.forEach((poin) => {
        const li = document.createElement('li');
        li.textContent = poin;
        pointsList.appendChild(li);
      });

      pointsBlock.append(pointsHeading, pointsList);

      // Blok Insight Pribadi (--butter lembut)
      const insightBox = document.createElement('div');
      insightBox.className = 'accordion__insight';

      const insightLabel = document.createElement('p');
      insightLabel.className = 'accordion__insight-label';
      insightLabel.textContent = '✦ Insight Pribadi';

      const insightText = document.createElement('p');
      insightText.className = 'accordion__insight-text';
      insightText.textContent = item.insight;

      insightBox.append(insightLabel, insightText);

      body.append(summaryBlock, pointsBlock, insightBox);
      panelInner.appendChild(body);
      panel.appendChild(panelInner);

      article.append(heading, panel);

      // Event klik untuk expand/collapse
      trigger.addEventListener('click', () => {
        toggleAccordionItem(article);
      });

      // Navigasi keyboard WAI-ARIA antar header accordion
      trigger.addEventListener('keydown', (event) => {
        const supportedKeys = ['ArrowDown', 'ArrowUp', 'Home', 'End'];
        if (!supportedKeys.includes(event.key)) return;

        const triggers = Array.from(
          accordionContainer.querySelectorAll('.accordion__trigger')
        );
        const currentIndex = triggers.indexOf(trigger);
        if (currentIndex === -1 || triggers.length === 0) return;

        event.preventDefault();
        let nextIndex = currentIndex;

        if (event.key === 'ArrowDown') {
          nextIndex = (currentIndex + 1) % triggers.length;
        } else if (event.key === 'ArrowUp') {
          nextIndex = (currentIndex - 1 + triggers.length) % triggers.length;
        } else if (event.key === 'Home') {
          nextIndex = 0;
        } else if (event.key === 'End') {
          nextIndex = triggers.length - 1;
        }

        triggers[nextIndex].focus();
      });

      fragment.appendChild(article);
    });

    accordionContainer.appendChild(fragment);
  }

  function initPertemuanSection() {
    renderPertemuanAccordion();
  }

  /* ==================== 9. SHOWCASE KARYA & MODAL BERSAMA ==================== */
  let activeKaryaCategory = 'Semua';
  let karyaFilterTimerId = null;
  let lastFocusedElement = null;
  let currentLightboxIndex = -1;

  const infografisItems = karya.filter((item) => item.kategori === 'Infografis');

  function getFocusableElements(container) {
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), iframe, audio[controls], video[controls], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.hasAttribute('hidden') && el.offsetParent !== null);
  }

  function stopModalMedia() {
    if (!modalBodyEl) return;

    modalBodyEl.querySelectorAll('audio, video').forEach((media) => {
      media.pause();
      media.currentTime = 0;
      media.removeAttribute('src');
      media.load();
    });

    modalBodyEl.querySelectorAll('iframe').forEach((frame) => {
      frame.setAttribute('src', 'about:blank');
    });
  }

  function closeKaryaModal() {
    if (!modalEl || modalEl.hidden) return;

    stopModalMedia();
    modalEl.classList.remove('is-open');
    modalEl.hidden = true;
    document.body.classList.remove('is-modal-open');

    if (modalBodyEl) modalBodyEl.replaceChildren();
    if (modalFooterEl) {
      modalFooterEl.replaceChildren();
      modalFooterEl.hidden = true;
    }

    currentLightboxIndex = -1;

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;
  }

  function setModalHeader(item) {
    if (!modalTagEl || !modalDateEl || !modalTitleEl) return;

    const tagClass = KARYA_TAG_MAP.get(item.kategori) || 'tag--pink';
    modalTagEl.className = `tag ${tagClass} modal__tag`;
    modalTagEl.textContent = item.kategori;
    modalDateEl.textContent = item.tanggal;
    modalTitleEl.textContent = item.judul;
  }

  function openModalShell() {
    if (!modalEl) return;

    if (modalEl.hidden) {
      lastFocusedElement = document.activeElement;
      modalEl.hidden = false;
      document.body.classList.add('is-modal-open');

      window.requestAnimationFrame(() => {
        modalEl.classList.add('is-open');
        if (modalCloseBtn) {
          modalCloseBtn.focus();
        }
      });
    }
  }

  function openPdfModal(item) {
    if (!modalBodyEl || !modalFooterEl) return;

    currentLightboxIndex = -1;
    stopModalMedia();
    setModalHeader(item);
    modalBodyEl.replaceChildren();
    modalFooterEl.replaceChildren();

    const pdfSource = item.file || item.url || '';

    const frame = document.createElement('iframe');
    frame.className = 'modal-pdf__frame';
    frame.src = pdfSource;
    frame.title = `Pratinjau PDF: ${item.judul}`;

    const desc = document.createElement('p');
    desc.className = 'modal__desc';
    desc.textContent = item.deskripsi;

    modalBodyEl.append(frame, desc);

    const hint = document.createElement('span');
    hint.className = 'modal__date';
    hint.textContent = 'Pratinjau dokumen PDF';

    const downloadLink = document.createElement('a');
    downloadLink.className = 'btn-pill btn-pill--pink karya-btn';
    downloadLink.href = pdfSource;
    downloadLink.setAttribute('download', '');
    downloadLink.textContent = 'Unduh PDF';

    modalFooterEl.append(hint, downloadLink);
    modalFooterEl.hidden = false;

    openModalShell();
  }

  function openPodcastModal(item) {
    if (!modalBodyEl || !modalFooterEl) return;

    currentLightboxIndex = -1;
    stopModalMedia();
    setModalHeader(item);
    modalBodyEl.replaceChildren();
    modalFooterEl.replaceChildren();
    modalFooterEl.hidden = true;

    const mediaSource = item.url || item.file || '';
    const isEmbedUrl = /^https?:\/\/(www\.)?(youtube\.com|youtu\.be|open\.spotify\.com)/i.test(
      mediaSource
    );

    if (isEmbedUrl) {
      const iframe = document.createElement('iframe');
      iframe.className = 'modal-podcast__embed';
      iframe.title = `Pemutar Podcast: ${item.judul}`;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;

      let embedSrc = mediaSource;
      if (window.location.protocol.startsWith('http')) {
        const sep = embedSrc.includes('?') ? '&' : '?';
        embedSrc = `${embedSrc}${sep}rel=0&origin=${encodeURIComponent(window.location.origin)}`;
      }
      iframe.src = embedSrc;
      modalBodyEl.appendChild(iframe);

      if (window.location.protocol === 'file:') {
        const fileNotice = document.createElement('p');
        fileNotice.className = 'modal__date';
        fileNotice.textContent =
          'Catatan: Embed YouTube diblokir browser jika dibuka lewat file://. Jalankan lewat http://127.0.0.1:8080 agar video bisa diputar langsung di web.';
        modalBodyEl.appendChild(fileNotice);
      }

      const watchUrl = item.externalUrl || mediaSource;
      const ytLink = document.createElement('a');
      ytLink.className = 'btn-pill btn-pill--pink karya-btn';
      ytLink.href = watchUrl;
      ytLink.target = '_blank';
      ytLink.rel = 'noopener noreferrer';
      ytLink.textContent = 'Buka di YouTube ↗';

      modalFooterEl.appendChild(ytLink);
      modalFooterEl.hidden = false;
    } else {
      const card = document.createElement('div');
      card.className = 'modal-podcast__card';

      const cover = document.createElement('img');
      cover.className = 'modal-podcast__cover';
      cover.src = item.thumbnail;
      cover.alt = `Sampul podcast: ${item.judul}`;

      const audio = document.createElement('audio');
      audio.className = 'modal-podcast__audio';
      audio.controls = true;
      audio.preload = 'metadata';
      audio.src = mediaSource;
      audio.textContent = 'Browser Anda tidak mendukung pemutar audio HTML5.';

      card.append(cover, audio);
      modalBodyEl.appendChild(card);
    }

    const desc = document.createElement('p');
    desc.className = 'modal__desc';
    desc.textContent = item.deskripsi;
    modalBodyEl.appendChild(desc);

    openModalShell();
  }

  function renderLightboxSlide(index) {
    if (!modalBodyEl || !modalFooterEl || infografisItems.length === 0) return;

    const safeIndex =
      ((index % infografisItems.length) + infografisItems.length) %
      infografisItems.length;
    currentLightboxIndex = safeIndex;
    const item = infografisItems[safeIndex];

    setModalHeader(item);
    modalBodyEl.replaceChildren();
    modalFooterEl.replaceChildren();

    const stage = document.createElement('div');
    stage.className = 'modal-lightbox__stage';

    const img = document.createElement('img');
    img.className = 'modal-lightbox__img';
    img.src = item.file || item.thumbnail;
    img.alt = item.judul;
    stage.appendChild(img);

    const desc = document.createElement('p');
    desc.className = 'modal__desc';
    desc.textContent = item.deskripsi;

    modalBodyEl.append(stage, desc);

    const navWrap = document.createElement('div');
    navWrap.className = 'modal-lightbox__nav';

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'modal-lightbox__btn';
    prevBtn.setAttribute('aria-label', 'Infografis sebelumnya');
    prevBtn.textContent = '←';
    prevBtn.disabled = infografisItems.length <= 1;
    prevBtn.addEventListener('click', () => {
      renderLightboxSlide(currentLightboxIndex - 1);
    });

    const counter = document.createElement('span');
    counter.className = 'modal-lightbox__counter';
    counter.textContent = `${safeIndex + 1} / ${infografisItems.length}`;

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'modal-lightbox__btn';
    nextBtn.setAttribute('aria-label', 'Infografis berikutnya');
    nextBtn.textContent = '→';
    nextBtn.disabled = infografisItems.length <= 1;
    nextBtn.addEventListener('click', () => {
      renderLightboxSlide(currentLightboxIndex + 1);
    });

    navWrap.append(prevBtn, counter, nextBtn);

    const downloadImg = document.createElement('a');
    downloadImg.className = 'btn-pill btn-pill--sage karya-btn';
    downloadImg.href = item.file || item.thumbnail;
    downloadImg.setAttribute('download', '');
    downloadImg.textContent = 'Unduh Gambar';

    modalFooterEl.append(navWrap, downloadImg);
    modalFooterEl.hidden = false;
  }

  function openInfografisLightbox(item) {
    stopModalMedia();
    const index = infografisItems.indexOf(item);
    renderLightboxSlide(index >= 0 ? index : 0);
    openModalShell();
  }

  function initKaryaModalEvents() {
    if (!modalEl) return;

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeKaryaModal);
    }

    // Klik area luar (backdrop) menutup modal
    modalEl.addEventListener('click', (event) => {
      if (event.target.hasAttribute('data-modal-close')) {
        closeKaryaModal();
      }
    });

    // Keyboard: Esc menutup, Tab focus-trap, Panah kiri/kanan navigasi lightbox
    document.addEventListener('keydown', (event) => {
      if (modalEl.hidden) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeKaryaModal();
        return;
      }

      if (currentLightboxIndex >= 0 && infografisItems.length > 1) {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          renderLightboxSlide(currentLightboxIndex - 1);
          return;
        }
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          renderLightboxSlide(currentLightboxIndex + 1);
          return;
        }
      }

      if (event.key === 'Tab') {
        const focusables = getFocusableElements(modalEl);
        if (focusables.length === 0) return;

        const firstEl = focusables[0];
        const lastEl = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === firstEl) {
          event.preventDefault();
          lastEl.focus();
        } else if (!event.shiftKey && document.activeElement === lastEl) {
          event.preventDefault();
          firstEl.focus();
        }
      }
    });
  }

  function applyKaryaFilter(selectedCategory) {
    if (!karyaGridContainer) return;
    activeKaryaCategory = selectedCategory;

    if (karyaTabsContainer) {
      karyaTabsContainer.querySelectorAll('.karya-tab').forEach((tab) => {
        const isSelected = tab.dataset.kategori === selectedCategory;
        tab.classList.toggle('is-active', isSelected);
        tab.setAttribute('aria-pressed', String(isSelected));
      });
    }

    const cards = Array.from(karyaGridContainer.querySelectorAll('.karya-card'));

    if (karyaFilterTimerId !== null) {
      window.clearTimeout(karyaFilterTimerId);
      karyaFilterTimerId = null;
    }

    const toHide = [];
    const toShow = [];

    cards.forEach((card) => {
      const matches =
        selectedCategory === 'Semua' || card.dataset.kategori === selectedCategory;
      if (matches) {
        toShow.push(card);
      } else {
        toHide.push(card);
      }
    });

    if (prefersReducedMotion) {
      toHide.forEach((card) => {
        card.classList.remove('is-fading-out', 'is-entering');
        card.classList.add('is-hidden');
      });
      toShow.forEach((card) => {
        card.classList.remove('is-hidden', 'is-fading-out', 'is-entering');
      });
      return;
    }

    const hasVisibleToHide = toHide.some((c) => !c.classList.contains('is-hidden'));
    toHide.forEach((card) => {
      if (!card.classList.contains('is-hidden')) {
        card.classList.add('is-fading-out');
      }
    });

    karyaFilterTimerId = window.setTimeout(() => {
      toHide.forEach((card) => {
        card.classList.remove('is-fading-out', 'is-entering');
        card.classList.add('is-hidden');
      });

      toShow.forEach((card) => {
        const wasHidden = card.classList.contains('is-hidden');
        card.classList.remove('is-hidden', 'is-fading-out');
        if (wasHidden) {
          card.classList.remove('is-entering');
          void card.offsetWidth;
          card.classList.add('is-entering');
        }
      });

      karyaFilterTimerId = null;
    }, hasVisibleToHide ? 180 : 0);
  }

  function renderKaryaTabs() {
    if (!karyaTabsContainer) return;

    const fragment = document.createDocumentFragment();

    KARYA_CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `karya-tab ${cat.tabClass}`;
      btn.dataset.kategori = cat.label;
      btn.textContent = cat.label;

      const isDefault = cat.label === activeKaryaCategory;
      btn.classList.toggle('is-active', isDefault);
      btn.setAttribute('aria-pressed', String(isDefault));

      btn.addEventListener('click', () => {
        if (activeKaryaCategory !== cat.label) {
          applyKaryaFilter(cat.label);
        }
      });

      fragment.appendChild(btn);
    });

    karyaTabsContainer.appendChild(fragment);
  }

  function renderKaryaGrid() {
    if (!karyaGridContainer) return;

    const fragment = document.createDocumentFragment();

    karya.forEach((item, idx) => {
      const card = document.createElement('article');
      card.className = 'card karya-card';
      card.dataset.kategori = item.kategori;

      const tagClass = KARYA_TAG_MAP.get(item.kategori) || 'tag--pink';

      // Media Thumbnail
      const media = document.createElement('div');
      media.className = 'karya-card__media';

      const tag = document.createElement('span');
      tag.className = `tag ${tagClass} karya-card__tag`;
      tag.textContent = item.kategori;

      const img = document.createElement('img');
      img.className = 'karya-card__img';
      img.src = item.thumbnail;
      img.alt = `Thumbnail ${item.kategori}: ${item.judul}`;
      img.loading = 'lazy';

      const isPdfFile = /\.pdf($|\?)/i.test(item.file || '');

      if (item.kategori === 'Infografis') {
        const thumbBtn = document.createElement('button');
        thumbBtn.type = 'button';
        thumbBtn.className = 'karya-card__thumb-btn';
        thumbBtn.setAttribute('aria-label', `Lihat ${item.judul}`);

        const hint = document.createElement('span');
        hint.className = 'karya-card__zoom-hint';
        hint.setAttribute('aria-hidden', 'true');
        hint.textContent = isPdfFile ? 'Lihat PDF ↗' : 'Perbesar ↗';

        thumbBtn.append(img, hint);
        thumbBtn.addEventListener('click', () =>
          isPdfFile ? openPdfModal(item) : openInfografisLightbox(item)
        );
        media.append(tag, thumbBtn);
      } else {
        media.append(tag, img);
      }

      // Isi Card
      const body = document.createElement('div');
      body.className = 'karya-card__body';

      const dateEl = document.createElement('span');
      dateEl.className = 'karya-card__date';
      dateEl.textContent = item.tanggal;

      const titleEl = document.createElement('h3');
      titleEl.className = 'karya-card__title';
      titleEl.textContent = item.judul;

      const descEl = document.createElement('p');
      descEl.className = 'karya-card__desc';
      descEl.textContent = item.deskripsi;

      const actions = document.createElement('div');
      actions.className = 'karya-card__actions';

      if (item.kategori === 'Proposal' || item.kategori === 'Laporan Akhir') {
        const viewBtn = document.createElement('button');
        viewBtn.type = 'button';
        viewBtn.className = 'btn-pill btn-pill--pink karya-btn';
        viewBtn.textContent = 'Lihat';
        viewBtn.addEventListener('click', () => openPdfModal(item));

        const downloadLink = document.createElement('a');
        downloadLink.className = 'btn-pill btn-pill--sky karya-btn karya-btn--ghost';
        downloadLink.href = item.file || item.url || '#';
        downloadLink.setAttribute('download', '');
        downloadLink.textContent = 'Unduh';

        actions.append(viewBtn, downloadLink);
      } else if (item.kategori === 'Podcast') {
        if (item.externalUrl) {
          const ytLink = document.createElement('a');
          ytLink.className = 'btn-pill btn-pill--pink karya-btn';
          ytLink.href = item.externalUrl;
          ytLink.target = '_blank';
          ytLink.rel = 'noopener noreferrer';
          ytLink.textContent = 'Buka di YouTube ↗';
          actions.appendChild(ytLink);
        } else {
          const listenBtn = document.createElement('button');
          listenBtn.type = 'button';
          listenBtn.className = 'btn-pill btn-pill--butter karya-btn';
          listenBtn.textContent = 'Dengarkan';
          listenBtn.addEventListener('click', () => openPodcastModal(item));
          actions.appendChild(listenBtn);
        }
      } else if (item.kategori === 'Infografis') {
        if (isPdfFile) {
          const viewBtn = document.createElement('button');
          viewBtn.type = 'button';
          viewBtn.className = 'btn-pill btn-pill--sage karya-btn';
          viewBtn.textContent = 'Lihat';
          viewBtn.addEventListener('click', () => openPdfModal(item));

          const downloadLink = document.createElement('a');
          downloadLink.className = 'btn-pill btn-pill--sky karya-btn karya-btn--ghost';
          downloadLink.href = item.file;
          downloadLink.setAttribute('download', '');
          downloadLink.textContent = 'Unduh';

          actions.append(viewBtn, downloadLink);
        } else {
          const zoomBtn = document.createElement('button');
          zoomBtn.type = 'button';
          zoomBtn.className = 'btn-pill btn-pill--sage karya-btn';
          zoomBtn.textContent = 'Lihat Infografis';
          zoomBtn.addEventListener('click', () => openInfografisLightbox(item));

          actions.appendChild(zoomBtn);
        }
      }

      body.append(dateEl, titleEl, descEl, actions);
      card.append(media, body);
      fragment.appendChild(card);
    });

    karyaGridContainer.appendChild(fragment);
  }

  function initKaryaSection() {
    renderKaryaGrid();
    initKaryaModalEvents();
  }

  /* ==================== 10. TOMBOL FLOATING KEMBALI KE ATAS ==================== */
  function initBackToTop() {
    if (!backToTopBtn) return;

    const SCROLL_THRESHOLD = 400;

    const updateVisibility = () => {
      const shouldShow = window.scrollY > SCROLL_THRESHOLD;
      backToTopBtn.classList.toggle('is-visible', shouldShow);
      backToTopBtn.setAttribute('aria-hidden', String(!shouldShow));
      backToTopBtn.tabIndex = shouldShow ? 0 : -1;
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  /* ==================== 11. INISIALISASI ==================== */
  function init() {
    initMobileNav();
    initSmoothScroll();
    initPertemuanSection();
    initKaryaSection();
    initFadeInObserver();
    initActiveNavObserver();
    initHeaderScrollState();
    initBackToTop();
    initFooterYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
