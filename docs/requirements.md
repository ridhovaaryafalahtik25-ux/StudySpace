# Requirement Analysis - Study Space

## 1. Gambaran Umum
StudySpace adalah website berbasis front-end untuk membantu pelajar dan mahasiswa mengakses panduan belajar, membaca artikel, sumber belajar, mengatur jadwal, dan mengelola waktu fokus.

## 2. Target Pengguna
- Pelajar SMP/SMA/Sederajat.
- Mahasiswa/i.
- Pengguna yang ingin mengatur jadwal dan waktu belajar.

## 3. Struktur Halaman
1. Sign In: menampilkan branding panel dan form pendaftaran akun.
2. Login: menyediakan form masuk simulasi pada sisi front-end (prototype), belum terhubung dengan autentikasi.
3. Beranda: menampilkan profile pengguna, streak, chart pembelajaran, persentase waktu belajar, dan aktivitas terbaru.
4. Panduan Belajar: menampilkan kartu-kartu panduan belajar dan halaman detail untuk setiap kartu panduan.
5. Tips Belajar: menampilkan teks langkah-langkah belajar.
6. Sumber Belajar: menampilkan daftar sumber dengan kategori Artikel, Kursus, dan Jurnal.
7. Calendar Planner: menampilkan kalender bulanan, pemilihan tanggal, serta fitur tambah dan hapus jadwal.
8. Timer: menyediakan mode Pomodoro, Short Break, dan Long Break, serta pengaturan durasi.
9. Tentang Kami: menampilkan pengenalan StudySpace, SDG 12, dan profil tim.
10. Pengaturan: mengelola nama akun, notifikasi, dan tombol keluar.

## 4. Kebutuhan Fungsional
- KF-01: Pengguna dapat berpindah ke halaman yang tersedia melalui navigasi.
- KF-02: Beranda menampilkan informasi profil dan ringkasan aktivitas belajar.
- KF-03: Halaman Panduan Belajar menampilkan kartu-kartu panduan.
- KF-04: Kartu panduan dapat membuka halaman Artikel sesuai tautan yang ditentukan.
- KF-05: Halaman Sumber Belajar menampilkan kategori Artikel, Kursus, dan Jurnal.
- KF-06: Calendar Planner menampilkan jadwal mingguan.
- KF-07: Pengguna dapat menambah kegiatan dengan informasi hari, waktu, dan warna.
- KF-08: Pengguna dapat menandai kegiatan selesai, melihat riwayat, mengembalikan, dan menghapus kegiatan.
- KF-09: Timer menyediakan tiga mode, yaitu Pomodoro, istirahat pendek, dan istirahat panjang.
- KF-10: Timer menyediakan kontrol mulai, jeda/lanjut, reset, dan pengaturan durasi.
- KF-11: Pengaturan dapat mengubah nama tampilan dan preferensi yang tersedia.
- KF-12: Pengguna dapat keluar dari sesi simulasi.
- KF-13: Data tertentu disimpan pada `localStorage`.

## 5. Kebutuhan Nonfungsional
- KN-01: Website dapat diakses melalui browser desktop maupun perangkat mobile.
- KN-02: Tampilan dan navigasi konsisten di seluruh halaman.
- KN-03: Website dibangun menggunakan HTML, CSS, dan JavaScript.
- KN-04: Website tidak memerlukan instalasi aplikasi tambahan.
- KN-05: Interaksi dasar dapat digunakan melalui perangkat dengan ukuran layar berbeda.

## 6. Penyimpanan dan Batasan
- Data aplikasi disimpan pada `localStorage` browser.
- Data tidak tersinkronisasi antarperangkat.
- Website belum menggunakan database.
- Login merupakan simulasi front-end, bukan autentikasi akun sungguhan.
- Preferensi yang tersedia belum tentu terhubung ke layanan notifikasi atau privasi eksternal.
- Konten panduan, artikel, dan sumber belajar perlu ditinjau sebelum menjadi materi final.

## 7. Di Luar Cakupan
- To-Do List dan Study Notes sebagai fitur mandiri.
- Sinkronisasi data lintas perangkat.
- Autentikasi dan pengelolaan akun berbasis server.
