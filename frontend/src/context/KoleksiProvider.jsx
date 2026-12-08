import { useEffect, useState } from "react";
import { KoleksiContext } from "./koleksiContext";

const API_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"
).replace(/\/$/, "");

async function bacaRespons(response) {
  const data =
    response.status === 204 ? null : await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.detail || `Permintaan gagal (${response.status})`);
  }

  return data;
}

function ubahKeFormatTampilan(item) {
  return {
    id: String(item.id),
    judul: item.nama,
    kategori: item.kategori?.nama || "",
    kategoriId: item.kategori_id,
    alamat: item.alamat,
    hargaRataRata: item.harga_rata_rata,
    jamBuka: item.jam_buka,
  };
}

export function KoleksiProvider({ children }) {
  const [items, setItems] = useState([]);
  const [kategoriList, setKategoriList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let aktif = true;

    async function muatData() {
      try {
        const [responsItems, responsKategori] = await Promise.all([
          fetch(`${API_URL}/api/items`),
          fetch(`${API_URL}/api/categories`),
        ]);

        const [dataItems, dataKategori] = await Promise.all([
          bacaRespons(responsItems),
          bacaRespons(responsKategori),
        ]);

        if (aktif) {
          setItems(dataItems.map(ubahKeFormatTampilan));
          setKategoriList(dataKategori);
        }
      } catch (err) {
        if (aktif) setError(err.message);
      } finally {
        if (aktif) setLoading(false);
      }
    }

    muatData();

    return () => {
      aktif = false;
    };
  }, []);

  const tambah = async (itemBaru) => {
    const payload = {
      nama: itemBaru.judul,
      kategori_id: Number(itemBaru.kategoriId),
      alamat: itemBaru.alamat,
      harga_rata_rata: Number(itemBaru.hargaRataRata),
      jam_buka: itemBaru.jamBuka,
    };

    const response = await fetch(`${API_URL}/api/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await bacaRespons(response);
    const itemTampilan = ubahKeFormatTampilan(data);

    setItems((itemsLama) => [...itemsLama, itemTampilan]);
    return itemTampilan;
  };

  const hapus = async (id) => {
    const response = await fetch(
      `${API_URL}/api/items/${encodeURIComponent(id)}`,
      { method: "DELETE" },
    );

    await bacaRespons(response);
    setItems((itemsLama) =>
      itemsLama.filter((item) => String(item.id) !== String(id)),
    );
  };

  return (
    <KoleksiContext.Provider
      value={{
        items,
        kategoriList,
        loading,
        error,
        tambah,
        hapus,
      }}
    >
      {children}
    </KoleksiContext.Provider>
  );
}
