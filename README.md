# Direktori Kuliner Sekitar Kampus

Aplikasi ini dibuat untuk Tugas 3 dan Tugas 4 Pengembangan Aplikasi Web. Website menyediakan informasi tempat makan di sekitar kampus dan rekomendasi kuliner berbantuan AI.

## Identitas

- **Mahasiswa:** Erhan Kurniawan
- **NIM:** 124140217
- **Kelas:** RA
- **Tema:** Direktori Kuliner Sekitar Kampus

## Fitur

- Menampilkan daftar dan detail tempat makan.
- Menambah dan menghapus data melalui website.
- Menyimpan data pada PostgreSQL di Supabase melalui API.
- Menyediakan API untuk membaca, menambah, mengubah, dan menghapus data.
- Merekomendasikan tempat makan dari katalog berdasarkan permintaan berbahasa sehari-hari.

## Teknologi

- Frontend: React dan Vite
- Backend: FastAPI dan SQLAlchemy
- Migrasi database: Alembic
- Database: PostgreSQL di Supabase

## Struktur Proyek

- `frontend/` - aplikasi React.
- `backend/app/` - API FastAPI, model, dan schema.
- `backend/alembic/` - konfigurasi dan berkas migrasi database.
- `docs/` - rancangan tabel, diagram, bukti, dan PDF tugas.

## Menjalankan Proyek

### Backend

Buat `.env` dari `.env.example` di folder utama repo, lalu isi `DATABASE_URL` dengan connection string PostgreSQL Supabase. Jangan membagikan atau meng-commit file `.env`.

Untuk fitur rekomendasi AI, isi `LLM_API_KEY` di file `.env` backend. `LLM_BASE_URL` dan `LLM_MODEL` dapat disesuaikan dengan layanan AI yang digunakan. Kunci API hanya dibaca oleh backend.

Di terminal PowerShell dari folder utama repo:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
alembic upgrade head
python -m uvicorn app.main:app --reload
```

Dokumentasi API tersedia di [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs).

### Frontend

Buka terminal lain dari folder utama repo. Buat `frontend/.env` dari `frontend/.env.example` jika belum ada, lalu jalankan:

```powershell
cd frontend
npm ci
npm run dev
```

Pastikan `VITE_API_BASE_URL` di `frontend/.env` mengarah ke backend, biasanya `http://127.0.0.1:8000`.

Buka halaman **Rekomendasi** untuk mencoba fitur AI. Hasil hanya merujuk pada tempat yang ada di katalog; alasan rekomendasi dapat diedit sebelum digunakan.

## Berkas Tugas 4

PDF final dan tangkapan layar fitur rekomendasi tersedia di `docs/`.

## Repository

[github.com/hanxx166/direktori-kuliner-postgresql-paw-task3](https://github.com/hanxx166/direktori-kuliner-postgresql-paw-task3)
