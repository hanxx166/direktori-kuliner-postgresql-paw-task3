from html import escape
from pathlib import Path

OUTPUT = Path(__file__).with_name("diagram-tabel.svg")

WIDTH = 1200
HEIGHT = 760
PARTS = []


def add_text(x, y, text, size=18, weight="normal", color="#172b4d"):
    PARTS.append(
        f'<text x="{x}" y="{y}" font-size="{size}" '
        f'font-weight="{weight}" fill="{color}">{escape(text)}</text>'
    )


def draw_table(x, y, width, title, rows):
    header_height = 62
    row_height = 58
    height = header_height + len(rows) * row_height

    PARTS.append(
        f'<rect x="{x}" y="{y}" width="{width}" height="{height}" '
        'rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>'
    )
    PARTS.append(
        f'<path d="M{x + 14},{y} h{width - 28} '
        f"a14,14 0 0 1 14,14 v{header_height - 14} "
        f'h-{width} v-{header_height - 14} a14,14 0 0 1 14,-14 z" '
        'fill="#155e75"/>'
    )

    add_text(x + 22, y + 40, title, size=23, weight="bold", color="#ffffff")

    for index, row in enumerate(rows):
        row_y = y + header_height + index * row_height
        PARTS.append(
            f'<line x1="{x + 1}" y1="{row_y}" x2="{x + width - 1}" '
            f'y2="{row_y}" stroke="#e2e8f0" stroke-width="1"/>'
        )
        add_text(x + 22, row_y + 36, row, size=16)


PARTS.append(
    f'<svg xmlns="http://www.w3.org/2000/svg" width="{WIDTH}" '
    f'height="{HEIGHT}" viewBox="0 0 {WIDTH} {HEIGHT}">'
)
PARTS.append('<rect width="100%" height="100%" fill="#f8fafc"/>')

add_text(
    70,
    75,
    "Diagram Tabel Direktori Kuliner Sekitar Kampus",
    size=30,
    weight="bold",
)

# Garis relasi satu kategori ke banyak tempat makan.
PARTS.append(
    '<line x1="500" y1="407" x2="700" y2="407" ' 'stroke="#0f766e" stroke-width="4"/>'
)
add_text(523, 392, "1", size=18, weight="bold", color="#0f766e")
add_text(669, 392, "N", size=18, weight="bold", color="#0f766e")
add_text(565, 385, "memiliki", size=15, color="#475569")

draw_table(
    70,
    350,
    430,
    "kategori",
    [
        "id : BIGINT (PK, identity)",
        "nama : VARCHAR(50) (wajib, unik)",
    ],
)

draw_table(
    700,
    233,
    430,
    "tempat_makan",
    [
        "id : BIGINT (PK, identity)",
        "nama : VARCHAR(120) (wajib)",
        "kategori_id : BIGINT (FK, wajib)",
        "alamat : VARCHAR(255) (wajib)",
        "harga_rata_rata : INTEGER (>= 0)",
        "jam_buka : VARCHAR(100) (wajib)",
    ],
)

add_text(
    70,
    665,
    "Relasi: tempat_makan.kategori_id mengacu ke kategori.id",
    size=17,
    weight="bold",
)
add_text(
    70,
    698,
    "Constraint lain: nama kategori unik; kolom teks wajib tidak boleh kosong.",
    size=16,
    color="#475569",
)

PARTS.append("</svg>")

OUTPUT.write_text("\n".join(PARTS), encoding="utf-8")
print(f"Diagram dibuat: {OUTPUT}")
