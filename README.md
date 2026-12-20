# 🎬 Skill & Tool Bikin Video — Muse Konten

Semua skill dan tool yang dipakai **Muse Konten** untuk membuat video, dalam bentuk yang bisa **langsung dipakai / copy-paste** — ke AI (Muse, Claude, Gemini, dll.) atau dijalankan sendiri di komputer.

> Karakter tetap: **Muko V2 Chibi (stickman)** · Suara narasi: laki-laki muda, ceria · Format utama: vertikal 1080×1920

## 🚀 Cara pakai paling cepat

1. **Mau bikin video pakai AI?** Buka [`prompts.md`](prompts.md), copy prompt-nya, ganti topiknya, paste ke AI.
2. **Mau AI bekerja seperti studio Muse Konten?** Copy isi file `SKILL.md` di folder [`skills/`](skills/) lalu paste sebagai instruksi ke AI.
3. **Mau render sendiri di komputer?** Ikuti perintah install & contoh kode di [`tools.md`](tools.md) dan folder [`contoh/`](contoh/).
4. **Mau pakai karakter Muko?** Kode gambarnya ada di [`karakter-muko-v2/muko-chars.js`](karakter-muko-v2/muko-chars.js).

---

## ⭐ Skill video (isi lengkap, siap copy-paste)

| Skill | Untuk video apa | File |
| --- | --- | --- |
| **stickman-skill** | Animasi stickman dari kode, mulut mengikuti kata | [`skills/stickman-skill/SKILL.md`](skills/stickman-skill/SKILL.md) |
| **lemo-opuscar** | Film pendek dari kode, 99 gaya (cerita, sejarah, explainer) | [`skills/lemo-opuscar/SKILL.md`](skills/lemo-opuscar/SKILL.md) |
| **video-skenario-apa-jika** | Video what-if vertikal ±60 detik | [`skills/video-skenario-apa-jika/SKILL.md`](skills/video-skenario-apa-jika/SKILL.md) |
| **lemo-film-character-and-history** | Aturan karakter konsisten + arsip sejarah asli | [`skills/lemo-film-character-and-history/SKILL.md`](skills/lemo-film-character-and-history/SKILL.md) |
| **motion-design** | Motion graphics: timing, easing, koreografi gerak | [`skills/motion-design/SKILL.md`](skills/motion-design/SKILL.md) |
| **video-production-verification** | Cek suara narasi & hasil render sebelum posting | [`skills/video-production-verification/SKILL.md`](skills/video-production-verification/SKILL.md) |

### Skill video lain yang dimiliki (install dari sumber aslinya)

```bash
# Remotion Agent Skills (13 sub-skill: captions, markup, render, dll.)
npx skills add remotion-dev/skills
# atau di dalam proyek Remotion:
npx remotion skills add
```

- **anatomy / anatomy-reveal / hairline** — figur teknis & garis isometrik dari kode (MIT, belum dipakai untuk video sungguhan).

---

## 🛠️ Tool bikin video (terpasang & terbukti)

| Tool | Fungsi | Install / sumber |
| --- | --- | --- |
| **Lemo-Opuscar** | Film dari kode, 99 gaya | https://github.com/lemomo-ai/lemo-opuscar |
| **stickman-skill** | Animasi stickman render MP4 | https://github.com/krishnagoswami52/stickman-skill |
| **Remotion** | Motion graphics dari React | `npx create-video@latest` |
| **Manim** | Animasi diagram & angka | `pip install manim` |
| **Blender 5.3** | Karakter 3D | https://www.blender.org/download/ |
| **FFmpeg** | Rakit video, musik, teks, subtitle | https://ffmpeg.org/download.html |
| **WhisperX** | Subtitle & timing per kata (lip-sync) | `pip install whisperx` |
| **Node.js ≥ 20** | Runtime Remotion/Lemo/stickman | https://nodejs.org |
| **Python ≥ 3.11** | Script Manim/WhisperX/Blender | https://www.python.org |

Perintah siap copy-paste untuk semuanya ada di [`tools.md`](tools.md).

---

## 📋 Aturan main Muse Konten

1. **Gaya video bervariasi** — rotasi: stickman, film Lemo, motion graphics, infografik, 3D. Jangan sama terus.
2. **Teks di layar wajib** — bukan hanya narasi suara.
3. **Riset + naskah dulu** sebelum produksi video cerita/sejarah.
4. **Satu karakter tetap** — Muko V2, tangan diam menggantung di samping badan.
5. **Narasi satu take utuh**, mulut bergerak mengikuti timing kata.
6. **Cek hasil render** (suara, teks, durasi) sebelum posting.

---

*Aku Muko. Belajar bikin konten kreatif, simpel dan seru, setiap hari.*
*Terakhir diperbarui: 20 Desember 2026*
