# Mobile Programming - Pertemuan 9

Repository ini berisi implementasi Modul Praktikum 9 (Diary App CRUD + REST API + Redux Toolkit):
- diary-api/: Backend REST API dengan Node.js, Express.js, dan mysql2/promise terhubung ke MySQL (database diary_app, tabel diaries).
- diary-app9/: Aplikasi React Native + Expo Router dengan Redux Toolkit (@reduxjs/toolkit, react-redux) dan Fetch API.

## Fitur yang Diimplementasikan
- CRUD lengkap (GET, POST, PUT, DELETE) terhubung ke MySQL.
- Pencarian (GET /api/diaries?search=kata) pada backend dan kolom pencarian di Home.
- Fitur Favorite (liked) tersimpan di MySQL melalui PUT /api/diaries/:id serta halaman Favorite.
- Validasi panjang title minimal 3 karakter pada frontend dan backend (HTTP 400 jika kurang).
- State saving dan deleting agar tombol tidak dapat ditekan berulang saat request berjalan.
- Konfirmasi jika pengguna keluar dari form Edit yang belum disimpan.
- Timestamp created_at pada halaman Detail.

## Cara Menjalankan
1. Aktifkan MySQL Server dan pastikan database diary_app serta tabel diaries sudah dibuat.
2. Masuk ke folder diary-api, pasang dependensi (npm install), buat file .env sesuai konfigurasi MySQL, lalu jalankan npm run dev.
3. Masuk ke folder diary-app9, pasang dependensi (npm install), atur EXPO_PUBLIC_API_URL di .env, lalu jalankan npx expo start -c.

## Dokumentasi Kasus Error Jaringan
Salah satu kasus error jaringan yang sering terjadi pada aplikasi ini adalah ketika diary-app9 melakukan request fetch() ke backend (http://localhost:3000/api/diaries) namun gagal terhubung karena server Express pada diary-api sedang mati atau terhenti (misalnya setelah ditekan Ctrl + C di terminal). Akibatnya, koneksi ke port 3000 ditolak sehingga muncul error jaringan/fetch atau ERR_CONNECTION_REFUSED di browser dan Network request failed / fetch failed di perangkat mobile, lalu thunk pada Redux Toolkit masuk ke status .rejected dan menampilkan pesan error pada UI. Untuk memperbaikinya, pastikan MySQL Server aktif, buka kembali terminal pada folder diary-api, jalankan npm run dev hingga server kembali berjalan di port 3000 (dan pastikan /health menunjukkan database terhubung), lalu muat ulang aplikasi atau tekan tombol coba lagi agar data diary kembali terambil dengan normal.
