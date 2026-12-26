# KKM-39 Amerta Baswara — Sistem Kas & Perlengkapan

Web app ringan, mobile-friendly, dan siap deploy ke **Vercel** untuk membantu koordinasi **Bendahara (kas & iuran)** dan **Perlengkapan (inventaris, pinjaman, talangan)** kelompok **KKM-39 Amerta Baswara** (Dusun Barisan, Desa Arjowinangun, Kec. Kalipare, Kab. Malang).

## Fitur Utama
- **Ringkasan Dashboard**: saldo kas real-time, pemasukan/pengeluaran, grafik *burn rate* 7 hari, talangan belum diganti, dan transaksi terbaru.
- **Kas & Transaksi**: catat pemasukan/pengeluaran, filter & pencarian, upload foto struk/bukti TF, **Export CSV**, dan **Salin Rekap WA** siap kirim.
- **Iuran Anggota (14 Orang)**: checklist status bayar kas per anggota, progress bar otomatis, bisa buat pos iuran baru.
- **Perlengkapan**: inventaris barang posko/proker, tracking barang pinjaman (deadline kembali), dan daftar talangan belanja (tombol **Ganti & Catat Kas**).
- **Asisten Amra (Anggota ke-15)**: input cepat lewat chat santai (`keluar 35k beli galon`, `masuk 50rb iuran alfan`, `talangin 25k fristya beli lakban`, `pinjam 2 tenda dari balai desa`, `rekap`).
- **Roster Anggota (14 + 1)**: kartu anggota bertema ID card Amerta Baswara + tautan ke folder Google Drive ID Card.

## Cara Pakai Lokal
Cukup buka file `index.html` langsung di browser (Chrome/Edge/Firefox).

## Cara Online-kan Gratis di Vercel
1. Upload folder `amerta-baswara-web` ini ke repo GitHub (atau drag & drop / CLI `npx vercel`).
2. Hubungkan ke [vercel.com](https://vercel.com) → **Add New Project** → Deploy (tanpa perlu build command).
3. Link publik langsung bisa dibuka semua 14 anggota dari HP!

## Cara Sambung Database Cloud ke Google Sheets (Gratis, 3 Menit)
1. Buat Google Spreadsheet baru di akun `Kkm39.amertabaswara@gmail.com`.
2. Klik **Extensions → Apps Script**.
3. Tempel isi file `google-apps-script/Code.gs`.
4. Klik **Deploy → New deployment → Web app** (*Execute as: Me*, *Who has access: Anyone*).
5. Paste URL Web App ke menu **Sync & Pengaturan** di web, lalu klik **Simpan** & **Push ke Sheets**.
