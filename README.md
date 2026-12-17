<p align="center">
  <img width="240" alt="Logo Lombok Sakti" src="https://github.com/user-attachments/assets/6bb6064a-9b46-451f-8c02-f50ab04deea1" />
</p>

<h1 align="center">Lombok Sakti</h1>

<p align="center">
  Website informasi dan pemesanan warung ayam geprek Lombok Sakti.<br>
  Proyek akhir mata kuliah Desain Web, Kelompok Bakul.
</p>

<p align="center">
  <a href="https://nandafauzi-146.github.io/lombok-sakti/"><strong>Lihat Demo</strong></a>
</p>

## Tentang Proyek

Lombok Sakti adalah etalase digital untuk melihat menu, harga, level pedas, jam buka, dan lokasi. Website ini tidak memproses pesanan sendiri. Pengunjung diarahkan ke GoFood, GrabFood, ShopeeFood, atau WhatsApp.

## Fitur

- Pemilih lima level pedas: Santai, Lumayan, Pedas, Sakti, dan Ampun
- Filter menu menurut kategori, level pedas, dan rentang harga
- Pengurutan menu menurut popularitas, harga, atau nama
- Menu favorit yang tersimpan di browser
- Jendela pemesanan dengan teks catatan level pedas
- Peta lokasi Google Maps dan informasi jam buka
- Tampilan responsif untuk desktop dan ponsel
- Animasi yang menghormati pengaturan kurangi gerak

## Halaman

| File | Halaman | Isi |
|---|---|---|
| `index.html` | Beranda | Hero, pemilih level pedas, dan ajakan memesan |
| `menu.html` | Menu | Daftar sembilan menu, filter, dan pengurutan |
| `tentang.html` | Tentang | Cerita usaha dan keunggulan |
| `cara-pesan.html` | Cara Pesan | Langkah memesan, tautan aplikasi, dan lokasi |

## Teknologi

- HTML5
- CSS3
- JavaScript tanpa framework
- Google Fonts (Anton dan Plus Jakarta Sans)
- Google Maps Embed
- Figma untuk perancangan antarmuka
- GitHub Pages untuk hosting

## Struktur Folder

```text
lombok-sakti/
├── assets/          # Logo, gambar hero, model, dan foto menu
│   └── menu/
├── css/
│   └── style.css    # Tampilan, responsif, dan animasi
├── js/
│   └── script.js    # Interaksi website
├── index.html
├── menu.html
├── tentang.html
└── cara-pesan.html
```

## Menjalankan di Komputer

1. Clone repository ini:

   ```bash
   git clone https://github.com/nandafauzi-146/lombok-sakti.git
   ```

2. Masuk ke folder `lombok-sakti`.
3. Buka `index.html` di browser.

Tidak perlu instalasi tambahan. Koneksi internet diperlukan untuk memuat font dan peta.

## Penjelasan Teknis

Website ini statis, tanpa framework, server, atau database sendiri. HTML menyimpan isi, CSS mengatur rupa, dan JavaScript menambahkan perilaku. Keempat halaman memakai satu file CSS dan satu file JavaScript.

### HTML: Struktur dan Isi

**Bagian `head`**

| Elemen | Fungsi |
|---|---|
| `meta charset="utf-8"` | Menampilkan karakter dengan benar |
| `meta viewport` | Menyesuaikan lebar layar; `viewport-fit=cover` untuk ponsel berponi |
| `title` dan `meta description` | Judul tab dan ringkasan untuk mesin pencari |
| `link rel="shortcut icon"` | Ikon tab dari logo |
| `link rel="preconnect"` | Membuka koneksi ke Google Fonts lebih awal |
| `script defer` | Menjalankan JavaScript setelah HTML selesai dibaca |

**Kerangka halaman.** Setiap halaman memiliki `header` (logo dan `nav`), `main` berisi beberapa `section`, lalu `footer`. Id `v-beranda`, `v-menu`, `v-tentang`, dan `v-cara-pesan` menandai halaman yang dibuka. Tautan halaman aktif diberi kelas `nav-active`.

**Kartu menu.** Satu kartu adalah satu `article` berisi foto, label, ikon hati, nama (`h3`), deskripsi, rating, level pedas, harga, dan tautan Pesan.

**Elemen pendukung**

| Id | Fungsi |
|---|---|
| `#sheet` | Jendela pilih level pedas |
| `#toast` | Notifikasi kecil |
| `#muat` | Layar pemuatan |
| `#poster` | Pop-up promo berbasis `dialog` |

Sebagian gaya ditulis lewat atribut `style`, sehingga beberapa aturan CSS ponsel memakai `!important`.

### CSS: Tampilan

`style.css` dibagi menjadi token, dasar dan komponen, animasi dan hero, tata letak, serta mode gerak berkurang.

**Token desain di `:root`**

