// ==========================================
// 1. PRELOADER
// ==========================================
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  setTimeout(() => {
    preloader.style.opacity = '0';
    setTimeout(() => { preloader.style.display = 'none'; }, 700);
  }, 1500);
});

// ==========================================
// 1B. MOBILE HAMBURGER MENU (SETENGAH LAYAR)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (!mobileMenuBtn || !mobileMenu) return;

  let isMenuOpen = false;

  function toggleMenu() {
    isMenuOpen = !isMenuOpen;

    if (isMenuOpen) {
      mobileMenu.classList.remove('-translate-y-[150%]', 'opacity-0', 'pointer-events-none');
      mobileMenu.classList.add('translate-y-0', 'opacity-100', 'pointer-events-auto');
      if (menuIcon) {
        menuIcon.classList.remove('fa-bars');
        menuIcon.classList.add('fa-times');
      }
    } else {
      mobileMenu.classList.remove('translate-y-0', 'opacity-100', 'pointer-events-auto');
      mobileMenu.classList.add('-translate-y-[150%]', 'opacity-0', 'pointer-events-none');
      if (menuIcon) {
        menuIcon.classList.remove('fa-times');
        menuIcon.classList.add('fa-bars');
      }
    }
  }

  mobileMenuBtn.addEventListener('click', toggleMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (isMenuOpen) toggleMenu();
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && isMenuOpen) {
      toggleMenu();
    }
  });
});

// ==========================================
// 2. REVEAL ON SCROLL
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('is-visible');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  revealEls.forEach((el) => io.observe(el));
});

