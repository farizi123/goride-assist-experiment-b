# UX Specification (UX-SPEC) — GoRide Assist

## 1. Tujuan dan Ruang Lingkup
Dokumen ini menerjemahkan kebutuhan pengguna pada `README.md` (PRD) menjadi prinsip pengalaman, kebutuhan interaksi, dan kriteria evaluasi UX untuk Eksperimen B. PRD tetap menjadi single source of truth; dokumen ini tidak menambah integrasi atau kemampuan di luar prototipe.

GoRide Assist adalah prototipe akademik. Aplikasi bukan layanan resmi Gojek dan tidak terhubung ke API, GPS, pengemudi, data, atau transaksi Gojek. Seluruh data dan status bersifat simulasi.

## 2. Dasar Kebutuhan Pengguna
Sepuluh kebutuhan UX (UX-01–UX-10) pada PRD menjadi dasar desain. Prioritas utama adalah kejelasan informasi pengemudi/kendaraan dan pencocokan (UX-01–UX-03), serta pilihan dan validasi pembayaran (UX-05–UX-06). Titik penjemputan (UX-04) tetap wajib divalidasi. Kebutuhan lain mencakup transparansi biaya, status pembayaran, ringkasan perjalanan, dan kemudahan alur (UX-07–UX-10).

Persona dan journey yang disebut dalam sumber proyek bersifat provisional/hipotesis jika belum didukung data wawancara. Jangan menyajikannya sebagai temuan responden.

## 3. Prinsip UX
1. **Clarity first:** informasi penting mudah ditemukan dan dipahami.
2. **Recognition over recall:** tampilkan detail kendaraan, lokasi, biaya, dan status saat dibutuhkan.
3. **Visibility of system status:** tampilkan status langkah, validasi, dan hasil tindakan.
4. **Error prevention:** cegah lokasi kosong, nominal tidak valid, dan konfirmasi pembayaran yang tidak tepat.
5. **User control:** pengguna dapat kembali dan memperbaiki input tanpa kehilangan data.
6. **Transparency:** jelaskan bahwa data, biaya, dan pembayaran adalah simulasi.
7. **Safety:** status kendaraan tidak cocok memblokir penyelesaian simulasi.
8. **Consistency:** label, format Rupiah, tombol, dan feedback konsisten di seluruh halaman.

## 4. Arsitektur Pengalaman
Aplikasi memiliki enam halaman utama yang mendukung delapan aktivitas:
1. Beranda — melihat ringkasan awal.
2. Pengemudi & Kendaraan — memeriksa identitas dan detail kendaraan.
3. Pencocokan — memilih Cocok atau Tidak cocok.
4. Titik Penjemputan — mengisi lokasi wajib dan petunjuk opsional.
5. Informasi Perjalanan — meninjau rincian perjalanan dan biaya.
6. Pembayaran — memilih Tunai, Digital simulasi, atau Kombinasi.
7. Ringkasan Akhir — meninjau seluruh data.
8. Konfirmasi Simulasi — mengonfirmasi hanya jika seluruh prasyarat terpenuhi.

Aktivitas 2 dan 3 berada pada halaman Pengemudi & Kendaraan; aktivitas 7 dan 8 berada pada Ringkasan Akhir. Enam halaman bukan berarti delapan halaman terpisah.

## 5. Aturan Interaksi dan Validasi
- Status Cocok/Tidak cocok merupakan pilihan pengguna, bukan verifikasi otomatis.
- Jika Tidak cocok, tampilkan peringatan keselamatan, izinkan pengguna memeriksa ulang, dan blokir penyelesaian simulasi selama status tersebut aktif.
- Lokasi penjemputan dimulai kosong; nilai kosong atau hanya spasi ditolak. Petunjuk tambahan opsional.
- Biaya fixture adalah Rp18.000 (`18000`) dan seluruh perhitungan uang menggunakan integer Rupiah.
- Metode Tunai atau Digital simulasi mengisi nominal sebesar total biaya.
- Metode Kombinasi mengharuskan kedua nominal positif. Tampilkan total alokasi dan selisih secara langsung. Nilai negatif/non-numerik ditolak; total kurang atau lebih dari biaya tidak dapat dikonfirmasi.
- Perpindahan metode mereset nominal metode yang tidak digunakan menjadi 0 sesuai spesifikasi interaksi.
- Status selesai hanya simulasi; tidak ada transaksi atau pembayaran nyata.
- Input yang telah diisi dipertahankan saat pengguna kembali antar-langkah. State disimpan menggunakan LocalStorage sesuai implementasi.

