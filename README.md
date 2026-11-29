# MaulVerse — Portofolio Mario Habib Maulana

![Preview MaulVerse](docs/preview.webp)

Halo! Saya **Mario Habib Maulana** (Maul), siswa RPL di **SMKIT Ibnul Qayyim Makassar**. Saya suka membangun antarmuka web yang bersih, intuitif, dan responsif, dengan fokus di frontend dan UI/UX, sambil terus belajar backend.

**Live:** [maulverse.vercel.app](https://maulverse.vercel.app) · **GitHub:** [@Maulsz](https://github.com/Maulsz)

---

## Daftar Isi

- [Tentang Website](#tentang-website)
- [Teknologi](#teknologi)
- [Struktur Folder](#struktur-folder)
- [Menjalankan Secara Lokal](#menjalankan-secara-lokal)
- [Penjelasan JavaScript](#penjelasan-javascript)
- [SEO: `sitemap.xml`, `robots.txt`, dan Meta Tag](#seo-sitemapxml-robotstxt-dan-meta-tag)
- [Judul Section](#judul-section)
- [Menambah Proyek Baru](#menambah-proyek-baru)
- [Menambah Sertifikat, Organisasi & Lomba](#menambah-sertifikat-organisasi--lomba)
- [Untuk AI / Agent](#untuk-ai--agent)

---

## Tentang Website

Website ini adalah portofolio pribadi satu halaman (_single page_) yang dibuat **tanpa framework dan tanpa proses build**. Isinya:

| Section      | Isi                                                                                               |
| ------------ | ------------------------------------------------------------------------------------------------- |
| **Hero**     | Nama, role yang diketik otomatis, tombol CTA, link sosial, ajakan kontak, dan jam lokal Makassar  |
| **Marquee**  | Deretan tech stack berjalan. Di-hover/tap: melambat, muncul tooltip, dan bisa lompat ke kartu Skills |
| **About**    | Foto, bio singkat, dan angka-angka yang menghitung naik saat terlihat                             |
| **Skills**   | Kartu tech stack yang bisa difilter (Languages / Frameworks / Tools). Diklik: popup definisi, cara pakai, dan daftar proyek yang memakainya |
| **Experience** | Tab filter **Projects** (Jadwal Proker OSIS, EARTHORA, Mangkasara, Jejak Nusa + popup detail), **Certifications**, **Organization**, dan **Competitions** |
| **Contact**  | WhatsApp, GitHub, Telegram, dan Instagram                                                         |

Fitur lain: mode terang/gelap, navbar dengan penanda section aktif (di HP berubah jadi tab bar di bawah layar), progress bar scroll, scrollbar custom yang ikut tema, dan dukungan `prefers-reduced-motion` untuk pengguna yang mengaktifkan setelan "kurangi animasi".

## Teknologi

- **HTML5**: struktur semantik (`header`, `nav`, `main`, `section`, `article`, `dialog`)
- **CSS3**: custom properties (variabel tema), Grid, Flexbox, `clamp()`, `color-mix()`, `@media`
- **Vanilla JavaScript**: tanpa library
- **Font Awesome 7** (ikon) dan **Google Fonts** (Inter, Space Grotesk, JetBrains Mono)
- **WebP** untuk semua gambar, supaya ukuran halaman tetap kecil
- Deploy di **Vercel**

## Struktur Folder

```text
portofolio/
├── index.html          # Seluruh konten halaman + meta tag SEO
├── css/
│   └── style.css       # Semua styling, tema terang/gelap, dan responsive
├── js/
│   ├── experience-data.js  # DATA sertifikat, organisasi & lomba (edit di sini)
│   └── script.js           # Semua interaksi (dijelaskan di bawah)
├── assets/
│   ├── icon/           # Logo dan ikon tech stack (.webp)
│   ├── image/          # Foto hero & about (.webp)
│   ├── projects-img/   # Screenshot proyek (.webp)
│   └── experience/     # (buat saat perlu) gambar sertifikat, logo organisasi, foto lomba
├── docs/
│   └── preview.webp    # Gambar preview untuk README ini
├── favicon.ico         # Favicon cadangan untuk crawler & browser lama
├── robots.txt          # Aturan untuk crawler mesin pencari
├── sitemap.xml         # Peta halaman untuk mesin pencari
├── AGENTS.md           # Panduan untuk AI / agent yang mengerjakan repo ini
├── CLAUDE.md           # Menunjuk ke AGENTS.md
├── .gitignore          # Mengabaikan folder _draft/ (preview lokal)
└── README.md
```

> **Logo** adalah "Pixel M": huruf M yang disusun dari kotak-kotak pixel, senada dengan latar pixel di hero. Di navbar, logo ditanam langsung sebagai SVG inline (`fill="currentColor"`) supaya warnanya ikut tema terang/gelap, dan pixel-pixelnya melompat bergelombang saat di-hover. Favicon memakai `assets/icon/favicon.svg` (tile teal dengan M gelap supaya menonjol di antara tab), dengan cadangan `favicon-32.png`, `favicon-192.png` (kelipatan 48px, sesuai saran Google untuk ikon di hasil pencarian), `favicon.ico` di folder utama (dicek otomatis oleh crawler), dan `apple-touch-icon.png` (180px, untuk ikon di iPhone).
>
> `assets/image/minecraft-style-about.jpeg` sengaja tetap disimpan dalam format JPEG karena dipakai sebagai gambar preview link (`og:image`). Sebagian crawler, seperti preview link di WhatsApp, belum selalu bisa membaca WebP.

## Menjalankan Secara Lokal

Tidak perlu `npm install`. Cukup:

1. Clone repo ini
2. Buka `index.html` langsung di browser, **atau** pakai ekstensi **Live Server** di VS Code supaya halaman otomatis reload setiap file disimpan

---

## Penjelasan JavaScript

Semua kode ada di `js/script.js`, dibungkus dalam satu **IIFE** (_Immediately Invoked Function Expression_):

```js
(() => {
  "use strict";
  // ... semua fitur
})();
```

Tujuannya supaya variabel di dalamnya tidak "bocor" ke scope global (`window`), dan `"use strict"` membuat kesalahan umum langsung muncul sebagai error. Script dimuat dengan atribut `defer`, jadi baru dijalankan setelah HTML selesai diparsing.

### Helper dan pengecekan awal

```js
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
```

- `$` / `$$` adalah singkatan untuk `querySelector` dan `querySelectorAll`. `$$` langsung mengubah hasilnya jadi array supaya bisa pakai `.map()`, `.filter()`, dan sebagainya.
- `reduceMotion` bernilai `true` kalau pengguna mengaktifkan setelan "kurangi animasi" di OS. Kalau begitu, animasi berat dimatikan.
- `finePointer` bernilai `true` di perangkat yang pakai mouse. Efek hover seperti tilt, glow kursor, dan tombol magnetik hanya dipasang di perangkat ini, karena tidak berguna di layar sentuh.

### 1. Tahun & jam lokal Makassar

Tahun di footer diisi otomatis dengan `new Date().getFullYear()`. Jam di bagian bawah hero memakai `Intl.DateTimeFormat` dengan zona waktu `Asia/Makassar` (WITA). Jadi siapa pun yang membuka web dari mana pun akan melihat jam di Makassar. Jam diperbarui setiap 15 detik dengan `setInterval`.

### 2. Tema terang / gelap

Tema disimpan di atribut `data-theme` pada `<html>`, dan CSS membaca atribut itu untuk mengganti seluruh variabel warna (`:root[data-theme="light"] { ... }`).

- **Sebelum halaman tampil**, ada script kecil di `<head>` (`index.html`) yang membaca `localStorage` atau setelan OS (`prefers-color-scheme`). Dengan begitu tidak ada "kedipan" tema yang salah saat halaman dimuat.
- Saat tombol diklik, tema diganti lewat `document.startViewTransition()` (kalau browser mendukung) supaya transisinya halus, lalu disimpan ke `localStorage` dengan key `mv-theme`.
- `localStorage` dibungkus `try/catch` karena bisa error di mode private atau kalau storage diblokir. Kalau gagal, web tetap jalan, hanya pilihan tema tidak tersimpan.
- `<meta name="theme-color">` ikut diganti supaya warna address bar di HP sesuai dengan tema.

### 3. Animasi nama per huruf

Elemen `.split` punya atribut `data-text`. JavaScript memecah teksnya jadi `<span class="char">` per huruf dan memberi masing-masing variabel CSS `--i` (urutan huruf). CSS lalu memakai `transition-delay: calc(var(--i) * 35ms)` sehingga huruf muncul satu per satu. Setiap kata dibungkus `white-space: nowrap` supaya tidak terpotong di tengah kata. Untuk screen reader, nama lengkap tetap terbaca lewat `aria-label` di `<h1>`.

### 4. Efek mengetik (typing)

```js
const words = ["Frontend Developer", "UI Designer", "Web Programmer", "Backend Developer", "Human"];
```

Fungsi `tick()` menambah atau mengurangi satu huruf setiap kali dipanggil, lalu menjadwalkan dirinya lagi dengan `setTimeout`. Kecepatannya berbeda-beda:

- mengetik 95ms per huruf, menghapus 45ms per huruf
- jeda 1,6 detik setelah satu kata selesai diketik
- setelah kata terakhir, `w = (w + 1) % words.length` membuatnya kembali ke kata pertama

Kalau `reduceMotion` aktif, kata pertama langsung ditampilkan tanpa animasi.

### 5. Scroll reveal dengan stagger

Setiap elemen `.reveal` awalnya transparan dan sedikit turun. Script memakai **`IntersectionObserver`**, yang memberi tahu saat elemen masuk layar tanpa perlu memantau event `scroll` terus-menerus, sehingga lebih hemat.

```js
{ threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
```

Elemen dianggap terlihat saat 12% bagiannya sudah masuk layar (40px di atas batas bawah). Kelas `show` lalu ditambahkan, dan elemen itu berhenti dipantau (`unobserve`) karena animasinya cukup sekali.

**Stagger:** elemen `.reveal` yang punya parent sama diberi delay bertingkat (`--d`: 0ms, 70ms, 140ms, ...), jadi kartu-kartu muncul berurutan, tidak serentak.

### 6. Angka yang menghitung naik

Elemen `.count` punya `data-to` (angka tujuan). Saat terlihat, `requestAnimationFrame` menghitung dari 0 ke tujuan dalam 1,4 detik dengan _easing_ `1 - (1 - t)^4`, sehingga awalnya cepat lalu melambat di akhir.

### 7. Header, progress bar, dan nav aktif

Semua dijalankan dari satu fungsi `onScroll`, yang dibatasi dengan `requestAnimationFrame` (pola _ticking_) supaya maksimal berjalan sekali per frame:

- **Header**: kelas `scrolled` ditambahkan setelah scroll lebih dari 20px, sehingga header dapat latar blur.
- **Progress bar**: `scaleX(scrollY / tinggiYangBisaDiscroll)`.
- **Nav aktif**: section yang aktif adalah section terakhir yang bagian atasnya sudah melewati 40% tinggi layar. Kalau sudah di paling bawah halaman, yang aktif selalu Contact.
- **Penanda nav (desktop)**: posisi dan lebar `.nav-indicator` dihitung dari `getBoundingClientRect()` link yang aktif, lalu digeser dengan `transform`. Posisinya dihitung ulang saat `resize` dan setelah font selesai dimuat (`document.fonts.ready`), karena lebar teks bisa berubah. Di mobile penanda ini disembunyikan dan diganti latar pill di belakang ikon (lewat CSS).

### 8. Efek kursor (khusus desktop)

| Efek                | Cara kerja                                                                                                            |
| ------------------- | --------------------------------------------------------------------------------------------------------------------- |
| **Cursor glow**     | Lingkaran cahaya mengikuti kursor dengan _lerp_ (`gx += (tx - gx) * 0.15`), jadi gerakannya sedikit tertinggal dan terasa halus. Loop berhenti sendiri saat posisinya sudah sampai. |
| **Spotlight card**  | Posisi kursor di dalam kartu `.spot` disimpan ke variabel CSS `--mx` / `--my`, lalu dipakai oleh `radial-gradient` di CSS untuk cahaya dan border yang menyala. |
| **3D tilt**         | Elemen `[data-tilt]` diputar `rotateX`/`rotateY` sesuai posisi kursor (maks. 10° untuk foto hero, 7° untuk yang lain), dan kembali normal saat kursor keluar. |
| **Glow foto**       | Foto di hero dan di About punya kelas `.glow-hover`. Saat disorot, foto miring (tilt) dan memancarkan cahaya teal lewat `box-shadow`. Transisi inline dari tilt ikut menyertakan `box-shadow` supaya cahayanya tetap muncul halus. |
| **Tombol magnetik** | Tombol `.magnetic` sedikit "tertarik" ke arah kursor (25% horizontal, 35% vertikal).                                   |

### 9. Filter skill

Setiap kartu skill punya `data-cat` (`lang`, `framework`, `tool`). Saat tab filter diklik, kartu yang tidak cocok diberi kelas `dim` (redup dan grayscale), **tidak dihapus**, supaya layout grid tidak melompat. Atribut `aria-selected` ikut diperbarui untuk aksesibilitas.

### 10. Marquee tech stack yang interaktif

Setiap item di marquee adalah `<button data-skill="...">`. Set kedua (duplikat untuk efek loop) diberi `aria-hidden="true"` dan `tabindex="-1"` supaya tidak dibaca dua kali oleh screen reader.

- **Melambat, bukan langsung berhenti**: animasi CSS diambil lewat `track.getAnimations()[0]`, lalu `playbackRate` digeser pelan-pelan ke `0` (dan kembali ke `1`) di dalam `requestAnimationFrame`. Kalau browser tidak mendukung, CSS memakai kelas `.is-paused` sebagai cadangan.
- **Tooltip** (`#techTip`) diletakkan **di luar** `.marquee`, karena `.marquee` memakai `overflow: hidden` dan `mask-image` yang akan memotongnya. Posisinya dihitung dari `getBoundingClientRect()` item, dibatasi agar tidak keluar layar, dan pindah ke bawah item kalau tidak muat di atas.
- **Mouse**: hover = tooltip, klik = scroll ke kartu Skills yang sesuai lalu kartu itu berkedip (`.is-pinged`). **Touch**: tap pertama = tooltip, tap kedua / link "See it in Skills" = scroll. **Keyboard**: fokus (`:focus-visible`) = tooltip, `Enter` = scroll, `Esc` = tutup.
- Isi tooltip diambil dari objek `techInfo` (lihat poin 11), dan jumlah proyek dihitung otomatis dari tag di section Experience.

### 11. Popup skill (`techInfo`)

`techInfo` adalah **satu sumber data** untuk tooltip marquee dan popup skill:

```js
const techInfo = {
  css: {
    tag: "CSS", // teks tag di kartu proyek → untuk menghitung & mendaftar proyek
    def: "The styling language that controls how a page looks: ...", // definisi singkat
    desc: "Grid, custom properties and animation — ...", // "How I use it"
  },
  // ...
};
```

Kartu skill adalah `<button>`. Saat diklik, popup `#skillModal` (elemen `<dialog>`) diisi: ikon dan nama dari kartu, definisi, "How I use it", lalu daftar proyek yang tag-nya cocok. Klik salah satu proyek → popup skill ditutup dan popup detail proyek dibuka. Scroll halaman hanya dibuka kembali kalau tidak ada `<dialog>` lain yang masih terbuka.

### 12. Section Experience (data → kartu)

- **Projects** tetap ditulis langsung di `index.html` (layout besar dengan screenshot).
- **Certifications, Organization, Competitions** dibuat otomatis dari `js/experience-data.js` (objek `window.experienceData`). Fungsi kecil `el()` membuat elemen dan selalu mengisi teks lewat `textContent`, jadi isi data tidak bisa menyisipkan HTML.
- Tanggal `"2026-03"` diubah jadi `Mar 2026` oleh `fmtDate()`.
- **Placeholder**: item dengan `placeholder: true` hanya ditampilkan kalau halaman dibuka secara lokal (`file:`, `localhost`, `127.0.0.1`, atau IP jaringan rumah seperti `192.168.x.x`). Di web online item itu disaring.
- Tab filter selalu tampil. Grup yang kosong disembunyikan di tab **All**; kalau tab kategori yang kosong diklik, muncul pesan kosong (`.xp-empty`, teksnya di objek `EMPTY` di `js/script.js`). Tab filter dan judul grup tidak memakai angka.
- Kode ini dijalankan **sebelum** blok scroll reveal, supaya kartu yang dibuat JS juga mendapat animasi muncul.

### 13. Popup detail proyek

Data detail setiap proyek disimpan di objek `projects`:

```js
const projects = {
  mangkasara: {
    title: "Mangkasara",
    kind: "Culinary encyclopedia · In progress",
    img: "assets/projects-img/mangkasara.webp",
    html: `<p>...</p>`,
    demo: "https://maulsz.github.io/Mangkasara/", // opsional
    code: "https://github.com/Maulsz/Mangkasara",
    codeLabel: '<i class="fa-brands fa-github"></i> GitHub',
  },
  // proker-osis, earthora, jejak-nusa ...
};
```

Tombol **Details** punya `data-open="mangkasara"`, yang menunjuk ke key di objek itu. Popup memakai elemen bawaan HTML **`<dialog>`** dengan `showModal()`, jadi focus trap, tombol `Esc` untuk menutup, dan backdrop sudah disediakan browser. Tambahannya:

- Klik di luar kotak popup (di backdrop) juga menutup popup.
- Scroll halaman dikunci (`overflow: hidden`) selama popup terbuka.
- Properti `demo` bersifat opsional. Kalau sebuah proyek belum di-deploy, tombol Live demo otomatis tidak ditampilkan dan tombol source code menjadi tombol utama.

### 14. Latar pixel di hero

Latar kotak-kotak di hero digambar dengan **`<canvas>`**, terinspirasi dari gaya foto Minecraft di portofolio ini.

- Layar dibagi jadi grid kotak 34px (`CELL`) dengan jarak 4px (`GAP`).
- Kotak di dekat kursor (radius 180px) akan menyala, dengan transisi halus menuju target: `cell.v += (target - cell.v) * 0.12`.
- Beberapa kotak acak berkedip pelan (`cell.t`).
- Canvas digambar sesuai `devicePixelRatio` (maks. 2x) supaya tetap tajam di layar retina.
- **Hemat performa**: loop animasi berhenti saat hero tidak terlihat di layar (dipantau dengan `IntersectionObserver`), dan tidak berjalan sama sekali kalau `reduceMotion` aktif.
- Warna kotak ikut berubah saat tema diganti, dipantau dengan `MutationObserver` pada atribut `data-theme`.

---

## SEO: `sitemap.xml`, `robots.txt`, dan Meta Tag

### `robots.txt`

```txt
User-agent: *
Allow: /

Sitemap: https://maulverse.vercel.app/sitemap.xml
```

File ini dibaca pertama kali oleh crawler mesin pencari (Googlebot, Bingbot, dan lainnya) saat mengunjungi domain.

| Baris            | Arti                                                                  |
| ---------------- | --------------------------------------------------------------------- |
| `User-agent: *`  | Aturan di bawahnya berlaku untuk **semua** crawler                    |
| `Allow: /`       | Crawler boleh mengakses **seluruh** isi website                       |
| `Sitemap: ...`   | Memberi tahu crawler lokasi sitemap supaya halaman lebih cepat ditemukan |

> `robots.txt` hanya berupa "aturan sopan". Crawler yang baik akan mematuhinya, tapi file ini **bukan** alat keamanan untuk menyembunyikan halaman.

### `sitemap.xml`

```xml
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://maulverse.vercel.app/</loc>
    <lastmod>2026-11-26</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

Sitemap adalah daftar halaman yang ingin diindeks oleh mesin pencari.

| Tag            | Arti                                                                                     |
| -------------- | ---------------------------------------------------------------------------------------- |
| `<urlset>`     | Pembungkus semua URL. Atribut `xmlns` menandakan file ini mengikuti standar sitemaps.org |
| `<loc>`        | Alamat lengkap halaman (wajib)                                                           |
| `<lastmod>`    | Tanggal terakhir halaman diubah (format `YYYY-MM-DD`)                                    |
| `<changefreq>` | Perkiraan seberapa sering halaman berubah (`daily`, `weekly`, `monthly`, ...)            |
| `<priority>`   | Prioritas relatif dibanding halaman lain di website yang sama (0.0–1.0)                  |

Karena portofolio ini hanya satu halaman, isinya cuma satu `<url>`. **Jangan lupa perbarui `<lastmod>`** setiap ada perubahan besar. Google sudah tidak terlalu memakai `changefreq` dan `priority`, tapi `lastmod` yang akurat tetap dipakai.

Sitemap ini sudah didaftarkan di **Google Search Console**, dan kepemilikan domainnya diverifikasi lewat meta tag `google-site-verification` di `index.html`.

### Meta tag di `index.html`

| Tag                                         | Fungsi                                                                 |
| ------------------------------------------- | ---------------------------------------------------------------------- |
| `<title>` & `meta description`              | Judul dan deskripsi yang muncul di hasil pencarian Google              |
| `link rel="canonical"`                      | Menandai URL "resmi" supaya tidak dianggap konten duplikat             |
| `og:*` & `twitter:card`                     | Judul, deskripsi, dan gambar saat link dibagikan di WhatsApp, Instagram, X, dan lainnya |
| `script type="application/ld+json"`         | Data terstruktur _schema.org_ `Person`, yang membantu Google memahami bahwa ini website milik Mario Habib Maulana beserta akun sosialnya |
| `meta name="theme-color"`                   | Warna address bar browser di HP                                        |
| `meta name="google-site-verification"`      | Verifikasi kepemilikan di Google Search Console                        |

---

## Judul Section

Judul `<h2>` setiap section (About, Skills, Experience) punya satu kata berwarna aksen lewat `<span class="hl">...</span>`. Tanpa nomor, label, atau garis. Pilih satu kata saja per judul.

## Menambah Proyek Baru

1. Ambil screenshot proyeknya (disarankan 1600×900), convert ke `.webp`, lalu simpan di `assets/projects-img/`.
2. Di `index.html`, salin salah satu blok `<article class="project ...">` di dalam grup `data-group="projects"` (section `#experience`), lalu ganti gambar, judul, deskripsi, tag, link, dan nomor urut (`project-index`). Gunakan kelas `reverse` secara selang-seling supaya posisi gambar bergantian kiri-kanan.
3. Di `js/script.js`, tambahkan data proyek ke objek `projects` dengan key yang sama seperti `data-open` di tombol Details.
4. Tulis tag teknologi persis seperti yang lain (`HTML`, `CSS`, `JavaScript`), karena tag ini dipakai untuk menghitung jumlah proyek di tooltip marquee dan popup skill.
5. Kalau jumlah repo di GitHub sudah jauh bertambah, perbarui `data-to` pada kartu "Projects on GitHub" di section About (sekarang `20`).
6. Perbarui `<lastmod>` di `sitemap.xml`.

## Menambah Sertifikat, Organisasi & Lomba

Semuanya cukup diedit di **`js/experience-data.js`**. Tidak perlu menyentuh HTML. Setiap field sudah dijelaskan dengan komentar di file itu.

```js
certifications: [
  {
    title: "JavaScript Fundamentals",   // nama sertifikat
    issuer: "Dicoding",                 // penerbit
    date: "2026-03",                    // "YYYY-MM" → tampil "Mar 2026"
    description: "One line about what it covers.",
    image: "assets/experience/cert-js.webp", // opsional
    link: "https://...",                // opsional, kosong = tombol hilang
  },
],
```

1. Simpan gambar (sertifikat, logo organisasi, foto lomba) sebagai `.webp` di `assets/experience/`.
2. Kategori yang masih kosong (`[]`) menyimpan template item sebagai komentar di dalam array-nya. Salin template itu, hapus tanda `//`, lalu isi. Kalau mau coba-coba tampilan dulu, tambahkan `placeholder: true`: item hanya terlihat di laptop dan disembunyikan di web online. Hapus baris itu setelah datanya asli.
3. Urutan di layar mengikuti urutan di file, jadi taruh yang terbaru paling atas.
4. Teks yang tampil di web ditulis dalam Bahasa Inggris, supaya seragam dengan isi web lainnya.
5. Kategori yang belum punya data tetap punya tab filter. Kalau diklik, muncul kotak "Coming soon" (teksnya di objek `EMPTY` di `js/script.js`). Di tab **All**, grup kosong disembunyikan.

## Untuk AI / Agent

Aturan kerja, konvensi kode, dan preferensi pemilik repo untuk AI/agent ada di [`AGENTS.md`](AGENTS.md).

---

© 2026 Mario Habib Maulana · Dibuat dengan HTML, CSS & JavaScript.
