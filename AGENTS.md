# AGENTS.md — Panduan untuk AI / Agent

Panduan ini untuk AI, agent, atau model apa pun yang mengerjakan repo **MaulVerse**
(portofolio Mario Habib Maulana, `maulverse.vercel.app`). Isinya diambil dari
pengalaman kerja bersama pemilik repo. Penjelasan teknis lengkap per fitur ada di
[`README.md`](README.md).

---

## 1. Cara bekerja dengan pemilik repo

- **Bahasa:** balas dalam Bahasa Indonesia santai (pemilik menulis "gw/lu"). Singkat
  dan jelas. **Teks yang tampil di website tetap Bahasa Inggris.** README dan
  dokumentasi ditulis dalam Bahasa Indonesia.
- **Opini dan rencana dulu, baru kerjakan.** Untuk ide fitur atau UI, pemilik biasanya
  bertanya "gimana menurut lu?" atau "planning dulu". Berikan opini yang jujur
  (termasuk kalau idenya kurang pas, beserta alternatifnya), alur atau mockup ASCII,
  dan draft isi. Lalu **tunggu sampai dia bilang "gas" / "lanjut"**.
- **Draft visual harus bisa dia buka.** Jangan simpan draft atau screenshot di folder
  temp sistem, karena dia tidak bisa melihatnya. Simpan di `_draft/` di dalam repo
  (sudah ada di `.gitignore`), lalu beri tahu cara membukanya (double-click atau
  Live Server).
- **Jelaskan command yang tidak biasa sebelum dijalankan.** Pemilik pernah
  menghentikan sebuah script Python (yang dipakai untuk mengedit file) karena tidak
  tahu fungsinya. Sebutkan singkat: script itu mengubah apa, dan apakah
  memasang/menambah sesuatu.
- **Jangan mengarang pengalaman atau klaim pribadi.** Untuk teks seperti "how I use
  it", deskripsi sertifikat, atau pengalaman organisasi: tulis versi aman yang tidak
  berlebihan, tandai bagian yang masih tebakan dengan **[?]**, lalu minta dia
  mengoreksi. Placeholder boleh, asal jelas ditandai sebagai placeholder.
- **Laporkan hasil apa adanya:** apa yang sudah dites, apa yang belum, dan apa yang
  gagal.

## 2. Prinsip konten

- Pembaca portofolio adalah recruiter, guru, panitia lomba, dan developer lain.
  Utamakan **konteks pribadi** ("dipakai di proyek mana, untuk apa") daripada
  definisi umum. Definisi hanya boleh satu kalimat kecil di popup skill.
- **Jangan menampilkan proyek yang belum berfungsi** (misalnya tombol masih TODO).
  Pengunjung akan mengklik demonya. Tunggu sampai proyeknya selesai.
- Interaksi harus punya tujuan. Contohnya marquee yang berhenti saat di-hover tanpa
  memunculkan apa-apa terasa seperti bug.

## 3. Aturan teknis

- **Tanpa framework, tanpa build tool, tanpa npm.** Hanya HTML, CSS, dan vanilla JS.
  Dependensi eksternal hanya Google Fonts dan Font Awesome (CDN).
- `js/script.js` dibungkus satu IIFE dengan `"use strict"`. Helper yang tersedia:
  `$` / `$$` (querySelector / querySelectorAll sebagai array), `reduceMotion`, dan
  `finePointer`.
- **Warna selalu memakai token CSS** (`--text`, `--text-3`, `--primary`, `--surface`,
  dst.) dan harus benar di **dark dan light** (`:root[data-theme="light"]`).
  `data-theme` selalu di-set oleh script di `<head>`.
- **Aksesibilitas:** elemen yang bisa diklik harus `<button>` atau `<a>`, punya
  `:focus-visible`, bisa dipakai dengan keyboard dan touch (tidak hanya hover), dan
  menghormati `prefers-reduced-motion`.
- **Modal** memakai `<dialog>` + `showModal()`. Scroll halaman dikunci dengan
  `body.style.overflow = "hidden"`. Saat menutup, cek dulu apakah masih ada
  `dialog[open]` lain sebelum membuka kunci. `html` punya `scrollbar-gutter: stable`
  supaya halaman tidak bergeser saat dikunci. Jangan hapus properti ini.
- **Data dari file data dimasukkan lewat `textContent`**, bukan `innerHTML`.
- **Gambar dalam format `.webp`.** Screenshot proyek berukuran 1600×900. Chrome
  headless bisa langsung menyimpan screenshot sebagai WebP
  (`Page.captureScreenshot` dengan `format: "webp"`), dan di mesin ini tidak ada
  `cwebp`, ImageMagick, atau Pillow. `og:image` sengaja tetap JPEG.
