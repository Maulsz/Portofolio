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

   PLACEHOLDER
   - Item dengan `placeholder: true` HANYA muncul saat web dibuka
     di laptop (Live Server / buka file langsung).
   - Di web online (Vercel) item placeholder disembunyikan. Kalau satu
     kategori isinya placeholder semua, tab filternya juga hilang.
   - Setelah diganti data asli, HAPUS baris `placeholder: true`.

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
    {
      title: "Certificate title goes here",
      issuer: "Issuer name",
      date: "2026-08",
      description: "One line about what this certificate covers.",
      image: "",
      link: "https://example.com",
      placeholder: true,
    },
    {
      title: "Another certificate title",
      issuer: "Issuer name",
      date: "2026-03",
      description: "One line about what this certificate covers.",
      image: "",
      link: "https://example.com",
      placeholder: true,
    },
    {
      title: "Third certificate title",
      issuer: "Issuer name",
      date: "2026-01",
      description: "No credential link? The button is simply hidden.",
      image: "",
      link: "",
      placeholder: true,
    },
  ],

  /* ---------- Organizations ----------
     role         : jabatan, contoh "Head of IT Division" (wajib)
     organization : nama organisasi, contoh "OSIS SMKIT Ibnul Qayyim" (wajib)
     start        : mulai, "YYYY-MM" (wajib)
     end          : selesai, "YYYY-MM" — kosongkan "" kalau masih aktif (tampil "Present")
     points       : 1–3 poin tugas / pencapaian (opsional)
     logo         : logo organisasi, contoh "assets/experience/osis.webp"
                    (opsional — kosong = ikon grup)
  */
  organizations: [
    {
      role: "Role / Position",
      organization: "Organization name",
      start: "2025-07",
      end: "",
      points: ["What you were responsible for.", "Something you organized or achieved."],
      logo: "",
      placeholder: true,
    },
    {
      role: "Role / Position",
      organization: "Organization name",
      start: "2024-07",
      end: "2025-06",
      points: ["What you were responsible for."],
      logo: "",
      placeholder: true,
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
    {
      title: "Competition name",
      organizer: "Organizer",
      date: "2026-10",
      result: "1st Place",
      description: "One or two lines: what you built or did, and with whom.",
      photo: "",
      link: "",
      placeholder: true,
    },
    {
      title: "Competition name",
      organizer: "Organizer",
      date: "2026-05",
      result: "Finalist",
      description: "One or two lines: what you built or did, and with whom.",
      photo: "",
      link: "",
      placeholder: true,
    },
  ],
};
