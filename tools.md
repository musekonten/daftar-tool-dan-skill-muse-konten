# 🛠️ Tool Bikin Video — Install & Perintah Siap Copy-Paste

Syarat dasar: **Node.js ≥ 20**, **Python ≥ 3.11**, **FFmpeg**.

```bash
node -v      # cek versi Node
python3 --version
ffmpeg -version
```

---

## 1. Lemo-Opuscar — film dari kode, 99 gaya

```bash
git clone https://github.com/lemomo-ai/lemo-opuscar
cd lemo-opuscar
# ikuti panduan di repo: pilih gaya -> brief -> TREATMENT.md -> render
# vertikal 1080x1920 bisa lewat opsi --size
```

Skill adaptasinya: [`skills/lemo-opuscar/SKILL.md`](skills/lemo-opuscar/SKILL.md)

## 2. stickman-skill — animasi stickman render MP4

```bash
git clone https://github.com/krishnagoswami52/stickman-skill
cd stickman-skill
# Matikan auto-install & unduhan model suara bila kamu memakai
# file suara narasimu sendiri (didukung resmi).
```

Skill adaptasinya: [`skills/stickman-skill/SKILL.md`](skills/stickman-skill/SKILL.md)

## 3. Remotion — motion graphics dari React

```bash
npx create-video@latest --skills   # proyek baru + agent skills
cd nama-proyekmu
npm install
npm run dev                        # preview di Remotion Studio
npx remotion render src/index.ts NamaKomposisi out/video.mp4
```

Contoh komponen judul animasi: [`contoh/remotion-judul.tsx`](contoh/remotion-judul.tsx)
Catatan: render Remotion menurunkan audio ±3 dB — naikkan gain narasi +3 dB.

## 4. Manim — animasi diagram & angka

```bash
python3 -m venv venv && source venv/bin/activate
pip install manim
manim render -qm contoh/manim-vertikal.py JudulVertikal
```

Contoh vertikal 1080×1920: [`contoh/manim-vertikal.py`](contoh/manim-vertikal.py)
Catatan: layout vertikal butuh `config.frame_width=4.5` dan `config.frame_height=8.0`.
Tanpa LaTeX, pakai `Text` (Pango), bukan `Tex`/`MathTex`.

## 5. WhisperX — subtitle & timing per kata

```bash
python3 -m venv venv && source venv/bin/activate
pip install whisperx
whisperx narasi.mp3 --model small --language id --output_format srt
```

Timing per kata dari WhisperX dipakai untuk menggerakkan mulut karakter
(lip-sync) dan subtitle kata-per-kata.

## 6. FFmpeg — rakit video, musik, teks, subtitle

```bash
# Gabung video + narasi + musik latar (musik dipelankan)
ffmpeg -i video.mp4 -i narasi.mp3 -i musik.mp3 \
  -filter_complex "[2:a]volume=0.15[m];[1:a][m]amix=inputs=2[a]" \
  -map 0:v -map "[a]" -c:v copy -shortest hasil.mp4

# Tempel subtitle ke video (burn-in)
ffmpeg -i video.mp4 -vf "subtitles=subtitle.srt" -c:a copy hasil.mp4

# Potong 15 detik pertama (mis. musik untuk Shorts)
ffmpeg -i musik.mp3 -t 15 -c copy musik-15-detik.mp3

# Ubah ke vertikal 1080x1920 dengan latar blur
ffmpeg -i video.mp4 -filter_complex \
  "[0:v]scale=1080:1920,boxblur=20[bg];[0:v]scale=1080:-2[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2" \
  -c:a copy vertikal.mp4

# Naikkan volume narasi +3 dB
ffmpeg -i video.mp4 -af "volume=3dB" -c:v copy hasil.mp4
```

## 7. Blender — karakter 3D

Unduh dari https://www.blender.org/download/ (tarball resmi bisa jalan
tanpa install). Di komputer tanpa GPU: pakai render **Eevee** atau
**Cycles sample rendah** supaya tidak terlalu lambat.

## 8. Karakter Muko V2 (kode siap pakai)

`karakter-muko-v2/muko-chars.js` adalah ekstensi untuk engine
stickman-skill (Canvas2D). Muat engine-nya dulu (butuh fungsi `limb()`
dan `ik()` dari `engine/core.js`), lalu:

```js
// pose API sama seperti drawPerson di engine stickman-skill:
// x, y, s, face, breath, look, blink, mouth, open, hands, walk, dll.
drawMuko(x, MUKO, pose, MUKO_VARIANTS.v2);  // v2 = Chibi kepala besar (terpilih)
```

Detail palet warna, parameter rig, dan aturan pose:
[`karakter-muko-v2/desain.md`](karakter-muko-v2/desain.md)
