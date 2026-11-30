---
name: goride-assist-ux
description: UX Skill khusus GoRide Assist untuk analisis kebutuhan, perancangan UI, interaksi, aksesibilitas, dan evaluasi prototipe berdasarkan PRD dan worksheet Rekayasa Interaksi.
---

# GoRide Assist UX Skill

## Kapan Digunakan
Gunakan skill ini saat menganalisis kebutuhan UX, menyusun struktur halaman/navigasi, merancang komponen dan alur, membuat validasi/feedback, mengevaluasi aksesibilitas, atau memeriksa hasil implementasi.

## Sumber Kebenaran
Baca `README.md`, `UI-SPEC.md`, `DESIGN-SYS.md`, `INTERACTION.md`, `ACCEPTANCE.md`, dan `AGENTS.md`, serta seluruh referensi dan contoh pada folder skill ini:
- `references/ux-principles.md` — 8 prinsip UX GoRide Assist.
- `references/design-guidelines.md` — panduan tata letak 6 halaman, simulasi, dan hierarki.
- `references/component-states.md` — matriks state komponen (`default`, `hover`, `focus`, `selected`, `disabled`, `empty`, `error`, `success`).
- `references/accessibility.md` — checklist aksesibilitas, panduan ARIA & live feedback, serta panduan keyboard interaction.
- `examples/ux-review-template.md` — templat evaluasi UX.
- `examples/ux-review-filled-example.md` — contoh evaluasi UX terisi (halaman Pembayaran).

Jika dokumen bertentangan, laporkan konflik dan minta keputusan.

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
1. Pahami tugas pengguna, konteks, dan kebutuhan UX terkait pada struktur 6 halaman utama yang mendukung 8 aktivitas interaksi.
2. Bedakan kebutuhan UX dari solusi UI, serta bedakan masalah utama (titik penjemputan) dari temuan tambahan (kendaraan & pembayaran kombinasi).
3. Susun hierarki informasi berdasarkan keputusan pengguna.
4. Rancang alur dengan posisi langkah dan feedback yang jelas tanpa menghilangkan input saat berpindah halaman atau refresh (`LocalStorage`).
5. Pastikan input memiliki label terlihat, validasi langsung (selisih pembayaran kurang/lebih, lokasi kosong, kombinasi `> 0`), dan pesan perbaikan.
6. Rancang seluruh state komponen (`default`, `hover`, `focus`, `selected`, `disabled`, `empty`, `error`, `success`) mengacu pada `references/component-states.md`.
7. Terapkan aksesibilitas penuh sesuai `references/accessibility.md` (keyboard interaction, urutan fokus, kontras, status tekstual, serta ARIA & live feedback).
8. Evaluasi hasil terhadap `ACCEPTANCE.md` dan dokumentasikan menggunakan `examples/ux-review-template.md` (lihat contoh pada `examples/ux-review-filled-example.md`).

## Aturan Khusus
- Data pengemudi, kendaraan, perjalanan (fixture `Rp18.000`, lokasi jemput awal kosong), dan pembayaran adalah simulasi.
- Status Cocok/Tidak cocok adalah pilihan pengguna, bukan verifikasi otomatis.
- Jika kendaraan `Tidak cocok`, tampilkan peringatan keselamatan, izinkan pengguna kembali memeriksa info kendaraan, dan blokir penandaan simulasi selesai (`Simulasi selesai`).
- Pembayaran tunggal (`Tunai` / `Digital simulasi`) otomatis mengisi total biaya; `Kombinasi` mewajibkan kedua nominal `> 0` dan membolehkan ketikan kurang/lebih agar selisih tampil langsung, namun konfirmasi hanya aktif jika total alokasi tepat sama dengan total biaya; ganti metode mereset nominal tidak aktif menjadi `0`.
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
