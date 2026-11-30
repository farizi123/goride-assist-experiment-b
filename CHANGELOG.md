# Changelog — GoRide Assist Eksperimen B

Catat perubahan yang benar-benar dilakukan. Format tanggal `YYYY-MM-DD`.

## [0.2.0] - 2026-11-30

### Added
- Matriks component states di `.agents/skills/goride-assist-ux/references/component-states.md`.
- Contoh evaluasi UX terisi (halaman Pembayaran) di `.agents/skills/goride-assist-ux/examples/ux-review-filled-example.md`.
- Panduan ARIA & live feedback serta panduan keyboard interaction di `.agents/skills/goride-assist-ux/references/accessibility.md`.
- Token turunan status background dan focus ring serta breakpoint responsif di `DESIGN-SYS.md`.

### Changed
- Memperbaiki status Worksheet 2 Design Challenge di `README.md` dan `SOURCE-MAPPING.md` (memasukkan Problem Statement & How Might We utama titik penjemputan serta membedakannya dari temuan tambahan kendaraan dan pembayaran kombinasi).
- Menyelaraskan struktur 6 halaman utama yang mendukung 8 aktivitas interaksi di `README.md`, `UI-SPEC.md`, `INTERACTION.md`, `ACCEPTANCE.md`, dan `.agents/skills/goride-assist-ux/SKILL.md`.
- Menetapkan aturan validasi pembayaran (input boleh kurang/lebih untuk selisih langsung, negatif/non-numerik ditolak, metode tunggal otomatis mengisi `Rp18.000`, kombinasi wajib kedua nominal `> 0`, ganti metode mereset nominal tidak digunakan ke `0`).
- Menetapkan aturan keselamatan kendaraan `Tidak cocok` (peringatan keselamatan, kembali cek kendaraan, dan memblokir status `Simulasi selesai`).
- Menetapkan fixture pengujian (`Rp18.000`, lokasi penjemputan awal kosong, data fiktif berlabel simulasi) dan stack teknologi (HTML, CSS, JavaScript modular, Vite, Vitest, Playwright, LocalStorage, Vercel).
- Memperbarui `AGENTS.md` dan `references/design-guidelines.md` agar selaras dengan keputusan desain sebelum implementasi.

### Notes
- Belum ada source code yang dibuat.
- Seluruh test case `TC-01`–`TC-16` tetap berstatus `Not Run`.
- Menunggu persetujuan pengguna untuk memulai implementasi.

## [0.1.0] - 2026-11-30

### Added
- PRD awal di `README.md`.
- Spesifikasi UI, design system, interaction, dan acceptance.
- Instruksi AI Coding Agent di `AGENTS.md`.
- UX Skill khusus GoRide Assist dan referensi.
- Pemetaan sumber worksheet dan batas bukti.

### Notes
- Belum ada source code yang dinyatakan selesai.
- Belum ada test yang dinyatakan lulus.
- Belum ada deployment yang diverifikasi.
- Repository GitHub Eksperimen B belum dibuat/di-link.
- Worksheet 5 yang tersedia adalah panduan dan lembar catatan belum terisi; persona Ari provisional; Worksheet 2 tidak tersedia sebagai file.

## Template
### Added
### Changed
### Fixed
### Tested
### Deployment
