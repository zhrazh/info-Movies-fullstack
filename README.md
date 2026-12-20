# infoMovies – Aplikasi Katalog Film dan Jurnal Pribadi

**infoMovies** merupakan aplikasi web full-stack yang digunakan untuk mencari informasi film, mengelola koleksi film pribadi, membuat daftar tontonan (watchlist), serta memberikan rating dan ulasan terhadap film.

Aplikasi ini dikembangkan menggunakan React pada sisi frontend, NestJS pada sisi backend, dan PostgreSQL sebagai basis data. Informasi film diperoleh melalui integrasi The Movie Database (TMDB) API.

Project ini dikembangkan secara bertahap mulai dari pembuatan frontend React hingga integrasi backend, pengelolaan database, autentikasi pengguna, pengujian perangkat lunak, dan optimisasi performa.

---

## 1. Deskripsi Project

infoMovies dikembangkan untuk menyediakan tempat bagi pengguna dalam mengelola aktivitas menonton film secara pribadi.

Melalui aplikasi ini, pengguna dapat menemukan film, melihat informasi dan detail film, menyimpan film ke dalam koleksi, membuat watchlist, serta menuliskan ulasan berdasarkan film yang telah ditonton.

Aplikasi juga dilengkapi sistem autentikasi untuk membatasi akses pengguna terhadap fitur yang bersifat privat.

### Tujuan Pengembangan

- Menyediakan informasi film melalui API eksternal.
- Memudahkan pengguna mengelola koleksi film pribadi.
- Menyediakan fitur pencarian dan penemuan film.
- Memungkinkan pengguna memberikan rating dan ulasan film.
- Menyimpan data review secara permanen menggunakan PostgreSQL.
- Menerapkan autentikasi dan keamanan dasar.
- Meningkatkan kualitas kode melalui unit testing.
- Mengoptimalkan performa aplikasi.

---

## 2. Teknologi yang Digunakan

| Komponen | Teknologi |
|---|---|
| Frontend | React |
| Build Tool | Vite |
| Backend | NestJS |
| Bahasa Pemrograman | JavaScript dan TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| External API | TMDB API |
| Autentikasi | JSON Web Token (JWT) |
| Password Hashing | bcrypt |
| Keamanan Tambahan | Helmet |
| Unit Testing | Vitest |
| Styling | CSS |
| Version Control | Git dan GitHub |

---

## 3. Fitur Aplikasi

### 3.1 Dashboard
- Menampilkan ringkasan aktivitas film pengguna.
- Menampilkan jumlah film dalam koleksi.
- Menampilkan rata-rata rating pribadi.
- Menampilkan film dengan rating tertinggi.
- Menyediakan navigasi menuju halaman utama aplikasi.

### 3.2 Discover Movies
- Menampilkan daftar film dari TMDB.
- Menampilkan kategori Trending, Popular, Top Rated, dan Upcoming.
- Menyediakan fitur pencarian film.
- Menampilkan detail informasi film.
- Memungkinkan pengguna menambahkan film ke Collection.
- Memungkinkan pengguna menambahkan film ke Watchlist.
- Menggunakan pagination melalui tombol Load More Movies.

### 3.3 My Collection
- Menyimpan daftar film dalam koleksi pribadi.
- Mengelola status tontonan film.
- Menghapus film dari koleksi.
- Memberikan akses untuk menulis review film.

### 3.4 Watchlist
- Menyimpan daftar film yang ingin ditonton.
- Menghapus film dari daftar tontonan.
- Memindahkan film ke My Collection.

### 3.5 My Reviews
- Membuat rating dan ulasan film.
- Melihat seluruh review yang telah dibuat.
- Mengubah rating dan isi review.
- Menghapus review.
- Menyimpan data review melalui REST API.
- Menggunakan PostgreSQL sebagai penyimpanan permanen.

### 3.6 Settings
- Mengatur tema tampilan aplikasi.
- Menyimpan preferensi tema secara lokal.

### 3.7 Authentication
- Registrasi akun pengguna.
- Login menggunakan email dan password.
- Hashing password menggunakan bcrypt.
- Penerbitan access token JWT setelah login berhasil.
- Proteksi endpoint privat menggunakan JWT Guard.
- Fitur logout untuk mengakhiri sesi pengguna.

