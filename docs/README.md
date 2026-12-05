# StudySpace

**Website Panduan Belajar Efektif untuk Pelajar dan Mahasiswa**

> *Belajar Lebih Terarah, Raih Hasil Lebih Baik.*

StudySpace merupakan website pendamping belajar yang membantu pelajar dan mahasiswa mengatur kegiatan belajar dalam satu tempat. Website ini menyediakan dashboard progres belajar, timer fokus Pomodoro, planner jadwal mingguan, panduan belajar, serta artikel dan sumber belajar pilihan. Tujuannya sederhana: membuat belajar lebih terarah, dengan kebiasaan yang terlihat kemajuannya.

## Tentang Proyek

StudySpace menggabungkan dua kebutuhan dalam satu pengalaman:

- **Alat Bantu Belajar:** Timer Pomodoro, planner mingguan, serta dashboard yang merangkum fokus harian, sesi, tugas selesai, dan *study streak*.
- **Pusat Informasi Belajar:** Panduan belajar dengan pencarian, artikel teknik belajar, dan daftar sumber (artikel, kursus, jurnal) dengan filter kategori.

Proyek ini mendukung tujuan Sustainable Development Goals (SDGs), yaitu:

- **SDG 4 – Quality Education:** Mendukung kebiasaan belajar mandiri yang lebih terarah dan akses informasi belajar yang lebih mudah, sejalan dengan semangat belajar sepanjang hayat.

Website ini merupakan prototipe front-end yang terdiri dari sembilan halaman: masuk, beranda, timer, planner, panduan belajar, artikel, sumber belajar, pengaturan, dan tentang kami. Akun, statistik, dan jadwal disimpan di browser (`localStorage`) untuk keperluan praktikum, bukan di server.

## Tujuan Proyek

- Menyediakan panduan dan informasi mengenai kegiatan belajar yang efektif.
- Membantu pengguna mengatur jadwal belajar mingguan.
- Membantu pengguna menjaga fokus dengan timer Pomodoro.
- Menampilkan ringkasan progres dan aktivitas belajar agar kemajuan terlihat.
- Menyediakan akses ke artikel dan sumber belajar dalam satu website.

## Kelebihan Website

Beberapa kelebihan yang ditawarkan oleh StudySpace antara lain:

**Semua Kebutuhan Belajar dalam Satu Tempat**

Pengguna dapat mengatur jadwal, menjalankan sesi fokus, dan membaca panduan tanpa berpindah ke banyak aplikasi.

**Progres yang Terlihat**

Beranda menampilkan streak, target harian, grafik fokus mingguan, dan aktivitas terbaru sehingga pengguna mudah memantau kemajuannya.

**Timer yang Tetap Akurat**

Timer tetap berjalan saat pengguna berpindah halaman atau tab, dan sisa waktunya pulih setelah halaman dimuat ulang.

**Planner yang Peka Bentrok**

Jadwal yang bertumpuk diberi peringatan, dan jadwal yang selesai berpindah ke riwayat.

**Panduan yang Mudah Dicari**

Pencarian di halaman Panduan Belajar menyaring panduan berdasarkan judul maupun isinya.

**Tampilan Responsif dan Mudah Digunakan**

Sidebar di desktop berubah menjadi navigasi bawah di perangkat mobile, sehingga nyaman diakses dari berbagai ukuran layar.

## Analisis 5W1H

### 1. What (Apa)
StudySpace adalah website pendamping belajar yang menyediakan dashboard progres, timer Pomodoro, planner mingguan, panduan belajar, artikel, dan sumber belajar.

### 2. Who (Siapa)
Website ini ditujukan untuk:

- Pelajar SMP dan SMA.
- Mahasiswa.
- Pengguna yang ingin membangun kebiasaan belajar lebih teratur.

### 3. When (Kapan)
Website dapat digunakan kapan saja ketika pengguna ingin merencanakan jadwal belajar, memulai sesi fokus, mencari panduan belajar, atau melihat progres belajarnya.

### 4. Where (Di mana)
StudySpace dirancang sebagai website yang dapat diakses melalui browser pada perangkat desktop maupun mobile. Data disimpan di browser perangkat yang digunakan.

### 5. Why (Mengapa)
Kebiasaan dan cara belajar sangat memengaruhi hasil belajar, tetapi alat bantunya sering tersebar di banyak tempat. StudySpace mengumpulkannya dalam satu website, dengan materi yang merujuk pada teknik belajar berbasis penelitian seperti *active recall*, *spaced repetition*, dan Pomodoro.

### 6. How (Bagaimana)
StudySpace dikembangkan menggunakan HTML5, CSS3, dan JavaScript. Pengguna masuk dengan akun demo, lalu menjelajahi halaman melalui navigasi sidebar. Statistik, jadwal, dan pengaturan disimpan di `localStorage` sehingga tersedia kembali pada kunjungan berikutnya di browser yang sama.

## Teknologi

