# GoRide Assist — Product Requirements Document (PRD)

> Eksperimen B: PRD + UX Skill + dokumentasi lengkap. Prototipe akademik web untuk studi pengalaman pengguna GoRide Hemat.

## 1. Ringkasan Produk
GoRide Assist adalah prototipe web pendamping untuk mengeksplorasi bagaimana informasi identifikasi pengemudi/kendaraan, kejelasan titik penjemputan, dan pemahaman pilihan pembayaran membantu pengguna menjalani proses penjemputan dan penyelesaian perjalanan dengan lebih jelas.

Objek kajian worksheet adalah aplikasi Gojek, khususnya GoRide dengan konteks GoRide Hemat. GoRide Assist bukan aplikasi resmi Gojek, tidak terhubung ke sistem/API/pengemudi/data Gojek, dan tidak memproses transaksi nyata. Semua profil, kendaraan, perjalanan, biaya, dan status adalah simulasi.

## 2. Dasar Worksheet dan Batas Bukti
- **Worksheet 1 — UX Detective:** pengamatan awal proses GoRide; masalah utama yang dipilih saat itu adalah ketidakpastian menentukan titik penjemputan. Isu kendaraan dan pembayaran kombinasi juga dicatat sebagai isu tambahan untuk diteliti.
- **Worksheet 2 — Design Challenge:** tersedia dalam bahan proyek dan dirujuk oleh Worksheet 3 dan 4. Worksheet 2 menetapkan **Problem Statement** dan **How Might We (HMW)** utama mengenai ketidakpastian menentukan titik penjemputan bagi mahasiswa pengguna GoRide agar proses penjemputan jelas dan tidak membingungkan. Masalah utama titik penjemputan ini dibedakan dari temuan/topik tambahan mengenai identifikasi kendaraan dan pembayaran kombinasi yang berkembang pada tahap lanjutan.
- **Worksheet 3 — User and Stakeholder:** mahasiswa pengguna GoRide sebagai pengguna utama; pengemudi sebagai pengguna pendukung; tim operasional, tim produk/UX, customer support, dan ekosistem pembayaran sebagai stakeholder yang relevansinya perlu divalidasi.
- **Worksheet 4 — UX Research Plan:** fokus riset utamanya bagaimana mahasiswa menentukan dan memastikan titik penjemputan, konteks yang menimbulkan ketidakpastian, strategi memeriksa lokasi, serta dampaknya. Dokumen ini adalah rencana riset, bukan hasil riset.
- **Worksheet 5 — User Interview:** tersedia panduan dan lembar pencatatan R1–R3, tetapi lembar hasil wawancara yang tersedia belum terisi. PRD tidak mengklaim pola lintas responden atau kutipan wawancara.
- **Worksheet 6 — Empathy Map & Persona:** Empathy Map dan persona Ari dinyatakan sementara/provisional. Pikiran, emosi, dan gain tertentu merupakan hipotesis, bukan kutipan verbatim.
- **Worksheet 7 — User Journey:** memetakan perjalanan Ari dari menyadari kebutuhan, memilih layanan/titik jemput, memeriksa perjalanan/pembayaran, menunggu pengemudi, mencocokkan kendaraan, berkoordinasi, hingga menyelesaikan perjalanan. Pikiran dan emosi merupakan hipotesis.
- **Worksheet 8 — UX Requirements:** menetapkan 10 kebutuhan UX dan prioritas MoSCoW. Daftar di bawah dipertahankan.

### Perkembangan fokus antarworksheet
Worksheet 1–4 (termasuk Problem Statement dan How Might We utama pada Worksheet 2 tentang ketidakpastian menentukan titik penjemputan bagi mahasiswa pengguna GoRide) memusatkan masalah utama pada titik penjemputan. Temuan tambahan mengenai identifikasi kendaraan dan pembayaran kombinasi dicatat terpisah sejak pengamatan awal (Worksheet 1), digali lebih lanjut sebagai topik eksplorasi di Worksheet 5, serta dikonsolidasikan bersama konteks GoRide Hemat pada Worksheet 6–8 menjadi 10 UX Requirements. PRD mengakomodasi perkembangan tersebut dengan membedakan masalah utama titik penjemputan dari temuan tambahan serta menjaga status bukti masing-masing isu.