### 3.8 AI Task Priority Recommendation
- Memberikan rekomendasi prioritas task menggunakan layanan AI.
- Menganalisis judul dan deskripsi pekerjaan pengguna.
- Menghasilkan kategori prioritas Low, Medium, atau High.
- Memberikan alasan atas rekomendasi prioritas.
- Memvalidasi dan menormalisasi output AI sebelum dikirim ke frontend.
- Menggunakan hasil AI sebagai draft yang dapat diperiksa pengguna.
- Mengharuskan pengguna menekan tombol Add Task sebelum task disimpan.

---

## 4. Tahapan Pengembangan Project

Project infoMovies dikembangkan secara bertahap melalui beberapa tugas perkuliahan.

### Tugas 6 – Pengembangan Frontend React
- Membuat struktur awal aplikasi menggunakan React.
- Mengembangkan layout dan navigasi aplikasi.
- Membuat komponen Dashboard.
- Membuat tampilan katalog film.
- Mengembangkan komponen Collection, Watchlist, dan Review.
- Menerapkan styling menggunakan CSS.

### Tugas 7 – Integrasi External API
- Mengintegrasikan TMDB API ke dalam aplikasi.
- Mengambil data film menggunakan JavaScript Fetch.
- Mengimplementasikan fitur Discover Movies.
- Membuat fitur pencarian film.
- Menampilkan kategori Trending, Popular, Top Rated, dan Upcoming.
- Mengambil informasi detail film dari TMDB.

### Tugas 9 – Pengembangan Backend NestJS
- Membuat project backend menggunakan NestJS.
- Membuat Reviews Resource.
- Mengimplementasikan REST API.
- Membuat operasi Create, Read, Update, dan Delete (CRUD).
- Menghubungkan frontend React dengan backend NestJS.
- Melakukan pengujian API menggunakan REST Client.

### Tugas 10 – Integrasi PostgreSQL dan Prisma ORM
- Mengintegrasikan PostgreSQL sebagai database aplikasi.
- Menggunakan Prisma ORM untuk pengelolaan database.
- Membuat model Review pada Prisma Schema.
- Melakukan migrasi database.
- Membuat PrismaService dan PrismaModule.
- Mengubah penyimpanan review dari array menjadi PostgreSQL.
- Memastikan data tetap tersedia setelah backend dijalankan ulang.

### Tugas 11 – JWT Authentication dan Keamanan Dasar
- Mengimplementasikan fitur registrasi dan login.
- Menggunakan bcrypt untuk hashing password.
- Menghasilkan JWT access token setelah login berhasil.
- Membuat JWT Authentication Guard.
- Melindungi endpoint Reviews menggunakan JWT.
- Mengintegrasikan Helmet untuk HTTP security headers.
- Menggunakan Prisma ORM untuk membantu mitigasi risiko SQL Injection.

### Tugas 12 – Testing dan Optimisasi Performa
- Mengintegrasikan Vitest untuk unit testing frontend.
- Menguji fungsi `validateReviewInput()`.
- Menguji fungsi `getPosterUrl()`.
- Menerapkan pola pengujian Arrange-Act-Assert.
- Mengimplementasikan pagination pada halaman Discover.
- Menggunakan `useMemo` dan `Set` untuk mengoptimalkan pengecekan film.
- Menerapkan lazy loading dan asynchronous image decoding.
- Melakukan audit performa menggunakan Chrome Lighthouse sebelum dan sesudah optimisasi.

