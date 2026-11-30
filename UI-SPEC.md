# UI Specification — GoRide Assist

## 1. Tujuan dan Prinsip
Menetapkan struktur antarmuka berdasarkan PRD. UI harus orisinal, jelas, responsif, dan tidak memberi kesan sebagai aplikasi resmi Gojek. Semua data ditandai simulasi. Prioritaskan UX-01–03 dan UX-05–06.

## 2. Struktur Informasi
1. Beranda/ringkasan.
2. Detail pengemudi dan kendaraan.
3. Pencocokan kendaraan.
4. Titik penjemputan.
5. Informasi perjalanan.
6. Pembayaran.
7. Ringkasan/status akhir.

Navigasi dapat berupa stepper, tab, atau satu halaman bertahap asalkan posisi dan urutan jelas.

## 3. Spesifikasi Halaman

### Beranda / Ringkasan
- Header “GoRide Assist”.
- Penanda “Prototipe — data simulasi”.
- Kartu perjalanan, jemput, tujuan, total biaya, status.
- CTA untuk membuka detail.
- Sediakan empty/error state bila relevan.

### Detail Pengemudi & Kendaraan
- Nama tampilan pengemudi.
- Jenis/model, warna, nomor polisi contoh.
- Label simulasi.
- Pilihan “Cocok” dan “Tidak cocok”.
- Jika tidak cocok, tampilkan peringatan dan arahan aman; jangan klaim verifikasi otomatis.

### Titik Penjemputan
- Lokasi jemput wajib.
- Petunjuk lokasi opsional (gerbang/lobi/patokan).
- Ringkasan lokasi tersimpan.
- Label input teks simulasi; tidak ada GPS/geocoding.

### Informasi Perjalanan
- Jemput, tujuan, pengemudi/kendaraan, total biaya, status.

### Pembayaran
- Total biaya simulasi.
- Opsi tunai, digital simulasi, kombinasi.
- Input nominal sesuai metode aktif.
- Total dialokasikan dan sisa.
- Pesan validasi dan CTA tinjau.
- Jangan meminta PIN, OTP, nomor kartu/rekening; jangan tampilkan QR transaksi sungguhan.

### Ringkasan Akhir
- Rincian biaya dan alokasi.
- Status belum dikonfirmasi / simulasi selesai.
- Penegasan tidak ada uang yang dipindahkan.
- Aksi kembali atau ulangi simulasi.

## 4. Komponen
`AppHeader`, `SimulationNotice`, `TripSummaryCard`, `DriverInfoCard`, `VehicleInfoCard`, `VehicleMatchControl`, `PickupLocationForm`, `TripDetails`, `PaymentMethodSelector`, `PaymentAllocationForm`, `PaymentBreakdown`, `ValidationMessage`, `SimulationStatus`, tombol utama/sekunder.

## 5. Responsivitas
Mobile satu kolom, CTA mudah dijangkau, kontrol ramah sentuhan. Desktop gunakan lebar baca nyaman dan grid fleksibel. Tidak boleh ada overflow horizontal pada viewport umum.

## 6. Aksesibilitas
Label input terlihat; tombol bernama jelas; status tidak hanya warna; kontras memadai; fokus keyboard terlihat; error dekat field; heading berurutan.
