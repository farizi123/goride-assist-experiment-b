# Changelog — GoRide Assist Eksperimen B

Catat perubahan yang benar-benar dilakukan. Format tanggal `YYYY-MM-DD`.

## [0.5.0] - 2026-12-07

### Added
- Implementasi UX-05: pilihan metode pembayaran `Tunai`, `Digital simulasi`, dan `Kombinasi` dengan nominal otomatis sesuai total biaya `Rp18.000`.
- Implementasi UX-06: validasi alokasi pembayaran kombinasi, termasuk nominal tunai dan digital simulasi, validasi nilai positif, serta pemeriksaan total pembayaran.
- Implementasi UX-07: informasi total biaya, alokasi pembayaran, dan selisih pembayaran dalam format Rupiah.
- Implementasi UX-08: konfirmasi penyelesaian simulasi dengan prasyarat kendaraan berstatus `Cocok`, lokasi penjemputan valid, dan total pembayaran tepat.
- Implementasi UX-10: reset simulasi dan persistensi state menggunakan LocalStorage.
- Unit test Tahap 3 pada `tests/unit/stage3.test.js` sebanyak 17 skenario pengujian.
- Pengujian end-to-end Playwright untuk alur utama aplikasi dan responsivitas.

### Tested
- `npm run test:unit`: 27 dari 27 unit test berhasil.
- `npm run test:e2e`: 2 dari 2 pengujian Playwright berhasil.
- `npm run build`: berhasil membangun aplikasi untuk produksi menggunakan Vite.
- Pengujian browser mencakup validasi lokasi wajib, pilihan pembayaran Tunai/Digital simulasi/Kombinasi, konfirmasi, pemblokiran penyelesaian ketika kendaraan tidak cocok, refresh, dan reset simulasi.
- Pengujian responsivitas viewport smartphone dan navigasi keyboard berhasil.

### Notes
- Seluruh fitur utama simulasi telah diimplementasikan pada Tahap 2 dan Tahap 3.
- Aplikasi menggunakan data dan pembayaran simulasi, bukan integrasi transaksi Gojek yang sebenarnya.
- Aplikasi berhasil di-deploy ke Vercel dan dapat diakses melalui URL publik.
- Deployment menggunakan framework Vite dengan konfigurasi build untuk produksi.
- Kesesuaian source code deployment dengan versi terbaru repository GitHub perlu dipastikan.

### Deployment
- **Status:** Berhasil di-deploy ke Production.
- **Platform:** Vercel.
- **Framework:** Vite.
- **Production URL:** https://goride-assist-experiment-b.vercel.app/
- **Repository:** https://github.com/farizi123/goride-assist-experiment-b

Aplikasi dapat diakses secara publik untuk mencoba alur simulasi perjalanan dari Beranda hingga Ringkasan Akhir.

**Catatan:** GoRide Assist merupakan prototipe akademik. Seluruh data pengemudi, kendaraan, perjalanan, dan pembayaran adalah data simulasi. Aplikasi tidak terhubung dengan sistem resmi Gojek dan tidak memproses transaksi nyata.
## [0.4.0] - 2026-12-01

### Added
- Implementasi UX-01 & UX-02 (informasi pengemudi & kendaraan simulasi) dan UX-03 (kontrol interaktif `Cocok` / `Tidak cocok`, peringatan keselamatan `role="alert"`, tombol periksa kembali kendaraan, dan status visual) di `src/pages/DriverVehiclePage.js`.
- Implementasi UX-04 (form input wajib lokasi penjemputan awal kosong, petunjuk lokasi opsional, validasi kosong/spasi, notifikasi tersimpan, dan pemblokiran navigasi maju saat lokasi belum valid) di `src/pages/PickupPage.js` dan `src/main.js`.
- Implementasi UX-09 (informasi perjalanan dinamis dari state & panduan keselamatan) di `src/pages/TripInfoPage.js`.
- Sinkronisasi state pencocokan kendaraan dan titik penjemputan di `src/pages/HomePage.js` dan `src/pages/SummaryPage.js`.
- Persistensi penuh untuk `currentPageId`, `vehicleMatch`, `pickupLocation`, dan `pickupHint` pada `src/state/store.js` dan `src/state/simulationData.js`, serta gaya komponen interaktif pada `src/styles/components.css`.
- Unit test Vitest Tahap 2 pada `tests/unit/stage2.test.js` (10 skenario uji).