### Tugas 13 – Integrasi Layanan Kecerdasan Buatan (AI) Berbasis API
- Mengintegrasikan layanan AI pihak ketiga menggunakan Groq API.
- Mengembangkan fitur AI Task Priority Recommendation.
- Membuat endpoint `POST /ai/suggest-priority` pada backend NestJS.
- Mengamankan endpoint AI menggunakan JWT Guard.
- Menambahkan validasi input menggunakan DTO.
- Menyimpan API Key pada file `.env` backend agar tidak terekspos ke frontend.
- Mengimplementasikan system prompt untuk mengarahkan model dalam menentukan prioritas task.
- Membuat fungsi normalisasi output AI untuk memastikan data memiliki format yang sesuai.
- Menghubungkan layanan AI dengan frontend React melalui REST API.
- Menerapkan prinsip human-in-the-loop agar pengguna tetap memeriksa dan mengonfirmasi rekomendasi sebelum task disimpan.
- Melakukan pengujian prompt injection, kesalahan API Key, dan rate limiting.
- Menganalisis risiko keamanan berdasarkan OWASP Top 10 for LLM Applications 2025.
- Penyimpanan task menggunakan PostgreSQL dan Prisma.
- Pengujian prompt injection, API Key, dan rate limiting.

---

## 5. Struktur Folder Project

```text
info-Movies-fullstack/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── dashboard.jsx
│   │   │   ├── header.jsx
│   │   │   ├── loginPage.jsx
│   │   │   ├── registerPage.jsx
│   │   │   ├── movieCollection.jsx
│   │   │   ├── movieDetail.jsx
│   │   │   ├── reviewForm.jsx
│   │   │   ├── reviewsPage.jsx
│   │   │   ├── settingsPage.jsx
|   |   |   ├── taskManager.jsx
│   │   │   ├── tmdbMovies.jsx
│   │   │   └── watchlist.jsx
│   │   │
│   │   ├── services/
|   |   |   ├── aiApi.js
│   │   │   ├── authApi.js
│   │   │   ├── reviewsApi.js
│   │   │   ├── tmdb.js
│   │   │   └── __tests__/
│   │   │       └── tmdb.test.js
│   │   │
│   │   ├── utils/
│   │   │   ├── storage.js
│   │   │   ├── reviewValidation.js
│   │   │   └── __tests__/
│   │   │       └── reviewValidation.test.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   │
│   ├── src/
|   |   ├── ai/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── prisma/
│   │   ├── reviews/
|   |   ├── tasks/
│   │   ├── app.module.ts
│   │   └── main.ts
│   │
│   ├── test/
│   ├── auth-test.http
│   ├── reviews-test.http
│   ├── package.json
│   └── nest-cli.json
│
├── .gitignore
└── README.md
```

---

## 6. Instalasi dan Konfigurasi Project

### Persyaratan Awal

Pastikan perangkat sudah memiliki:
- Node.js
- npm
- PostgreSQL
- Git

### 6.1 Clone Repository

Jalankan perintah berikut:

```bash
git clone https://github.com/zhrazh/info-Movies-fullstack.git

cd info-Movies-fullstack
```

### 6.2 Konfigurasi Frontend

Masuk ke folder frontend:

```bash
cd frontend
npm install
```

Buat file `.env.local` pada folder frontend:

```env
VITE_TMDB_ACCESS_TOKEN=TOKEN_TMDB_KAMU
```

Ganti nilai tersebut dengan TMDB Access Token milikmu.

Jalankan frontend:

```bash
npm run dev
```

Frontend dapat diakses melalui:

`http://localhost:5173`

### 6.3 Konfigurasi Backend

Buka terminal baru, kemudian masuk ke folder backend:

```bash
cd backend
npm install
```

Buat file `.env`:

```env
DATABASE_URL="postgresql://postgres:PASSWORD_KAMU@localhost:5432/infomovies_db?schema=public"

JWT_SECRET=SECRET_RANDOM_MILIKMU
```

Sesuaikan password PostgreSQL dan JWT Secret dengan konfigurasi lokal.

### 6.4 Migrasi Database

Jalankan migrasi Prisma:

```bash
npx prisma migrate dev
```

Generate Prisma Client:

```bash
npx prisma generate
```

### 6.5 Menjalankan Backend

```bash
npm run start:dev
```

Backend dapat diakses melalui:

`http://localhost:3000`

---

## 7. Dokumentasi REST API

Endpoint privat membutuhkan access token melalui header:

```http
Authorization: Bearer ACCESS_TOKEN
```

---

## 8. Implementasi Autentikasi dan Keamanan

### 8.1 Password Hashing
Password pengguna tidak disimpan dalam bentuk teks biasa. Aplikasi menggunakan bcrypt untuk melakukan hashing sebelum data disimpan ke PostgreSQL.