- HTML5 semantik untuk struktur halaman.
- CSS3 dengan custom properties dan layout responsif.
- Vanilla JavaScript untuk navigasi demo, timer, planner, statistik, pencarian, filter, dan pengaturan.
- `localStorage` untuk penyimpanan data di sisi browser.
- Notification API dan Web Audio API untuk pengingat jadwal dan bunyi timer.
- Aset ilustrasi SVG buatan sendiri.

## Fitur

- **Masuk, Daftar, dan Lupa Kata Sandi** dalam satu halaman (`login.html#masuk`, `#daftar`, `#lupa`) dengan validasi form. Akun demo disimpan di `localStorage`. Tombol login Google, Facebook, dan Apple menampilkan keterangan belum tersedia. Halaman lain hanya bisa dibuka setelah masuk.
- **Beranda** berisi sapaan, kartu pintasan, ringkasan fokus hari ini, sesi Pomodoro, tugas selesai, rekor streak, grafik fokus mingguan, target harian 60 menit, penanda streak, dan aktivitas terbaru.
- **Timer** dengan mode Pomodoro, istirahat pendek, dan istirahat panjang. Ada tombol mulai, jeda, lanjut, atur ulang, dan durasi yang bisa diubah. Timer tetap berjalan saat pindah halaman atau tab, pulih setelah refresh, dan sesi Pomodoro yang selesai dicatat ke statistik. Bunyi saat selesai mengikuti pengaturan.
- **Calendar Planner** berupa timeline mingguan Senin–Minggu. Pengguna dapat menambah kegiatan dengan jam dan kategori warna, menandai selesai, melihat riwayat, mengembalikan, dan menghapus jadwal. Jadwal bentrok diberi peringatan dan ditampilkan berdampingan.
- **Panduan Belajar** berisi 6 panduan (Mulai Belajar, Mengatur Waktu, Membuat Catatan, Persiapan Ujian, Fokus dan Konsentrasi, Menjaga Motivasi) dengan pencarian lewat tombol cari atau Enter, serta pesan jika tidak ada hasil.
- **Artikel** (`artikel.html?id=...`) sebagai halaman detail untuk panduan dan artikel, dengan tombol kembali yang menyesuaikan asal halaman.
- **Sumber Belajar** berisi 9 sumber (4 artikel, 3 kursus, 2 jurnal) dengan filter Semua, Artikel, Kursus, dan Jurnal. Kursus dan jurnal terbuka di tab baru.
- **Pengaturan** untuk nama tampilan, preferensi privasi (termasuk menyembunyikan aktivitas terbaru di Beranda), preferensi notifikasi, dan keluar dari akun.
- **Pengingat jadwal** yang meminta izin notifikasi browser dan mengingatkan 10 menit sebelum jadwal hari itu dimulai.
- **Tentang Kami** berisi pengenalan StudySpace, SDG 4, dan tim pengembang, dibuka dari ikon info di topbar.
- Footer dan penanda menu aktif konsisten di semua halaman.

## Sitemap

Struktur halaman lengkap: [docs/sitemap.md](docs/sitemap.md)

```text
login ──► Beranda ─┬─► Timer
                   ├─► Calendar Planner
                   ├─► Panduan Belajar ──► Artikel (detail panduan)
                   ├─► Sumber Belajar  ──► Artikel (detail) / sumber eksternal
                   ├─► Pengaturan ──► Keluar ──► login
                   └─► Tentang Kami
```

## Tampilan Website

| Halaman | File | Desktop | HP |
|---|---|---|---|
| Masuk | `login.html` | [Lihat](docs/Mockup/login-desktop.png) | [Lihat](docs/Mockup/login-hp.png) |
| Beranda | `index.html` | [Lihat](docs/Mockup/beranda-desktop.png) | [Lihat](docs/Mockup/beranda-hp.png) |
| Timer | `timer.html` | [Lihat](docs/Mockup/timer-desktop.png) | [Lihat](docs/Mockup/timer-hp.png) |
| Calendar Planner | `planner.html` | [Lihat](docs/Mockup/planner-desktop.png) | [Lihat](docs/Mockup/planner-hp.png) |
| Panduan Belajar | `panduan.html` | [Lihat](docs/Mockup/panduan-desktop.png) | [Lihat](docs/Mockup/panduan-hp.png) |
| Sumber Belajar | `sumber.html` | [Lihat](docs/Mockup/sumber-desktop.png) | [Lihat](docs/Mockup/sumber-hp.png) |
| Pengaturan | `pengaturan.html` | [Lihat](docs/Mockup/pengaturan-desktop.png) | [Lihat](docs/Mockup/pengaturan-hp.png) |
| Tentang Kami | `tentang.html` | [Lihat](docs/Mockup/tentang-desktop.png) | [Lihat](docs/Mockup/tentang-hp.png) |

<!-- Sesuaikan nama file gambar di atas dengan file yang ada di docs/Mockup. -->

## Design Reference

