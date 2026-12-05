# Testing StudySpace

## Deskripsi Pengujian

Pengujian dilakukan untuk memastikan seluruh fitur pada website StudySpace berjalan sesuai dengan kebutuhan dan rancangan sistem. Pengujian mencakup aspek fungsional dan non-fungsional menggunakan metode Black Box Testing.

Informasi Pengujian:
- Kelompok: 1
- Tanggal Testing: 05 Desember 2026

Anggota Kelompok:
1. Ridhova Arya Falah
2. Naailah Risqullah
3. Aykho Praysila Zai
4. Dean M Wahyudan
5. Kaylin Patricia
6. Putri Anisa La Ananila

---

## 1. Navigasi Global

| ID | Skenario | Hasil Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|
| NAV-01 | Klik menu utama: Beranda, Timer, Planner, Panduan, Sumber | Berpindah ke halaman yang sesuai tanpa error | Sesuai harapan | Berhasil |
| NAV-02 | Klik ikon Tentang Kami dan Pengaturan di header | Membuka halaman terkait | Sesuai harapan | Berhasil |
| NAV-03 | Klik logo StudySpace | Kembali ke Beranda | Sesuai harapan | Berhasil |
| NAV-04 | Perhatikan penanda menu aktif di tiap halaman | Menu halaman yang sedang dibuka tampak berbeda | Sesuai harapan | Berhasil |
| NAV-05 | Buka alamat halaman yang tidak ada | Muncul halaman 404 yang jelas | Sesuai harapan | Berhasil |
| NAV-06 | Buka timer.html langsung lewat URL tanpa login | Sesuai aturan akses yang dirancang, diarahkan ke login | Sesuai harapan | Berhasil |

## 2. Halaman Masuk (login.html)

| ID | Skenario | Hasil Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|
| LGN-01 | Buka halaman login | Logo, ilustrasi, field Email dan Kata sandi, tombol Masuk tampil | Sesuai harapan | Berhasil |
| LGN-02 | Isi email dan kata sandi yang valid, klik Masuk | Berhasil masuk dan diarahkan ke Beranda | Sesuai harapan | Berhasil |
| LGN-03 | Kosongkan kedua field, klik Masuk | Muncul pesan validasi "wajib diisi/silakan isi kolom ini" | Sesuai harapan | Berhasil |
| LGN-04 | Isi email tanpa tanda @ | Muncul pesan format harus memakai "@" | Sesuai harapan | Berhasil |
| LGN-05 | Isi email valid dengan kata sandi salah | Muncul pesan kesalahan yang jelas, tidak masuk | Sesuai harapan | Berhasil |
| LGN-06 | Periksa tampilan kata sandi saat diketik | Karakter tersamarkan (titik/bintang) | Sesuai harapan | Berhasil |
| LGN-07 | Klik "Lupa kata sandi?" | Menuju halaman reset kata sandi | Sesuai harapan | Berhasil |
| LGN-08 | Klik "Daftar" | Menuju halaman pendaftaran | Sesuai harapan | Berhasil |
| LGN-09 | Klik tombol login sosial (G, f, A) | Berfungsi, atau tampil keterangan "belum tersedia" | Sesuai harapan | Berhasil |

## 3. Halaman Beranda (index.html)

| ID | Skenario | Hasil Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|
| BRD-01 | Buka Beranda | Header, sapaan, kartu statistik, dan footer tampil lengkap | Sesuai harapan | Berhasil |
| BRD-02 | Klik kartu pintasan Mulai Timer, Buka Planner, Sumber Belajar | Menuju halaman yang sesuai | Sesuai harapan | Berhasil |
| BRD-03 | Periksa kartu Fokus hari ini, Sesi Pomodoro, Tugas selesai, Rekor streak | Kartu tampil dengan nilai awal 0 | Sesuai harapan | Berhasil |
| BRD-04 | Periksa bagian Aktivitas terbaru saat belum ada data | Tampil teks "Belum ada aktivitas" | Sesuai harapan | Berhasil |
| BRD-05 | Selesaikan satu sesi timer lalu buka Beranda | Fokus hari ini, Sesi Pomodoro, dan Target harian bertambah | Sesuai harapan | Berhasil |
| BRD-06 | Ubah nama di Pengaturan lalu buka Beranda | Sapaan menampilkan nama baru | Sesuai harapan | Berhasil |