Verifikasi password dilakukan menggunakan `bcrypt.compare()`.

### 8.2 JWT Authentication
- JWT diterbitkan setelah login berhasil.
- Access token digunakan untuk mengakses endpoint privat.
- JWT Guard memverifikasi token sebelum request diproses.
- Request tanpa token atau dengan token tidak valid ditolak menggunakan HTTP 401 Unauthorized.

### 8.3 Security Headers
Helmet digunakan untuk menambahkan HTTP security headers pada backend.

Beberapa header yang diterapkan antara lain:
- `X-Content-Type-Options`
- `X-Frame-Options`

### 8.4 Mitigasi SQL Injection
Aplikasi menggunakan Prisma ORM untuk mengelola komunikasi dengan PostgreSQL.

Operasi database dilakukan menggunakan Prisma Client dengan parameter terstruktur, sehingga input pengguna tidak langsung digabungkan ke dalam query SQL mentah.

Pendekatan ini membantu mengurangi risiko SQL Injection.

---

## 9. Integrasi Kecerdasan Buatan (AI)
Aplikasi infoMovies menggunakan Groq API untuk menyediakan fitur AI Task Priority Recommendation.
Fitur ini membantu pengguna menentukan prioritas pekerjaan berdasarkan judul dan deskripsi task.

### 9.1 Alur Integrasi AI
-Pengguna memasukkan judul dan deskripsi task melalui frontend.
-Frontend mengirimkan data ke endpoint /ai/suggest-priority.
-Backend melakukan autentikasi JWT dan validasi input.
-Backend meneruskan data ke layanan AI menggunakan API Key yang tersimpan di environment backend.
-Output AI diproses melalui JSON parsing dan fungsi normalisasi.
-Backend mengirimkan hasil rekomendasi ke frontend.
-Pengguna memeriksa rekomendasi sebelum menyimpan task.

### 9.2 Format Output AI
{
  "priority": "high",
  "reason": "Task memiliki tenggat waktu dekat."
}

### 9.3 Human-in-the-Loop
Hasil rekomendasi AI tidak langsung disimpan secara otomatis. Pengguna tetap memiliki kendali untuk memeriksa dan menyetujui hasil rekomendasi melalui tombol Add Task.

### 9.4 Keamanan Integrasi AI
-API Key disimpan pada file .env backend.
-Endpoint AI dilindungi JWT Guard.
-Input pengguna divalidasi menggunakan DTO.
-Output AI diperiksa dan dinormalisasi.
-Request AI memiliki batas waktu pemrosesan.
-Rate limiting digunakan untuk membatasi jumlah request.
-Pengujian prompt injection dan kegagalan API Key dilakukan sebagai bagian dari pengujian keamanan.

---

## 10. Pengujian Unit (Unit Testing)

Frontend menggunakan Vitest sebagai framework pengujian.

### Fungsi yang Diuji
`validateReviewInput()` = Memvalidasi isi review dan tanggal menonton 
`getPosterUrl()` = Membentuk URL poster film dari TMDB 

### Skenario Pengujian

Pengujian mencakup:
- Input review valid.
- Isi review kosong.
- Review kurang dari batas minimal karakter.
- Review melebihi batas maksimal karakter.
- Tanggal menonton tidak diisi.
- Membentuk URL poster dengan ukuran default.
- Membentuk URL poster dengan ukuran khusus.
- Path poster kosong.
- Path poster bernilai null.

### Menjalankan Unit Test

Masuk ke folder frontend:

```bash
npm run test
```

Pengujian terdiri dari 9 test case dalam 2 file pengujian.

---

## 11. Optimisasi Performa

Beberapa optimisasi diterapkan pada frontend infoMovies.

### 11.1 Pagination
Halaman Discover menggunakan fitur Load More Movies.

Pada awalnya, aplikasi menampilkan maksimal 12 film. Pengguna dapat menampilkan film berikutnya melalui tombol Load More Movies.

Pendekatan ini mengurangi jumlah kartu film yang dirender sekaligus.

