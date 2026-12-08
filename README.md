# Direktori Kuliner Sekitar Kampus

Proyek Tugas 3 PAW: frontend React dari aplikasi UTS sebagai baseline, dengan rencana backend FastAPI dan PostgreSQL.

## Struktur

- `frontend/` — aplikasi React/Vite turunan `uts-paw/app`; integrasi API akan dilakukan pada tahap berikutnya.
- `backend/app/` — lokasi modul FastAPI dan SQLAlchemy.
- `backend/alembic/` — lokasi konfigurasi dan revisi migrasi database.
- `docs/` — diagram desain dan dokumentasi tugas.
- `docs/evidence/` — tangkapan layar dan bukti persistensi untuk PDF.

Frontend saat ini masih salinan baseline aplikasi UTS. Penyimpanan `localStorage` dan sumber data JSON akan diganti saat tahap integrasi API.

## Konfigurasi rahasia

Salin `.env.example` ke `.env` di lingkungan lokal dan isi nilai koneksi PostgreSQL sendiri. Jangan commit `.env` atau mengirim password melalui chat. File `.env.example` hanya berisi nama dan contoh placeholder.

## Menjalankan frontend baseline

```powershell
cd frontend
npm install
npm run dev
```

Backend, migrasi, dan endpoint API akan ditambahkan pada tahap pengerjaan berikutnya.
