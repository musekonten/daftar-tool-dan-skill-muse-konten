# Muko versi stickman — model sheet (19 Des 2026)

Satu karakter avatar untuk semua video Muse Konten (keputusan pengguna
19 Des 2026). Tiga varian desain untuk dipilih; yang terpilih dipakai terus
di semua gaya video yang digambar kode (stickman-skill, Lemo, motion
graphics). Tidak ada yang diposting dari folder ini.

## Sistem gambar

Basis: engine stickman-skill (krishnagoswami52/stickman-skill,
`~/workspace/tools/stickman-skill/skills/stickman/engine/`, Canvas2D) —
rig yang sama dengan video "Rekam Ulang Itu Normal" 18 Des 2026.
Ekstensi Muko ada di `muko-chars.js` folder ini: fungsi
`drawMuko(x, MUKO, pose, MUKO_VARIANTS.vX)` dengan pose API yang sama
persis seperti `drawPerson` engine (x, y, s, face, breath, look, blink,
brow, sad, mouth, mouthW, open, wide, laugh, tilt, hands, showH, tuck,
walk, feet, noLegs, noFace, bend), butuh `limb()` + `ik()` dari
engine/core.js. Jadi film stickman mana pun tinggal memuat muko-chars.js
dan mengganti panggilan karakternya — animasi, lip-flap (open), kedip,
jalan, semua tetap jalan.

Render contoh: `desain.html?v=v1|v2|v3` + `render.py`
(playwright dari `~/workspace/tools/stickman-skill/.venv`).

## Ciri wajib Muko (dari muko-avatar-referensi.png)

- Rambut abu-abu perak berlapis, belah tengah, helai panjang menyapu —
  ciri paling dikenali.
- Alis abu-abu tebal.
- Wajah krem, mata hitam bulat besar (dengan titik cahaya), senyum
  jahitan kecil (garis putus-putus), telinga kecil.
- Sweater/hoodie lavender, celana biru muda, sepatu kuning pucat.
- Kesan chibi laki-laki, ceria.

## Palet persis (semua varian sama)

| Bagian | Warna |
|---|---|
| Kulit/wajah/tangan | `#F7ECCB` |
| Sweater | `#CDBCEC` |
| Hoodie/kerah/garis lengan | `#AC93DA` |
| Rambut | `#C9CBD4` |
| Rambut lapisan gelap | `#A6A9B8` |
| Alis | `#9A9DAB` |
| Celana | `#9FB6CC` |
| Sepatu | `#F2DE8C` (sol bayangan rgba(0,0,0,.12)) |
| Mata/mulut (tinta) | `#2A2438` |

## Tiga varian

### V1 — Hoodie Muko, rig standar (`muko-stickman-v1.png`)
Paling dekat dengan stickman hoodie kemarin: proporsi rig asli engine
(HR 96, TH 235, TW 215, UA 102, FA 98, THIGH/SHIN 130), hoodie lavender
dengan tudung di belakang leher, rambut berlapis penuh (massa belakang +
poni helai menyapu + kunci samping + pita lapisan gelap + highlight).
Paling aman untuk animasi: semua pose/gerakan kemarin langsung cocok.

### V2 — Chibi kepala besar (`muko-stickman-v2.png`) — TERPILIH 19 Des 2026
Kepala jauh lebih besar (HR 130), badan lebih pendek (TH 168,
THIGH/SHIN 96, UA 80, FA 76), rambut lebih besar/menonjol (skala 1.15–
1.18), mata lebih besar (11×18). Paling mirip kesan avatar chibi asli
dan paling lucu di thumbnail. Catatan: tangan melambai harus diarahkan
lebih jauh keluar supaya tidak tertutup rambut besar.

Koreksi tangan istirahat (19 Des 2026, dari pratinjau gerak): target
tangan default lama (±94, di dalam siluet torso TW/2=104) membuat
tangan tampak di depan dada. Rig V2 sekarang punya `restHand:[128,166]`
— target tangan default (±128, 166), di samping badan sedikit di luar
siluet torso, lengan menggantung alami. Pose melambai/menunjuk/
memegang (target tangan eksplisit) tidak berubah. Parameter dan warna
V2 lain tidak diubah. Bukti visual: `uji-netral-v2.png`.

### V3 — Garis bersih sederhana (`muko-stickman-v3.png`)
Badan lebih ramping (TW 182), lengan/kaki lebih tipis (armW 42,
legW 46), tanpa tudung (sweater polos berkerah), rambut satu siluet
bersih tiga ujung. Paling terbaca di ukuran kecil dan paling gampang
digambar ulang di tool lain (Lemo/motion graphics).

## Parameter rig persis

Ada di `muko-chars.js` sebagai `MUKO_VARIANTS` (v1/v2/v3) — HR, TH, TW,
UA, FA, THIGH, SHIN, armW, legW, eyeW, eyeH, hair, hood. Jangan diubah
setelah varian dipilih, supaya identitas tidak bergeser antarvideo.

## Batasan sistem gambar

- Rambut digambar sebagai bentuk datar berlapis, bukan helai per helai
  seperti avatar plush — kesan berlapisnya dari poni menyapu + kunci
  samping + pita gelap + highlight.
- Tekstur bulu/fluffy tidak bisa di Canvas2D datar; diganti warna
  lavender polos dengan garis kerah dan keliman.
- Wajah menghadap depan/samping lewat `face` 1/-1 saja (seperti engine
  aslinya); tidak ada putaran kepala 3D.
- V2: proporsi beda dari rig standar, jadi koreografi tangan/prop dari
  film kemarin perlu disesuaikan titiknya (IK tetap menangani).
