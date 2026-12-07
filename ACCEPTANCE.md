# Acceptance Criteria & Test Scenarios — GoRide Assist

## 1. Aturan
Uji perilaku, bukan tampilan saja. Gunakan data simulasi dengan fixture biaya `Rp18.000` (`18000`) dan lokasi penjemputan awal kosong (`""`). Pengujian mencakup uji unit (**Vitest**) untuk logika domain/validasi dan uji browser (**Playwright**) untuk alur 6 halaman, persistensi `LocalStorage`, responsivitas, dan aksesibilitas keyboard. Catat Pass/Fail/Blocked/Not Run. Jangan menyatakan Pass sebelum dijalankan. Test tidak membuktikan integrasi Gojek.

## 2. Kriteria Penerimaan
- **UX-01:** model/jenis, warna, nomor contoh terlihat pada halaman Pengemudi & Kendaraan; data kosong tidak direka; label simulasi ada.
- **UX-02:** nama tampilan fiktif pengemudi, ID simulasi, dan detail kendaraan mudah ditemukan.
- **UX-03:** `Cocok`/`Tidak cocok` berfungsi; status terlihat; `Tidak cocok` menampilkan peringatan keselamatan, memungkinkan pengguna kembali memeriksa kendaraan, dan **memblokir** penandaan simulasi selesai; bukan verifikasi otomatis.
- **UX-04:** lokasi jemput awal kosong sehingga kosong ditolak; lokasi terisi dapat disimpan; petunjuk opsional tampil pada ringkasan.
- **UX-05:** metode `Tunai` (otomatis mengisi `Rp18.000`), `Digital simulasi` (otomatis mengisi `Rp18.000`), dan `Kombinasi` dapat dipilih; berpindah metode mereset nominal metode yang tidak digunakan menjadi `0`.
- **UX-06:** pada `Kombinasi`, nominal tunai dan digital simulasi boleh diketik kurang/lebih dari total biaya untuk melihat selisih langsung; negatif/non-numerik ditolak; kedua nominal wajib `> 0`; kurang/lebih tidak dapat dikonfirmasi; total tepat `Rp18.000` dapat dikonfirmasi sebagai simulasi.
- **UX-07:** total biaya (`Rp18.000`), nominal tiap metode, total alokasi, selisih/sisa, dan format integer Rupiah jelas.
- **UX-08:** status awal terlihat; berubah ke “Simulasi selesai” hanya setelah konfirmasi valid (kendaraan `Cocok`, lokasi terisi, total pembayaran tepat); tidak mengklaim transaksi nyata.
- **UX-09:** jemput, petunjuk lokasi, tujuan fiktif, pengemudi, kendaraan, status kecocokan, biaya, dan status tersedia konsisten pada Informasi Perjalanan dan Ringkasan Akhir.
- **UX-10:** 6 halaman utama mendukung 8 aktivitas interaksi; input tidak hilang saat berpindah halaman dan refresh (`LocalStorage`); feedback jelas; tersedia aksi ulangi/reset simulasi.

## 3. Test Case
| ID | Skenario | Hasil yang diharapkan | Status awal |
|---|---|---|---|
| TC-01 | Membuka detail pengemudi | Nama tampilan fiktif dan label simulasi terlihat | Not Run |
| TC-02 | Membuka detail kendaraan | Model, warna, nomor contoh terlihat | Not Run |
| TC-03 | Memilih Cocok | Status cocok oleh pengguna tampil | Not Run |
| TC-04 | Memilih Tidak cocok | Peringatan keselamatan dan arahan aman tampil; kembali cek kendaraan tersedia; penyelesaian simulasi diblokir | Not Run |
| TC-05 | Simpan lokasi kosong (nilai awal kosong) | Validasi wajib isi tampil | Not Run |
| TC-06 | Isi lokasi dan petunjuk | Ringkasan sesuai input | Not Run |
| TC-07 | Pilih tunai | Metode tunai tercantum dan otomatis mengisi total biaya (`Rp18.000`); digital = `0` | Not Run |
| TC-08 | Pilih digital simulasi | Label digital simulasi tercantum dan otomatis mengisi total biaya (`Rp18.000`); tunai = `0` | Not Run |
| TC-09 | Alokasi kombinasi tepat (keduanya `> 0`, jumlah `Rp18.000`) | Konfirmasi simulasi diizinkan | Not Run |
| TC-10 | Alokasi kurang (atau salah satu field kombinasi `0`) | Konfirmasi ditolak; kekurangan/koreksi tampil langsung | Not Run |
| TC-11 | Alokasi lebih | Konfirmasi ditolak; kelebihan tampil langsung | Not Run |
| TC-12 | Nominal negatif/teks | Input ditolak | Not Run |
| TC-13 | Konfirmasi valid (kendaraan `Cocok`, lokasi terisi, alokasi tepat) | Status “Simulasi selesai” | Not Run |
| TC-14 | Refresh halaman | Persistensi `LocalStorage` menjaga input/status simulasi sesuai implementasi | Not Run |
| TC-15 | Viewport mobile | Tidak overflow; kontrol ramah sentuhan berfungsi | Not Run |
| TC-16 | Navigasi keyboard | Fokus logis & terlihat; kontrol utama dan ARIA live feedback berfungsi | Not Run |