| Variabel | Nilai | Penggunaan |
|---|---|---|
| `--merah` | `#D3201A` | Warna utama |
| `--merah-tua` | `#7A1B10` | Latar gelap |
| `--kuning` | `#FFC933` | Aksen |
| `--krem` | `#FFF3EC` | Latar halaman |
| `--cokelat` | `#3B0A08` | Footer |
| `--teks` | `#1F1514` | Teks utama |
| `--abu` | `#6F5F5B` | Teks pendukung |
| `--garis` | `#F0DDD5` | Garis pemisah |
| `--font-judul` | Anton | Judul |
| `--font-teks` | Plus Jakarta Sans | Teks isi |
| `--ease` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Kurva animasi |

**Responsif**

| Lebar layar | Penyesuaian |
|---|---|
| Sampai 700px | Label melayang di hero disembunyikan; hero dan banner disesuaikan |
| Sampai 768px | Navigasi menjadi bar ikon di bawah; kartu menu dua kolom |
| 769px–960px | Saat header mengecil, hanya navigasi yang tampil |

```css
@media (max-width: 768px) {
  .card-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 12px !important;
  }
}
```

**Animasi**

| Keyframes | Dipakai untuk |
|---|---|
| `dropin`, `rise`, `bigin`, `photoin` | Elemen hero muncul berurutan |
| `popin`, `floaty` | Label hero muncul lalu melayang |
| `wordin`, `shake` | Pergantian kata level; level 5 bergetar |
| `pulse` | Cahaya latar hero |
| `rise` | Bagian halaman dan kartu menu muncul |
| `heart` | Ikon hati favorit |
| `boxin`, `fadein`, `toastin` | Jendela pemesanan dan notifikasi |
| `muncul`, `goyang` | Pop-up promo dan ikon pemuatan |

Efek sorot dan tekan memakai `transition` dan `transform`. Aturan `prefers-reduced-motion` mematikan animasi, dan `@media print` menjaga warna saat dicetak.

### JavaScript: Interaksi

Kode dibungkus IIFE dengan `'use strict'`, lalu fungsi-fungsi `init` dipanggil berurutan. Tiap fungsi memeriksa keberadaan elemennya, sehingga aman dipakai di semua halaman.

| Fungsi | Tugas |
|---|---|
| `initSheet` | Jendela level pedas: tutup dengan Escape, fokus dikurung di dalam jendela |
| `initMenuCards` | Menentukan kategori, level, dan harga kartu; menyimpan favorit |
| `initAppLinks` | Mengisi alamat aplikasi pemesanan dari `APP_URLS` |
| `initMenuPage` | Filter, pengurutan, dan panel filter |
| `initHome` | Hero sesuai level, parallax, dan animasi gulir |
| `initHeader` | Ikon navigasi serta header oval atau mengambang |
| `initLayout` | Banner ajakan, pintasan kategori, judul bagian, dan peta |
| `initPageLoader` | Layar pemuatan 160 ms saat pindah halaman |
| `initPromoDialog` | Pop-up promo pada kunjungan pertama |

**Filter menu.** Pilihan dalam satu kelompok digabung dengan logika *atau*, antarkelompok dengan logika *dan*.

```js
const ok =
  (!cats.length || cats.includes(card.dataset.cat)) &&
  (!levels.length || levels.includes(card.dataset.lv)) &&
  (!ranges.length || ranges.some((r) => priceMatches(+card.dataset.price, r)));
card.style.display = ok ? '' : 'none';
```

**Penyimpanan.** `localStorage` menyimpan favorit (`lombokSaktiFavorites`) dan status promo (`lombokSaktiPromoSeen`).

**Header desktop.** Menjadi oval setelah digulir lebih dari 80px dan kembali penuh di bawah 30px agar tidak berkedip.

### Alur Pemesanan

1. Pengunjung membuka Menu dan menyaring pilihan.
2. Tombol Pesan membuka jendela level (selain minuman).
3. Pengunjung memilih level dan membaca teks catatan.
4. Aplikasi atau WhatsApp terbuka di tab baru.
5. Pengunjung menuliskan level di aplikasi tersebut.

Tanpa JavaScript, isi halaman tetap tampil, tetapi filter, favorit, dan hero interaktif tidak berfungsi.

### Aksesibilitas

Website memakai `aria-pressed`, `aria-live`, navigasi keyboard pada jendela pemesanan, dan pengaturan kurangi gerak. Audit menyeluruh belum dilakukan.

### Keterbatasan dan Pengembangan

| Keterbatasan | Saran |
|---|---|
| Data menu ditulis langsung di HTML | Pindahkan ke file JSON |
| Banyak gaya inline dan `!important` | Pindahkan ke kelas CSS |
| JavaScript bergantung pada susunan elemen dan `data-dc-tpl` | Gunakan id atau kelas yang bermakna |
| Filter harga menganggap harga kelipatan seribu | Simpan harga sebagai atribut angka |
| Level pedas tidak terkirim otomatis | Isi pesan WhatsApp otomatis |
| Favorit hanya tersimpan di satu browser | Tambahkan akun jika dibutuhkan |

## Anggota Kelompok

| Nama | NIM | Peran |
|---|---|---|
| Cholilulloh A | 5240311059 | Wireframe, desain High-Fidelity, dan prototype Figma |
| Nanda Fauzi | 5240311050 | Pembuatan website dan hosting |
| Farchan Aldis | 5240311067 | Konten, aset, pengujian, dan laporan |