- [Figma Mockup](https://www.figma.com/design/hRGDXhytgBIzLPUVqqmImd/Untitled?node-id=0-1&p=f&t=MpJzn8O2vJ85yi7P-0)
- Wireframe: folder [docs/Wireframe](docs/Wireframe)
- Design Guideline: `assets/images/Design Guideline.jpg`

## Pengujian

Pengujian fungsional dan non-fungsional dilakukan pada 05 Desember 2026 oleh Kelompok 1. Hasilnya ada di [docs/Testing StudySpace.pdf](docs/Testing%20StudySpace.pdf).

Kegagalan pada pengujian pertama (timer saat pindah halaman atau tab, pencarian panduan, pengaturan aktivitas, dan pengingat jadwal) sudah diperbaiki pada versi 2.7. Rincian perubahan ada di [docs/CHANGELOG.md](docs/CHANGELOG.md).

## Menjalankan Proyek

Clone repository:

```bash
git clone <url-repositori>
cd StudySpace-main
```

1. Buka folder proyek menggunakan Visual Studio Code.
2. Jalankan `login.html` menggunakan ekstensi **Live Server**, atau buka langsung lewat browser.
3. Klik **Daftar**, isi nama, email, dan kata sandi (minimal 6 karakter). Setelah itu kamu otomatis masuk ke Beranda.
4. Untuk percobaan berikutnya, masuk dengan email dan kata sandi yang sama.

Tidak diperlukan instalasi package atau database. Notifikasi browser dapat berfungsi lebih baik jika dijalankan lewat Live Server atau HTTPS.

## Struktur File

```text
StudySpace-main/
├── index.html       — Beranda (dashboard progres belajar)
├── login.html       — Masuk, daftar, dan lupa kata sandi
├── timer.html       — Timer Pomodoro
├── planner.html     — Calendar Planner mingguan
├── panduan.html     — Daftar panduan belajar dan pencarian
├── artikel.html     — Detail panduan dan artikel (dipilih lewat ?id=)
├── sumber.html      — Sumber belajar dengan filter kategori
├── pengaturan.html  — Pengaturan akun, privasi, dan notifikasi
├── tentang.html     — Tentang Kami
├── css/
│   └── style.css    — design tokens, layout, komponen, dan responsive rules
├── js/
│   └── script.js    — autentikasi demo, statistik, timer, planner, konten, pencarian, pengaturan, pengingat
├── assets/
│   └── images/      — logo, ilustrasi SVG, dan design guideline
└── docs/            — requirements, sitemap, testing, changelog, mockup, wireframe
```

## Penyimpanan Data

Website menggunakan `localStorage` tanpa database.

| Data | Key `localStorage` | Keterangan |
|---|---|---|
| Sesi pengguna | `ss_user`, `ss_email` | Nama dan email pengguna yang sedang masuk. |
| Akun demo | `ss_accounts` | Daftar akun terdaftar (kata sandi hanya di-hash sederhana). |
| Statistik belajar | `studyspace_stats` | Streak, menit fokus, sesi, tugas selesai, riwayat fokus, dan aktivitas terbaru. |
| Jadwal planner | `ss_events` | Jadwal mingguan beserta status selesai. |
| Status timer | `ss_timer` | Mode, durasi, dan sisa waktu agar timer pulih setelah pindah halaman. |
| Pengingat terkirim | `ss_reminded` | Mencegah pengingat jadwal yang sama muncul berulang. |
| Preferensi | `ss_` + nama pilihan | Pilihan privasi dan notifikasi. |

Data hanya tersedia pada browser dan perangkat tempat data dibuat. Menghapus data situs dapat menghapus data StudySpace.

## Batasan Phase Ini

- Belum tersedia backend, database, atau autentikasi sungguhan. Login dan pendaftaran hanya simulasi di browser, dan kata sandi tidak aman untuk produksi.
- Data tidak tersinkronisasi antarperangkat maupun antarbrowser.
- Timer dan pengingat jadwal tidak dijamin berjalan saat browser ditutup sepenuhnya.
- Planner menggunakan jadwal mingguan, bukan kalender bulanan berbasis tanggal.
- Konten panduan dan artikel merupakan materi awal yang perlu ditinjau sebelum final. Tautan kursus dan jurnal mengarah ke situs eksternal dan dapat berubah.
- Pilihan privasi "Profil bisa dilihat pengguna lain" dan "Tampilkan statistik belajar di profil" belum berefek karena belum ada halaman profil.

## Tim Pengembang (Kelompok 1)

- Ridhova Arya Falah
- Naailah Risqullah
- Aykho Praysila Zai
- Dean M Wahyudan
- Kaylin Patricia
- Putri Anisa La Ananila

## Kaitan dengan SDG 4

StudySpace dikembangkan dengan tema **SDG 4: Pendidikan Berkualitas**. Proyek ini tidak dimaksudkan menyelesaikan persoalan pendidikan secara nasional, tetapi menjadi alat bantu di tingkat individu. Melalui panduan belajar, timer Pomodoro, planner mingguan, serta artikel dan sumber belajar dalam satu platform, StudySpace diharapkan mendukung kebiasaan belajar mandiri yang lebih terarah dan akses informasi belajar yang lebih mudah.

## Kredit

Ilustrasi pada website berupa file SVG buatan tim. Tautan kursus dan jurnal pada halaman Sumber Belajar dimiliki oleh pemiliknya masing-masing: Coursera, Khan Academy, *Psychological Science in the Public Interest*, dan *Psychological Science*.
