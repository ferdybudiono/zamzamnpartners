# Zam Zam & Partners — Landing Page

Situs statis (HTML, CSS, JavaScript) untuk **Zam Zam & Partners** — Accounting, Tax, Business Advisory & Law. Konten utama disusun dari poster layanan dan company profile yang disertakan, dengan halaman khusus untuk layanan hukum.

## Menjalankan

Buka `index.html` di browser, atau jalankan server lokal:

```powershell
python -m http.server 4173
```

Lalu buka `http://127.0.0.1:4173`. Halaman layanan hukum tersedia di `http://127.0.0.1:4173/hukum/` (atau `/hukum` pada hosting yang mendukung pretty URL).

## Struktur

```
index.html                    Halaman utama
hukum/index.html              Halaman detail layanan hukum
assets/css/style.css          Desain, warna, dan responsif halaman utama
assets/css/hukum.css          Gaya khusus halaman layanan hukum
assets/js/main.js             Menu mobile, scroll reveal, lightbox, dan navigasi aktif
assets/img/logo-mark.png      Emblem logo (latar transparan)
assets/img/favicon.svg        Ikon browser
assets/img/team-*.jpg         Foto partner (dipotong dari company profile)
assets/img/poster-layanan.jpg Poster asli (pratinjau & unduhan)
jasa-hukum.docx               Sumber materi halaman layanan hukum
```

## Konten yang perlu diperbarui

- **Nomor WhatsApp** — cari `wa.me/6285730246438` (Krisna), `wa.me/6285602714041` (Ranggi), dan `wa.me/6281252471869` (Fahmi, partner hukum).
- **Email** — `krisma.dwiw123@gmail.com` dan `ranggihaqqi@gmail.com`.
- **Teks layanan utama** — daftar layanan ada di `index.html`, bagian `<!-- LAYANAN -->`.
- **Teks layanan hukum** — materi pidana, perdata, dan legalitas usaha ada di `hukum/index.html`.
- **Foto Fahmi** — saat ini memakai avatar inisial `MF`. Jika foto tersedia, ganti elemen `.person__avatar--initials` di `index.html` serta `.legal-index__avatar` dan `.legal-partner__avatar` di `hukum/index.html` dengan tag `<img>`.
- **Warna & font** — ubah token di bagian `:root` pada `assets/css/style.css`.

## Fitur

- Desain responsif (desktop, tablet, mobile) dengan navigasi menu mobile.
- Empat kartu layanan: Accounting, Pajak, Business Advisory, dan Hukum.
- Halaman detail `/hukum/` berisi lingkup hukum pidana, hukum perdata, serta legalitas dan perizinan perusahaan, lengkap dengan profil partner hukum.
- Tiga partner dengan kontak langsung: Krisna, Ranggi, dan Muhammad Fahmi Abdillah.
- Pratinjau poster layanan dengan lightbox (klik poster / tombol "Lihat poster").
- Tombol WhatsApp langsung dengan pesan yang sudah terisi sesuai layanan.
- Animasi reveal bertahap untuk section, kartu, gambar, dan statistik; menghormati pengaturan `prefers-reduced-motion`.
- Meta tag SEO/Open Graph dan data terstruktur untuk halaman utama serta layanan hukum.
