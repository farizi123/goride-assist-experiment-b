# PERBANDINGAN EKSPERIMEN A (PRD ONLY) DAN EKSPERIMEN B (PRD + UX SKILL)

## 1. Pendahuluan

Pengembangan GoRide Assist dilakukan melalui dua pendekatan berbeda, yaitu Eksperimen A menggunakan Product Requirements Document (PRD) saja dan Eksperimen B menggunakan PRD yang dilengkapi UX Skill.

Kedua eksperimen memiliki tujuan produk yang sama, yaitu mengembangkan prototipe web yang membantu pengguna memahami informasi pengemudi dan kendaraan, menentukan titik penjemputan, memahami informasi perjalanan, serta melakukan simulasi pembagian pembayaran.

Perbandingan ini dilakukan untuk mengetahui perbedaan proses pengembangan, dokumentasi, implementasi, spesifikasi pengalaman pengguna, dan pengujian teknis antara kedua pendekatan.

Perbandingan pada dokumen ini didasarkan pada artefak dan implementasi proyek yang tersedia. Penilaian mengenai keunggulan usability atau kepuasan pengguna belum ditetapkan karena masih memerlukan pengujian langsung kepada pengguna.

## 2. Identitas Kedua Eksperimen

| Aspek | Eksperimen A — PRD Only | Eksperimen B — PRD + UX Skill |
|---|---|---|
| Nama proyek | GoRide Assist | GoRide Assist |
| Pendekatan | PRD Only | PRD + UX Skill |
| Tujuan | Mengembangkan prototipe berdasarkan kebutuhan dalam PRD | Mengembangkan prototipe berdasarkan PRD dengan panduan UX yang lebih terstruktur |
| Repository | goride-assist | goride-assist-experiment-b |
| Teknologi utama | PHP Native, MySQL, HTML, CSS, JavaScript | HTML, CSS, JavaScript ES Modules, Vite |
| Penyimpanan data | Database MySQL | LocalStorage browser |
| Jenis aplikasi | Prototipe web akademik | Prototipe web akademik |

## 3. Perbandingan Proses Pengembangan

### 3.1 Eksperimen A — PRD Only

Pada Eksperimen A, PRD menjadi dokumen utama yang digunakan sebagai dasar pengembangan aplikasi. Kebutuhan pengguna, ruang lingkup, fitur, dan kriteria penerimaan dijelaskan dalam README.md.

Pengembang menggunakan PRD sebagai acuan untuk menerjemahkan kebutuhan menjadi fitur aplikasi. Detail implementasi, desain antarmuka, validasi, dan perilaku interaksi dikembangkan selama proses pengerjaan berdasarkan kebutuhan yang telah ditetapkan.

Pendekatan ini memiliki dokumentasi yang lebih ringkas karena tidak menggunakan kumpulan spesifikasi UX terpisah seperti pada Eksperimen B.

### 3.2 Eksperimen B — PRD + UX Skill

Pada Eksperimen B, PRD tetap menjadi dasar utama pengembangan, tetapi dilengkapi dengan UX Skill dan sejumlah dokumen pendukung.

Dokumen tersebut meliputi:

- AGENTS.md sebagai instruksi dan pedoman kerja agent.
- ACCEPTANCE-CRITERIA.md sebagai kriteria penerimaan fitur.
- DESIGN-SYSTEM.md sebagai pedoman desain antarmuka.
- INTERACTION-SPEC.md sebagai spesifikasi perilaku dan interaksi.
- UX-SPEC.md sebagai pedoman pengalaman pengguna.
- CHANGELOG.md sebagai catatan perkembangan proyek.

UX Skill membantu mengarahkan proses implementasi agar kebutuhan pengguna diterjemahkan secara lebih eksplisit menjadi aturan tampilan, navigasi, validasi, feedback, aksesibilitas, dan perilaku aplikasi.

Dengan demikian, pendekatan ini memiliki lapisan dokumentasi yang lebih terstruktur dibandingkan Eksperimen A.

## 4. Perbandingan Dokumentasi dan Spesifikasi

| Aspek | Eksperimen A — PRD Only | Eksperimen B — PRD + UX Skill |
|---|---|---|
| Dokumen kebutuhan | README.md | README.md |
| Riwayat perubahan | CHANGELOG.md | CHANGELOG.md |
| Instruksi agent | Tidak menggunakan AGENTS.md sebagai dokumen utama | Menggunakan AGENTS.md |
| Kriteria penerimaan | Dicantumkan dalam PRD | Dipisahkan dalam ACCEPTANCE-CRITERIA.md |
| Sistem desain | Detail desain mengikuti proses implementasi | Memiliki DESIGN-SYSTEM.md |
| Spesifikasi interaksi | Mengacu pada kebutuhan dan implementasi PRD | Memiliki INTERACTION-SPEC.md |
| Spesifikasi UX | Kebutuhan UX terdapat dalam PRD | Memiliki UX-SPEC.md dan UX Skill |
| Ketertelusuran kebutuhan | Melalui PRD dan fitur yang dikembangkan | Melalui PRD, UX Spec, Design System, Interaction Spec, dan Acceptance Criteria |

