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

> *"Lombok"* berarti **cabai** dalam bahasa Jawa dan *"Sakti"* berarti **perkasa**. Slogannya: **"Pedasnya bikin nagih."**

## Daftar Isi

- [Tentang Proyek](#tentang-proyek)
- [Fitur](#fitur)
- [Halaman](#halaman)
- [Teknologi](#teknologi)
- [Struktur Folder](#struktur-folder)
- [Menjalankan di Komputer](#menjalankan-di-komputer)
- [Konfigurasi](#konfigurasi)
- [Penjelasan Teknis](#penjelasan-teknis)
- [Alur Pemesanan](#alur-pemesanan)
- [Aksesibilitas](#aksesibilitas)
- [Catatan Penting dan Keterbatasan](#catatan-penting-dan-keterbatasan)
- [Rencana Pengembangan](#rencana-pengembangan)
- [Anggota Kelompok](#anggota-kelompok)
- [Lisensi](#lisensi)

## Tentang Proyek

Lombok Sakti adalah etalase digital untuk melihat menu, harga, level pedas, jam buka, dan lokasi. Website ini tidak memproses pesanan sendiri. Pengunjung diarahkan ke GoFood, GrabFood, ShopeeFood, atau WhatsApp.

## Fitur

- Pemilih lima level pedas: Santai, Lumayan, Pedas, Sakti, dan Ampun
- Hero interaktif: memilih level mengganti kata besar, foto model, warna cahaya latar, dan deskripsi (level 5 bergetar)
- Efek parallax mengikuti kursor (hanya perangkat dengan pointer presisi)
- Filter menu menurut kategori, level pedas, dan rentang harga
- Pengurutan menu menurut popularitas, harga, atau nama
- Menu favorit yang tersimpan di browser
- Jendela pemesanan dengan teks catatan level pedas
- Header berbentuk oval saat digulir (desktop) dan bar navigasi ikon melayang (ponsel)
- Animasi muncul saat digulir, layar pemuatan antarhalaman, dan pop-up promo sekali tampil
- Peta lokasi Google Maps dan informasi jam buka
- Tampilan responsif untuk desktop dan ponsel
- Animasi yang menghormati pengaturan kurangi gerak, serta gaya khusus untuk cetak

## Halaman

| File | Halaman | Isi |
|---|---|---|
| `index.html` | Beranda | Hero, pemilih level pedas, kategori, menu populer, promo, ulasan, dan ajakan memesan |
| `menu.html` | Menu | Daftar sembilan menu, filter, dan pengurutan |
| `tentang.html` | Tentang | Cerita usaha, statistik, dan keunggulan |
| `cara-pesan.html` | Cara Pesan | Langkah memesan, tautan aplikasi, WhatsApp, lokasi, dan jam buka |

**Daftar menu**

| Menu | Kategori | Level | Harga |
|---|---|---|---|
| Geprek Original | Geprek | 3 · Pedas | Rp 15.000 |
| Nasi Geprek | Nasi | 3 · Pedas | Rp 14.000 |
| Geprek Mozarella | Geprek | 3 · Pedas | Rp 20.000 |
| Geprek Sambal Matah | Geprek | 2 · Lumayan | Rp 17.000 |
| Mie Geprek | Mie | 4 · Sakti | Rp 18.000 |
| Geprek Cabai Hijau | Geprek | 4 · Sakti | Rp 16.000 |
| Tahu Tempe Geprek | Snack | 2 · Lumayan | Rp 9.000 |
| Es Teh Manis | Minuman | tanpa level | Rp 5.000 |
| Es Jeruk | Minuman | tanpa level | Rp 7.000 |

## Teknologi

- HTML5
- CSS3
- JavaScript tanpa framework
- Google Fonts (Anton dan Plus Jakarta Sans)
- Google Maps Embed
- Gambar berformat WebP
- Figma untuk perancangan antarmuka
- GitHub Pages untuk hosting

Tidak ada backend, build tool, maupun dependensi npm.

## Struktur Folder

```text
lombok-sakti/
├── assets/                  # Logo, gambar hero, model, dan foto menu
│   ├── hero-geprek.webp
│   ├── model-level3.webp    # juga level4 dan level5
│   ├── logo-lombok.webp
│   ├── transisi-api.webp    # pembatas "api" di bawah hero
│   └── menu/                # foto tiap menu
├── css/
│   └── style.css            # Tampilan, responsif, dan animasi
├── js/
│   └── script.js            # Interaksi website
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

Jika ingin memakai server lokal:

```bash
python3 -m http.server 8000
# atau
npx serve .
```

Lalu buka `http://localhost:8000`.

## Konfigurasi

Data yang paling sering diubah ada di bagian atas `js/script.js`:

```js
const APP_URLS = {
  GoFood: '...',
  GrabFood: '...',
  ShopeeFood: '...',
  WhatsApp: 'https://wa.me/62xxxxxxxxxx'
};

const LEVEL_NAMES = ['Santai', 'Lumayan', 'Pedas', 'Sakti', 'Ampun'];
const FAVORITES_KEY = 'lombokSaktiFavorites';
const MAPS_EMBED_URL = '...'; // URL embed Google Maps
```

| Yang ingin diubah | Lokasi |
|---|---|
| Tautan GoFood, GrabFood, ShopeeFood, WhatsApp | `APP_URLS` di `script.js` |
| Lokasi peta | `MAPS_EMBED_URL` di `script.js` |
| Nama level pedas | `LEVEL_NAMES` di `script.js` |
| Kata besar, deskripsi, warna cahaya, dan foto hero per level | `WORDS`, `DESCRIPTIONS`, `GLOW_COLORS`, `MODEL_IMAGES` di `initHome()` |
| Warna dan font | Variabel di `:root` pada `style.css` |
| Nomor telepon, jam buka, alamat di footer | Footer di **setiap** file HTML |

**Menambah menu baru:** salin satu blok `<article>` di `menu.html`, lalu ubah nama, deskripsi, rating, level (`Level N · Nama`), harga (`Rp NN.000`), dan foto. Baca [Catatan Penting dan Keterbatasan](#catatan-penting-dan-keterbatasan) tentang format yang harus dipatuhi.

## Penjelasan Teknis

Website ini statis, tanpa framework, server, atau database sendiri. HTML menyimpan isi, CSS mengatur rupa, dan JavaScript menambahkan perilaku. Keempat halaman memakai satu file CSS dan satu file JavaScript.

Metodenya adalah **progressive enhancement**: HTML sudah lengkap tanpa JavaScript, lalu `script.js` menambahkan interaksi. Contohnya, tombol Pesan adalah tautan biasa ke `cara-pesan.html`, dan JavaScript mencegat kliknya untuk membuka jendela level.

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

Elemen pendukung diletakkan di luar pembungkus halaman agar `position: fixed` dan `z-index`-nya tidak terpengaruh wrapper. Atribut `hidden` dipakai untuk menampilkan dan menyembunyikan jendela, dan CSS memperkuatnya dengan `#sheet[hidden] { display: none; }` karena `#sheet` memakai `display: flex`.

Sebagian gaya ditulis lewat atribut `style`, sehingga beberapa aturan CSS ponsel memakai `!important`. Atribut `data-dc-tpl` (`35`, `68`, `70`, `71`, `77`, `297`) dipakai sebagai jangkar selektor oleh CSS dan JavaScript, jadi jangan dihapus.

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

Selain dipakai langsung di CSS, variabel juga menjadi **jembatan JavaScript ke CSS**. JavaScript menulis `--glow` (warna cahaya hero), `--mx` dan `--my` (posisi kursor), `--i` (urutan kartu), dan `--d` (jeda animasi), lalu CSS menerjemahkannya menjadi tampilan.

**Tata letak.** Flexbox untuk komponen, CSS Grid `repeat(auto-fill, minmax(250px, 1fr))` untuk daftar kartu, dan `clamp()` untuk ukuran judul hero yang mengikuti lebar layar.

**Teknik visual**

- Teks gradien dengan `background-clip: text`
- Cahaya latar hero dengan `filter: blur(90px)`
- `drop-shadow` pada foto yang berlatar transparan
- Pembatas api lewat `.hero-sec::after` dengan `repeat-x`, tanpa elemen HTML tambahan
- `object-fit: cover` agar foto menu berbagai rasio tetap memenuhi kotak
- Parallax memakai properti `translate` (bukan `transform`) agar tidak bentrok dengan transformasi lain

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

Efek sorot dan tekan memakai `transition` dan `transform`. Aturan `prefers-reduced-motion` mematikan animasi, dan `@media print` menjaga warna saat dicetak serta menyelesaikan animasi seketika.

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

**Filter menu.** Pilihan dalam satu kelompok digabung dengan logika *atau*, antarkelompok dengan logika *dan*. Kelompok yang tidak dipilih dianggap lolos semua.

```js
const ok =
  (!cats.length || cats.includes(card.dataset.cat)) &&
  (!levels.length || levels.includes(card.dataset.lv)) &&
  (!ranges.length || ranges.some((r) => priceMatches(+card.dataset.price, r)));
card.style.display = ok ? '' : 'none';
```

**Pengurutan.** Berjalan pada salinan urutan asli kartu, lalu node di-*append* ulang ke grid. Filter hanya mengubah `display` dan pengurutan hanya mengubah urutan, jadi keduanya tidak saling mengganggu. Urutan nama memakai `localeCompare(..., 'id')`.

**Penyimpanan.** `localStorage` menyimpan favorit (`lombokSaktiFavorites`) dan status promo (`lombokSaktiPromoSeen`). Semua aksesnya dibungkus `try/catch` karena bisa gagal di mode privat.

**Header desktop.** Menjadi oval setelah digulir lebih dari 80px dan kembali penuh di bawah 30px (histeresis) agar tidak berkedip. Pembaruan dibatasi satu kali per frame dengan `requestAnimationFrame`.

**Teknik lain**

- `IntersectionObserver` untuk animasi muncul saat digulir, dengan pengecekan dukungan browser
- Pendelegasian event pada pemilih level hero
- Fungsi `onActivate()` agar elemen non-tombol bisa dioperasikan dengan Enter atau Spasi
- Web Animations API (`element.animate`) untuk menganimasikan tinggi panel filter, karena CSS `transition` tidak bisa menganimasikan `height: auto`
- Pemaksaan reflow (`void el.offsetWidth`) untuk mengulang animasi CSS yang sama
- `URLSearchParams` untuk filter awal lewat tautan seperti `menu.html?kategori=Mie`
- Pra-muat gambar model hero agar pergantian level tidak berkedip

## Alur Pemesanan

1. Pengunjung membuka Menu dan menyaring pilihan.
2. Tombol Pesan membuka jendela level (selain minuman).
3. Pengunjung memilih level dan membaca teks catatan.
4. Aplikasi atau WhatsApp terbuka di tab baru.
5. Pengunjung menuliskan level di aplikasi tersebut.

Tanpa JavaScript, isi halaman tetap tampil, tetapi filter, favorit, dan hero interaktif tidak berfungsi.

## Aksesibilitas

- `aria-current="page"` pada navigasi aktif
- Jendela pemesanan memakai `role="dialog"`, `aria-modal`, `aria-labelledby`, pengurungan fokus, dan Escape untuk menutup
- `aria-pressed` dan `aria-live="polite"` untuk status interaktif
- Kartu level di beranda dapat dioperasikan dengan keyboard (`role="button"`, `tabindex="0"`)
- Tombol favorit berupa `<button>` sungguhan dengan `aria-label` yang berubah sesuai status
- Ikon dekoratif diberi `aria-hidden="true"` dan gambar memiliki `alt`
- Animasi dimatikan untuk pengguna dengan pengaturan kurangi gerak


## Anggota Kelompok

| Nama | NIM | Peran |
|---|---|---|
| Cholilulloh A | 5240311059 | Wireframe, desain High-Fidelity, dan prototype Figma |
| Nanda Fauzi | 5240311050 | Pembuatan website dan hosting |
| Farchan Aldis | 5240311067 | Konten, aset, pengujian, dan laporan |


---

© 2026 Lombok Sakti Bakul. Hak cipta dilindungi.
