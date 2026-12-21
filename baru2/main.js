const $ = id => document.getElementById(id);
const aktif = { semester: "Semua", kategori: "Semua" };
const tombol = "px-4 py-2 rounded-md border-2 text-xs font-extrabold uppercase tracking-wider transition ";

// Gambar pengganti jika thumbnail gagal dimuat
const fallback = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="100%" height="100%" fill="#F3ECE0"/><text x="50%" y="50%" text-anchor="middle" font-family="sans-serif" font-size="28" fill="#7F1D1D">Gambar belum tersedia</text></svg>');

// ---------- Skills ----------
$("skillList").innerHTML = [
  ["html", "HTML 5", "Membuat struktur website yang rapi dan semantik."],
  ["css", "CSS 3", "Membuat tampilan website yang responsif dan konsisten."],
  ["python", "Python", "Membuat program sederhana dan otomatisasi dasar."],
  ["tailwindcss", "Tailwind CSS", "Mempercepat pembuatan UI yang modern."],
].map(([ikon, nama, teks]) => `<article class="p-6 rounded-md border-2 border-[#1C1917] bg-[#FFFDF9] shadow-[5px_5px_0px_#7F1D1D] text-center">
  <img src="images/icons8-${ikon}-96.png" alt="" class="w-20 h-20 mx-auto mb-4">
  <h3 class="text-xl font-black text-[#1C1917] mb-2">${nama}</h3><p class="text-sm text-[#57534E]">${teks}</p></article>`).join("");

// ---------- Filter ----------
function buatFilter(wadah, kunci, label) {
  const pilihan = ["Semua", ...new Set(projects.map(p => p[kunci]))];
  $(wadah).replaceChildren(...pilihan.map(nilai => {
    const b = document.createElement("button");
    b.textContent = nilai === "Semua" ? `Semua ${label}` : kunci === "semester" ? `Semester ${nilai}` : nilai;
    b.className = tombol + (aktif[kunci] === nilai
      ? "bg-[#DC2626] border-[#DC2626] text-white"
      : "bg-[#FFFDF9] border-[#1C1917] text-[#1C1917] hover:bg-[#7F1D1D] hover:border-[#7F1D1D] hover:text-white");
    b.setAttribute("aria-pressed", aktif[kunci] === nilai);
    b.onclick = () => { aktif[kunci] = nilai; render(); };
    return b;
  }));
}

// ---------- Kartu proyek ----------
function render() {
  buatFilter("semesterFilter", "semester", "semester");
  buatFilter("categoryFilter", "kategori", "kategori");
  const hasil = projects.filter(p => ["semester", "kategori"].every(k => aktif[k] === "Semua" || p[k] === aktif[k]));
  $("empty").classList.toggle("hidden", hasil.length > 0);
  $("projectGrid").replaceChildren(...hasil.map(p => {
    const kartu = document.createElement("button");
    kartu.className = "flex flex-col text-left bg-[#FFFDF9] rounded-md overflow-hidden border-2 border-[#1C1917] hover:border-[#DC2626] shadow-[5px_5px_0px_#7F1D1D] hover:shadow-[5px_5px_0px_#DC2626] transition";
    const badge = [p.kategori, p.videos && "Video", `Semester ${p.semester}`].filter(Boolean)
      .map(t => `<span class="text-[11px] font-extrabold uppercase tracking-wider bg-[#7F1D1D] text-[#FAF6F0] px-2 py-1 rounded-sm">${t}</span>`).join("");
    kartu.innerHTML = `<img src="${p.gambar || fallback}" alt="" class="w-full aspect-video bg-[#F3ECE0] border-b-2 border-[#1C1917] ${p.utuh ? "object-contain" : "object-cover"}">
      <span class="block p-5"><span class="flex flex-wrap gap-2 mb-3">${badge}</span>
      <span class="block font-black text-[#1C1917] mb-1">${p.judul}</span><span class="block text-sm text-[#57534E]">${p.deskripsi}</span></span>`;
    kartu.querySelector("img").onerror = e => { e.target.onerror = null; e.target.src = fallback; };
    kartu.onclick = () => bukaModal(p);
    return kartu;
  }));
}

// ---------- Modal ----------
function linkEmbed(url) {
  const yt = url.match(/(?:youtu\.be\/|shorts\/|[?&]v=)([\w-]{11})/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}`;
  const gd = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  return gd ? `https://drive.google.com/file/d/${gd[1]}/preview` : null;
}

function putar(url) {
  const src = linkEmbed(url);
  $("modalMedia").innerHTML = src ? `<iframe src="${src}" title="Video" class="w-full aspect-video rounded-md border-2 border-[#1C1917]" allow="fullscreen" allowfullscreen></iframe>
    <a href="${url}" target="_blank" class="inline-block mt-2 text-sm text-[#DC2626] font-bold underline">Video tidak muncul? Buka di tab baru</a>` : "";
}

function aksi(teks, url, klik) {
  const el = document.createElement(url ? "a" : "button");
  el.textContent = teks;
  el.className = tombol + "border-[#7F1D1D] bg-[#FAF6F0] text-[#7F1D1D] hover:bg-[#DC2626] hover:border-[#DC2626] hover:text-white";
  if (url) { el.href = url; el.target = "_blank"; } else el.onclick = klik;
  $("modalActions").append(el);
}

function bukaModal(p) {
  $("modalTitle").textContent = p.judul;
  $("modalDesc").textContent = p.deskripsi;
  $("modalMedia").innerHTML = "";
  $("modalActions").innerHTML = "";
  const videos = p.videos || [];
  if (videos.length) putar(videos[0]);
  if (videos.length > 1) videos.forEach((v, i) => aksi(`Video ${i + 1}`, null, () => putar(v)));
  if (p.pdf) aksi("Buka karya tulis", p.pdf);
  if (p.link) aksi("Buka halaman proyek", p.link);
  $("modal").showModal();
}

$("closeBtn").onclick = () => $("modal").close();
$("modal").onclick = e => { if (e.target === $("modal")) $("modal").close(); };
$("modal").onclose = () => { $("modalMedia").innerHTML = ""; };

// ---------- Menu HP & form ----------
$("menuBtn").onclick = () => {
  const tertutup = $("menu").classList.toggle("hidden");
  $("menuBtn").setAttribute("aria-expanded", !tertutup);
};
$("menu").onclick = () => { $("menu").classList.add("hidden"); $("menuBtn").setAttribute("aria-expanded", false); };

$("contactForm").onsubmit = e => {
  e.preventDefault();
  const data = new FormData(e.target);
  const teks = `Halo, saya ${data.get("nama")}. ${data.get("pesan")}`;
  const subjek = `Pesan portofolio dari ${data.get("nama")}`;
  window.location.href = `mailto:utsmanannahdi@gmail.com?subject=${encodeURIComponent(subjek)}&body=${encodeURIComponent(teks)}`;
};