# Website Sekolah

Website sekolah dengan backend **Django REST Framework**, frontend **Next.js**, dan database **PostgreSQL** menggunakan Docker.

## Teknologi yang Digunakan

### Backend
- Python
- Django
- Django REST Framework
- PostgreSQL
- Simple JWT
- drf-spectacular
- django-filter

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- Axios
- Lucide React

### Database
- PostgreSQL 16
- Docker

---

## 1. Persyaratan Instalasi

Pastikan aplikasi berikut sudah terpasang:

- [Python](https://www.python.org/)
- [uv](https://docs.astral.sh/uv/)
- [Node.js dan npm](https://nodejs.org/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Git](https://git-scm.com/)

---

## 2. Clone Repository

Clone repository proyek:

```bash
git clone URL_REPOSITORY
```

Masuk ke folder proyek:

```bash
cd Tugas_Django_Rest
```

> Ganti `URL_REPOSITORY` dengan URL repository GitHub proyek.

---

## 3. Menjalankan Database PostgreSQL

Pastikan Docker Desktop sudah berjalan.

Di folder utama proyek, jalankan:

```bash
docker compose up -d
```

Periksa status container:

```bash
docker compose ps
```

Pastikan container PostgreSQL berstatus `healthy` atau `running`.

Konfigurasi database berada di `docker-compose.yml`.

---

## 4. Instalasi Backend

Masuk ke folder backend:

```bash
cd backend
```

### Instalasi dependency

```bash
uv sync
```

### Membuat file environment

Salin file contoh:

```bash
Copy-Item .env.example .env
```

Buka file `.env`, lalu sesuaikan konfigurasi:

```env
SECRET_KEY=isi-secret-key-django
DEBUG=True
ALLOWED_HOSTS=127.0.0.1,localhost

DB_NAME=sekolah_db
DB_USER=sekolah_user
DB_PASSWORD=isi-password-database
DB_HOST=127.0.0.1
DB_PORT=5432
```

Pastikan konfigurasi database sesuai dengan `docker-compose.yml`.

### Migrasi database

```bash
uv run python manage.py migrate
```

### Membuat akun administrator

```bash
uv run python manage.py createsuperuser
```

Ikuti instruksi untuk membuat username, email, dan password administrator.

### Menjalankan backend

```bash
uv run python manage.py runserver
```

Backend berjalan di:

http://127.0.0.1:8000/

---

## 5. Instalasi Frontend

Buka terminal baru, lalu masuk ke folder frontend:

```bash
cd frontend
```

### Instalasi dependency

```bash
npm install
```

### Membuat file environment

Buat file `.env.local` di dalam folder frontend:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

### Menjalankan frontend

```bash
npm run dev
```

Frontend berjalan di:

http://localhost:3000/

---

## 6. Dokumentasi API

Dokumentasi API menggunakan Swagger tersedia di:

http://127.0.0.1:8000/api/schema/swagger-ui/

Endpoint API yang tersedia:

| Endpoint | Keterangan |
|---|---|
| `/api/profil/` | Data profil sekolah |
| `/api/guru/` | Data guru |
| `/api/fasilitas/` | Data fasilitas |
| `/api/ekstrakurikuler/` | Data ekstrakurikuler |
| `/api/berita/` | Data berita |
| `/api/kontak/` | Pesan kontak |
| `/api/auth/login/` | Login |
| `/api/auth/refresh/` | Refresh token |

---

## 7. Struktur Folder

```text
Tugas_Django_Rest/
│
├── backend/
│   ├── accounts/
│   ├── berita/
│   ├── kontak/
│   ├── pengurus/
│   ├── profil/
│   ├── manage.py
│   ├── .env.example
│   └── pyproject.toml
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── .env.local
│
├── docker-compose.yml
└── README.md
```

---

## 8. Menjalankan Proyek

Untuk menjalankan proyek, buka tiga terminal:

**Terminal 1 — Database**

```bash
docker compose up -d
```

**Terminal 2 — Backend**

```bash
cd backend
uv run python manage.py runserver
```

**Terminal 3 — Frontend**

```bash
cd frontend
npm run dev
```

---

## 9. Catatan Penting

- Jangan mengunggah file `.env` dan `.env.local` ke repository publik.
- Gunakan `.env.example` sebagai template konfigurasi.
- Pastikan Docker Desktop aktif sebelum menjalankan backend.
- Pastikan database PostgreSQL sudah berjalan sebelum melakukan migrasi.
- Jangan menghapus volume PostgreSQL jika masih menyimpan data penting.
- Untuk lingkungan produksi, ubah `DEBUG=False` dan gunakan `SECRET_KEY` yang aman.

---

## 10. Akses Aplikasi

| Layanan | URL |
|---|---|
| Website | http://localhost:3000 |
| Backend | http://127.0.0.1:8000 |
| Swagger API | http://127.0.0.1:8000/api/schema/swagger-ui/ |
| Django Admin | http://127.0.0.1:8000/admin/ |

---

**Dikembangkan sebagai proyek website sekolah menggunakan Django REST Framework, Next.js, dan PostgreSQL.**