# Miftah: versi aplikasi (PWA)

## Unggah ke GitHub (gratis)
1. Buka repo `miftah` di github.com, lalu klik **Add file → Upload files**.
2. Seret **semua isi** folder ini (termasuk folder `fonts` dan `icons`), lalu klik **Commit changes**. File `index.html` yang lama akan tertimpa.
3. Tunggu 1–2 menit, lalu buka https://abuhanifalkayyis-del.github.io/miftah/

## Memasang di HP
- **Android (Chrome):** muncul kotak "Pasang", ketuk saja. Bisa juga lewat menu ⋮, lalu pilih **Instal aplikasi**.
- **iPhone (Safari):** ketuk tombol Bagikan, lalu pilih **Tambah ke Layar Utama**.

## Saat mengubah isi aplikasi
Buka `sw.js` dan naikkan angka `VERSION` (misalnya `miftah-v1.0.1`). Pengguna akan melihat pesan "Versi baru tersedia".

## Isi folder
- `index.html` – halaman utama, sudah diberi pengamanan (CSP)
- `app.js` – isi pelajaran dan logika aplikasi (sama dengan versi asli)
- `pwa.js` – tombol pasang, mode offline, pembaruan
- `sw.js` – service worker, supaya aplikasi bisa dipakai tanpa internet
- `manifest.webmanifest` – nama, ikon, dan warna aplikasi
- `fonts/` – font Amiri dan Alegreya (lisensi OFL, boleh dipakai gratis)
- `icons/` – ikon dan tangkapan layar

## Opsional: masuk Play Store
Buka pwabuilder.com, masukkan alamat situs ini, lalu pilih **Package for Android**. Hasilnya bisa diunggah ke Play Console (biaya pendaftaran sekali bayar, sekitar US$25).