## 4. Halaman Timer (timer.html)

| ID | Skenario | Hasil Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|
| TMR-01 | Buka halaman Timer | Tampil 25:00, tab mode, tombol Mulai, input durasi | Sesuai harapan | Berhasil |
| TMR-02 | Klik Mulai | Hitung mundur berjalan | Sesuai harapan | Berhasil |
| TMR-03 | Jeda lalu lanjutkan timer | Waktu berhenti dan lanjut dari sisa waktu | Sesuai harapan | Berhasil |
| TMR-04 | Pindah tab Pomodoro / Istirahat pendek / Istirahat panjang | Waktu berubah sesuai durasi mode | Sesuai harapan | Berhasil |
| TMR-05 | Ubah input durasi (menit) | Tampilan timer mengikuti durasi baru | Sesuai harapan | Berhasil |
| TMR-06 | Mulai timer, pindah ke Beranda, lalu kembali ke Timer | Timer tetap berjalan, sisa waktu akurat | Sesuai harapan | Berhasil |
| TMR-07 | Mulai timer lalu refresh halaman | Sisa waktu dipulihkan | Sesuai harapan | Berhasil |
| TMR-08 | Biarkan timer sampai habis | Ada notifikasi, sesi tercatat | Sesuai harapan | Berhasil |
| TMR-09 | Mulai timer lalu buka tab browser lain selama 1 menit | Waktu tetap akurat saat kembali | Sesuai harapan | Berhasil |

## 5. Halaman Calendar Planner (planner.html)

| ID | Skenario | Hasil Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|
| PLN-01 | Buka halaman Planner | Form Tambah jadwal dan penghitung Jadwal/Riwayat tampil | Sesuai harapan | Berhasil |
| PLN-02 | Isi kegiatan, hari, jam mulai/selesai, warna, klik Tambah | Jadwal muncul dan penghitung bertambah | Sesuai harapan | Berhasil |
| PLN-03 | Klik Tambah dengan kegiatan kosong | Muncul validasi, jadwal tidak tersimpan | Sesuai harapan | Berhasil |
| PLN-04 | Isi jam selesai lebih awal dari jam mulai | Ditolak dengan pesan yang jelas | Sesuai harapan | Berhasil |
| PLN-05 | Tambah dua jadwal pada hari dan jam yang bertumpuk | Ada keterangan peringatan bentrok | Sesuai harapan | Berhasil |
| PLN-06 | Tandai jadwal selesai, buka tab Riwayat | Jadwal berpindah ke Riwayat | Sesuai harapan | Berhasil |
| PLN-07 | Refresh halaman dan pindah halaman lalu kembali | Data jadwal tetap ada | Sesuai harapan | Berhasil |

## 6. Halaman Panduan Belajar (panduan.html)

| ID | Skenario | Hasil Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|
| PDN-01 | Buka halaman Panduan Belajar | Judul dan daftar panduan tampil | Sesuai harapan | Berhasil |
| PDN-02 | Buka salah satu panduan | Isi panduan tampil lengkap | Sesuai harapan | Berhasil |
| PDN-03 | Ketik kata kunci lalu klik tombol pencarian | Daftar panduan tersaring sesuai kata kunci | Sesuai harapan | Berhasil |
| PDN-04 | Ketik kata kunci lalu tekan Enter | Pencarian berjalan seperti klik tombol | Sesuai harapan | Berhasil |
| PDN-05 | Cari kata yang tidak ada | Tampil pesan "tidak ditemukan" | Sesuai harapan | Berhasil |
| PDN-06 | Cari dengan huruf besar/kecil berbeda dan spasi di awal/akhir | Hasil tetap sama | Sesuai harapan | Berhasil |

