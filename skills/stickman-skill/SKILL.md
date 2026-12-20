# Stickman Skill — animasi stickman dari kode untuk Muse Konten

Buat video animasi stickman pendek (MP4) yang dirender sepenuhnya dari kode
(Canvas 2D di Chromium headless + ffmpeg), tanpa model gambar/video AI dan
tanpa API key. Pakai saat pengguna minta video stickman, animasi garis,
atau gaya faceless story untuk Muse Konten. Bukan untuk edit video yang
sudah ada, dan bukan pengganti Muko — ini satu gaya rotasi tambahan.

## Pustaka sudah terpasang di mesin ini

- Repo: https://github.com/krishnagoswami52/stickman-skill (MIT; berbasis
  michxlai/stickman-skill; SFX Kenney CC0 di `skills/stickman/sfx/`)
- Salinan lokal: `~/workspace/tools/stickman-skill` (clone dangkal,
  commit d3f9321, dicek 18 Des 2026). Skill aslinya di
  `~/workspace/tools/stickman-skill/skills/stickman/` — sebut `SKILL`:
  - `SKILL.md` — alur asli (tanya dulu, storyboard, build, audit)
  - `references/` — style-bible, production, engine, film-craft,
    voiceover, sound, script-playbook, symbolic-beats, 3d, free-voice
  - `engine/` — core.js (canvas/layer/kamera), chars.js (rig tokoh),
    motion.js (jalan planted-foot, `talk()`), props.js, sets/
  - `scripts/` — new_film.py, build.py, stills.py, storyboard.py,
    audit.py, audio_kit.py (mix), align.py, tts.py, doctor.py
  - `templates/film_2d.js` — film contoh 12 detik (landscape, kafe)
- Python yang dipakai: venv khusus
  `~/workspace/tools/stickman-skill/.venv/bin/python`
  (venv `--system-site-packages`: numpy/scipy/Pillow dari sistem,
  paket `playwright` dipasang di venv saja, 18 Des 2026).
  Chromium headless shell yang sudah ada dipakai lewat symlink revisi
  di `~/.cache/ms-playwright/` — tidak ada unduhan browser baru.
- Folder proyek film: buat di `~/workspace/muse-konten/<nama>/film`
  dengan `new_film.py`, lalu tulis hanya `film/film.js` dan blok edit
  `film/audio_mix.py`. Jangan ubah file di repo pustaka.

## Larangan auto-install (keputusan keamanan, jangan dilanggar)

Script repo punya jalur instalasi otomatis. Semuanya DIMATIKAN untuk
Muse Konten — jangan jalankan, dan jangan biarkan agen lain menjalankannya:

- `scripts/doctor.py` — pip install numpy/scipy/pillow/playwright +
  `playwright install chromium`. TIDAK dijalankan; dependensi dicek manual.
- `scripts/tts.py` — pip install `kokoro-onnx` + unduh model Kokoro
  ±350 MB dari GitHub. TIDAK dipakai; narasi selalu file suara sendiri.
- `scripts/align.py` — pip install `pocketsphinx` (alignment Inggris saja).
  TIDAK dipakai untuk Bahasa Indonesia; pakai WhisperX yang sudah ada
  (`~/workspace/tools/whisperx/venv`) untuk timing kata.
- `new_film.py --3d` — `npm i three@0.169.0`. Jalur 3D belum diuji;
  pakai 2D kecuali pengguna minta 3D dan setuju instalasinya.

## Cara kerja (diadaptasi dari SKILL.md asli untuk Muse)

1. **Naskah + storyboard disetujui dulu.** Untuk video sungguhan (bukan
   uji), tampilkan naskah dan storyboard (tabel shot + gambar pratinjau
   dari `storyboard.py` atau stills sendiri) dan tunggu persetujuan
   pengguna sebelum render penuh. Ini aturan Muse Konten, menimpa
   default repo yang bertanya dulu mau storyboard atau tidak.
2. **Narasi dulu, timing mengikuti suara.** Rekam narasi satu take utuh
   (Suara 2 harian / Lily cerita), transkripsi + alignment kata dengan
   WhisperX, periksa tidak ada baris sisipan. Durasi film = jeda awal
   0,5 dtk + durasi narasi + ekor ±1 dtk. Cut shot diletakkan di jeda
   antar kalimat atau tepat sebelum kata yang diilustrasikan.
3. **Mulut wajib bergerak mengikuti narasi** (pelajaran Kamar Kos,
   4 Des 2026). Tanam timing kata WhisperX sebagai array `WORDS` di
   `film.js`; `open` tokoh yang berbicara = fungsi lip-flap dari timing
   kata (membuka saat kata diucapkan, 0 saat jeda). Tokoh yang
   mendengarkan mulutnya diam. `talk(t,a,b)` bawaan engine hanya
   berbasis waktu — jangan pakai itu sebagai satu-satunya gerak mulut.
   Ini lip-flap mengikuti kata, bukan lip-sync fonem per huruf; jangan
   klaim lebih dari itu.
4. **Teks besar di layar tiap adegan** (aturan Muse Konten). Engine
   tidak menyediakan teks; gambar sendiri di `film.js` setelah `comp()`
   (font sistem tebal, putih dengan outline gelap, di sepertiga atas,
   maks 2 baris, tidak terpotong tepi).
5. **Vertikal 1080x1920 lewat adaptasi salinan film** (terbukti di uji
   18 Des 2026, lihat di bawah): di folder film, ubah `core.js`
   `const W=1920,H=1080` → `W=1080,H=1920` dan canvas di `index.html`
   jadi `width=1080 height=1920`. Set bawaan (cafe/street/room)
   dirancang untuk dunia landscape lebar — untuk vertikal, gambar latar
   sendiri di `film.js` dan pakai rig tokoh + props saja. Kamera
   `cam()` memakai koordinat dunia = koordinat layar vertikal.
