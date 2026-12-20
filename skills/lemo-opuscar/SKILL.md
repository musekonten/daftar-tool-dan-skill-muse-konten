# Lemo-Opuscar — film dari kode, 99 gaya

Buat film pendek yang dibuat sepenuhnya dengan kode, dalam salah satu gaya
pustaka Lemo-Opuscar (mis. Swiss Motion Graphics, Whiteboard Explainer,
Sketchnote, Isometric Infographic, Data Storytelling, Caption News).
Pakai saat pengguna minta video / film / short / promo / explainer / animasi
dalam gaya yang disebutkan namanya, saat mereka minta film tentang topiknya
tapi belum pilih gaya (bantu pilihkan), saat mereka mau mengubah gaya jadi
gaya mereka sendiri, membuat gaya baru dari halaman kosong, atau memakai gaya
yang sudah mereka simpan. Bukan untuk edit / potong / konversi file video
yang sudah ada.

## Pustaka sudah terpasang di mesin ini

- Repo: https://github.com/lemomo-ai/lemo-opuscar
- Salinan lokal (sparse, tanpa demo film): `~/workspace/tools/lemo-opuscar`
  (LIB). Commit yang dicek 29 Nov 2026: main, 99 style, 15 kategori.
- Panduan di LIB — baca sebelum produksi:
  - `AGENTS.md` — alur kerja: Start, Style and story, Finding the style, Workflow
  - `DIRECTOR.md` — penyutradaraan: cerita, suara, ritme, kamera, self-check, delivery
  - `TECHNIQUE.md` — pembangunan: render frame-by-frame, voice, musik, mixing
  - `MY-STYLES.md` — mengubah gaya jadi gaya sendiri / gaya dari kosong
  - `core/README.md` — perintah dan flag alat di `core/`
  - `styles/<slug>/STYLE.md` — aturan tetap tiap gaya (tampilan, warna, tipografi,
    gerakan, kamera, suara, jebakan). Jangan ubah isinya untuk satu film.
- Daftar 99 gaya lengkap ada di `AGENTS.md` bagian "Finding the style"
  (style-list), dan galeri demo: https://lemomo-ai.github.io/lemo-opuscar/
- Folder style di LIB belum diunduh semua (hemat tempat). Ambil satu gaya
  saat dibutuhkan saja, misal lewat GitHub web / raw, atau
  `git sparse-checkout add styles/<slug>` dari LIB. Jangan unduh ke-99 demo
  sekaligus. Jangan kerjakan film di dalam `styles/` atau `core/` — salin
  yang perlu ke folder proyek film.

## Cara kerja (diadaptasi dari SKILL.md asli untuk Muse)

1. **Pilih gaya dulu.** Kalau pengguna belum pilih, tawarkan 2–3 gaya yang
   cocok dengan topiknya. Gaya yang ditandai ✦ butuh image generator
   (Manga Panels, Text Flash Cuts, Comic History Cartoon) — tanpa itu film
   gaya tersebut tidak bisa dimulai, tawarkan gaya lain.
2. **Brief sekali saja.** Tanyakan dalam satu pesan: hal tentang topik yang
   tidak bisa diputuskan sendiri (fakta, nama/logo/produk yang wajib muncul);
   materi milik pengguna (rekaman suara / suara pilihan, musik, foto, logo,
   font); bahasa film (default: bahasa yang dipakai pengguna — untuk
   Muse Konten: Bahasa Indonesia); mau lihat storyboard dulu atau tidak
   (default: tidak). Rangkum brief singkat, lalu mulai. Jangan tanya lagi.
3. **Treatment dulu, demo belakangan.** Tulis `TREATMENT.md` di folder
   proyek dengan tiga struktur kandidat dan pilihanmu (DIRECTOR.md §4),
   sebelum membuka `DEMO.md` atau kode demo. Demo hanya untuk belajar
   teknik (brush engine, rig, shader, mix), bukan meniru cerita/shot-nya.
   Pengecualian: gaya Edit & Documentary yang dipotong dari materi nyata —
   kumpulkan materinya dulu.
4. **Lihat.** Render style frame / model sheet dengan kode gambar yang
   sebenarnya, cek terhadap `STYLE.md` (DIRECTOR.md §5).
5. **Storyboard hanya kalau pengguna minta** — berhenti dan tunggu
   persetujuan. Kalau tidak diminta, jangan berhenti.
6. **Produksi.** Voice → cek → musik (bisa paralel) → animasi → mix →
   render (TECHNIQUE.md). Folder proyek: `<nama>/` di folder tempat
   pengguna memulai (huruf kecil, angka, hyphen). Jalankan alat dari LIB
   dengan path absolut proyek, misal
   `cd "$LIB" && node core/render/still.mjs "<project>" 1.5 3`.
7. **Self-check dan serahkan** apa yang DIRECTOR.md §11 daftarkan, di
   folder proyek, dan beri tahu pengguna lokasinya.

