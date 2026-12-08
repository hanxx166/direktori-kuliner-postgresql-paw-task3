import os

from fastapi import Depends, FastAPI, HTTPException, Response, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.database import get_db
from app.models import Kategori, TempatMakan
from app.schemas import KategoriRead, TempatMakanInput, TempatMakanRead

app = FastAPI(
    title="Direktori Kuliner API",
    description="API untuk mengelola tempat makan dan kategorinya.",
    version="1.0.0",
)

cors_origins = os.getenv(
    "CORS_ORIGINS",
    "http://localhost:5173,http://127.0.0.1:5173",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in cors_origins.split(",")],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/categories", response_model=list[KategoriRead])
def daftar_kategori(db: Session = Depends(get_db)):
    query = select(Kategori).order_by(Kategori.nama)
    return db.scalars(query).all()


@app.get("/api/items", response_model=list[TempatMakanRead])
def daftar_tempat_makan(db: Session = Depends(get_db)):
    query = (
        select(TempatMakan)
        .options(selectinload(TempatMakan.kategori))
        .order_by(TempatMakan.id)
    )
    return db.scalars(query).all()


@app.get("/api/items/{item_id}", response_model=TempatMakanRead)
def detail_tempat_makan(item_id: int, db: Session = Depends(get_db)):
    query = (
        select(TempatMakan)
        .options(selectinload(TempatMakan.kategori))
        .where(TempatMakan.id == item_id)
    )
    item = db.scalar(query)

    if item is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Tempat makan tidak ditemukan",
        )

    return item


@app.post(
    "/api/items",
    response_model=TempatMakanRead,
    status_code=status.HTTP_201_CREATED,
)
def tambah_tempat_makan(
    data: TempatMakanInput,
    db: Session = Depends(get_db),
):
    kategori = db.get(Kategori, data.kategori_id)
    if kategori is None:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Kategori tidak ditemukan",
        )

    item = TempatMakan(**data.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@app.put("/api/items/{item_id}", response_model=TempatMakanRead)
def ubah_tempat_makan(
    item_id: int,
    data: TempatMakanInput,
    db: Session = Depends(get_db),
):
    item = db.get(TempatMakan, item_id)
    if item is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Tempat makan tidak ditemukan",
        )

    kategori = db.get(Kategori, data.kategori_id)
    if kategori is None:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Kategori tidak ditemukan",
        )

    for kolom, nilai in data.model_dump().items():
        setattr(item, kolom, nilai)

    db.commit()
    db.refresh(item)
    return item


@app.delete(
    "/api/items/{item_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def hapus_tempat_makan(item_id: int, db: Session = Depends(get_db)):
    item = db.get(TempatMakan, item_id)
    if item is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Tempat makan tidak ditemukan",
        )

    db.delete(item)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)