## 3. Masalah Pengguna
1. Pengguna memerlukan informasi pengemudi/kendaraan yang mudah dikenali untuk membandingkan informasi aplikasi dengan kendaraan yang datang.
2. Di lokasi ramai atau kompleks, pengguna dan pengemudi dapat kesulitan menemukan satu sama lain; konteks dan frekuensinya perlu diuji.
3. Pengguna membutuhkan kepastian titik penjemputan yang dapat dipahami kedua pihak.
4. Pengguna dapat membutuhkan fleksibilitas mengalokasikan pembayaran ke lebih dari satu metode, misalnya tunai dan transfer/QRIS. Pengalaman dan aturan aktual harus diverifikasi; prototipe hanya mensimulasikan konsep pembagian.
5. Pengguna membutuhkan informasi perjalanan, biaya, dan status penyelesaian yang mudah dipahami.

Masalah ini merupakan landasan prototipe, bukan klaim bahwa semua pengguna mengalami seluruh masalah.

## 4. Tujuan Produk
- Membantu pengguna memeriksa informasi pengemudi dan kendaraan simulasi.
- Menyediakan langkah pencocokan kendaraan yang jelas.
- Membantu pengguna meninjau titik penjemputan dan petunjuk lokasi.
- Menampilkan ringkasan perjalanan dan biaya simulasi.
- Memungkinkan simulasi alokasi biaya ke metode tunai dan digital.
- Memvalidasi agar jumlah alokasi sama dengan total biaya sebelum konfirmasi simulasi.
- Menjelaskan status simulasi tanpa menyatakan transaksi nyata.

## 5. Pengguna dan Stakeholder
**Pengguna utama:** mahasiswa pengguna GoRide/GoRide Hemat yang memerlukan perjalanan sehari-hari.

**Persona:** Ari adalah nama samaran/fiktif untuk persona sementara. Usia, gender, frekuensi pemakaian, dan pola lintas responden belum diketahui. Ari bukan identitas responden nyata. Tujuan: mencapai tujuan dengan lancar, bertemu pengemudi tanpa pencarian berlarut, dan memahami pilihan pembayaran.

**Pengguna pendukung:** pengemudi GoRide sebagai pihak yang menggunakan informasi lokasi untuk menuju pengguna. Pengalaman pengemudi terhadap masalah yang diteliti belum tervalidasi langsung.

**Stakeholder:** tim operasional/pengelola layanan, tim produk/UX, customer support, dan mitra/ekosistem pembayaran bila relevan. Peran aktual perlu divalidasi.

## 6. Kebutuhan UX dan Prioritas MoSCoW
| ID | Kebutuhan UX | Prioritas |
|---|---|---|
| UX-01 | Informasi kendaraan pengemudi akurat, jelas, dan sesuai kendaraan yang akan digunakan untuk menjemput. | Must Have |
| UX-02 | Identitas pengemudi dan kendaraan mudah dikenali agar pengguna dapat memastikan pengemudi yang ditemui menerima pesanan. | Must Have |
| UX-03 | Proses pencocokan informasi kendaraan pada aplikasi dengan kendaraan yang datang sederhana dan tidak membingungkan. | Must Have |
| UX-04 | Kemudahan memastikan lokasi penjemputan agar pengguna dapat menemukan pengemudi tanpa kebingungan. | Should Have |
| UX-05 | Fleksibilitas menentukan metode pembayaran sesuai kondisi dan preferensi. | Must Have |
| UX-06 | Kemudahan menggabungkan beberapa metode pembayaran dalam satu transaksi, seperti tunai dan transfer atau QRIS. | Must Have |
| UX-07 | Informasi jumlah biaya perjalanan dan rincian pembayaran jelas sebelum menyelesaikan transaksi. | Should Have |
| UX-08 | Kepastian status pembayaran agar pengguna mengetahui apakah kewajiban pembayaran telah diselesaikan. | Should Have |
| UX-09 | Informasi perjalanan mudah dipahami sejak pemesanan hingga perjalanan selesai. | Should Have |
| UX-10 | Pengalaman pemesanan, penjemputan, dan pembayaran praktis sehingga mengurangi komunikasi tambahan yang dapat dihindari. | Could Have |

