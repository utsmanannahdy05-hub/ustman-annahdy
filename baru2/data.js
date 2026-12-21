// ===== DATA PORTOFOLIO: cukup edit file ini setiap semester =====
const drive = id => `https://drive.google.com/file/d/${id}/view`;
const unsplash = id => `https://images.unsplash.com/photo-${id}?w=800`;
const github = "https://utsmanannahdy05-hub.github.io/";

// kategori: "Web/Coding", "Kitab/PDF", "Arabic", "Al-Qur'an"
const projects = [
  {
    semester: 2,
    kategori: "Kitab/PDF",
    judul: "Kitab Aqidatuna",
    deskripsi: "Video dokumentasi dan karya tulis kitab Aqidatuna.",
    gambar: "images/foto-sampul-aqidatuna.jpg",
    utuh: true,
    link: "aqidatuna.html",
    videos: [
      drive("1DiY76ltgx7LshS6AgT7EdK6Rx03PdL6m"),
      drive("1JM0IoJZZsot9Z_7gpXpP-Prm3wKxhnnW"),
      drive("1M5Jila26GrFnCJc5tIu4d3vyxkejggRT")
    ],
    pdf: drive("1h8HJFxJAIrLafjvOzx3UvjLejw4Htps_")
  },
  {
    semester: 2,
    kategori: "Kitab/PDF",
    judul: "Kitab Fathul Ali'",
    deskripsi: "Video dokumentasi dan karya tulis kitab Fathul Ali'.",
    gambar: "images/foto-sampul-FATHUL-ALI.jpg",
    utuh: true,
    link: "fathul-ali.html",
    videos: [
      drive("1uWgEAfrHrrem6jejd8pmt6VOIsLb1VcQ"),
      drive("1JM0IoJZZsot9Z_7gpXpP-Prm3wKxhnnW"),
      drive("1M5Jila26GrFnCJc5tIu4d3vyxkejggRT")
    ],
    pdf: "https://docs.google.com/document/d/1AsoR-enrVqEbQCb643-EQq14P91_e7m8iXk08lWO4Zc/edit"
  },
  {
    semester: 2,
    kategori: "Kitab/PDF",
    judul: "Kitab Nabiyyuna",
    deskripsi: "Video dokumentasi dan karya tulis kitab Nabiyyuna.",
    gambar: "images/foto-sampul-nabiyyuna.jpg",
    utuh: true,
    link: "nabiyyuna.html",
    videos: [
      drive("1e0SOvdkHqoKoLYI-xFLWglXa1qOicNPX"),
      drive("1oyUisL4moKwK5Icr0CsKLviPMgAT6ghi"),
      drive("1M5Jila26GrFnCJc5tIu4d3vyxkejggRT")
    ],
    pdf: "https://docs.google.com/document/d/1xZwQ-X6Iiy3hrGsndhZ4id4Fq8l_f6bYERAFzjZNl7U/edit"
  },
  {
    semester: 2,
    kategori: "Web/Coding",
    judul: "App Perpus (Django)",
    deskripsi: "Project Django untuk aplikasi perpustakaan.",
    gambar: unsplash("1498050108023-c5249f4df085"),
    link: "https://utsmanganteng.pythonanywhere.com/"
  },
  {
    semester: 1,
    kategori: "Web/Coding",
    judul: "Tugas Slicing Website",
    deskripsi: "Slicing desain UI ke website menggunakan HTML & CSS.",
    gambar: unsplash("1498050108023-c5249f4df085"),
    link: github + "slicing-website/"
  },
  {
    semester: 1,
    kategori: "Web/Coding",
    judul: "Monthly Assignments",
    deskripsi: "Simple and responsive landing page.",
    gambar: unsplash("1521737604893-d14cc237f11d"),
    link: github
  },
  {
    semester: 1,
    kategori: "Web/Coding",
    judul: "Python JSON Project",
    deskripsi: "Create a prayer schedule program using API.",
    gambar: unsplash("1623282033815-40b05d96c903"),
    link: "https://github.com/utsmanannahdy05-hub/python-api/blob/main/tugas2.py"
  },
  {
    semester: 1,
    kategori: "Arabic",
    judul: "Hiwar Arabic",
    deskripsi: "Talk in Arabic about how to spend the holiday.",
    gambar: unsplash("1573996648436-2748c1c7cda1"),
    link: "https://www.instagram.com/wildanpario/reel/DRgrpTiidAI/"
  },
  {
    semester: 1,
    kategori: "Arabic",
    judul: "Arabic Vlog",
    deskripsi: "Story about parents in Arabic language.",
    gambar: unsplash("1521737604893-d14cc237f11d"),
    videos: ["https://youtube.com/shorts/pcy_JAKZ-sE"]
  },
  {
    semester: 1,
    kategori: "Arabic",
    judul: "Read the Book",
    deskripsi: "Read 3 pages of book without harokat.",
    gambar: unsplash("1671909470151-65e6aef0ae2a"),
    videos: ["https://youtu.be/7_Rr2U2geow"]
  },
  {
    semester: 1,
    kategori: "Al-Qur'an",
    judul: "Tasmi Juz 30",
    deskripsi: "Read the Qur'an 1 juz without looking (An-Nas to An-Naba).",
    gambar: unsplash("1665306376180-3349308d5a38"),
    videos: [drive("1TmNvgdbILiW25YNbI0WYWHzcT2nLM8lK")]
  },
  {
    semester: 1,
    kategori: "Al-Qur'an",
    judul: "Tahajji Poster",
    deskripsi: "Poster about the benefits of Tahajji Al-Qur'an.",
    gambar: unsplash("1590720367388-6cdfc716b933"),
    link: "images/poster tahajji.jpeg"
  },
];