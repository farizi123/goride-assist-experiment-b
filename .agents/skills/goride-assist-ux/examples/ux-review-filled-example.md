# Contoh Evaluasi UX Terisi — Halaman Pembayaran

> Catatan bukti: Contoh ini adalah **tinjauan desain pra-implementasi** berdasarkan `README.md`, `UI-SPEC.md`, `DESIGN-SYS.md`, dan `INTERACTION.md`. Belum ada uji pengguna/responden baru maupun eksekusi test otomatis yang diklaim lulus (`Not Run`).

## Halaman/fitur
Halaman 5: Pembayaran (`PaymentMethodSelector`, `PaymentAllocationForm`, `PaymentBreakdown`, `ValidationMessage`).

## Kebutuhan UX terkait
- `UX-05` (Must Have): Fleksibilitas menentukan metode pembayaran sesuai kondisi dan preferensi.
- `UX-06` (Must Have): Kemudahan menggabungkan beberapa metode pembayaran dalam satu transaksi, seperti tunai dan transfer atau QRIS (dalam bentuk simulasi).
- `UX-07` (Should Have): Informasi jumlah biaya perjalanan dan rincian pembayaran jelas sebelum menyelesaikan transaksi.
- `UX-10` (Could Have): Pengalaman praktis tanpa mengulang input saat berpindah halaman.

## Tujuan pengguna
Mengetahui total biaya simulasi (`Rp18.000`), memilih metode pembayaran (`Tunai`, `Digital simulasi`, atau `Kombinasi`), memastikan total alokasi sama persis dengan biaya perjalanan tanpa melakukan transaksi nyata atau memasukkan kredensial sensitif.

## Temuan
| Area | Observasi | Dampak | Rekomendasi |
|---|---|---|---|
| Hierarki informasi | Total biaya `Rp18.000` ditempatkan di bagian atas `PaymentBreakdown` sebelum pemilih metode dan rincian alokasi (`Tunai`, `Digital simulasi`, `Total dialokasikan`, `Sisa/Selisih`). | Pengguna langsung melihat patokan nominal sebelum membagi pembayaran (*transparency* & *recognition over recall*). | Pertahankan kartu `PaymentBreakdown` selalu terlihat di dekat form input agar pengguna tidak perlu menggulir jauh saat mengetik. |
| Navigasi/alur | Pemilihan `Tunai` atau `Digital simulasi` otomatis mengisi `Rp18.000` dan mereset metode lain menjadi `0`. Memilih `Kombinasi` membuka dua input nominal yang masing-masing wajib `> 0`. | Mengurangi langkah berulang pada metode tunggal sekaligus menjaga integritas aturan kombinasi. | Pastikan perpindahan dari `Kombinasi` kembali ke `Tunai`/`Digital simulasi` langsung mereset nominal yang tidak dipakai ke `0` dan memperbarui ringkasan. |
| Feedback/validasi | Pengguna dapat mengetik angka kurang atau lebih dari `Rp18.000` pada `Kombinasi`; input negatif/huruf ditolak; selisih tampil langsung (*"Alokasi masih kurang RpX."* / *"Alokasi melebihi total biaya sebesar RpX."*). | Mencegah kesalahan konfirmasi (*error prevention*) dan memberi kejelasan jumlah perbaikan yang dibutuhkan pengguna. | Gunakan `aria-live="polite"` pada ringkasan selisih dan `aria-invalid="true"` pada field yang bernilai `<= 0` saat `Kombinasi` dipilih. |
| Aksesibilitas | Tiga metode pembayaran dikelompokkan dalam `<fieldset>` dengan `<legend>`, seluruh input memakai `<label>` terlihat, dan status validasi memakai teks + ikon bukan warna saja. | Memudahkan navigasi keyboard (`Tab`, tombol panah pada radio) dan pengguna pembaca layar. | Verifikasi kontras `--color-warning` dan `--color-danger` pada latar status (`--color-warning-bg`, `--color-danger-bg`) minimal 4.5:1 saat implementasi CSS. |
| Responsivitas | Tata letak *mobile-first* 1 kolom menempatkan ringkasan di bawah/atas form dengan area sentuh tombol ≥ 44×44 px dan tanpa overflow horizontal. | Pengguna mobile dapat mengedit nominal dan menekan CTA tinjau ringkasan dengan nyaman satu tangan. | Uji pada viewport mobile (mis. 360×800 px) dengan Playwright pada tahap verifikasi. |

## Status
- [x] Rancangan sesuai PRD (`README.md`)
- [x] Rancangan sesuai `UI-SPEC.md`
- [x] Rancangan sesuai `INTERACTION.md`
- [ ] Diverifikasi terhadap `ACCEPTANCE.md` (menunggu implementasi & eksekusi `TC-07`–`TC-12`, `TC-15`, `TC-16`)

## Bukti
- Status saat ini: **Pra-implementasi (Not Run)**. Bukti screenshot, log Vitest, dan hasil Playwright akan ditambahkan setelah implementasi Halaman 5 selesai dan pengujian dijalankan.
