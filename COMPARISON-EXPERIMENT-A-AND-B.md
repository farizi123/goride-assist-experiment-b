# Perbandingan Eksperimen A (PRD Only) dan Eksperimen B (PRD + UX Skill)

## 1. Tujuan
Dokumen ini menjelaskan perbedaan pendekatan pengembangan dua prototipe GoRide Assist. Perbandingan ini bersifat deskriptif berdasarkan artefak proyek dan dokumentasi yang tersedia, bukan klaim bahwa salah satu pendekatan terbukti lebih unggul melalui eksperimen terkontrol.

## 2. Ringkasan Pendekatan

| Aspek | Eksperimen A — PRD Only | Eksperimen B — PRD + UX Skill |
|---|---|---|
| Dasar instruksi | PRD pada `README.md` sebagai spesifikasi utama | PRD ditambah `AGENTS.md`, spesifikasi UI/interaksi/desain, dan UX Skill |
| Implementasi | PHP Native, MySQL, HTML, CSS, JavaScript | HTML, CSS, JavaScript modular, Vite, LocalStorage |
| Penyimpanan | Database MySQL lokal pada pengembangan | LocalStorage pada prototipe browser |
| Dokumentasi turunan | PRD, changelog, dan dokumentasi implementasi | PRD, UI spec, design system, interaction spec, acceptance criteria, UX spec, source mapping, dan UX Skill |
| Pengujian teknis | Pemeriksaan PHP dan verifikasi alur/database lokal yang telah dilakukan | Vitest untuk unit test dan Playwright untuk browser test |
| Deployment | Perlu hosting PHP/MySQL publik agar dapat diakses sebagai website | Deployment Vercel telah dicatat pada changelog dan URL publik tersedia |
| Batas simulasi | Tidak terhubung ke layanan resmi Gojek dan tidak memproses transaksi nyata | Tidak terhubung ke layanan resmi Gojek dan tidak memproses transaksi nyata |

## 3. Perbedaan Alur Kerja
**Eksperimen A:** PRD menjadi acuan utama bagi implementasi. Detail desain dan teknis diturunkan selama proses pengembangan berdasarkan kebutuhan yang tercantum dalam PRD. Implementasi menggunakan PHP Native dan MySQL sehingga alur data dapat disimpan pada basis data relasional.

**Eksperimen B:** PRD tetap menjadi sumber kebutuhan utama, tetapi dilengkapi instruksi agent, UX Skill, prinsip UX, spesifikasi antarmuka, sistem desain, spesifikasi interaksi, serta kriteria penerimaan. Dokumen-dokumen tersebut membantu membuat aturan desain, perilaku, validasi, dan evaluasi lebih eksplisit sebelum maupun selama implementasi. Implementasi menggunakan JavaScript modular, Vite, dan LocalStorage.

## 4. Perbedaan Artefak dan Ketertelusuran
Eksperimen A memiliki dokumen PRD dan dokumentasi implementasi yang menjelaskan fitur yang dibangun. Eksperimen B memiliki lapisan dokumentasi lebih terperinci: kebutuhan UX pada PRD dipetakan ke spesifikasi UI, desain, interaksi, acceptance criteria, dan UX Skill. Dengan demikian, hubungan antara kebutuhan, perilaku antarmuka, dan skenario pengujian pada Eksperimen B terdokumentasi lebih eksplisit.

Pernyataan tersebut membandingkan kelengkapan artefak yang tersedia; bukan hasil pengukuran kualitas kode atau kepuasan pengguna.

## 5. Hal yang Sama
- Keduanya merupakan prototipe akademik GoRide Assist.
- Keduanya menggunakan data pengemudi, kendaraan, perjalanan, dan biaya simulasi.
- Keduanya tidak mengakses API, GPS, data pengemudi, atau transaksi resmi Gojek.
- Keduanya mengangkat kebutuhan identifikasi kendaraan, kepastian titik jemput, dan kejelasan pembayaran.
- Keduanya perlu dievaluasi berdasarkan perilaku aplikasi dan bukti pengujian yang benar-benar dilakukan.

## 6. Kekuatan dan Batas Pendekatan

### Eksperimen A — PRD Only
**Karakteristik:** pendekatan dokumentasi lebih ringkas dengan PRD sebagai panduan utama. Stack PHP/MySQL menyediakan penyimpanan relasional untuk data simulasi.

**Batas:** keputusan detail UX dan interaksi tidak seluruhnya dipisahkan ke dokumen spesifikasi khusus. Perubahan implementasi perlu diperiksa kembali terhadap PRD agar konsisten.

### Eksperimen B — PRD + UX Skill
**Karakteristik:** pedoman UX dan dokumen turunan memberi arahan lebih eksplisit untuk desain, state, feedback, aksesibilitas, dan acceptance. Pengujian unit serta browser juga dicatat dalam changelog.

**Batas:** jumlah dokumen lebih banyak sehingga perlu pemeliharaan konsistensi. UX Skill tidak menggantikan validasi manusia; hasil usability testing tetap memerlukan peserta dan bukti aktual. LocalStorage juga berbeda dari penyimpanan server/database.

## 7. Kesimpulan
Perbedaan utama kedua eksperimen terletak pada tingkat perincian proses dan dokumentasi. Eksperimen A menerapkan pendekatan PRD Only dengan implementasi PHP Native dan MySQL. Eksperimen B menerapkan PRD yang diperkuat UX Skill dan spesifikasi UX yang lebih terstruktur, dengan implementasi berbasis Vite dan LocalStorage.

Dokumen ini belum menyimpulkan bahwa Eksperimen B menghasilkan usability yang lebih tinggi. Kesimpulan tentang kemudahan penggunaan atau efektivitas harus didasarkan pada pengujian UX dengan peserta, menggunakan tugas dan instrumen yang sama atau sebanding, kemudian dianalisis berdasarkan data nyata.