- Elemen yang ikut dimask atau terpotong `overflow` (contohnya tooltip marquee)
  diletakkan di luar container-nya.
- **Awas `.reveal`:** aturan `.reveal` ditulis di bagian bawah CSS dan menimpa
  `transition` milik elemen itu, sehingga efek hover jadi kaku atau langsung loncat.
  Kalau elemen ber-`.reveal` punya efek hover sendiri, buat aturan gabungan setelah
  `.reveal` (contoh: `.xp-card.reveal`, `.reveal.show.glow-hover`). Beri delay
  `var(--d)` hanya pada `opacity` dan `transform`.
- Kartu `.spot` jangan diberi `overflow: hidden`, karena garis cahaya di pinggirnya
  (`::after`, `inset: -1px`) akan terpotong. Bulatkan sudut elemen di dalamnya saja.

## 4. Peta data (satu sumber untuk tiap hal)

| Data | Lokasi | Dipakai oleh |
| --- | --- | --- |
| Info skill (`tag`, `def`, `desc`) | objek `techInfo` di `js/script.js` | tooltip marquee + popup skill |
| Kartu skill | `index.html`, `.skill-card[data-skill]` | filter, popup skill, target dari marquee |
| Proyek (tampilan) | `index.html`, `.project[data-project]` di grup `projects` section `#experience` | layout, hitungan proyek |
| Proyek (popup detail) | objek `projects` di `js/script.js` (key = `data-open`) | modal proyek |
| Sertifikat / organisasi / lomba | `js/experience-data.js` (`window.experienceData`) | kartu yang dibuat oleh JS |

- Kunci `data-skill` (`html`, `css`, `js`, ...) menghubungkan item marquee, kartu
  skill, dan `techInfo`.
- **Teks tag proyek** (`HTML`, `CSS`, `JavaScript`) harus sama persis dengan
  `techInfo[x].tag`, karena dipakai untuk menghitung dan mendaftar proyek.
- Item dengan `placeholder: true` hanya tampil saat dibuka lokal (`file:`,
  `localhost`, IP LAN). Di web online item itu disembunyikan.
- Nav aktif memakai `data-section` = `id` section.

## 5. Verifikasi

Repo ini tidak punya test suite. Cek perubahan di **browser sungguhan**:

- Chrome ada di `C:/Program Files/Google/Chrome/Application/chrome.exe`. Jalankan
  headless dengan `--remote-debugging-port`, lalu kendalikan lewat CDP (Node 24
  sudah punya `WebSocket` dan `fetch` bawaan).
- Cek: tidak ada error di console, dark dan light mode, lebar HP (390px) tanpa scroll
  horizontal, interaksi mouse / keyboard / touch, dan modal yang dibuka-tutup.
- Untuk menguji tampilan "online" (placeholder tersembunyi), jalankan server lokal dan
  akses lewat hostname palsu, misalnya
  `--host-resolver-rules="MAP maulverse.test 127.0.0.1"`.
- Tool pengambil halaman web (fetch) **tidak menjalankan JavaScript**. Jangan
  menyimpulkan konten kosong atau rusak dari situ. Cek dengan browser.

## 6. Git dan deploy

- **Commit dan push hanya kalau diminta.** Pesan commit dalam Bahasa Inggris.
- `main` otomatis di-deploy ke Vercel (`maulverse.vercel.app`). Kalau diminta, pemilik
  setuju perubahan digabung ke `main` lalu di-push.
- Kalau `git push` gagal dengan **"Send failure: Connection was reset"**, ulangi
  dengan `git -c http.version=HTTP/1.1 push`. Jaringan pemilik bermasalah dengan
  upload lewat HTTP/2. Jangan ubah config git secara permanen tanpa izin.
- Jangan commit `_draft/`. Kalau ada perubahan milik pemilik yang belum di-commit,
  jangan ditimpa. Sebutkan kalau perubahan itu ikut masuk ke commit.
- Lingkungan: Windows 11, Git Bash / PowerShell. File di repo memakai akhir baris LF.

## 7. Setelah menambah atau mengubah fitur

- Perbarui `README.md`: tabel section, struktur folder, penjelasan JavaScript, dan
  panduan "Menambah ...".
- Perbarui `<lastmod>` di `sitemap.xml` kalau konten halaman berubah.
- Perbarui file ini kalau ada aturan atau preferensi baru dari pemilik.