### 11.2 useMemo dan Set
Aplikasi menggunakan `useMemo` dan JavaScript `Set` untuk mengoptimalkan pengecekan keberadaan film dalam Collection dan Watchlist.

Set dibuat kembali ketika data Collection atau Watchlist mengalami perubahan.

### 11.3 Optimisasi Gambar
Poster film menggunakan atribut:

```jsx
loading="lazy"
decoding="async"
```

Lazy loading membantu menunda pemuatan gambar yang belum mendekati area tampilan pengguna, sedangkan asynchronous decoding membantu proses decoding gambar agar tidak terlalu mengganggu rendering utama.

---

## 12. Hasil Audit Performa Lighthouse

Audit performa dilakukan menggunakan Chrome Lighthouse pada halaman awal/Login aplikasi dengan mode Desktop.

### Perbandingan Sebelum dan Sesudah Optimisasi

| Metrik | Sebelum | Sesudah |
|---|---:|---:|
| Performance Score | 95 | 100 |
| First Contentful Paint | 0,3 detik | 0,3 detik |
| Largest Contentful Paint | 0,3 detik | 0,3 detik |
| Total Blocking Time | 180 ms | 0 ms |
| Cumulative Layout Shift | 0 | 0 |

Berdasarkan hasil audit, skor Performance meningkat dari 95 menjadi 100 setelah penerapan optimisasi.

Total Blocking Time mengalami penurunan dari 180 ms menjadi 0 ms. Sementara itu, First Contentful Paint, Largest Contentful Paint, dan Cumulative Layout Shift tetap menunjukkan hasil yang sama.

Pengujian tambahan pada halaman Discover dilakukan menggunakan Chrome DevTools Performance untuk mengamati aktivitas rendering, scripting, painting, dan interaksi pengguna.

Hasil rekaman Discover:

| Metrik | Sebelum | Sesudah |
|---|---:|---:|
| Interaction to Next Paint (INP) | 59 ms | 59 ms |
| Rendering | 183 ms | 148 ms |
| Scripting | 119 ms | 126 ms |
| Painting | 94 ms | 119 ms |

Hasil tersebut menunjukkan adanya perubahan pada proses rendering dan aktivitas lainnya setelah optimisasi. Perbandingan ini merupakan hasil rekaman interaksi, bukan skor Lighthouse.

---

## 13. Konfigurasi Environment dan Keamanan Repository

File environment yang berisi informasi rahasia tidak boleh diunggah ke GitHub.

Konfigurasi yang diperlukan:

**Frontend (`frontend/.env.local`)**

```env
VITE_TMDB_ACCESS_TOKEN=TOKEN_TMDB_KAMU
```

**Backend (`backend/.env`)**

```env
DATABASE_URL=CONNECTION_STRING_POSTGRESQL
JWT_SECRET=SECRET_RANDOM_MILIKMU
```

Buat file environment lokal berdasarkan contoh konfigurasi yang tersedia. Jangan membagikan password database, JWT Secret, maupun TMDB Access Token ke publik.

---

## 14. Repository GitHub

**Nama Repository:** info-Movies-fullstack

**Link Repository:**

https://github.com/zhrazh/info-Movies-fullstack

Repository berisi source code frontend React, backend NestJS, konfigurasi Prisma, migrasi database, serta dokumentasi pengembangan aplikasi.

---

## 15. Tools

Project ini menggunakan beberapa teknologi dan layanan berikut:

- [React](https://react.dev/) untuk pengembangan frontend.
- [Vite](https://vite.dev/) sebagai build tool.
- [NestJS](https://nestjs.com/) untuk pengembangan backend.
- [PostgreSQL](https://www.postgresql.org/) sebagai database.
- [Prisma](https://www.prisma.io/) untuk pengelolaan database.
- [The Movie Database (TMDB)](https://www.themoviedb.org/) sebagai sumber informasi film.
- [Vitest](https://vitest.dev/) untuk pengujian unit.

---

**Nama Project:** infoMovies  
**Jenis Aplikasi:** Full-Stack Movie Catalog dan Personal Movie Journal  
**Frontend:** React  
**Backend:** NestJS  
**Database:** PostgreSQL  
**Repository:** info-Movies-fullstack