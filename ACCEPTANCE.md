# Acceptance Criteria & Test Scenarios — GoRide Assist

## 1. Aturan
Uji perilaku, bukan tampilan saja. Gunakan data simulasi. Catat Pass/Fail/Blocked/Not Run. Jangan menyatakan Pass sebelum dijalankan. Test tidak membuktikan integrasi Gojek.

## 2. Kriteria Penerimaan
- **UX-01:** model/jenis, warna, nomor contoh terlihat; data kosong tidak direka; label simulasi ada.
- **UX-02:** nama pengemudi dan detail kendaraan mudah ditemukan.
- **UX-03:** Cocok/Tidak cocok berfungsi; status terlihat; Tidak cocok memberi arahan aman; bukan verifikasi otomatis.
- **UX-04:** lokasi jemput dapat disimpan; kosong ditolak; petunjuk opsional tampil pada ringkasan.
- **UX-05:** metode tunai/digital simulasi/kombinasi dapat dipilih dan ditinjau.
- **UX-06:** nominal tunai/digital dihitung; negatif/non-numerik ditolak; kurang/lebih tidak dapat dikonfirmasi; total tepat dapat dikonfirmasi sebagai simulasi.
- **UX-07:** total biaya, nominal tiap metode, total alokasi, sisa, dan format Rupiah jelas.
- **UX-08:** status awal terlihat; berubah hanya setelah konfirmasi valid; tidak mengklaim transaksi nyata.
- **UX-09:** jemput, tujuan, pengemudi, kendaraan, biaya, status tersedia pada ringkasan.
- **UX-10:** input tidak hilang saat berpindah tahap; feedback jelas; alur tidak membingungkan.

## 3. Test Case
| ID | Skenario | Hasil yang diharapkan | Status awal |
|---|---|---|---|
| TC-01 | Membuka detail pengemudi | Nama tampilan simulasi terlihat | Not Run |
| TC-02 | Membuka detail kendaraan | Model, warna, nomor contoh terlihat | Not Run |
| TC-03 | Memilih Cocok | Status cocok oleh pengguna tampil | Not Run |
| TC-04 | Memilih Tidak cocok | Peringatan dan arahan aman tampil | Not Run |
| TC-05 | Simpan lokasi kosong | Validasi wajib isi tampil | Not Run |
| TC-06 | Isi lokasi dan petunjuk | Ringkasan sesuai input | Not Run |
| TC-07 | Pilih tunai | Metode tunai tercantum | Not Run |
| TC-08 | Pilih digital simulasi | Label digital simulasi tercantum | Not Run |
| TC-09 | Alokasi kombinasi tepat | Konfirmasi simulasi diizinkan | Not Run |
| TC-10 | Alokasi kurang | Konfirmasi ditolak; kekurangan tampil | Not Run |
| TC-11 | Alokasi lebih | Konfirmasi ditolak; kelebihan tampil | Not Run |
| TC-12 | Nominal negatif/teks | Input ditolak | Not Run |
| TC-13 | Konfirmasi valid | Status “Simulasi selesai” | Not Run |
| TC-14 | Refresh halaman | Persistensi sesuai keputusan implementasi | Not Run |
| TC-15 | Viewport mobile | Tidak overflow; kontrol berfungsi | Not Run |
| TC-16 | Navigasi keyboard | Fokus logis; kontrol utama dapat dioperasikan | Not Run |

## 4. Hasil Eksekusi
| ID | Status | Bukti/catatan | Defect |
|---|---|---|---|
| TC-01–TC-16 | Not Run | Isi setelah pengujian aktual | |

## 5. Definition of Done
Semua Must Have diimplementasikan dan diuji; kasus pembayaran kritis lulus; tidak ada blocker yang diketahui; responsif; label simulasi jelas; dokumentasi/changelog diperbarui; source code dapat dijalankan; deployment diverifikasi melalui URL publik.