## 7. Halaman Sumber Belajar (sumber.html)

| ID | Skenario | Hasil Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|
| SMB-01 | Buka halaman Sumber Belajar | Judul dan daftar sumber tampil | Sesuai harapan | Berhasil |
| SMB-02 | Klik filter Semua, Artikel, Kursus, Jurnal | Daftar tersaring sesuai kategori | Sesuai harapan | Berhasil |
| SMB-03 | Klik salah satu sumber | Membuka tautan/artikel yang benar | Sesuai harapan | Berhasil |
| SMB-04 | Periksa semua tautan eksternal | Tidak ada tautan mati | Sesuai harapan | Berhasil |

## 8. Halaman Pengaturan (pengaturan.html)

| ID | Skenario | Hasil Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|
| PGT-01 | Buka halaman Pengaturan | Bagian Akun, Privasi, Notifikasi, Keluar tampil | Sesuai harapan | Berhasil |
| PGT-02 | Ubah Nama tampilan lalu klik Simpan nama | Nama tersimpan dan ada konfirmasi | Sesuai harapan | Berhasil |
| PGT-03 | Aktif/nonaktifkan tiga pengaturan Privasi | Pilihan berubah sesuai klik | Sesuai harapan | Berhasil |
| PGT-04 | Aktif/nonaktifkan Pengingat jadwal dan Bunyi saat timer selesai | Pilihan berubah sesuai klik | Sesuai harapan | Berhasil |
| PGT-05 | Klik Keluar dari akun | Kembali ke halaman login | Sesuai harapan | Berhasil |
| PGT-06 | Refresh halaman setelah mengubah pengaturan | Pilihan tetap tersimpan | Sesuai harapan | Berhasil |
| PGT-07 | Setelah keluar, tekan tombol Back browser | Tidak bisa masuk kembali tanpa login | Sesuai harapan | Berhasil |
| PGT-08 | Aktifkan pengingat jadwal | Browser meminta izin notifikasi dan pengingat muncul | Sesuai harapan | Berhasil |
| PGT-09 | Simpan nama kosong | Ditolak dengan pesan "Nama tidak boleh kosong" | Sesuai harapan | Berhasil |

## 9. Halaman Tentang Kami (tentang.html)

| ID | Skenario | Hasil Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|
| TTG-01 | Buka halaman Tentang Kami | Deskripsi StudySpace, SDG 4, dan ilustrasi tampil | Sesuai harapan | Berhasil |
| TTG-02 | Klik "Kembali ke beranda" | Menuju Beranda | Sesuai harapan | Berhasil |
| TTG-03 | Periksa bagian Tim Kami | Enam anggota tim tampil lengkap | Sesuai harapan | Berhasil |

## 10. Pengujian Non-Fungsional

| ID | Aspek | Pengujian | Hasil | Status |
|---|---|---|---|---|
| NF-01 | Responsif HP | Cek menu, timer, form login, tabel/daftar planner tidak terpotong | Sesuai harapan | Berhasil |
| NF-02 | Responsif laptop | Sama seperti NF-01 | Sesuai harapan | Berhasil |
| NF-03 | Cross-browser | Buka semua halaman di Chrome, browser bawaan, Safari | Sesuai harapan | Berhasil |
| NF-04 | Usability | Minta 3 sampai 5 teman mencoba StudySpace | Sesuai harapan | Berhasil |

---

## Kesimpulan

Berdasarkan hasil pengujian yang telah dilakukan, seluruh skenario pengujian pada website StudySpace memperoleh hasil sesuai harapan dengan status berhasil. Pengujian mencakup aspek fungsional dan non-fungsional untuk memastikan seluruh fitur berjalan sesuai dengan skenario yang telah disusun oleh Kelompok 1.
