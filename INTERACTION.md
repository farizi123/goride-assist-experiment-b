# Interaction Specification — GoRide Assist

## 1. Prinsip
Satu aksi utama yang jelas per tahap; feedback setelah aksi penting; pertahankan input saat kembali; validasi dekat field; jangan memberi kesan pemesanan/GPS/pembayaran nyata.

## 2. Alur
Beranda → detail pengemudi/kendaraan → pencocokan → titik jemput → rincian perjalanan → pembayaran → ringkasan → konfirmasi simulasi.

## 3. Pencocokan Kendaraan
Pilihan `Cocok` dan `Tidak cocok`.
- Cocok: simpan status `matched`; tampilkan “Kecocokan ditandai oleh pengguna”, bukan verifikasi sistem.
- Tidak cocok: simpan `mismatch`; tampilkan peringatan agar pengguna tidak mengasumsikan kendaraan benar dan ikuti kanal konfirmasi/bantuan yang sesuai.

## 4. Titik Jemput
Lokasi wajib, petunjuk opsional. Simpan hanya jika lokasi tidak kosong. Tampilkan ringkasan. Tidak ada GPS/geocoding.

## 5. Pembayaran
Metode: tunai, digital simulasi, kombinasi.
Untuk kombinasi, isi nominal tunai dan digital. Hitung `allocatedTotal = cashAmount + digitalAmount`; `remaining = tripTotal - allocatedTotal`. Gunakan integer Rupiah. Tolak negatif/non-numerik. Jika total kurang atau lebih, tampilkan selisih dan blokir konfirmasi. Konfirmasi hanya bila `allocatedTotal === tripTotal`.

## 6. Konfirmasi
Sebelum konfirmasi tampilkan total biaya, alokasi per metode, total alokasi, dan catatan tidak ada uang yang dipindahkan. Setelah konfirmasi valid, status `simulation-complete` dan label “Simulasi selesai”. Jangan menyebut transfer/QRIS berhasil.

## 7. Persistensi
LocalStorage boleh dipakai untuk data simulasi. Jangan simpan data pribadi/kredensial. Sediakan reset bila sesuai.

## 8. Contoh Feedback
- “Lokasi penjemputan wajib diisi.”
- “Nominal harus berupa angka Rupiah yang valid.”
- “Alokasi masih kurang RpX.”
- “Alokasi melebihi total biaya sebesar RpX.”
- “Total alokasi sudah sesuai. Anda dapat meninjau simulasi.”
- “Kendaraan ditandai tidak cocok. Jangan mengasumsikan kendaraan tersebut benar.”

## 9. Aksesibilitas
Semua kontrol dapat dioperasikan keyboard; fokus logis; status diumumkan sebagai teks; jangan mengandalkan warna atau drag saja.
