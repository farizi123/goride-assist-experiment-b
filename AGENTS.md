# AGENTS.md — Instruksi AI Coding Agent

## Konteks
Proyek ini adalah GoRide Assist, prototipe web akademik untuk Eksperimen B.

## Wajib Dibaca Sebelum Coding
1. `README.md` — PRD.
2. `UI-SPEC.md` — struktur UI.
3. `DESIGN-SYS.md` — token dan aturan visual.
4. `INTERACTION.md` — perilaku interaksi.
5. `ACCEPTANCE.md` — kriteria penerimaan dan test.
6. `.agents/skills/goride-assist-ux/SKILL.md` — UX Skill.
7. Referensi skill yang relevan.

## Prioritas Sumber
- `README.md` menjadi dasar kebutuhan produk.
- Dokumen lain memperinci PRD dan tidak boleh mengubah maknanya.
- Jika ada konflik, laporkan dan minta keputusan. Jangan menyelesaikan konflik diam-diam.
- Jangan mengubah acceptance criteria hanya agar implementasi tampak lulus.

## Aturan Produk
- Bukan aplikasi resmi Gojek.
- Jangan mengklaim integrasi API, data, pengemudi, GPS, atau transaksi Gojek.
- Semua driver, kendaraan, trip, harga, dan status adalah simulasi.
- Jangan meminta/menyimpan PIN, OTP, password, nomor kartu, atau kredensial.
- Status Cocok/Tidak cocok adalah pilihan pengguna, bukan verifikasi otomatis.
- Jangan menambahkan fitur di luar PRD tanpa mengajukan usulan.

## Cara Kerja
1. Periksa struktur repo dan teknologi yang ada sebelum mengubah.
2. Buat rencana singkat sebelum perubahan besar.
3. Implementasikan modular dan bertahap.
4. Gunakan integer Rupiah untuk logika uang.
5. Jangan tinggalkan tombol dekoratif atau kontrol tanpa aksi.
6. Pertahankan dokumentasi dan file pengguna.
7. Jangan membuat dokumen spesifikasi tambahan tanpa persetujuan.

## UX Skill
Saat membuat keputusan UX/UI, baca skill dan referensi. Bedakan fakta, laporan pengalaman, interpretasi, dan hipotesis. Persona Ari provisional; jangan mengarang usia, kutipan, atau pola responden.

## Pengujian
Uji status cocok/tidak cocok, lokasi kosong, nominal negatif, alokasi kurang/tepat/lebih, ringkasan, mobile, dan keyboard. Catat hasil aktual. Jangan mengklaim lulus tanpa output test.

## Changelog dan Pelaporan
Perbarui `CHANGELOG.md` untuk perubahan nyata (Added, Changed, Fixed, Tested, Deployment). Setelah setiap tahap, laporkan file berubah, fitur selesai, test dan hasil, masalah tersisa, dan langkah berikutnya.
