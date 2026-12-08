from sqlalchemy import (
    BigInteger,
    CheckConstraint,
    ForeignKey,
    Identity,
    Index,
    Integer,
    String,
    UniqueConstraint,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .database import Base


class Kategori(Base):
    __tablename__ = "kategori"
    __table_args__ = (
        UniqueConstraint("nama", name="uq_kategori_nama"),
        CheckConstraint(
            "btrim(nama) <> ''",
            name="ck_kategori_nama_tidak_kosong",
        ),
    )

    id: Mapped[int] = mapped_column(
        BigInteger,
        Identity(),
        primary_key=True,
    )
    nama: Mapped[str] = mapped_column(String(50), nullable=False)

    tempat_makan: Mapped[list["TempatMakan"]] = relationship(back_populates="kategori")


class TempatMakan(Base):
    __tablename__ = "tempat_makan"
    __table_args__ = (
        CheckConstraint(
            "btrim(nama) <> ''",
            name="ck_tempat_makan_nama_tidak_kosong",
        ),
        CheckConstraint(
            "btrim(alamat) <> ''",
            name="ck_tempat_makan_alamat_tidak_kosong",
        ),
        CheckConstraint(
            "harga_rata_rata >= 0",
            name="ck_tempat_makan_harga_tidak_negatif",
        ),
        CheckConstraint(
            "btrim(jam_buka) <> ''",
            name="ck_tempat_makan_jam_buka_tidak_kosong",
        ),
        Index("ix_tempat_makan_kategori_id", "kategori_id"),
    )

    id: Mapped[int] = mapped_column(
        BigInteger,
        Identity(),
        primary_key=True,
    )
    nama: Mapped[str] = mapped_column(String(120), nullable=False)
    kategori_id: Mapped[int] = mapped_column(
        BigInteger,
        ForeignKey(
            "kategori.id",
            onupdate="CASCADE",
            ondelete="RESTRICT",
        ),
        nullable=False,
    )
    alamat: Mapped[str] = mapped_column(String(255), nullable=False)
    harga_rata_rata: Mapped[int] = mapped_column(Integer, nullable=False)
    jam_buka: Mapped[str] = mapped_column(String(100), nullable=False)

    kategori: Mapped[Kategori] = relationship(back_populates="tempat_makan")
