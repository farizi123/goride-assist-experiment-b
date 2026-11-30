# Accessibility Checklist — GoRide Assist

## Struktur
- [ ] Heading tersusun logis.
- [ ] Konten tidak bergantung pada posisi visual saja.

## Kontrol
- [ ] Semua tombol dan input memiliki label/nama.
- [ ] Semua kontrol dapat dioperasikan dengan keyboard.
- [ ] Fokus terlihat dan urutannya logis.
- [ ] Area sentuh memadai.

## Konten
- [ ] Kontras memadai.
- [ ] Status tidak hanya dibedakan dengan warna.
- [ ] Error menjelaskan masalah dan cara memperbaiki.
- [ ] Bahasa singkat dan konsisten.

## Layout dan motion
- [ ] Tidak ada overflow horizontal pada mobile.
- [ ] Animasi bukan satu-satunya cara memahami status.
- [ ] Reduced motion dihormati bila tersedia (`@media (prefers-reduced-motion: reduce)`).

## Panduan ARIA dan Live Feedback
Gunakan atribut ARIA hanya bila semantik HTML asli perlu diperjelas (utamakan elemen HTML semantik seperti `<button>`, `<input>`, `<fieldset>`, `<legend>`, `<label>`):
- **Status simulasi & navigasi langkah (`Stepper`):** gunakan `aria-current="step"` pada halaman/tahap aktif serta label teks langkah (mis. `"Langkah 2 dari 6: Pengemudi & Kendaraan"`).
- **Pemilihan metode & kecocokan:** gunakan `<fieldset>` + `<legend>` dengan radio button atau tombol berpasangan dengan `aria-pressed="true|false"` agar status terpilih diumumkan pembaca layar.
- **Validasi input field (`PickupLocationForm`, `PaymentAllocationForm`):**
  - Hubungkan input ke pesan error dan petunjuk format dengan `aria-describedby`.
  - Setel `aria-invalid="true"` saat field gagal validasi dan kembalikan ke `"false"` saat valid.
- **Live feedback dinamis (pembayaran & status):**
  - Gunakan `aria-live="polite"` dan `aria-atomic="true"` pada ringkasan selisih pembayaran (*"Alokasi masih kurang RpX."*, *"Alokasi melebihi total biaya sebesar RpX."*, *"Total alokasi sudah sesuai..."*) agar perubahan nominal langsung terbaca tanpa memindahkan fokus pengguna.
  - Gunakan `role="alert"` (atau `aria-live="assertive"`) khusus untuk peringatan keselamatan penting saat pengguna memilih **"Tidak cocok"** atau saat submit diblokir karena syarat wajib belum terpenuhi.
- **Tombol disabled vs penjelas:** saat CTA konfirmasi akhir dinonaktifkan, tampilkan teks alasan di dekat tombol yang terhubung via `aria-describedby` agar pengguna keyboard/pembaca layar memahami syarat yang belum terpenuhi.

## Panduan Keyboard Interaction
Seluruh 6 halaman dan 8 aktivitas interaksi harus dapat diselesaikan 100% tanpa mouse/sentuhan:
- **Urutan fokus logis:** `Tab` bergerak mengikuti urutan visual dari atas ke bawah (Header/Stepper → Konten Utama → Pesan Validasi → Aksi Sekunder/Utama), dan `Shift+Tab` bergerak mundur.
- **Indikator fokus terlihat:** setiap elemen interaktif wajib menampilkan `:focus-visible` dengan `--color-focus` (`#0E4D41`) minimal 2–3 px dan offset yang jelas; dilarang menghapus outline tanpa pengganti kontras tinggi.
- **Aktivasi kontrol:**
  - Tombol & link stepper diaktifkan dengan `Enter` atau `Space` (untuk `<button>`).
  - Pilihan metode pembayaran (`Tunai`, `Digital simulasi`, `Kombinasi`) dan kontrol pencocokan (`Cocok`, `Tidak cocok`) bila memakai radio group mendukung navigasi tombol panah (`ArrowUp`/`ArrowDown`/`ArrowLeft`/`ArrowRight`), atau `Tab` + `Enter`/`Space` bila memakai tombol toggle bersemantik `aria-pressed`.
- **Manajemen fokus saat berpindah halaman/submit error:**
  - Saat berpindah ke halaman baru pada stepper, pindahkan fokus secara terprogram ke heading utama (`<h1>`/`<h2>` dengan `tabindex="-1"`) halaman tujuan agar pengguna keyboard tidak tertinggal di bawah halaman.
  - Saat form lokasi penjemputan disubmit dalam kondisi kosong, pindahkan fokus ke field lokasi jemput atau ringkasan error yang terhubung ke field tersebut.
- **Area sentuh & tidak ada keyboard trap:** ukuran target interaktif minimal `44×44 px` di mobile dan tidak boleh ada komponen yang memerangkap fokus keyboard.