6. **Stills dulu, baru render.** Cek frame di momen tersibuk (termasuk
   mulut terbuka vs tertutup dan teks tidak terpotong), perbaiki,
   lalu `build.py film --out <nama>.mp4 --jobs 2`. Render per shot,
   bisa dilanjutkan; perbaikan satu shot pakai `--shots N`, perbaikan
   suara pakai `--audio-only`.
7. **Audio:** `audio_mix.py` — `m.voice("vo.mp3", at=.5)` untuk file
   narasi sendiri, musik bed kode `m.music(mood="hopeful")` atau file
   musik pengguna, SFX CC0 seperlunya. PERHATIAN: `audio_kit.py`
   menormalkan hasil ke ±-17 LUFS, bukan -14. Normalkan ulang file
   akhir ke -14 LUFS (ffmpeg loudnorm / gain terukur, peak ≤ -1 dBFS)
   sebelum diserahkan.
8. **Self-check sebelum serahkan:** ffprobe (1080x1920, 30 fps, durasi),
   transkripsi file akhir (semua baris hadir, tanpa sisipan), frame
   contoh dari file jadi (tokoh terbaca, mulut bergerak, teks utuh),
   loudness -14 LUFS + peak, tidak ada frame hitam. Audit bawaan
   `audit.py` tetap jalan di akhir build.py, tapi contact sheet-nya
   mengasumsikan landscape (scale 320:180) — untuk vertikal buat
   sheet sendiri. Laporkan cacat dengan jujur; jangan klaim cek yang
   tidak dijalankan. Asisten tidak bisa mendengar mix — ukur, dan
   minta pengguna mendengarkan.

## Aturan Muse Konten (menimpa default pustaka)

- Bahasa: Indonesia. Narasi harian Suara 2 (laki-laki muda, ceria,
  chibi — Polite Sprout `avocado_v2:qvd_01937`), cerita/sejarah Lily
  tempo santai. Jangan pakai Kokoro/TTS bawaan repo.
  Catatan uji 18 Des 2026: CLI `/opt/hatch/bin/tts` di mesin ini tidak
  menemukan ID `avocado_v2:qvd_01937` di katalognya dan menggantinya
  dengan Helio (`avocado_v2:MAI_03`) — periksa substitusi yang
  dilaporkan CLI dan sampaikan ke pengguna bila suara yang dipakai
  bukan Suara 2 persis.
- Format: vertikal 1080x1920, 20-60 detik untuk slot harian
  (12.00 / 16.00 / 19.30 WIB), kecuali pengguna minta lain.
- Setiap video wajib teks di layar, bukan hanya narasi.
- Tokoh engine BUKAN stickman garis klasik dan BUKAN Muko: badan
  terisi warna, kepala bulat besar, hoodie (HERO koral, FRIEND
  mustard berkepala hitam, WOMAN, STRANGER, GUEST_A/B). Jangan
  gambarkan hasilnya sebagai "garis" dan jangan biarkan tokoh ini
  menggantikan Muko di video Muko. Identitas tokoh konsisten antar
  shot karena rig-nya tetap — itu kelebihannya.
- Gaya harus bervariasi dan dirotasi — stickman satu gaya visual
  (palet senja ungu-koral); jangan pakai terus-menerus.
- Persetujuan tetap berlaku: naskah/storyboard dulu, lalu video +
  caption persis disetujui pengguna sebelum dipublikasikan.

## Syarat sistem (dicek 18 Des 2026)

- Python 3.12.3, Node v24.22.1, ffmpeg 8.1.2 — lolos.
- numpy, scipy, Pillow: sudah ada di sistem. Playwright (Python):
  dipasang di venv khusus repo ini saja. Chromium: headless shell
  yang sudah ada (revisi 1243) dipakai lewat symlink revisi 1259 —
  bila Playwright diperbarui dan symlink putus, perbaiki symlink-nya,
  jangan unduh browser baru tanpa memberi tahu pengguna.
- Render CPU saja, tanpa GPU. Klaim README ±4 menit untuk 30 detik 2D
  di 2 core; terukur di mesin ini 18 Des 2026: 3 mnt 54 dtk untuk
  film vertikal 26 detik (780 frame, `--jobs 2`), di luar waktu
  narasi/WhisperX/stills.

## Batasan jujur

- Satu gaya visual saja (bukan 20 gaya seperti doorlessai). Set latar
  bawaan landscape; latar vertikal harus digambar sendiri per film.
- Vertikal bukan fitur bawaan — hasil adaptasi dua baris di salinan
  film (core.js + index.html); storyboard/stills/audit bawaan masih
  mengasumsikan landscape dan perlu sheet sendiri untuk vertikal.
- Mulut: lip-flap dari timing kata yang kita tanam sendiri; engine
  hanya menyediakan `open` (oval) dan `talk()` berbasis waktu.
- Loudness bawaan -17 LUFS; normalisasi -14 LUFS langkah tambahan.
- Proyek muda (5 commit, tanpa rilis saat dianalisa 18 Des 2026);
  kualitas gerak tangan/kaki perlu dicek di stills tiap film
  (tangan menyentuh yang dipegang, siku tidak menekuk ke depan,
  kaki tidak meluncur — audit.py memeriksa sebagian).
- Jalur 3D belum diuji dan butuh instalasi npm three — jangan
  janjikan sebelum diuji.

## Lisensi

Kode dan dokumen MIT (berbasis michxlai/stickman-skill). SFX Kenney
CC0. Film yang dibuat adalah milik pengguna. Kredit boleh, tidak wajib:
stickman-skill by krishnagoswami52 / michxlai,
https://github.com/krishnagoswami52/stickman-skill