Berdasarkan tabel tersebut, perbedaan utama terlihat pada tingkat perincian dokumentasi. Eksperimen B memiliki dokumen pendukung yang secara khusus menjelaskan bagaimana kebutuhan diterjemahkan menjadi desain dan perilaku antarmuka.

## 5. Perbandingan Implementasi Fitur

Kedua eksperimen mengembangkan fungsi utama GoRide Assist yang meliputi informasi pengemudi dan kendaraan, pencocokan kendaraan, titik penjemputan, informasi perjalanan, pembayaran, serta ringkasan akhir.

| Fitur | Eksperimen A — PRD Only | Eksperimen B — PRD + UX Skill |
|---|---|---|
| Informasi pengemudi | Data simulasi ditampilkan melalui aplikasi | Data simulasi ditampilkan dengan struktur informasi yang ditentukan dalam spesifikasi UX |
| Informasi kendaraan | Detail kendaraan dan nomor polisi contoh | Detail kendaraan dan nomor polisi contoh |
| Pencocokan kendaraan | Pengguna memilih hasil pemeriksaan | Pilihan Cocok/Tidak cocok dengan aturan keselamatan dan pemblokiran alur jika tidak cocok |
| Titik penjemputan | Form lokasi dan petunjuk penjemputan | Lokasi wajib, petunjuk opsional, dan validasi input |
| Informasi perjalanan | Rincian perjalanan simulasi | Informasi perjalanan disajikan dalam tahapan alur aplikasi |
| Pembayaran | Simulasi tunai, digital, dan kombinasi | Simulasi tunai, digital, dan kombinasi dengan validasi nominal |
| Validasi pembayaran | Total alokasi harus sesuai biaya | Total alokasi harus sama dengan biaya sebelum konfirmasi |
| Ringkasan | Ringkasan perjalanan dan pembayaran | Ringkasan akhir dengan pemeriksaan persyaratan sebelum konfirmasi |
| Penyimpanan | MySQL | LocalStorage |
| Pemulihan state | Mengikuti implementasi berbasis server/database | State dipertahankan melalui LocalStorage |

Catatan: Tabel ini membandingkan pendekatan dan perilaku yang didokumentasikan. Kesamaan nama fitur tidak berarti seluruh detail implementasinya identik.

## 6. Perbandingan Teknologi dan Arsitektur

| Aspek | Eksperimen A | Eksperimen B |
|---|---|---|
| Backend | PHP Native | Tidak menggunakan backend PHP |
| Database | MySQL | Tidak menggunakan database server |
| Frontend | HTML, CSS, JavaScript | HTML, CSS, JavaScript ES Modules |
| Build tool | Tidak menggunakan Vite | Vite |
| Penyimpanan state | Database MySQL melalui aplikasi PHP | LocalStorage browser |
| Pengembangan lokal | Laragon | Node.js dan Vite |
| Pengujian otomatis | Pemeriksaan sintaks PHP dan verifikasi aplikasi lokal | Vitest dan Playwright |
| Deployment | Memerlukan hosting yang mendukung PHP dan MySQL | Vercel |

Perbedaan teknologi ini merupakan bagian dari implementasi kedua eksperimen. Oleh karena itu, perbandingan tidak hanya menunjukkan pengaruh dokumentasi, tetapi juga memperlihatkan perbedaan arsitektur dan mekanisme penyimpanan yang digunakan.

## 7. Perbandingan Pengujian

### 7.1 Eksperimen A

Pengujian implementasi Eksperimen A meliputi pemeriksaan sintaks PHP dan pemeriksaan alur aplikasi serta database MySQL pada lingkungan pengembangan lokal.

Pemeriksaan sintaks PHP telah dicatat berhasil pada CHANGELOG.md. Verifikasi koneksi MySQL dan alur aplikasi setelah perubahan terakhir tetap perlu diperiksa kembali sebelum hasil pengujian akhir dinyatakan selesai.

### 7.2 Eksperimen B

Eksperimen B menggunakan dua pendekatan pengujian otomatis:

1. Unit Testing menggunakan Vitest.
2. End-to-End Testing menggunakan Playwright.

Hasil pengujian yang telah dijalankan:

| Jenis Pengujian | Hasil |
|---|---|
| Vitest Unit Test | 27 dari 27 pengujian berhasil |
| Playwright E2E | 2 dari 2 pengujian berhasil |
| Vite Production Build | Berhasil |

Pengujian Playwright mencakup alur aplikasi, validasi, pembayaran, konfirmasi, refresh, reset, responsivitas smartphone, dan navigasi keyboard.

Hasil tersebut menunjukkan bahwa pengujian otomatis pada Eksperimen B telah dijalankan dan berhasil. Hasil ini tidak secara langsung membuktikan bahwa usability Eksperimen B lebih tinggi daripada Eksperimen A.

## 8. Persamaan Kedua Eksperimen

Walaupun menggunakan pendekatan dan teknologi berbeda, kedua eksperimen memiliki beberapa persamaan:

1. Memiliki tujuan produk yang sama, yaitu prototipe GoRide Assist.
2. Menggunakan kebutuhan pengguna dan fitur utama yang berkaitan dengan identifikasi kendaraan, titik penjemputan, informasi perjalanan, serta pembayaran.
3. Menggunakan data pengemudi, kendaraan, perjalanan, dan pembayaran simulasi.
4. Memiliki fitur pencocokan kendaraan.
5. Memiliki fitur pengisian titik penjemputan.
6. Memiliki simulasi pembayaran tunai, digital, dan kombinasi.
7. Tidak terhubung dengan API resmi Gojek.
8. Tidak melakukan transaksi uang sungguhan.
9. Tidak menggunakan pelacakan GPS atau pencarian pengemudi secara real-time.

## 9. Kelebihan dan Keterbatasan Pendekatan

### 9.1 Eksperimen A — PRD Only

**Karakteristik dan kelebihan:**

- Dokumentasi lebih ringkas.
- PRD menjadi acuan utama pengembangan.
- Implementasi PHP Native dan MySQL menyediakan penyimpanan data melalui database relasional.
- Cocok untuk menunjukkan penerjemahan kebutuhan PRD menjadi implementasi aplikasi.

**Keterbatasan:**

- Detail desain, interaksi, dan aturan UX tidak seluruhnya dipisahkan ke dalam dokumen spesifikasi khusus.
- Ketertelusuran antara kebutuhan UX dan detail implementasi lebih bergantung pada PRD dan pemeriksaan langsung terhadap kode.
- Memerlukan lingkungan hosting yang mendukung PHP dan MySQL untuk deployment publik.

### 9.2 Eksperimen B — PRD + UX Skill

**Karakteristik dan kelebihan:**

- Memiliki dokumentasi UX yang lebih terstruktur.
- Aturan desain dan interaksi dijelaskan secara lebih eksplisit.
- Kriteria penerimaan dapat digunakan sebagai acuan pengujian fitur.
- Pengujian otomatis menggunakan Vitest dan Playwright telah dijalankan.
- Deployment menggunakan Vercel.

**Keterbatasan:**

- Jumlah dokumentasi lebih banyak sehingga konsistensi antar dokumen perlu dijaga.
- UX Skill tidak menggantikan pengujian langsung dengan pengguna.
- LocalStorage memiliki karakteristik penyimpanan yang berbeda dari database server MySQL.
- Hasil pengujian otomatis belum dapat digunakan sebagai satu-satunya dasar untuk menyimpulkan kepuasan atau kemudahan penggunaan.

## 10. Perbandingan Hasil UX

Perbandingan hasil UX merupakan bagian evaluasi yang perlu dilakukan untuk mengetahui bagaimana pengguna mengalami kedua prototipe secara langsung.

Aspek yang akan dibandingkan meliputi:

1. Kemudahan penggunaan.
2. Kejelasan navigasi.
3. Kejelasan informasi.
4. Kemudahan memahami alur perjalanan.
5. Kemudahan melakukan simulasi pembayaran.
6. Keberhasilan penyelesaian tugas.
7. Waktu penyelesaian tugas.
8. Kesalahan yang dilakukan pengguna.
9. Tingkat kepuasan pengguna.

Pengujian dilakukan dengan menggunakan skenario tugas yang sama atau setara pada kedua eksperimen. Jika menggunakan kuesioner, pertanyaan dan skala penilaian harus konsisten.

**Status evaluasi:** Hasil perbandingan UX berdasarkan responden belum tersedia pada saat dokumen ini disusun. Nilai, komentar, dan kesimpulan pengguna akan ditambahkan setelah pengujian dilaksanakan dan data aktual diperoleh.

## 11. Kesimpulan

Berdasarkan dokumentasi dan implementasi yang tersedia, perbedaan utama Eksperimen A dan Eksperimen B terletak pada pendekatan pengembangan dan tingkat perincian dokumentasinya.

Eksperimen A menerapkan pendekatan PRD Only, yaitu menggunakan PRD sebagai acuan utama dalam proses pengembangan dengan implementasi PHP Native dan MySQL.

Eksperimen B menerapkan pendekatan PRD + UX Skill, yaitu menggunakan PRD yang dilengkapi pedoman UX, instruksi agent, sistem desain, spesifikasi interaksi, spesifikasi UX, dan kriteria penerimaan. Implementasinya menggunakan JavaScript modular, Vite, dan LocalStorage.

Eksperimen B memiliki dokumentasi kebutuhan UX dan aturan interaksi yang lebih eksplisit, sedangkan Eksperimen A memiliki implementasi berbasis PHP dan database MySQL.

Namun, perbedaan kelengkapan dokumentasi dan teknologi belum cukup untuk menyatakan bahwa salah satu eksperimen menghasilkan pengalaman pengguna yang lebih baik. Kesimpulan mengenai usability, kemudahan penggunaan, dan kepuasan pengguna harus ditentukan melalui pengujian UX secara langsung dengan skenario dan instrumen yang sebanding.

Dengan demikian, kedua eksperimen dapat dibandingkan dari sisi proses pengembangan, dokumentasi, implementasi, dan hasil pengujian pengguna untuk memahami perbedaan pendekatan PRD Only dengan PRD + UX Skill.