// ==========================================
// 3. UTIL: ESCAPE HTML
// ==========================================
function escapeHtml(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ==========================================
// 4. DATA: ENGLISH PROJECTS
// ==========================================
const defaultEnglishProjects = [
  {
    id: 'eng-1',
    badge: 'English Task 01',
    title: 'English Speech / Storytelling',
    description: '[Siap Diisi] Tuliskan ringkasan materi pidato atau storytelling Bahasa Inggris yang telah dipresentasikan di kelas.',
    link: ''
  },
  {
    id: 'eng-2',
    badge: 'English Task 02',
    title: 'English Vlog / Presentation',
    description: '[Siap Diisi] Masukkan deskripsi tugas video percakapan atau vlog Bahasa Inggris beserta tautan Google Drive / YouTube.',
    link: ''
  },
  {
    id: 'eng-3',
    badge: 'English Task 03',
    title: 'English Essay & Vocabulary',
    description: '[Siap Diisi] Dokumentasi karya tulis esai pendek, rangkuman grammar, atau catatan kosakata Bahasa Inggris.',
    link: ''
  }
];

let englishProjects = JSON.parse(localStorage.getItem('utsman_english_projects')) || defaultEnglishProjects;

function saveEnglishProjects() {
  localStorage.setItem('utsman_english_projects', JSON.stringify(englishProjects));
  renderEnglishCards();
}

// ==========================================
// 5. DATA: KITAB, WEB, REACT, ARABIC
// ==========================================
const kitabList = [
  {
    id: 'aqidatuna',
    title: 'Kitab Aqidatuna',
    subtitle: 'Dokumentasi Pembelajaran Akidah Dasar',
    cover: 'images/foto-sampul-aqidatuna.jpg',
    fallbackCover: 'https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&w=800&q=80',
    summary: 'Penguatan akidah, pemahaman teks matan dasar, serta tanya jawab berjenjang di bawah bimbingan pengajar pondok.',
    ulasan: 'Pembelajaran kitab ini berfokus pada penguatan akidah, pemahaman teks matan, serta pemahaman tentang aqidah dasar yang sangat penting. Seluruh materi diselesaikan secara berjenjang melalui metode tanya dan jawab di bawah bimbingan langsung pengajar pondok.',
    videos: [
      { marhalah: 'Marhalah 1', title: 'Presentasi & Penjelasan Bab Awal 1', desc: 'Video tasmi marhalah / bagian 1 dari kitab Aqidatuna.', url: 'https://drive.google.com/file/d/1DiY76ltgx7LshS6AgT7EdK6Rx03PdL6m/view?usp=drive_link' },
      { marhalah: 'Marhalah 2', title: 'Ulasan Pertengahan & Tanya Jawab', desc: 'Video tasmi marhalah / bagian 2 dari kitab Aqidatuna.', url: 'https://drive.google.com/file/d/1JM0IoJZZsot9Z_7gpXpP-Prm3wKxhnnW/view?usp=drive_link' },
      { marhalah: 'Marhalah 3', title: 'Kesimpulan Akhir & Ujian Lisan', desc: 'Video tasmi marhalah / bagian 3 dari kitab Aqidatuna.', url: 'https://drive.google.com/file/d/1M5Jila26GrFnCJc5tIu4d3vyxkejggRT/view?usp=drive_link' }
    ],
    pdfUrl: 'https://drive.google.com/file/d/1h8HJFxJAIrLafjvOzx3UvjLejw4Htps_/view?usp=drive_link',
    pdfDesc: 'Rangkuman hasil belajar dalam format PDF yang memuat ringkasan materi, pemahaman, serta refleksi pribadi terkait pembelajaran kitab Aqidatuna saat dauroh.'
  },
  {
    id: 'fathul-ali',
    title: "Kitab Fathul-Ali'",
    subtitle: 'Dokumentasi Pembelajaran Ilmu Fiqh Dasar',
    cover: 'images/foto-sampul-fathul-ali.jpg',
    fallbackCover: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=800&q=80',
    summary: 'Fokus pada ilmu fiqh dasar dan pemahaman teks matan bagi pelajar pemula melalui metode tanya jawab.',
    ulasan: "Pembelajaran kitab ini berfokus pada ilmu fiqh, pemahaman teks matan serta fiqh dasar yang penting bagi pelajar pemula. Seluruh materi diselesaikan secara berjenjang melalui metode tanya dan jawab di bawah bimbingan langsung pengajar pondok.",
    videos: [
      { marhalah: 'Marhalah 1', title: 'Presentasi & Penjelasan Bab Awal 1', desc: "Video tasmi marhalah / bagian 1 dari kitab Fathul-Ali'.", url: 'https://drive.google.com/file/d/1uWgEAfrHrrem6jejd8pmt6VOIsLb1VcQ/view?usp=drive_link' },
      { marhalah: 'Marhalah 2', title: 'Ulasan Pertengahan & Tanya Jawab', desc: "Video tasmi marhalah / bagian 2 dari kitab Fathul-Ali'.", url: 'https://drive.google.com/file/d/1JM0IoJZZsot9Z_7gpXpP-Prm3wKxhnnW/view?usp=drive_link' },
      { marhalah: 'Marhalah 3', title: 'Kesimpulan Akhir & Ujian Lisan', desc: "Video tasmi marhalah / bagian 3 dari kitab Fathul-Ali'.", url: 'https://drive.google.com/file/d/1M5Jila26GrFnCJc5tIu4d3vyxkejggRT/view?usp=drive_link' }
    ],
    pdfUrl: 'https://docs.google.com/document/d/1AsoR-enrVqEbQCb643-EQq14P91_e7m8iXk08lWO4Zc/edit?usp=drive_link',
    pdfDesc: "Rangkuman hasil belajar dalam format dokumen yang memuat ringkasan materi, pemahaman, serta refleksi pribadi terkait pembelajaran kitab Fathul-Ali'."
  },
  {
    id: 'nabiyyuna',
    title: 'Kitab Nabiyyuna',
    subtitle: 'Dokumentasi Siroh Nabawiyyah',
    cover: 'images/foto-sampul-nabiyyuna.jpg',
    fallbackCover: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=800&q=80',
    summary: 'Mempelajari perjalanan dakwah Rasulullah bersama pengajar pondok dan dauroh langsung dengan penulis kitab.',
    ulasan: 'Pembelajaran kitab ini berfokus pada siroh nabawiyyah dan pemahaman teks matan agar kita mengetahui perjuangan Rasulullah dalam berdakwah. Diselesaikan secara berjenjang melalui tanya jawab di bawah bimbingan pengajar pondok dan dauroh langsung bersama penulis kitab.',
    videos: [
      { marhalah: 'Marhalah 1', title: 'Presentasi & Penjelasan Bab Awal 1', desc: 'Video tasmi marhalah / bagian 1 dari kitab Nabiyyuna.', url: 'https://drive.google.com/file/d/1e0SOvdkHqoKoLYI-xFLWglXa1qOicNPX/view?usp=drive_link' },
      { marhalah: 'Marhalah 2', title: 'Ulasan Pertengahan & Tanya Jawab', desc: 'Video tasmi marhalah / bagian 2 dari kitab Nabiyyuna.', url: 'https://drive.google.com/file/d/1oyUisL4moKwK5Icr0CsKLviPMgAT6ghi/view?usp=drive_link' },
      { marhalah: 'Marhalah 3', title: 'Kesimpulan Akhir & Ujian Lisan', desc: 'Video tasmi marhalah / bagian 3 dari kitab Nabiyyuna.', url: 'https://drive.google.com/file/d/1M5Jila26GrFnCJc5tIu4d3vyxkejggRT/view?usp=drive_link' }
    ],
    pdfUrl: 'https://docs.google.com/document/d/1xZwQ-X6Iiy3hrGsndhZ4id4Fq8l_f6bYERAFzjZNl7U/edit?usp=drive_link',
    pdfDesc: 'Ringkasan materi, pemahaman, serta refleksi pribadi terkait pembelajaran kitab Nabiyyuna pada saat dauroh bersama penulis kitab secara langsung.'
  }
];

const webProjects = [
  { title: 'Aplikasi Perpustakaan (Django)', tag: 'Django Framework', desc: 'Project aplikasi manajemen perpustakaan berbasis Python Django yang telah dideploy online.', img: 'images/web-perpus.jpg', fallbackImg: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80', url: 'https://utsmanganteng.pythonanywhere.com/' },
  { title: 'Tugas Slicing Website', tag: 'HTML & CSS', desc: 'Slicing desain antarmuka UI menjadi halaman website responsif menggunakan HTML & CSS.', img: 'images/web-slicing.jpg', fallbackImg: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80', url: 'https://utsmanannahdy05-hub.github.io/slicing-website/' },
  { title: 'Monthly Assignments', tag: 'Landing Page', desc: 'Pembuatan halaman landing page sederhana dan responsif sebagai proyek bulanan.', img: 'images/web-monthly.jpg', fallbackImg: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80', url: 'https://utsmanannahdy05-hub.github.io/' },
  { title: 'Python JSON Project', tag: 'Python API', desc: 'Program jadwal sholat otomatis menggunakan pengolahan data JSON dan REST API.', img: 'images/web-json.jpg', fallbackImg: 'https://images.unsplash.com/photo-1623282033815-40b05d96c903?auto=format&fit=crop&w=800&q=80', url: 'https://github.com/utsmanannahdy05-hub/python-api/blob/main/tugas2.py' }
];

// ===== REACT & JS PROJECTS =====
const reactProjects = [
  {
    title: 'React aplikasi seoklah',
    tag: 'React JS',
    desc: 'tugas membuat aplikasi sekolah  .',
    img: 'images/react-todo.jpg',
    fallbackImg: 'images/image.png',
    url: 'https://enjoy-study-sigma.vercel.app/'
  },x
  
];

const arabicProjects = [
  { title: 'Hiwar Arabic', tag: 'Arabic Speaking', desc: 'Praktik percakapan bahasa Arab bertema aktivitas mengisi waktu liburan.', img: 'images/arabic-hiwar.jpg', fallbackImg: 'https://images.unsplash.com/photo-1573996648436-2748c1c7cda1?auto=format&fit=crop&w=800&q=80', url: 'https://www.instagram.com/wildanpario/reel/DRgrpTiidAI/' },
  { title: 'Arabic Vlog', tag: 'Arabic Storytelling', desc: 'Cerita pendek dalam bahasa Arab mengenai bakti kepada kedua orang tua.', img: 'images/arabic-vlog.jpg', fallbackImg: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80', url: 'https://youtube.com/shorts/pcy_JAKZ-sE' },
  { title: 'Read the Book (Kitab Gundul)', tag: "Qira'ah", desc: 'Membaca 3 halaman kitab berbahasa Arab tanpa harokat secara lancar.', img: 'images/arabic-kitab.jpg', fallbackImg: 'https://images.unsplash.com/photo-1671909470151-65e6aef0ae2a?auto=format&fit=crop&w=800&q=80', url: 'https://youtu.be/7_Rr2U2geow' },
  { title: 'Tasmi Juz 30', tag: "Al-Qur'an", desc: "Setoran hafalan Al-Qur'an 1 juz penuh tanpa melihat mushaf (An-Nas hingga An-Naba).", img: 'images/arabic-tasmi.jpg', fallbackImg: 'https://images.unsplash.com/photo-1665306376180-3349308d5a38?auto=format&fit=crop&w=800&q=80', url: 'https://drive.google.com/open?id=1TmNvgdbILiW25YNbI0WYWHzcT2nLM8lK' },
  { title: 'Tahajji Poster', tag: "Al-Qur'an Design", desc: "Poster edukasi mengenai manfaat metode Tahajji dalam mempelajari bacaan Al-Qur'an.", img: 'images/poster tahajji.jpeg', fallbackImg: 'https://images.unsplash.com/photo-1590720367388-6cdfc716b933?auto=format&fit=crop&w=800&q=80', url: 'images/poster tahajji.jpeg' }
];

// ==========================================
// 6. RENDER SEMUA GRID
// ==========================================
function renderEnglishCards() {
  const grid = document.getElementById('english-cards-grid');
  if (!grid) return;

  grid.innerHTML = englishProjects.map((item) => {
    const hasLink = item.link && item.link.trim() !== '';
    return `
      <article class="bg-white/5 rounded-2xl p-6 flex flex-col justify-between transition-all duration-500 group hover:bg-cream hover:-translate-y-1">
        <div>
          <div class="flex items-center justify-between gap-2 mb-4">
            <span class="font-mono text-[10px] font-semibold px-3 py-1 rounded-full bg-white/10 group-hover:bg-maroon-dark/10 text-cream group-hover:text-maroon-dark transition-colors">
              ${escapeHtml(item.badge)}
            </span>
            <button onclick="openEnglishFormModal('${item.id}')" class="text-xs font-semibold text-white/50 group-hover:text-maroon-dark/60 transition-colors" title="Isi atau Edit Data Card">
              <i class="fas fa-pen-to-square mr-1"></i> Edit
            </button>
          </div>
          <h4 class="text-xl font-bold text-cream group-hover:text-maroon-dark transition-colors mb-2">${escapeHtml(item.title)}</h4>
          <p class="text-sm text-white/60 group-hover:text-maroon-dark/80 transition-colors leading-relaxed mb-6">${escapeHtml(item.description)}</p>
        </div>
        <div class="pt-4 border-t border-white/10 group-hover:border-maroon-dark/10 flex items-center justify-between gap-3 transition-colors">
          ${hasLink
            ? `<a href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-bold text-cream group-hover:text-maroon-dark transition-colors">
                 Buka Proyek <i class="fas fa-arrow-up-right-from-square text-[10px]"></i>
               </a>`
            : `<button onclick="openEnglishFormModal('${item.id}')" class="inline-flex items-center gap-1.5 text-xs font-semibold text-white/50 group-hover:text-maroon-dark/60 transition-colors">
                 + Isi Link & Detail
               </button>`}
          <span class="text-[11px] font-mono text-white/40 group-hover:text-maroon-dark/50 transition-colors">${hasLink ? 'Tersimpan' : 'Kosong'}</span>
        </div>
      </article>
    `;
  }).join('');
}

// Card horizontal compact untuk Web, React, Arabic
function renderHorizontalCard(p, index, prefix) {
  const fallback = p.fallbackImg || 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80';
  return `
    <article onclick="openProjectDetailModal('${prefix}', ${index})"
             class="bg-white/5 rounded-2xl p-4 flex flex-row gap-4 items-stretch cursor-pointer transition-all duration-500 group hover:bg-cream hover:-translate-y-1">
      <div class="w-32 h-28 md:w-40 md:h-32 bg-black rounded-xl overflow-hidden shrink-0">
        <img src="${p.img}" onerror="this.onerror=null; this.src='${fallback}';" alt="${escapeHtml(p.title)}"
             class="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
      </div>
      <div class="flex flex-col justify-between flex-1 py-1 min-w-0">
        <div>
          <span class="font-mono text-[10px] font-semibold uppercase tracking-wider text-cream/60 group-hover:text-maroon-dark/70 transition-colors">${escapeHtml(p.tag)}</span>
          <h4 class="text-base md:text-lg font-bold text-cream group-hover:text-maroon-dark mt-1 leading-tight transition-colors line-clamp-2">${escapeHtml(p.title)}</h4>
          <p class="text-xs text-white/50 group-hover:text-maroon-dark/70 leading-relaxed mt-1 transition-colors line-clamp-2">${escapeHtml(p.desc)}</p>
        </div>
        <div class="flex items-center justify-between mt-2">
          <span class="text-[10px] font-mono text-cream/40 group-hover:text-maroon-dark/40">Klik untuk detail →</span>
        </div>
      </div>
    </article>
  `;
}

function renderAllStaticGrids() {
  // KITAB
  const kitabGrid = document.getElementById('kitab-cards-grid');
  if (kitabGrid) {
    kitabGrid.innerHTML = kitabList.map(k => `
      <article class="bg-white/5 rounded-2xl p-4 flex flex-col justify-between transition-all duration-500 group hover:bg-cream hover:-translate-y-1">
        <div>
          <div class="aspect-video w-full bg-black rounded-xl overflow-hidden relative mb-5">
            <img src="${k.cover}" onerror="this.onerror=null; this.src='${k.fallbackCover}';" alt="${escapeHtml(k.title)}" class="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
            <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-white font-mono text-[10px] font-semibold">
              3 Video + 1 PDF
            </span>
          </div>
          <div class="px-2">
            <p class="font-mono text-[10px] font-semibold text-cream/70 group-hover:text-maroon-dark/70 uppercase mb-1 transition-colors">${escapeHtml(k.subtitle)}</p>
            <h4 class="text-xl font-bold text-cream group-hover:text-maroon-dark mb-2 transition-colors">${escapeHtml(k.title)}</h4>
            <p class="text-xs text-white/50 group-hover:text-maroon-dark/70 leading-relaxed mb-5 transition-colors">${escapeHtml(k.summary)}</p>
          </div>
        </div>
        <div class="px-2 pb-2">
          <button onclick="openKitabDetailModal('${k.id}')" class="w-full py-3 px-4 rounded-xl bg-white/5 group-hover:bg-maroon-dark text-white group-hover:text-cream text-xs font-bold transition-all flex items-center justify-center gap-2">
            <span>Buka Dokumentasi</span>
            <i class="fas fa-arrow-right text-[10px]"></i>
          </button>
        </div>
      </article>
    `).join('');
  }

  // WEB (HORIZONTAL)
  const webGrid = document.getElementById('web-cards-grid');
  if (webGrid) {
    webGrid.innerHTML = webProjects.map((p, i) => renderHorizontalCard(p, i, 'web')).join('');
  }

  // REACT (HORIZONTAL)
  const reactGrid = document.getElementById('react-cards-grid');
  if (reactGrid) {
    reactGrid.innerHTML = reactProjects.map((p, i) => renderHorizontalCard(p, i, 'react')).join('');
  }

  // ARABIC (HORIZONTAL)
  const arabicGrid = document.getElementById('arabic-cards-grid');
  if (arabicGrid) {
    arabicGrid.innerHTML = arabicProjects.map((p, i) => renderHorizontalCard(p, i, 'arabic')).join('');
  }
}

// ==========================================
// 7. FILTER PROYEK
// ==========================================
function setProjectFilter(category) {
  document.querySelectorAll('.filter-pill').forEach(btn => {
    if (btn.dataset.filter === category) {
      btn.className = 'filter-pill px-4 py-2.5 rounded-full bg-wine text-white shadow-sm transition-all border border-wine';
    } else {
      btn.className = 'filter-pill px-4 py-2.5 rounded-full bg-white/5 text-white/70 border border-white/10 hover:text-cream transition-all';
    }
  });

  const sections = {
    english: document.getElementById('section-english'),
    kitab: document.getElementById('section-kitab'),
    web: document.getElementById('section-web'),
    react: document.getElementById('section-react'),
    arabic: document.getElementById('section-arabic')
  };

  Object.keys(sections).forEach(key => {
    if (!sections[key]) return;
    if (category === 'all' || category === key) {
      sections[key].classList.remove('hidden');
    } else {
      sections[key].classList.add('hidden');
    }
  });
}

// ==========================================
// 8. MODAL
// ==========================================
const modal = document.getElementById('universal-modal');
const modalBadge = document.getElementById('modal-badge');
const modalContent = document.getElementById('modal-content');

function openKitabDetailModal(kitabId) {
  const k = kitabList.find(item => item.id === kitabId);
  if (!k || !modal) return;

  modalBadge.textContent = `Mulazamah Kitab — ${k.title}`;
  const videoCardsHtml = k.videos.map((v) => `
    <div class="bg-maroon rounded-xl p-4 border border-white/10 flex flex-col justify-between">
      <div>
        <span class="inline-block font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-wine text-white mb-2">
          ${escapeHtml(v.marhalah)}
        </span>
        <h5 class="font-bold text-sm text-cream mb-1">${escapeHtml(v.title)}</h5>
        <p class="text-xs text-white/50 mb-4 leading-relaxed">${escapeHtml(v.desc)}</p>
      </div>
      <a href="${v.url}" target="_blank" rel="noopener noreferrer" class="w-full py-2.5 px-3 rounded-lg bg-white/5 hover:bg-cream text-white hover:text-maroon-dark border border-white/10 hover:border-cream text-center text-xs font-bold transition-colors">
        Klik untuk Menonton <i class="fas fa-external-link-alt ml-1"></i>
      </a>
    </div>
  `).join('');

  modalContent.innerHTML = `
    <div class="space-y-6">
      <div>
        <h3 class="text-2xl sm:text-3xl font-heading text-cream mb-2">${escapeHtml(k.title)}</h3>
        <p class="text-sm text-white/70 leading-relaxed">${escapeHtml(k.ulasan)}</p>
      </div>
      <div>
        <h4 class="text-xs font-mono font-bold uppercase tracking-wider text-cream/80 mb-3">Dokumentasi Video (3 Marhalah)</h4>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          ${videoCardsHtml}
        </div>
      </div>
      <div class="p-5 rounded-2xl bg-black/40 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span class="font-mono text-[10px] uppercase tracking-wider text-cream/60">Karya Tulis Ilmiah</span>
          <h4 class="font-bold text-base mt-0.5 text-cream">Rangkuman Materi & Refleksi (PDF)</h4>
          <p class="text-xs text-white/50 mt-1 max-w-md">${escapeHtml(k.pdfDesc)}</p>
        </div>
        <a href="${k.pdfUrl}" target="_blank" rel="noopener noreferrer" class="shrink-0 px-5 py-3 rounded-full bg-wine hover:bg-wine-light text-white text-xs font-bold transition-colors text-center">
          Buka File PDF <i class="fas fa-file-pdf ml-1"></i>
        </a>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

// Modal detail untuk Web / React / Arabic
function openProjectDetailModal(type, index) {
  const map = { web: webProjects, react: reactProjects, arabic: arabicProjects };
  const data = map[type] && map[type][index];
  if (!data || !modal) return;

  const labels = {
    web: 'Web Development Project',
    react: 'React & JavaScript Project',
    arabic: "Arabic & Al-Qur'an Project"
  };
  modalBadge.textContent = labels[type] || 'Project Detail';

  const fallback = data.fallbackImg || 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80';

  modalContent.innerHTML = `
    <div class="space-y-6">
      <div class="w-full h-56 sm:h-72 bg-black rounded-xl overflow-hidden">
        <img src="${data.img}" onerror="this.onerror=null; this.src='${fallback}';" alt="${escapeHtml(data.title)}" class="w-full h-full object-cover" />
      </div>
      <div>
        <span class="inline-block font-mono text-[10px] font-semibold uppercase tracking-wider text-cream bg-wine px-3 py-1 rounded-full mb-3">${escapeHtml(data.tag)}</span>
        <h3 class="text-2xl sm:text-3xl font-heading text-cream mb-3">${escapeHtml(data.title)}</h3>
        <p class="text-sm text-white/70 leading-relaxed">${escapeHtml(data.desc)}</p>
      </div>
      <div class="flex flex-wrap items-center gap-3 pt-2">
        <a href="${data.url}" target="_blank" rel="noopener noreferrer"
           class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cream hover:bg-white text-maroon-dark text-xs font-bold transition-colors">
           Buka Project <i class="fas fa-arrow-up-right-from-square text-[10px]"></i>
        </a>
        <button onclick="closeUniversalModal()" class="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors">
          Tutup
        </button>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function openEnglishFormModal(editId = null) {
  const existing = editId ? englishProjects.find(e => e.id === editId) : null;
  if (!modal) return;
  modalBadge.textContent = existing ? 'Edit Data Card Bahasa Inggris' : 'Tambah Card Bahasa Inggris Baru';

  modalContent.innerHTML = `
    <form id="english-card-form" class="space-y-4">
      <input type="hidden" id="eng-id" value="${existing ? existing.id : ''}" />
      <div>
        <label class="block text-xs font-semibold text-cream/70 uppercase mb-1.5">Label / Kategori Kecil</label>
        <input id="eng-badge" type="text" required value="${existing ? escapeHtml(existing.badge) : `English Task 0${englishProjects.length + 1}`}" class="w-full px-4 py-2.5 rounded-lg bg-black/30 border border-white/10 focus:border-cream outline-none text-sm text-white" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-cream/70 uppercase mb-1.5">Judul Tugas / Proyek</label>
        <input id="eng-title" type="text" required value="${existing ? escapeHtml(existing.title) : ''}" placeholder="Contoh: English Speech Competition" class="w-full px-4 py-2.5 rounded-lg bg-black/30 border border-white/10 focus:border-cream outline-none text-sm text-white" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-cream/70 uppercase mb-1.5">Deskripsi Singkat</label>
        <textarea id="eng-desc" rows="3" required placeholder="Jelaskan isi tugas atau proyek Bahasa Inggris ini..." class="w-full px-4 py-2.5 rounded-lg bg-black/30 border border-white/10 focus:border-cream outline-none text-sm text-white resize-none">${existing ? escapeHtml(existing.description) : ''}</textarea>
      </div>
      <div>
        <label class="block text-xs font-semibold text-cream/70 uppercase mb-1.5">Link Video / Dokumen (Opsional)</label>
        <input id="eng-link" type="url" value="${existing ? escapeHtml(existing.link) : ''}" placeholder="https://drive.google.com/... atau https://youtube.com/..." class="w-full px-4 py-2.5 rounded-lg bg-black/30 border border-white/10 focus:border-cream outline-none text-sm text-white" />
      </div>
      <div class="pt-3 flex flex-wrap items-center justify-between gap-3">
        ${existing
          ? `<button type="button" onclick="deleteEnglishCard('${existing.id}')" class="px-4 py-2.5 rounded-full bg-red-900/50 hover:bg-red-900 text-red-200 text-xs font-semibold transition-colors border border-red-900">Hapus Card</button>`
          : '<span></span>'}
        <div class="flex items-center gap-2">
          <button type="button" onclick="closeUniversalModal()" class="px-5 py-2.5 rounded-full bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-colors">Batal</button>
          <button type="submit" class="px-6 py-2.5 rounded-full bg-cream hover:bg-white text-maroon-dark text-xs font-bold transition-colors">Simpan Data Card</button>
        </div>
      </div>
    </form>
  `;

  document.getElementById('english-card-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const idVal = document.getElementById('eng-id').value;
    const badgeVal = document.getElementById('eng-badge').value.trim();
    const titleVal = document.getElementById('eng-title').value.trim();
    const descVal = document.getElementById('eng-desc').value.trim();
    const linkVal = document.getElementById('eng-link').value.trim();

    if (idVal) {
      const idx = englishProjects.findIndex(item => item.id === idVal);
      if (idx !== -1) {
        englishProjects[idx] = { ...englishProjects[idx], badge: badgeVal, title: titleVal, description: descVal, link: linkVal };
      }
    } else {
      englishProjects.push({
        id: 'eng-' + Date.now(),
        badge: badgeVal,
        title: titleVal,
        description: descVal,
        link: linkVal
      });
    }

    saveEnglishProjects();
    closeUniversalModal();
  });

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function deleteEnglishCard(id) {
  englishProjects = englishProjects.filter(item => item.id !== id);
  saveEnglishProjects();
  closeUniversalModal();
}

function closeUniversalModal() {
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeUniversalModal();
  });
}

// ==========================================
// 9. GALLERY SWIPER
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const swiperEl = document.querySelector('.mySwiper');
  if (!swiperEl || typeof Swiper === 'undefined') return;

  const swiper = new Swiper('.mySwiper', {
    effect: 'coverflow',
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: 'auto',
    loop: true,
    spaceBetween: 24,
    speed: 600,
    autoplay: false,

    coverflowEffect: {
      rotate: 0,
      stretch: 0,
      depth: 220,
      modifier: 1.4,
      slideShadows: false,
    },

    keyboard: { enabled: true },

    navigation: {
      nextEl: '#galNext',
      prevEl: '#galPrev',
    },

    breakpoints: {
      768: { spaceBetween: 32 },
      1024: { spaceBetween: 40 },
    },

    on: {
      init() { buildProgressBars(this); updateActiveBar(this); },
      slideChange() { updateActiveBar(this); },
    },
  });

  function buildProgressBars(sw) {
    const container = document.getElementById('swiperProgressBars');
    if (!container) return;
    const realCount = sw.slides.length - (sw.loopedSlides * 2 || 0);
    container.innerHTML = '';
    for (let i = 0; i < realCount; i++) {
      const bar = document.createElement('div');
      bar.className = 'bar';
      bar.innerHTML = '<div class="bar-fill"></div>';
      bar.addEventListener('click', () => sw.slideToLoop(i));
      container.appendChild(bar);
    }
  }

  function updateActiveBar(sw) {
    const container = document.getElementById('swiperProgressBars');
    if (!container) return;
    const bars = container.querySelectorAll('.bar');
    bars.forEach((b, i) => {
      b.classList.toggle('is-active', i === sw.realIndex);
    });
  }
});

// ==========================================
// 10. TYPING EFFECT
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const typingTarget = document.getElementById('typing-target');
  if (!typingTarget) return;

  const codeText =
    `  name: "Utsman Annahdy",\n` +
    `  birth: "Cirebon, 5 Nov 2010",\n` +
    `  role: "Front-End Developer",\n` +
    `  school: "SMA-IT HSI-BS",\n` +
    `  skills: ["HTML", "CSS", "JS", "React", "Python", "Django"],\n` +
    `  hobbies: ["Futsal", "Volleyball", "Gaming"],\n` +
    `  languages: ["Indonesia", "Inggris", "Arab"],\n` +
    `  status: { isAvailable: true },\n` +
    `  contact: { email: "utsman.annahdy@example.com", github: "https://github.com", portfolio: "https://utsman.dev" }\n` +
    `};`;

  let i = 0;
  let isDeleting = false;
  const speed = 40;
  const deleteSpeed = 20;
  const delayAfterTyping = 2000;
  const delayAfterDeleting = 500;

  function typeWriter() {
    const currentText = codeText.substring(0, i);
    typingTarget.innerHTML = currentText.replace(/\n/g, '<br>');

    if (!isDeleting && i < codeText.length) {
      i++;
      setTimeout(typeWriter, speed);
    } else if (isDeleting && i > 0) {
      i--;
      setTimeout(typeWriter, deleteSpeed);
    } else if (!isDeleting && i === codeText.length) {
      isDeleting = true;
      setTimeout(typeWriter, delayAfterTyping);
    } else if (isDeleting && i === 0) {
      isDeleting = false;
      setTimeout(typeWriter, delayAfterDeleting);
    }
  }

  setTimeout(typeWriter, 1000);
});

// ==========================================
// 11. INIT RENDER
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  renderEnglishCards();
  renderAllStaticGrids();
});
// ==========================================
// 1C. NAVBAR SOLID SAAT SCROLL
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('main-navbar');
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.remove('bg-maroon/50', 'backdrop-blur-sm');
      navbar.classList.add('bg-maroon-dark/95', 'backdrop-blur-md', 'shadow-lg', 'shadow-black/30');
    } else {
      navbar.classList.remove('bg-maroon-dark/95', 'backdrop-blur-md', 'shadow-lg', 'shadow-black/30');
      navbar.classList.add('bg-maroon/50', 'backdrop-blur-sm');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
});