Ringkasan: 5 Must Have, 4 Should Have, 1 Could Have, 0 Won't Have (for now). Prioritas utama pertama: UX-01–03. Prioritas utama kedua: UX-05–06.

## 7. Ruang Lingkup
### Termasuk
Dashboard/ringkasan simulasi; informasi pengemudi dan kendaraan contoh; pencocokan cocok/tidak cocok; arahan aman jika tidak cocok; titik jemput dan petunjuk teks; informasi tujuan/perjalanan; pilihan pembayaran simulasi; pembagian tunai/digital; validasi total; status simulasi; tampilan responsif; feedback dan pesan validasi.

### Tidak termasuk
Integrasi resmi Gojek; pemesanan nyata; pencarian pengemudi real-time; GPS/peta navigasi/pelacakan; verifikasi identitas otomatis; pemrosesan uang nyata/transfer/e-wallet/QRIS; penyimpanan PIN/OTP/kata sandi/nomor kartu; klaim kebijakan pembayaran aktual; sistem dispatch atau penilaian pengemudi.

## 8. Fitur Utama dan Kriteria Tingkat Tinggi
- **F-01 Informasi pengemudi/kendaraan (UX-01/02):** nama tampilan fiktif, ID simulasi, jenis/model, warna, nomor polisi contoh, label simulasi.
- **F-02 Pencocokan kendaraan (UX-03):** pilihan Cocok/Tidak cocok pada halaman Pengemudi & Kendaraan; status pilihan terlihat; jika Tidak cocok tampilkan peringatan keselamatan, pengguna dapat kembali memeriksa informasi kendaraan, dan simulasi tidak boleh ditandai selesai; bukan verifikasi otomatis.
- **F-03 Titik penjemputan (UX-04):** input lokasi wajib (nilai awal kosong agar validasi dapat diuji) dan petunjuk opsional; ringkasan tersimpan; tanpa GPS real-time.
- **F-04 Pilihan pembayaran (UX-05):** tunai (otomatis mengisi total biaya), digital simulasi (otomatis mengisi total biaya), atau kombinasi; saat berpindah metode, nominal yang tidak digunakan diatur menjadi nol.
- **F-05 Pembayaran kombinasi (UX-06):** pengguna dapat mengetik nominal tunai dan digital simulasi (termasuk kurang atau lebih dari total biaya untuk menampilkan selisih langsung); kedua nominal pada mode kombinasi wajib lebih dari nol (`> 0`); hitung total dan selisih langsung; konfirmasi hanya aktif jika total alokasi tepat sama dengan total biaya.
- **F-06 Rincian biaya (UX-07):** total biaya simulasi (`Rp18.000` sebagai fixture pengujian), alokasi per metode, total teralokasi, sisa/selisih dalam integer Rupiah.
- **F-07 Status (UX-08):** status awal belum dikonfirmasi dan berubah ke “Simulasi selesai” hanya setelah seluruh syarat validasi terpenuhi (termasuk kendaraan Cocok, lokasi jemput terisi, dan total pembayaran tepat); tidak menyatakan transaksi sungguhan.
- **F-08 Informasi perjalanan (UX-09):** jemput, petunjuk lokasi, tujuan, pengemudi, kendaraan, biaya, status.
- **F-09 Pengalaman praktis (UX-10):** struktur 6 halaman utama yang mendukung 8 aktivitas interaksi, pertahankan input saat berpindah halaman dan refresh (via LocalStorage), feedback jelas, kurangi langkah yang tidak perlu.

