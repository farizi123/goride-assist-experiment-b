# Interaction Specification — GoRide Assist

## 1. Prinsip
Satu aksi utama yang jelas per tahap; feedback setelah aksi penting; pertahankan input saat kembali; validasi dekat field; jangan memberi kesan pemesanan/GPS/pembayaran nyata.

## 2. Alur
Enam halaman utama pada `UI-SPEC.md` mendukung 8 aktivitas interaksi berikut secara berurutan:
1. **Beranda** (Halaman 1) → melihat ringkasan simulasi awal.
2. **Detail pengemudi/kendaraan** (Halaman 2) → meninjau identitas pengemudi & kendaraan simulasi.
3. **Pencocokan** (Halaman 2) → memilih `Cocok` atau `Tidak cocok`.
4. **Titik jemput** (Halaman 3) → mengisi lokasi jemput wajib (awal kosong) dan petunjuk opsional.
5. **Rincian perjalanan** (Halaman 4) → meninjau keseluruhan rincian sebelum pembayaran.
6. **Pembayaran** (Halaman 5) → memilih metode dan/atau mengisi nominal alokasi dengan validasi langsung.
7. **Ringkasan** (Halaman 6) → meninjau hasil pengisian akhir dan catatan simulasi.
8. **Konfirmasi simulasi** (Halaman 6) → mengonfirmasi penyelesaian simulasi jika seluruh syarat terpenuhi.

## 3. Pencocokan Kendaraan
Pilihan `Cocok` dan `Tidak cocok`.
- `Cocok`: simpan status `matched`; tampilkan “Kecocokan ditandai oleh pengguna”, bukan verifikasi sistem otomatis.
- `Tidak cocok`: simpan status `mismatch`; tampilkan peringatan keselamatan agar pengguna tidak mengasumsikan kendaraan benar dan ikuti kanal konfirmasi/bantuan yang sesuai; pengguna dapat kembali memeriksa informasi kendaraan. Selama status masih `Tidak cocok`, simulasi **tidak boleh** ditandai selesai (`simulation-complete` diblokir).

## 4. Titik Jemput
Lokasi wajib (nilai awal kosong `""`), petunjuk opsional. Simpan hanya jika lokasi tidak kosong setelah trim spasi. Tampilkan ringkasan. Tidak ada GPS/geocoding.

## 5. Pembayaran
Total biaya fixture pengujian: `18000` (`Rp18.000`, integer Rupiah).
Metode: `Tunai`, `Digital simulasi`, `Kombinasi`.
- **Tunai:** otomatis mengisi `cashAmount = tripTotal` dan mengatur `digitalAmount = 0`.
- **Digital simulasi:** otomatis mengisi `digitalAmount = tripTotal` dan mengatur `cashAmount = 0`.
- **Kombinasi:** kedua field nominal (`cashAmount` dan `digitalAmount`) wajib lebih dari nol (`> 0`). Pengguna boleh mengetik nominal yang menghasilkan total kurang atau lebih dari `tripTotal` agar selisih tampil secara langsung.
- **Pergantian metode:** ketika pengguna berganti metode, nominal metode yang tidak digunakan harus direset menjadi `0`.
- **Validasi input & kalkulasi:** gunakan integer Rupiah; tolak nominal negatif dan karakter non-numerik; hitung `allocatedTotal = cashAmount + digitalAmount` dan `remaining = tripTotal - allocatedTotal` secara langsung. Jika total kurang, lebih, atau salah satu nominal kombinasi `<= 0`, tampilkan pesan selisih/koreksi dan blokir konfirmasi. Konfirmasi hanya diizinkan bila `allocatedTotal === tripTotal` (dan untuk kombinasi, `cashAmount > 0 && digitalAmount > 0`).

## 6. Konfirmasi
Sebelum konfirmasi tampilkan rincian perjalanan, status kecocokan kendaraan, lokasi penjemputan, total biaya, alokasi per metode, total alokasi, dan catatan tidak ada uang yang dipindahkan. Tombol konfirmasi hanya aktif jika:
1. Status pencocokan kendaraan adalah `matched` (`Cocok`), bukan belum dipilih atau `mismatch` (`Tidak cocok`).
2. Lokasi penjemputan sudah terisi (tidak kosong).
3. Total alokasi pembayaran sama persis dengan total biaya (`allocatedTotal === tripTotal`, dengan kedua nominal `> 0` bila `Kombinasi`).

Setelah konfirmasi valid, status berubah ke `simulation-complete` dan label “Simulasi selesai”. Jangan menyebut transfer/QRIS berhasil.

## 7. Persistensi
Gunakan `LocalStorage` untuk persistensi data simulasi agar input bertahan saat berpindah halaman maupun refresh halaman (`TC-14`). Jangan simpan data pribadi/kredensial. Sediakan aksi “Ulangi simulasi” (reset) yang mengembalikan seluruh state ke kondisi awal (lokasi jemput kosong, pencocokan belum dipilih, fixture biaya `Rp18.000`).

## 8. Contoh Feedback
- “Lokasi penjemputan wajib diisi.”
- “Nominal harus berupa angka Rupiah yang valid (tidak boleh negatif atau huruf).”
- “Pada pembayaran kombinasi, nominal tunai dan digital simulasi masing-masing harus lebih dari Rp0.”
- “Alokasi masih kurang RpX.”
- “Alokasi melebihi total biaya sebesar RpX.”
- “Total alokasi sudah sesuai. Anda dapat meninjau simulasi.”
- “Kendaraan ditandai tidak cocok. Jangan mengasumsikan kendaraan tersebut benar. Periksa kembali informasi kendaraan atau gunakan kanal bantuan resmi.”
- “Konfirmasi belum dapat dilakukan karena kendaraan masih ditandai Tidak cocok.”

## 9. Aksesibilitas
Semua kontrol dapat dioperasikan keyboard (`Tab`, `Shift+Tab`, `Enter`, `Space`, dan tombol panah pada radio group); urutan fokus logis; indikator fokus terlihat; status dan validasi pembayaran diumumkan secara langsung sebagai teks menggunakan `aria-live="polite"` dan `role="alert"` untuk peringatan keselamatan/error; jangan mengandalkan warna atau drag saja. Mengacu ke `.agents/skills/goride-assist-ux/references/accessibility.md`.
