# GoRide Assist — Product Requirements Document (PRD)

> Eksperimen B: PRD + UX Skill + dokumentasi lengkap. Prototipe akademik web untuk studi pengalaman pengguna GoRide Hemat.

## 1. Ringkasan Produk
GoRide Assist adalah prototipe web pendamping untuk mengeksplorasi bagaimana informasi identifikasi pengemudi/kendaraan, kejelasan titik penjemputan, dan pemahaman pilihan pembayaran membantu pengguna menjalani proses penjemputan dan penyelesaian perjalanan dengan lebih jelas.

Objek kajian worksheet adalah aplikasi Gojek, khususnya GoRide dengan konteks GoRide Hemat. GoRide Assist bukan aplikasi resmi Gojek, tidak terhubung ke sistem/API/pengemudi/data Gojek, dan tidak memproses transaksi nyata. Semua profil, kendaraan, perjalanan, biaya, dan status adalah simulasi.

## 2. Dasar Worksheet dan Batas Bukti
- **Worksheet 1 — UX Detective:** pengamatan awal proses GoRide; masalah utama yang dipilih saat itu adalah ketidakpastian menentukan titik penjemputan. Isu kendaraan dan pembayaran kombinasi juga dicatat sebagai isu tambahan untuk diteliti.
- **Worksheet 2 — Design Challenge:** dirujuk oleh Worksheet 3 dan 4, tetapi file Worksheet 2 tidak tersedia pada bahan yang dapat diakses saat penyusunan. Rincian yang tidak tampak tidak direkonstruksi atau diklaim sebagai isi asli.
- **Worksheet 3 — User and Stakeholder:** mahasiswa pengguna GoRide sebagai pengguna utama; pengemudi sebagai pengguna pendukung; tim operasional, tim produk/UX, customer support, dan ekosistem pembayaran sebagai stakeholder yang relevansinya perlu divalidasi.
- **Worksheet 4 — UX Research Plan:** fokus riset utamanya bagaimana mahasiswa menentukan dan memastikan titik penjemputan, konteks yang menimbulkan ketidakpastian, strategi memeriksa lokasi, serta dampaknya. Dokumen ini adalah rencana riset, bukan hasil riset.
- **Worksheet 5 — User Interview:** tersedia panduan dan lembar pencatatan R1–R3, tetapi lembar hasil wawancara yang tersedia belum terisi. PRD tidak mengklaim pola lintas responden atau kutipan wawancara.
- **Worksheet 6 — Empathy Map & Persona:** Empathy Map dan persona Ari dinyatakan sementara/provisional. Pikiran, emosi, dan gain tertentu merupakan hipotesis, bukan kutipan verbatim.
- **Worksheet 7 — User Journey:** memetakan perjalanan Ari dari menyadari kebutuhan, memilih layanan/titik jemput, memeriksa perjalanan/pembayaran, menunggu pengemudi, mencocokkan kendaraan, berkoordinasi, hingga menyelesaikan perjalanan. Pikiran dan emosi merupakan hipotesis.
- **Worksheet 8 — UX Requirements:** menetapkan 10 kebutuhan UX dan prioritas MoSCoW. Daftar di bawah dipertahankan.

