import { useRef, useState } from "react";
import "./Rekomendasi.css";

const API = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";
const CONTOH = "Makanan berat di bawah Rp15.000 buat makan malam";

export default function Rekomendasi() {
  const [permintaan, setPermintaan] = useState("");
  const [hasil, setHasil] = useState(null);
  const [memuat, setMemuat] = useState(false);
  const [status, setStatus] = useState("");
  const [galat, setGalat] = useState("");
  const controllerRef = useRef(null);

  async function cari(event) {
    event.preventDefault();
    setGalat("");
    setStatus("");
    setHasil(null);
    setMemuat(true);

    const controller = new AbortController();
    controllerRef.current = controller;
    setStatus("AI sedang mencocokkan permintaan dengan data kuliner. Biasanya perlu 10-30 detik.");

    try {
      const [itemsResponse, aiResponse] = await Promise.all([
        fetch(API + "/api/items", { signal: controller.signal }),
        fetch(API + "/api/ai/recommend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: permintaan }),
          signal: controller.signal,
        }),
      ]);
      const items = await itemsResponse.json().catch(() => null);
      const suggestions = await aiResponse.json().catch(() => null);

      if (!itemsResponse.ok) {
        throw new Error(items?.detail || "Data kuliner tidak dapat dimuat.");
      }
      if (!aiResponse.ok) {
        if (aiResponse.status === 422) {
          throw new Error("Tulis permintaan antara 10-500 karakter.");
        }
        throw new Error(
          suggestions?.detail || `Layanan AI gagal (${aiResponse.status}). Periksa konfigurasi API di backend.`,
        );
      }

      const itemById = new Map(items.map((item) => [item.id, item]));
      const rekomendasi = suggestions.map((saran) => {
        const item = itemById.get(saran.item_id);
        if (!item) throw new Error("AI mengembalikan tempat yang tidak ada di direktori.");
        return {
          id: item.id,
          nama: item.nama,
          kategori: item.kategori.nama,
          alamat: item.alamat,
          harga_rata_rata: item.harga_rata_rata,
          jam_buka: item.jam_buka,
          alasan: saran.alasan,
        };
      });
      setHasil(rekomendasi);
      setStatus("Selesai. Periksa rekomendasi sebelum digunakan.");
    } catch (error) {
      if (error.name === "AbortError") {
        setStatus("Permintaan dibatalkan.");
      } else if (error instanceof TypeError) {
        setGalat("Tidak dapat menghubungi API UTS. Pastikan FastAPI berjalan di port 8000.");
        setStatus("");
      } else {
        setGalat(error.message || "Terjadi kesalahan. Coba lagi.");
        setStatus("");
      }
    } finally {
      setMemuat(false);
      controllerRef.current = null;
    }
  }

  function batalkan() {
    controllerRef.current?.abort();
  }

  function ubahAlasan(index, alasan) {
    setHasil((sebelumnya) =>
      sebelumnya.map((item, i) => (i === index ? { ...item, alasan } : item)),
    );
  }

  return (
    <section className="halaman-rekomendasi">
      <div className="rekomendasi-kepala">
        <div>
          <h1>Cari yang cocok buatmu.</h1>
          <p>
            Ceritakan apa yang kamu cari. AI akan memilih dari tempat makan
            yang terdaftar di direktori.
          </p>
        </div>
        <span className="rekomendasi-cap">BANTUAN AI</span>
      </div>

      <form className="rekomendasi-form" onSubmit={cari} aria-busy={memuat}>
        <label htmlFor="permintaan-kuliner">Mau makan apa?</label>
        <textarea
          id="permintaan-kuliner"
          value={permintaan}
          onChange={(event) => setPermintaan(event.target.value)}
          minLength={10}
          maxLength={500}
          required
          rows={4}
          placeholder="Misalnya: makanan berat di bawah Rp15.000 buat makan malam"
          aria-describedby="panduan-permintaan"
        />
        <div className="rekomendasi-form-bawah">
          <span id="panduan-permintaan">{permintaan.length}/500 karakter</span>
          <button
            className="contoh-permintaan"
            type="button"
            onClick={() => setPermintaan(CONTOH)}
            disabled={memuat}
          >
            Pakai contoh
          </button>
        </div>
        <div className="rekomendasi-aksi">
          <button type="submit" disabled={memuat}>
            {memuat ? "Sedang mencari..." : "Tunjukkan pilihan"}
          </button>
          {memuat && (
            <button className="tombol-batal" type="button" onClick={batalkan}>
              Batal
            </button>
          )}
        </div>
      </form>

      {status && (
        <p className="rekomendasi-status" role="status" aria-live="polite">
          {status}
        </p>
      )}
      {galat && <p className="rekomendasi-galat" role="alert">{galat}</p>}

      {hasil && (
        <section className="rekomendasi-hasil" aria-labelledby="judul-hasil">
          <div className="rekomendasi-hasil-kepala">
            <div>
              <h2 id="judul-hasil">Pilihan untukmu</h2>
              <p className="rekomendasi-disclaimer">
                Periksa harga dan jam buka sebelum berangkat.
              </p>
            </div>
            <span className="label-ai">Dibuat AI</span>
          </div>
          {hasil.map((item, index) => (
            <article className="rekomendasi-item" key={item.id}>
              <div className="rekomendasi-item-kepala">
                <div>
                  <span className="kategori-tag">{item.kategori}</span>
                  <h3>{item.nama}</h3>
                </div>
                <span className="rekomendasi-harga">
                  Rp{Number(item.harga_rata_rata).toLocaleString("id-ID")}
                </span>
              </div>
              <dl className="rekomendasi-rincian">
                <dt>Alamat</dt><dd>{item.alamat}</dd>
                <dt>Jam buka</dt><dd>{item.jam_buka}</dd>
              </dl>
              <label htmlFor={`alasan-${item.id}`}>
                Alasan rekomendasi <span>(bisa diedit)</span>
              </label>
              <textarea
                id={`alasan-${item.id}`}
                value={item.alasan}
                onChange={(event) => ubahAlasan(index, event.target.value)}
                maxLength={300}
                rows={2}
              />
            </article>
          ))}
        </section>
      )}
    </section>
  );
}