## 9. Alur Pengguna
Enam halaman utama mendukung delapan aktivitas interaksi:
1. **Beranda** — lihat ringkasan simulasi dan mulai tinjauan.
2. **Pengemudi & Kendaraan** — periksa detail pengemudi/kendaraan dan tandai kecocokan (`Cocok`/`Tidak cocok`).
3. **Titik Penjemputan** — isi lokasi penjemputan wajib (awal kosong) dan petunjuk opsional.
4. **Informasi Perjalanan** — tinjau ringkasan rute, jemput, tujuan, pengemudi/kendaraan, dan biaya.
5. **Pembayaran** — pilih metode (`Tunai`, `Digital simulasi`, atau `Kombinasi`), atur nominal (bila kombinasi), dan pantau validasi selisih langsung.
6. **Ringkasan Akhir** — tinjau keseluruhan rincian, lakukan konfirmasi simulasi bila seluruh syarat valid terpenuhi, dan lihat status akhir.

## 10. Aturan Bisnis
- Nilai uang disimpan dan dihitung sebagai integer Rupiah (`Rp18.000` = `18000` pada fixture pengujian).
- Nominal alokasi negatif dan input non-numerik ditolak.
- Pengguna boleh mengetik nominal kombinasi yang kurang atau lebih dari total biaya agar selisih tampil secara langsung, namun konfirmasi simulasi diblokir jika total alokasi tidak sama persis dengan total biaya.
- Pada metode tunggal (`Tunai` atau `Digital simulasi`), nominal metode terpilih otomatis mengisi total biaya dan metode yang tidak dipilih bernilai `0`.
- Pada metode `Kombinasi`, nominal tunai dan digital simulasi masing-masing wajib lebih dari nol (`> 0`) dan jumlahnya wajib sama persis dengan total biaya.
- Ketika pengguna berganti metode pembayaran, nominal metode yang tidak digunakan harus direset menjadi `0`.
- Konfirmasi simulasi hanya dapat dilakukan jika status kendaraan adalah `Cocok` (status `Tidak cocok` memblokir penyelesaian simulasi), lokasi penjemputan terisi, dan alokasi pembayaran tepat sama dengan total biaya.
- Status berubah ke “Simulasi selesai” hanya setelah konfirmasi valid.
- Data kendaraan/trip/pembayaran selalu diberi label simulasi.
- Jangan meminta atau menyimpan kredensial sensitif.

## 11. Kebutuhan Nonfungsional
Bahasa Indonesia; responsif mobile/desktop; aksesibilitas dasar (kontras memadai, label terlihat, fokus keyboard logis dan terlihat, ARIA live feedback untuk validasi dinamis, status tidak hanya warna); konsistensi antar-halaman; perhitungan integer Rupiah; tanpa data pribadi/transaksi nyata; implementasi modular menggunakan HTML, CSS, JavaScript dengan build tool Vite, pengujian unit Vitest, pengujian browser Playwright, persistensi simulasi LocalStorage, dan target deployment Vercel; instruksi menjalankan proyek jelas.

## 12. Data Simulasi
Fixture pengujian menggunakan total biaya simulasi `Rp18.000` (`18000`) dan lokasi penjemputan awal kosong (`""`).
- **Trip:** ID simulasi, lokasi jemput (awal kosong), petunjuk opsional, tujuan fiktif, biaya (`18000`), status awal belum dikonfirmasi.
- **Driver:** ID simulasi dan nama tampilan fiktif.
- **Vehicle:** jenis/model, warna, nomor polisi contoh (seluruhnya fiktif dan berlabel simulasi).
- **Vehicle check:** status pilihan pengguna (`unselected` / `matched` / `mismatch`).
- **Payment allocation:** metode (`cash` / `digital` / `combination`), nominal tunai, nominal digital simulasi, total teralokasi, selisih/sisa, status.