## 4. Hasil Eksekusi

Pengujian dilakukan menggunakan Vitest untuk unit test dan Playwright untuk pengujian end-to-end pada browser.

### Ringkasan Hasil

| Jenis Pengujian | Hasil | Keterangan |
|---|---|---|
| Unit Test Tahap 2 | Pass | 10 dari 10 test berhasil |
| Unit Test Tahap 3 | Pass | 17 dari 17 test berhasil |
| Total Unit Test | Pass | 27 dari 27 test berhasil |
| End-to-End Playwright | Pass | 2 dari 2 test berhasil |
| Production Build | Pass | `npm run build` berhasil |

### Hasil Test Case

| ID | Status | Bukti/catatan | Defect |
|---|---|---|---|
| TC-01 | Not Run | Belum ada assertion khusus untuk nama pengemudi dan label simulasi pada halaman Pengemudi & Kendaraan | - |
| TC-02 | Not Run | Belum ada assertion khusus untuk model, warna, dan nomor kendaraan pada halaman Pengemudi & Kendaraan | - |
| TC-03 | Not Run | Pemilihan status Cocok dilakukan dalam E2E, tetapi tampilan statusnya belum diperiksa secara langsung | - |
| TC-04 | Pass | Playwright menguji status Tidak cocok, peringatan keselamatan, dan pemblokiran konfirmasi simulasi | - |
| TC-05 | Pass | Playwright menguji lokasi awal kosong dan validasi wajib diisi | - |
| TC-06 | Not Run | Penyimpanan lokasi dan petunjuk diuji pada unit test, tetapi hasil lengkap pada Ringkasan Akhir belum diverifikasi | - |
| TC-07 | Pass | Unit test dan Playwright menguji metode Tunai dengan nominal otomatis Rp18.000 | - |
| TC-08 | Pass | Unit test dan Playwright menguji metode Digital simulasi dengan nominal otomatis Rp18.000 | - |
| TC-09 | Pass | Unit test dan Playwright menguji alokasi kombinasi tepat Rp10.000 + Rp8.000 | - |
| TC-10 | Pass | Pengujian membuktikan alokasi kurang dan nominal salah satu metode Rp0 memblokir konfirmasi | - |
| TC-11 | Pass | Pengujian membuktikan kelebihan alokasi pembayaran memblokir konfirmasi | - |
| TC-12 | Pass | Unit test dan Playwright menguji penolakan nominal negatif dan input nonnumerik | - |
| TC-13 | Pass | Konfirmasi berhasil setelah kendaraan cocok, lokasi valid, dan pembayaran tepat Rp18.000 | - |
| TC-14 | Pass | Unit test dan Playwright menguji persistensi state setelah refresh | - |
| TC-15 | Not Run | Pengujian viewport 375 × 812 dilakukan pada Beranda dan Pengemudi & Kendaraan, belum seluruh halaman | - |
| TC-16 | Not Run | Navigasi keyboard dengan Enter diuji, tetapi pengujian fokus seluruh kontrol dan ARIA live feedback belum lengkap | - |

### Kesimpulan Pengujian

Berdasarkan pengujian yang telah dijalankan, fitur utama pembayaran simulasi, validasi lokasi, pencocokan kendaraan, konfirmasi penyelesaian, persistensi data, dan reset telah memperoleh bukti pengujian.

Beberapa test case masih berstatus Not Run karena belum memiliki pemeriksaan langsung yang sesuai dengan skenario penerimaannya. Pengujian lanjutan diperlukan sebelum seluruh kriteria penerimaan dapat dinyatakan terpenuhi.

## 5. Definition of Done
Semua Must Have diimplementasikan dan diuji; kasus pembayaran kritis dan pemblokiran `Tidak cocok` lulus; tidak ada blocker yang diketahui; responsif; aksesibilitas keyboard & ARIA live feedback terverifikasi; label simulasi jelas; uji Vitest dan Playwright lulus; dokumentasi/changelog diperbarui; source code dapat dijalankan dengan Vite; deployment Vercel diverifikasi melalui URL publik.
