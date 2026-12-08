from pydantic import BaseModel, ConfigDict, Field, field_validator


class KategoriRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    nama: str


class TempatMakanInput(BaseModel):
    nama: str = Field(max_length=120)
    kategori_id: int = Field(gt=0)
    alamat: str = Field(max_length=255)
    harga_rata_rata: int = Field(ge=0)
    jam_buka: str = Field(max_length=100)

    @field_validator("nama", "alamat", "jam_buka")
    @classmethod
    def teks_wajib_diisi(cls, nilai: str) -> str:
        nilai = nilai.strip()
        if not nilai:
            raise ValueError("Kolom ini tidak boleh kosong")
        return nilai


class TempatMakanRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    nama: str
    kategori_id: int
    alamat: str
    harga_rata_rata: int
    jam_buka: str
    kategori: KategoriRead
