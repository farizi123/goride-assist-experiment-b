---
name: goride-assist-ux
description: UX Skill khusus GoRide Assist untuk analisis kebutuhan, perancangan UI, interaksi, aksesibilitas, dan evaluasi prototipe berdasarkan PRD dan worksheet Rekayasa Interaksi.
---

# GoRide Assist UX Skill

## Kapan Digunakan
Gunakan skill ini saat menganalisis kebutuhan UX, menyusun struktur halaman/navigasi, merancang komponen dan alur, membuat validasi/feedback, mengevaluasi aksesibilitas, atau memeriksa hasil implementasi.

## Sumber Kebenaran
Baca `README.md`, `UI-SPEC.md`, `DESIGN-SYS.md`, `INTERACTION.md`, `ACCEPTANCE.md`, dan `AGENTS.md`. Jika dokumen bertentangan, laporkan konflik dan minta keputusan.

## Konteks UX
Kelompok prioritas:
- Identifikasi kendaraan UX-01, UX-02, UX-03 — Must Have.
- Fleksibilitas pembayaran UX-05, UX-06 — Must Have.
- Titik penjemputan UX-04 — Should Have.
- Transparansi biaya/status UX-07, UX-08 — Should Have.
- Informasi perjalanan UX-09 — Should Have.
- Pengalaman praktis UX-10 — Could Have.

Ari adalah persona provisional. Pikiran/emosi pada journey merupakan hipotesis. Jangan mengubahnya menjadi fakta atau membuat kutipan responden.

## Proses Kerja
1. Pahami tugas pengguna, konteks, dan kebutuhan UX terkait.
2. Bedakan kebutuhan UX dari solusi UI.
3. Susun hierarki informasi berdasarkan keputusan pengguna.
4. Rancang alur dengan posisi langkah dan feedback yang jelas.
5. Pastikan input memiliki label, validasi, dan pesan perbaikan.
6. Rancang status dan kondisi error, empty, selected, disabled, success.
7. Perhatikan aksesibilitas keyboard, fokus, kontras, dan status tekstual.
8. Evaluasi hasil terhadap `ACCEPTANCE.md`.

## Aturan Khusus
- Data pengemudi, kendaraan, perjalanan, dan pembayaran adalah simulasi.
- Status Cocok/Tidak cocok adalah pilihan pengguna, bukan verifikasi.
- Jika kendaraan tidak cocok, berikan arahan agar pengguna tidak mengasumsikan kendaraan tersebut benar.
- Pembayaran kombinasi hanya simulasi; konfirmasi jika total alokasi tepat sama dengan total biaya.
- Jangan meminta PIN, OTP, password, kartu, atau kredensial.
- Jangan meniru aplikasi resmi Gojek secara membingungkan.
- Jangan membuat peta/GPS palsu atau status real-time.

## Output Saat Skill Dipakai
Laporkan kebutuhan UX terkait, keputusan desain dan alasannya, komponen terdampak, state/interaksi yang diuji, risiko aksesibilitas, dan acceptance criteria terkait.

## Definition of UX Done
- [ ] Keputusan UX terkait dengan PRD.
- [ ] Hierarki informasi mendukung tugas.
- [ ] Label dan feedback jelas.
- [ ] State penting dirancang.
- [ ] Aksesibilitas dasar diperiksa.
- [ ] Tidak ada klaim integrasi yang tidak ada.
- [ ] Acceptance criteria dapat diuji.