### Tested
- `npm run test:unit` (Vitest): `10 passed` dari `10 tests` (`tests/unit/stage2.test.js`, `40ms`).
- `npm run build` (Vite): berhasil membangun `dist/` (`18 modules transformed` dalam `381ms`).
- Pemeriksaan browser headless Chrome terhadap seluruh 6 halaman (`Beranda`, `Pengemudi & Kendaraan`, `Titik Penjemputan`, `Informasi Perjalanan`, `Pembayaran`, `Ringkasan Akhir`), pemilihan `Cocok`/`Tidak cocok`, validasi lokasi kosong/spasi/valid, persistensi setelah refresh, dan viewport mobile (`375×812` tanpa overflow horizontal).
- Test case `TC-01`–`TC-16` di `ACCEPTANCE.md` tetap berstatus `Not Run` hingga seluruh fitur selesai dan pengujian akhir dijalankan.

### Notes
- Fitur pembayaran lengkap dan konfirmasi akhir simulasi belum diimplementasikan (dijadwalkan pada Tahap 3).
- Belum dilakukan deployment, `git commit`, maupun `git push`.

## [0.3.0] - 2026-12-01

### Added
- Konfigurasi proyek: `package.json`, `vite.config.js`, `vitest.config.js`, `playwright.config.js`, `.gitignore`, dan `index.html`.
- Fondasi CSS Design System modular: `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/components.css`.
- Utilitas dan state awal simulasi: `src/utils/formatters.js`, `src/state/simulationData.js`, `src/state/store.js`.
- Komponen kerangka antarmuka: `src/components/AppHeader.js`, `src/components/StepperNav.js`, `src/components/PageShell.js`, serta entry point `src/main.js`.
- Kerangka 6 halaman utama: `src/pages/HomePage.js`, `src/pages/DriverVehiclePage.js`, `src/pages/PickupPage.js`, `src/pages/TripInfoPage.js`, `src/pages/PaymentPage.js`, `src/pages/SummaryPage.js`.
- Direktori pengujian awal `tests/unit/` dan `tests/e2e/`.

### Tested
- `npm install` berhasil memasang `vite`, `vitest`, dan `@playwright/test` (`54 packages` ditambahkan).
- `npm run build` berhasil membangun `dist/` (`18 modules transformed` dalam `201ms`).
- Verifikasi aksesibilitas seluruh 6 halaman utama dan navigasi antarhalaman.
- Test case `TC-01`–`TC-16` tetap berstatus `Not Run` karena fitur penuh belum diimplementasikan.

### Notes
- Tahap 1 hanya membangun fondasi dan kerangka 6 halaman; logika fitur lengkap belum diimplementasikan.
- Belum dilakukan deployment.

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

## [0.6.0] - 2026-12-18

### Added
- `ACCEPTANCE-CRITERIA.md`, salinan kriteria penerimaan dengan nama sesuai persyaratan pengumpulan.
- `DESIGN-SYSTEM.md`, salinan sistem desain dengan nama sesuai persyaratan pengumpulan.
- `INTERACTION-SPEC.md`, salinan spesifikasi interaksi dengan nama sesuai persyaratan pengumpulan.
- `UX-SPEC.md`, spesifikasi pengalaman pengguna yang diturunkan dari PRD dan dokumen UX yang tersedia.
- `COMPARISON-EXPERIMENT-A-AND-B.md`, perbandingan deskriptif pendekatan PRD Only dan PRD + UX Skill.

### Changed
- Memperbarui `AGENTS.md` dan `README-PAKET.md` agar merujuk nama dokumen yang diwajibkan.
- Dokumen asli `ACCEPTANCE.md`, `DESIGN-SYS.md`, dan `INTERACTION.md` tetap dipertahankan untuk menjaga kompatibilitas referensi lama.

### Notes
- Penambahan dokumen tidak mengubah source code maupun hasil pengujian aplikasi.
- Perbandingan eksperimen bersifat deskriptif berdasarkan artefak proyek; tidak mengklaim peningkatan usability tanpa data pengujian pengguna.
- Pengujian UX dengan peserta manusia harus dilaporkan setelah benar-benar dilaksanakan.
