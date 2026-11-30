# Design Guidelines — GoRide Assist

- Ikuti `DESIGN-SYS.md` (termasuk breakpoint mobile `< 768 px`, desktop `≥ 768 px`, dan token status/fokus).
- Gunakan mobile-first layout pada 6 halaman utama yang mendukung 8 aktivitas interaksi.
- Sediakan satu CTA utama per konteks halaman.
- Kelompokkan informasi pengemudi, kendaraan, perjalanan, dan pembayaran dalam kartu terpisah yang mudah dipindai.
- Gunakan Bahasa Indonesia yang sederhana dan konsisten.
- Labeli seluruh data (termasuk fixture biaya `Rp18.000` dan data fiktif) sebagai simulasi.
- Biarkan lokasi penjemputan awal kosong agar pengguna mengisinya secara sadar dan validasi wajib isi dapat diuji.
- Rancang seluruh state komponen mengacu pada `references/component-states.md`.
- Jangan gunakan logo/aset resmi Gojek tanpa izin.
- Jangan tampilkan peta/pelacakan yang dapat disalahartikan sebagai real-time.
- Status error/warning harus memiliki teks (bukan warna saja) dan terhubung ke live region bila dinamis.