## Aturan Muse Konten (menimpa default pustaka)

- Pilihan utama ke depan (keputusan pengguna 4 Des 2026): pakai Lemo
  saja, ganti Claude. Claude harus menunggu pengguna menyambungkan /
  membagikan tab browser, sedangkan Lemo jalan otomatis di komputer
  Muse tanpa tab. Berlaku terutama untuk video cerita / what-if /
  sejarah yang selama ini butuh tab Claude. Jangan lagi minta tab
  Claude untuk video baru, dan jangan tunda video karena tab tidak datang.
- Bahasa: Indonesia. Narasi harian Muse Konten pakai Suara 2 (laki-laki
  muda, ceria, chibi) kecuali pengguna minta lain; video cerita/sejarah
  pakai narasi Lily dengan tempo santai. Jangan pakai TTS bawaan pustaka
  (Kokoro) sebagai pengganti tanpa persetujuan pengguna.
- Format: vertikal 1080×1920 untuk Shorts/Reels, 12–60 detik untuk slot
  harian (12.00 / 16.00 / 19.30 WIB), kecuali pengguna minta landscape
  (mis. promo LF Wallet 1920×1080).
- Setiap video wajib ada teks di layar, bukan hanya narasi.
- Karakter Muko: rambut abu-abu berlapis, sweater lavender, celana biru
  muda, sepatu kuning pucat, mata hitam bulat, senyum jahitan kecil.
  Pustaka menggambar karakter dengan kode — jangan biarkan Muko berubah
  jadi karakter lain. Kalau gaya tidak bisa mempertahankan Muko, buat
  gaya sendiri lewat MY-STYLES.md (mis. "Muko Swiss" / "Muko Whiteboard")
  dan simpan di `~/lemo-my-styles/`.
- Gaya harus bervariasi dan dirotasi — jangan pakai satu gaya terus.
- Produksi film pustaka butuh waktu agen 30–60 menit dan token besar.
  Jangan janjikan slot posting sebelum file videonya ada. Untuk slot
  harian yang mepet, cara Gemini/Remotion yang sudah terbukti tetap
  lebih cepat — itu pengecualian, bukan kembali ke Claude.
- Persetujuan tetap berlaku: video + caption persis harus disetujui
  pengguna sebelum dipublikasikan. Skill ini tidak mengubah aturan itu.

## Syarat sistem (sudah dicek 29 Nov 2026)

- Node v24.22.1 (butuh >=20) — lolos. ffmpeg 8.1.2 (butuh 7+) — lolos.
  Python 3.12.3 (butuh 3.11+) — lolos. `uv` belum terpasang.
- `setup.sh` di pustaka (`plugin/skills/lemo-opuscar/scripts/setup.sh`)
  TIDAK dijalankan saat instalasi skill ini, atas alasan keamanan:
  script itu mengunduh dan memasang paket npm/Python. Jalankan
  `sh setup.sh deps` (lalu `deps voice` / `deps music` bila perlu)
  hanya saat film pertama benar-benar mau dibuat, dan laporkan dulu
  apa yang akan dipasang. Paket inti di `package.json`:
  playwright-core ^1.63.0, three ^0.170.0. Paket Python inti di
  `requirements.txt`: numpy, scipy, soundfile, soxr, pillow, fonttools.
- Update pustaka: `git pull` di LIB, lalu `sh .../setup.sh deps` sekali
  bila ada paket inti yang berubah. Gaya sendiri di `~/lemo-my-styles/`
  tidak ikut terhapus saat update/uninstall.

## Gaya yang paling cocok untuk Muse Konten (dari analisa 29 Nov 2026)

- Swiss Motion Graphics (`styles/swiss-motion`) — teks besar + grid,
  paling dekat dengan gaya Scribble yang sudah terbukti.
- Whiteboard Explainer (`styles/whiteboard`), Sketchnote
  (`styles/sketchnote`), Chalkboard (`styles/chalkboard`) — edukasi kreator.
- Isometric Infographic (`styles/iso-infographic`), Data Storytelling
  (`styles/dataviz`) — infografik angka.
- Caption News (`styles/caption-news`), Text Flash Cuts ✦
  (`styles/text-flash-cuts`) — hook teks cepat.
- Mascot Screencast (`styles/living-screencast`) — maskot di layar.

## Lisensi

- Kode pustaka: MIT. Dokumen (`STYLE.md`, `DIRECTOR.md`, dll.): CC BY-NC 4.0,
  dengan izin tambahan membuat film sendiri, termasuk komersial/klien.
  Film yang dibuat dengan pustaka adalah milik pengguna, tanpa wajib kredit
  ("Made with Lemo-Opuscar" boleh, tidak wajib). Kredit pustaka:
  Lemo-Opuscar by Lemomo (LemoLab), https://github.com/lemomo-ai/lemo-opuscar