## 13. Indikator Keberhasilan
Semua Must Have dapat didemonstrasikan; Should Have dapat diuji; Could Have diimplementasikan proporsional; pencocokan memiliki dua status dan `Tidak cocok` mencegah penyelesaian simulasi; lokasi jemput awal kosong tervalidasi; alokasi tepat dapat dikonfirmasi; alokasi kurang/lebih menampilkan selisih langsung dan ditolak; ringkasan konsisten; mobile/desktop berfungsi; uji unit Vitest dan uji browser Playwright lulus; tidak ada klaim integrasi/transaksi nyata.

## 14. Asumsi dan Batasan
Persona Ari provisional; Worksheet 5 yang tersedia belum berisi jawaban R1–R3; Worksheet 4 adalah rencana riset; frekuensi/prevalensi masalah belum dapat disimpulkan; pengalaman kendaraan dan pembayaran perlu dibandingkan dengan responden serta aturan aktual; Worksheet 2 menetapkan Problem Statement dan How Might We utama pada ketidakpastian titik penjemputan (terpisah dari temuan tambahan kendaraan dan pembayaran kombinasi); prototipe bukan sistem resmi Gojek.

## 15. Dokumen Eksperimen B
`UI-SPEC.md`, `DESIGN-SYS.md`, `INTERACTION.md`, `ACCEPTANCE.md`, `AGENTS.md`, `SOURCE-MAPPING.md`, `README-PAKET.md`, `.agents/skills/goride-assist-ux/SKILL.md` (beserta `references/` dan `examples/`), dan `CHANGELOG.md`. Dokumen pendukung memperinci PRD dan tidak boleh bertentangan. Jika ada konflik, laporkan sebelum implementasi.

## 16. Status
Eksperimen B telah berhasil diimplementasikan berdasarkan PRD dan UX Skill yang telah disusun. Source code aplikasi telah diunggah ke repository GitHub dan berhasil di-deploy menggunakan Vercel. Pengujian lokal mencakup 27 unit test dan 2 end-to-end test yang seluruhnya berhasil. Deployment production juga telah berhasil dilakukan.

## Deployment

GoRide Assist – Experiment B telah berhasil di-deploy menggunakan Vercel.

- **Production URL:** https://goride-assist-experiment-b.vercel.app/
- **Platform:** Vercel
- **Repository:** https://github.com/farizi123/goride-assist-experiment-b
- **Build Tool:** Vite

Aplikasi dapat diakses secara publik untuk mencoba alur simulasi perjalanan dari Beranda hingga Ringkasan Akhir.

**Catatan:** GoRide Assist merupakan prototipe akademik. Seluruh data pengemudi, kendaraan, perjalanan, dan pembayaran adalah data simulasi. Aplikasi tidak terhubung dengan sistem resmi Gojek dan tidak memproses transaksi nyata.

## 20. Dokumen Pendukung Eksperimen B
Dokumen berikut memperinci PRD tanpa menggantikan `README.md` sebagai sumber kebutuhan utama:

- [`UX-SPEC.md`](UX-SPEC.md) — spesifikasi pengalaman pengguna.
- [`UI-SPEC.md`](UI-SPEC.md) — struktur halaman dan komponen antarmuka.
- [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md) — sistem desain.
- [`INTERACTION-SPEC.md`](INTERACTION-SPEC.md) — alur dan perilaku interaksi.
- [`ACCEPTANCE-CRITERIA.md`](ACCEPTANCE-CRITERIA.md) — kriteria penerimaan dan skenario uji.
- [`AGENTS.md`](AGENTS.md) — instruksi AI Coding Agent.
- [UX Skill](.agents/skills/goride-assist-ux/SKILL.md) — prinsip, panduan, dan evaluasi UX.
- [`COMPARISON-EXPERIMENT-A-AND-B.md`](COMPARISON-EXPERIMENT-A-AND-B.md) — perbandingan deskriptif Eksperimen A dan B.