## 6. Struktur Konten dan Feedback
- Setiap halaman menampilkan judul tahap dan konteks yang cukup.
- Gunakan satu CTA utama yang jelas untuk tindakan utama.
- Letakkan pesan validasi dekat dengan field terkait.
- Peringatan keselamatan dan error harus berupa teks yang jelas, bukan warna saja.
- Tampilkan label “Prototipe — data simulasi” pada konteks yang mudah terlihat.
- Ringkasan menampilkan lokasi, tujuan, pengemudi/kendaraan, total biaya, alokasi pembayaran, dan status.
- Jangan menyamarkan status belum diisi sebagai data yang sudah tersedia.

## 7. Responsivitas dan Aksesibilitas
- Rancang mobile-first dan pastikan konten dapat digunakan pada viewport smartphone maupun desktop.
- Semua kontrol dapat dijangkau dan dioperasikan dengan keyboard.
- Fokus keyboard harus terlihat jelas.
- Label kontrol harus bermakna; pesan status/error disampaikan sebagai teks.
- Status tidak boleh dibedakan hanya dengan warna.
- Hormati preferensi reduced motion.
- Gunakan pola ARIA/live feedback yang sesuai untuk pesan dinamis, tanpa menambahkan interaksi yang tidak didukung aplikasi.

## 8. Pemetaan Kebutuhan ke Evaluasi
| Kebutuhan | Bukti perilaku yang perlu diperiksa |
|---|---|
| UX-01–UX-02 | Detail identitas dan kendaraan simulasi terlihat dan mudah ditemukan |
| UX-03 | Pilihan cocok/tidak cocok memberi feedback; mismatch memblokir penyelesaian |
| UX-04 | Lokasi kosong ditolak; lokasi valid tersimpan dan tampil di ringkasan |
| UX-05–UX-06 | Metode pembayaran dan validasi alokasi bekerja sesuai aturan |
| UX-07 | Total, alokasi, dan selisih ditampilkan dengan jelas |
| UX-08 | Status pembayaran simulasi jelas dan tidak diklaim sebagai transaksi nyata |
| UX-09 | Ringkasan perjalanan konsisten dengan input sebelumnya |
| UX-10 | Alur dapat diselesaikan dan diulang melalui reset tanpa kehilangan kendali pengguna |

## 9. Batas Bukti dan Evaluasi
Pengujian otomatis yang tercatat pada `CHANGELOG.md` adalah bukti test teknis yang dijalankan pada lingkungan pengembangan. Status TC-01–TC-16 pada dokumen acceptance harus tetap mengikuti hasil eksekusi masing-masing test case. Pengujian UX dengan peserta manusia, jika belum dilakukan, tidak boleh dilaporkan sebagai selesai. Catat jumlah peserta, tugas, temuan, dan bukti hanya setelah pengumpulan data nyata.

## 10. Dokumen Rujukan
- `README.md` — PRD dan kebutuhan UX.
- `UI-SPEC.md` — spesifikasi halaman dan komponen.
- `DESIGN-SYSTEM.md` — token visual dan aturan desain.
- `INTERACTION-SPEC.md` — alur dan perilaku kontrol.
- `ACCEPTANCE-CRITERIA.md` — kriteria penerimaan dan skenario pengujian.
- `.agents/skills/goride-assist-ux/SKILL.md` — panduan penerapan UX Skill.
