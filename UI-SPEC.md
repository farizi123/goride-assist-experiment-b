# UI Specification — GoRide Assist

## 1. Tujuan dan Prinsip
Menetapkan struktur antarmuka berdasarkan PRD. UI harus orisinal, jelas, responsif, dan tidak memberi kesan sebagai aplikasi resmi Gojek. Semua data ditandai simulasi. Prioritaskan UX-01–03 dan UX-05–06.

## 2. Struktur Informasi
Aplikasi disusun ke dalam **6 halaman utama** yang mendukung seluruh **8 aktivitas interaksi** pada `INTERACTION.md`:
1. **Beranda** (Aktivitas 1: melihat ringkasan awal simulasi).
2. **Pengemudi & Kendaraan** (Aktivitas 2 & 3: memeriksa detail pengemudi/kendaraan dan pencocokan kendaraan).
3. **Titik Penjemputan** (Aktivitas 4: mengisi lokasi jemput wajib dan petunjuk opsional).
4. **Informasi Perjalanan** (Aktivitas 5: meninjau detail rute, pengemudi/kendaraan, biaya, dan status).
5. **Pembayaran** (Aktivitas 6: memilih metode, mengisi nominal kombinasi bila dipilih, dan validasi langsung).
6. **Ringkasan Akhir** (Aktivitas 7 & 8: meninjau ringkasan menyeluruh dan melakukan konfirmasi simulasi).

Navigasi menggunakan stepper atau tab bertahap yang menunjukkan posisi langkah saat ini, memungkinkan pengguna kembali antar-halaman tanpa kehilangan input.

## 3. Spesifikasi Halaman

### 1. Beranda
- Header “GoRide Assist”.
- Penanda “Prototipe — data simulasi”.
- Kartu ringkasan perjalanan: lokasi jemput (menampilkan penanda belum diisi jika masih kosong), tujuan fiktif, total biaya simulasi (`Rp18.000`), status simulasi awal.
- CTA utama untuk memulai atau membuka detail pengemudi & kendaraan.
- Sediakan empty/error state bila relevan.

### 2. Pengemudi & Kendaraan (termasuk Pencocokan)
- Nama tampilan fiktif dan ID pengemudi simulasi.
- Jenis/model, warna, nomor polisi contoh (seluruhnya data simulasi).
- Label simulasi yang jelas.
- Kontrol pencocokan: pilihan “Cocok” dan “Tidak cocok”.
- Jika “Tidak cocok”: tampilkan peringatan keselamatan dan arahan aman; jangan klaim verifikasi otomatis; sediakan opsi bagi pengguna untuk kembali memeriksa informasi kendaraan; status `Tidak cocok` memblokir penyelesaian simulasi.

### 3. Titik Penjemputan
- Lokasi jemput wajib (nilai awal kosong agar pengguna mengisi dan validasi wajib isi dapat diuji langsung).
- Petunjuk lokasi opsional (gerbang/lobi/patokan).
- Ringkasan lokasi tersimpan setelah validasi berhasil.
- Label input teks simulasi; tidak ada GPS/geocoding.

### 4. Informasi Perjalanan
- Jemput, petunjuk lokasi (bila diisi), tujuan fiktif, pengemudi/kendaraan, status pencocokan kendaraan, total biaya simulasi (`Rp18.000`), status simulasi.

### 5. Pembayaran
- Total biaya simulasi (`Rp18.000` sebagai fixture pengujian).
- Opsi metode: `Tunai`, `Digital simulasi`, `Kombinasi`.
- Pemilihan `Tunai` atau `Digital simulasi` otomatis mengisi total biaya (`Rp18.000`) pada metode terpilih dan mengatur metode lain menjadi `Rp0`.
- Pada `Kombinasi`: kedua field nominal (tunai dan digital simulasi) aktif, pengguna dapat mengetik nominal kurang atau lebih dari total biaya untuk melihat selisih langsung, dan kedua nominal wajib lebih dari nol (`> 0`).
- Input negatif atau non-numerik ditolak.
- Saat berganti metode, nominal metode yang tidak digunakan diatur ulang menjadi `0`.
- Rincian total dialokasikan dan selisih/sisa ditampilkan secara langsung (integer Rupiah).
- Pesan validasi langsung dan CTA lanjut ke ringkasan.
- Jangan meminta PIN, OTP, nomor kartu/rekening; jangan tampilkan QR transaksi sungguhan.

### 6. Ringkasan Akhir (termasuk Konfirmasi)
- Rincian perjalanan, titik penjemputan, pengemudi/kendaraan, status kecocokan, rincian biaya (`Rp18.000`), dan alokasi pembayaran per metode.
- Status awal belum dikonfirmasi atau “Simulasi selesai”.
- Penegasan tidak ada uang yang dipindahkan.
- Tombol konfirmasi simulasi hanya aktif jika status kendaraan `Cocok`, lokasi penjemputan terisi, dan total alokasi sama persis dengan total biaya (serta kedua nominal `> 0` bila `Kombinasi`).
- Aksi kembali meninjau langkah sebelumnya atau ulangi (reset) simulasi.

## 4. Komponen
`AppHeader`, `SimulationNotice`, `TripSummaryCard`, `DriverInfoCard`, `VehicleInfoCard`, `VehicleMatchControl`, `PickupLocationForm`, `TripDetails`, `PaymentMethodSelector`, `PaymentAllocationForm`, `PaymentBreakdown`, `ValidationMessage`, `SimulationStatus`, tombol utama/sekunder.

## 5. Responsivitas
Mobile satu kolom, CTA mudah dijangkau, kontrol ramah sentuhan. Desktop gunakan lebar baca nyaman dan grid fleksibel. Tidak boleh ada overflow horizontal pada viewport umum.

## 6. Aksesibilitas
Label input terlihat; tombol bernama jelas; status tidak hanya warna; kontras memenuhi WCAG AA (≥ 4.5:1); fokus keyboard logis dan terlihat (`--color-focus`); seluruh kontrol dapat dioperasikan dengan keyboard; validasi dinamis dan peringatan menggunakan `aria-live="polite"` / `role="alert"`; error dekat field; heading berurutan. Rincian teknis mengacu pada `.agents/skills/goride-assist-ux/references/accessibility.md`.
