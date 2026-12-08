import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useKoleksi from "../hooks/useKoleksi.js";
import "./Tambah.css";

const AWAL = {
  judul: "",
  kategoriId: "",
  alamat: "",
  hargaRataRata: "",
  jamBuka: "",
};

export default function Tambah() {
  const { tambah, kategoriList, loading, error } = useKoleksi();
  const navigate = useNavigate();
  const [form, setForm] = useState(AWAL);
  const [galat, setGalat] = useState("");
  const [menyimpan, setMenyimpan] = useState(false);

  const ubah = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const simpan = async (e) => {
    e.preventDefault();

    if (form.judul.trim().length < 3) {
      setGalat("Judul wajib diisi, minimal 3 karakter.");
      return;
    }

    if (!form.kategoriId) {
      setGalat("Pilih kategori.");
      return;
    }

    if (form.hargaRataRata === "" || Number(form.hargaRataRata) < 0) {
      setGalat("Harga rata-rata harus 0 atau lebih.");
      return;
    }

    setGalat("");
    setMenyimpan(true);

    try {
      await tambah({
        ...form,
        judul: form.judul.trim(),
        kategoriId: Number(form.kategoriId),
        alamat: form.alamat.trim(),
        hargaRataRata: Number(form.hargaRataRata),
        jamBuka: form.jamBuka.trim(),
      });

      navigate("/koleksi");
    } catch (err) {
      setGalat(err.message);
    } finally {
      setMenyimpan(false);
    }
  };

  if (loading) return <p>Memuat data kategori...</p>;
  if (error) return <p role="alert">Gagal memuat data: {error}</p>;

  return (
    <form className="formulir" onSubmit={simpan} noValidate>
      <h1>Tambah Kuliner Baru</h1>

      <label htmlFor="judul">Nama tempat makan</label>
      <input
        id="judul"
        name="judul"
        value={form.judul}
        onChange={ubah}
        placeholder="Contoh: Mie Ayam Bu Nur"
      />

      <label htmlFor="kategoriId">Kategori</label>
      <select
        id="kategoriId"
        name="kategoriId"
        value={form.kategoriId}
        onChange={ubah}
      >
        <option value="">Pilih kategori</option>
        {kategoriList.map((kategori) => (
          <option key={kategori.id} value={kategori.id}>
            {kategori.nama}
          </option>
        ))}
      </select>

      <label htmlFor="alamat">Alamat</label>
      <input
        id="alamat"
        name="alamat"
        value={form.alamat}
        onChange={ubah}
        placeholder="Contoh: Jl. Airan Raya"
      />

      <label htmlFor="hargaRataRata">Harga rata-rata</label>
      <input
        id="hargaRataRata"
        name="hargaRataRata"
        type="number"
        min="0"
        value={form.hargaRataRata}
        onChange={ubah}
        placeholder="Contoh: 10000"
      />

      <label htmlFor="jamBuka">Jam Buka</label>
      <input
        id="jamBuka"
        name="jamBuka"
        value={form.jamBuka}
        onChange={ubah}
        placeholder="Contoh: 09.00-22.00"
      />

      {galat && <p role="alert">{galat}</p>}

      <button type="submit" disabled={menyimpan}>
        {menyimpan ? "Menyimpan..." : "Simpan"}
      </button>
    </form>
  );
}
