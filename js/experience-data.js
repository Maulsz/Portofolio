/* =========================================================
   MaulVerse — Experience data
   ---------------------------------------------------------
   Sertifikat, organisasi, dan lomba di section "Experience"
   diambil dari file ini. Cukup edit teks di bawah, kartunya
   dibuat otomatis oleh js/script.js. (Projects TIDAK di sini:
   project ditulis langsung di index.html.)

   ATURAN UMUM
   - Tanggal pakai format "YYYY-MM", contoh "2026-03" → tampil "Mar 2026".
   - Field yang tidak dipakai boleh dihapus atau dikosongkan ("").
   - Gambar taruh di assets/experience/ dalam format .webp.
   - Urutan di layar = urutan di file ini (taruh yang terbaru paling atas).

   KATEGORI KOSONG
   - Array kosong [] = tab filternya tetap ada, tapi isinya pesan
     "Coming soon". Template tiap kategori ada di dalam array-nya
     sebagai komentar, tinggal salin lalu isi.

   PLACEHOLDER (opsional, buat coba-coba tampilan)
   - Item dengan `placeholder: true` HANYA muncul saat web dibuka
     di laptop (Live Server / buka file langsung), disembunyikan di
     web online. Setelah diganti data asli, HAPUS baris itu.

   Teks yang tampil di web pakai Bahasa Inggris.
   ========================================================= */

window.experienceData = {
  /* ---------- Certifications ----------
     title       : nama sertifikat (wajib)
     issuer      : penerbit, contoh "Dicoding", "Google" (wajib)
     date        : tanggal terbit, "YYYY-MM" (wajib)
     description : 1 kalimat tentang materinya (opsional)
     image       : gambar sertifikat, contoh "assets/experience/cert-js.webp"
                   (opsional — kosong = kotak bermotif dengan ikon)
     link        : link credential / verifikasi (opsional — kosong = tombol hilang)
  */
  certifications: [
    // Masih kosong → di web tab "Certifications" tampil "Coming soon".
    // Untuk menambah, salin template ini ke atas (hapus tanda //):
    // {
    //   title: "Certificate title",
    //   issuer: "Issuer name",
    //   date: "2026-08",
    //   description: "One line about what this certificate covers.",
    //   image: "assets/experience/cert-name.webp",
    //   link: "https://...",
    // },
  ],

  /* ---------- Organizations ----------
     role         : jabatan, contoh "Head of IT Division" (wajib)
     organization : nama organisasi, contoh "OSIS SMKIT Ibnul Qayyim" (wajib)
     start        : mulai, "YYYY-MM" atau cuma tahun "YYYY" (wajib)
     end          : selesai, "YYYY-MM" — kosongkan "" kalau masih aktif (tampil "Present")
     points       : 1–3 poin tugas / pencapaian (opsional)
     logo         : logo organisasi, contoh "assets/experience/osis.webp"
                    (opsional — kosong = ikon grup)
  */
  organizations: [
    {
      role: "Student Council President",
      organization: "OSIS SMKIT Ibnul Qayyim Makassar",
      start: "2026",
      end: "2027",
      points: [],
      logo: "",
    },
    {
      role: "Coordinator, Leadership & Sports Division",
      organization: "OSIS SMKIT Ibnul Qayyim Makassar",
      start: "2025",
      end: "2026",
      points: [],
      logo: "",
    },
  ],

  /* ---------- Competitions ----------
     title       : nama lomba (wajib)
     organizer   : penyelenggara (wajib)
     date        : tanggal, "YYYY-MM" (wajib)
     result      : hasil, contoh "1st Place", "Finalist", "Participant" (opsional)
     description : 1–2 kalimat: apa yang dibuat / dikerjakan, dengan siapa (opsional)
     photo       : foto / sertifikat lomba, contoh "assets/experience/lomba.webp"
                   (opsional — ada = muncul tombol "See photo")
     link        : link pengumuman / project lomba (opsional — ada = tombol "Details")
  */
  competitions: [
    // Masih kosong → di web tab "Competitions" tampil "Coming soon".
    // Untuk menambah, salin template ini ke atas (hapus tanda //):
    // {
    //   title: "Competition name",
    //   organizer: "Organizer",
    //   date: "2026-10",
    //   result: "1st Place",
    //   description: "One or two lines: what you built or did, and with whom.",
    //   photo: "assets/experience/lomba-name.webp",
    //   link: "https://...",
    // },
  ],
};