### Perkembangan fokus antarworksheet
Worksheet 1–4 memusatkan masalah awal pada titik penjemputan. Worksheet 5 menggali titik penjemputan dan mengeksplorasi kendaraan serta pembayaran sebagai topik tambahan. Worksheet 6–8 memuat konteks GoRide Hemat dengan isu kendaraan, pencarian pengemudi, pembayaran, dan 10 UX Requirements. PRD mengakomodasi perkembangan tersebut tanpa menyamakan status bukti semua isu.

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
- **F-01 Informasi pengemudi/kendaraan (UX-01/02):** nama tampilan, jenis/model, warna, nomor polisi contoh, label simulasi.
- **F-02 Pencocokan kendaraan (UX-03):** pilihan Cocok/Tidak cocok; status pilihan terlihat; jika tidak cocok tampilkan peringatan dan arahan aman; bukan verifikasi otomatis.
- **F-03 Titik penjemputan (UX-04):** input lokasi wajib dan petunjuk opsional; ringkasan tersimpan; tanpa GPS real-time.
- **F-04 Pilihan pembayaran (UX-05):** tunai, digital simulasi, atau kombinasi.
- **F-05 Pembayaran kombinasi (UX-06):** input nominal per metode; hitung total dan sisa; konfirmasi hanya jika total alokasi tepat sama dengan total biaya.
- **F-06 Rincian biaya (UX-07):** total biaya, alokasi per metode, total teralokasi, sisa dalam Rupiah.
- **F-07 Status (UX-08):** status awal dan “Simulasi selesai”; tidak menyatakan transaksi sungguhan.
- **F-08 Informasi perjalanan (UX-09):** jemput, tujuan, pengemudi, kendaraan, biaya, status.
- **F-09 Pengalaman praktis (UX-10):** pertahankan input, feedback jelas, kurangi langkah yang tidak perlu.

## 9. Alur Pengguna
Buka aplikasi → lihat ringkasan simulasi → periksa pengemudi/kendaraan → tandai kecocokan → periksa lokasi jemput/petunjuk → tinjau tujuan dan perjalanan → lihat biaya → pilih metode → isi nominal bila kombinasi → validasi → tinjau ringkasan → konfirmasi simulasi → lihat status akhir.

## 10. Aturan Bisnis
- Nilai uang disimpan sebagai integer Rupiah.
- Alokasi tidak boleh negatif.
- Input non-numerik/invalid ditolak.
- Total alokasi tidak boleh melebihi biaya.
- Konfirmasi hanya jika total alokasi sama dengan biaya.
- Metode yang tidak dipilih tidak boleh memiliki alokasi positif.
- Status berubah hanya setelah konfirmasi valid.
- Data kendaraan/trip/pembayaran selalu diberi label simulasi.
- Jangan meminta atau menyimpan kredensial sensitif.

## 11. Kebutuhan Nonfungsional
Bahasa Indonesia; responsif mobile/desktop; aksesibilitas dasar (kontras, label, fokus keyboard, status tidak hanya warna); konsistensi; perhitungan integer Rupiah; tanpa data pribadi/transaksi nyata; source code modular; instruksi menjalankan proyek jelas.

## 12. Data Simulasi
Trip: ID, lokasi jemput, petunjuk, tujuan, biaya, status. Driver: ID dan nama tampilan. Vehicle: jenis/model, warna, nomor contoh. Vehicle check: status pilihan pengguna. Payment allocation: metode, nominal, total, sisa, status.

## 13. Indikator Keberhasilan
Semua Must Have dapat didemonstrasikan; Should Have dapat diuji; Could Have diimplementasikan proporsional atau dicatat sebagai pengembangan; pencocokan memiliki dua status; alokasi tepat dapat dikonfirmasi; alokasi kurang/lebih ditolak; ringkasan konsisten; mobile/desktop berfungsi; tidak ada klaim integrasi/transaksi nyata.

## 14. Asumsi dan Batasan
Persona Ari provisional; Worksheet 5 yang tersedia belum berisi jawaban R1–R3; Worksheet 4 adalah rencana riset; frekuensi/prevalensi masalah belum dapat disimpulkan; pengalaman kendaraan dan pembayaran perlu dibandingkan dengan responden serta aturan aktual; Worksheet 2 tidak tersedia sebagai file sumber; prototipe bukan sistem resmi Gojek.

## 15. Dokumen Eksperimen B
`UI-SPEC.md`, `DESIGN-SYS.md`, `INTERACTION.md`, `ACCEPTANCE.md`, `AGENTS.md`, `.agents/skills/goride-assist-ux/SKILL.md`, dan `CHANGELOG.md`. Dokumen pendukung memperinci PRD dan tidak boleh bertentangan. Jika ada konflik, laporkan sebelum implementasi.

## 16. Status
Eksperimen B — PRD + UX Skill + dokumentasi lengkap. Repository direncanakan: `goride-assist-experiment-b`. Dokumen ini draf untuk ditinjau. Source code dan deployment belum dibuat/diverifikasi.
