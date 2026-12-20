# 🛠️ Daftar Tool & Skill Muse Konten

> Semua tool dan skill yang ada dan bisa dipakai **sekarang**, per **20 Desember 2026**.
> Karakter tetap: **Muko V2 Chibi (stickman)** · Suara narasi tetap: **Helio** · Cerita/sejarah: **Lily**

![Status](https://img.shields.io/badge/status-aktif-brightgreen)
![Custom Skills](https://img.shields.io/badge/custom_skills-16-blue)
![System Skills](https://img.shields.io/badge/system_skills-59-purple)
![Platform](https://img.shields.io/badge/platform-6-orange)

## 📊 Ringkasan

| Kategori | Jumlah | Keterangan |
| --- | ---: | --- |
| Custom skill (milik Muse Konten) | 16 | Dibuat/diadaptasi khusus untuk produksi & posting |
| System skill (bawaan Muse) | 59 | Skill umum yang selalu tersedia |
| Tool lokal terpasang | 10+ | Di komputer Muse, jalan otomatis tanpa tab |
| Platform terhubung | 6 | X, YouTube, TikTok, Instagram, Threads, Facebook |
| Katalog connector tersedia | 361 | Bisa dihubungkan bila dibutuhkan, belum semuanya terhubung |

---

## 🎬 Tool Produksi Video (terpasang & terbukti)

| Tool | Versi / Status | Fungsi | Catatan |
| --- | --- | --- | --- |
| **Lemo-Opuscar** | ✅ Terpasang, terbukti | Film pendek dari kode, 99 gaya | Pengganti Claude untuk video cerita/sejarah; 1 film ±30–60 menit |
| **stickman-skill** | ✅ Terpasang, terbukti | Animasi stickman dari kode, render MP4 | Gaya rotasi; vertikal 1080×1920; mulut mengikuti timing kata |
| **Muko V2 Chibi** | ✅ Karakter tetap | Avatar stickman untuk semua video kode | Kepala besar, tangan diam menggantung di samping badan |
| **Remotion** | ✅ Terbukti | Motion graphics (gaya Scribble/GRVT) | Teks bergerak, logo, infografik; audio turun ±3 dB saat render |
| **Manim** | ✅ 0.22.1 | Animasi diagram & angka | Vertikal butuh `frame_width=4.5`, `frame_height=8.0`; tanpa LaTeX |
| **Blender** | 🧪 5.3.0, percobaan | Karakter 3D Muko | Model v2 selesai, belum ada rig/tulang; CPU kecil, pakai Eevee/sample rendah |
| **FFmpeg** | ✅ 8.1.2 | Rakit video, musik, teks, subtitle | Dipakai di hampir semua produksi |
| **WhisperX** | ✅ Terpasang | Transkripsi + timing per kata | Model tiny; untuk lip-sync & subtitle kata-per-kata |
| **Node.js** | ✅ v24.22.1 | Runtime Remotion, Lemo, stickman | Syarat Lemo: Node ≥ 20 |
| **Python** | ✅ 3.12.3 | Script Blender, Manim, WhisperX | Syarat Lemo: Python ≥ 3.11 |
| **Playwright** | ✅ Di venv stickman | Render frame animasi stickman | Auto-install & unduhan Kokoro dimatikan |
| **TTS Muse** | ✅ Helio (tetap) / Lily | Narasi suara | Helio = video harian; Lily = cerita & sejarah, tempo santai |
| **Gemini Omni 1.2 Flash** | ✅ Browser cloud | Klip video AI 3–10 detik dari gambar referensi | Pakai avatar Muko asli sebagai referensi |
| **Flow Music (Lyria 3.5)** | ✅ Browser cloud | Musik latar | Minimal 60 detik, dipotong untuk Shorts |
| ~~Google Flow~~ | ❌ **Tidak dipakai lagi** | — | Keputusan 19 Des 2026: pakai tool & skill yang diberikan pengguna |

### ⏳ Belum terpasang (menunggu persetujuan)

- [ ] **HyperFrames** — render MP4 dari HTML, caption/teks kinetik, CLI lokal tanpa GPU *(rekomendasi #1 dari analisa 33 repo, 19 Des 2026)*
- [ ] **Remotion Skills (manual)** — baca/adaptasi untuk caption & teks
- [ ] **Openverse** — pencarian foto/audio berlisensi untuk arsip sejarah

---

## ⭐ Custom Skill (16) — khusus Muse Konten

| # | Skill | Fungsi |
| ---: | --- | --- |
| 1 | `lemo-opuscar` | Film dari kode, 99 gaya — brief → treatment → render → self-check |
| 2 | `lemo_film_character_and_history` | Aturan karakter & sejarah di film Lemo: model sheet, arsip asli, lisensi |
| 3 | `stickman-skill` | Animasi stickman Muko dari kode untuk Muse Konten |
| 4 | `remotion_skills` | Indeks 13 sub-skill Remotion (caption, teks, transisi, dll.) |
| 5 | `motion_design_skill` | Motion design untuk video |
| 6 | `video_skenario_apa_jika` | Video what-if vertikal ±60 detik, narasi + musik |
| 7 | `video_production_verification` | Verifikasi suara narasi yang benar-benar ter-render |
| 8 | `anatomy` | Figur/instrumen teknis digambar dari kode |
| 9 | `anatomy_reveal` | Reveal objek 3D bagian demi bagian dari dimensi asli |
| 10 | `hairline` | Figur garis isometrik interaktif, satu file HTML |
| 11 | `social_publishing_preflight_checks` | Cek panjang teks/caption tiap platform sebelum persetujuan |
| 12 | `social_publishing_caption_durability` | Caption persis disimpan di antrean sebelum posting |
| 13 | `social_publishing_slot_guard` | Slot posting hanya janji bila file video sudah ada & disetujui |
| 14 | `social_publishing_tab_share_guard` | Tab yang dibagikan ≠ perintah posting sekarang |
| 15 | `social_publishing_approval_tap_guard` | Peringatan ketukan persetujuan per platform |
| 16 | `social_publishing_auto_comment_replies` | Balas komentar otomatis tanpa persetujuan per balasan |

> Catatan: `anatomy`, `anatomy_reveal`, dan `hairline` sudah disetujui sejak 18 Nov 2026, tapi belum pernah dijalankan untuk video sungguhan.

---

## 🧩 System Skill (59) — bawaan Muse

### Konten, Media & Publikasi
- [x] `social-publishing` — publikasi konten sosial media
- [x] `social-content-performance` — ide & performa konten
- [x] `generate_podcast` — buat episode podcast/briefing audio
- [x] `spoken-audio` — voice note & narasi audio
- [x] `transcribe-recordings` — transkripsi audio/video
- [x] `image-search` — cari gambar publik dari kata kunci
- [x] `media-library` — cari foto di perpustakaan pengguna
- [x] `music-discovery` — cari & putar musik, buat playlist
- [x] `smb-product-shots` — foto produk untuk jualan
- [x] `advertising-campaigns` — kampanye iklan
- [x] `customer-outreach` — menjangkau pelanggan

### Dokumen, Pengetahuan & Produktivitas
- [x] `documents` — dokumen, PDF, spreadsheet, presentasi
- [x] `knowledge-organization` — catatan & dokumen (Notion, Drive, dll.)
- [x] `email-management` — kelola email
- [x] `messaging` — kirim pesan atas nama pengguna
- [x] `scheduling` — jadwal & pertemuan lintas zona waktu
- [x] `meeting-follow-up` — tindak lanjut rapat
- [x] `task-management` — daftar tugas
- [x] `goals` — tujuan jangka panjang
- [x] `form-design` — desain formulir
- [x] `translation` — terjemahan
- [x] `file-hosting` — bagikan file dengan tautan aman
- [x] `wide-research` — riset besar dengan banyak agen
- [x] `proactive-work` — kerja proaktif di latar belakang
- [x] `self-awareness` — jawab pertanyaan tentang keadaan workspace
- [x] `share-ideas` — publikasikan Idea Muse
- [x] `forget` — lupakan informasi atas permintaan pengguna
- [x] `muse_db` — inspeksi database Muse (read-only)

### Bisnis & Keuangan
- [x] `business-brief` — ringkasan bisnis
- [x] `business-finance` — keuangan bisnis
- [x] `financial-planning` — anggaran & rencana keuangan
- [x] `mortgage-comparison` — bandingkan KPR
- [x] `store-operations` — operasional toko
- [x] `shopping` — cari, bandingkan & beli produk
- [x] `remember-products` — simpan daftar produk
- [x] `marketplaces` — jual-beli barang bekas
- [x] `groceries` — belanja bahan makanan
- [x] `food-ordering` — pesan makanan

### Perjalanan & Tempat
- [x] `trip-planning` — rencana perjalanan
- [x] `trip-transport` — transport selama perjalanan
- [x] `flight-booking` — pesan tiket pesawat
- [x] `flight-tracking` — pantau status penerbangan
- [x] `hotel-booking` — pesan hotel/penginapan
- [x] `experience-booking` — pesan pengalaman/aktivitas
- [x] `event-tickets` — tiket acara
- [x] `restaurant-reservations` — reservasi restoran
- [x] `place-discovery` — cari tempat (restoran, kafe, dll.)
- [x] `home-search` — cari rumah
- [x] `home-control` — kontrol perangkat rumah

### Kesehatan & Gaya Hidup
- [x] `fitness-tracking` — aktivitas, tidur, pemulihan
- [x] `workout-planning` — program latihan
- [x] `health-review` — ringkasan catatan kesehatan

### Sistem & Lainnya
- [x] `custom-connector-setup` — hubungkan layanan baru lewat API/MCP
- [x] `device-data` — kontak & kalender dari perangkat
- [x] `live-page-checks` — cek harga/stok halaman produk
- [x] `wearables-comms` — komunikasi perangkat wearable
- [x] `subscription-status` — status langganan Muse
- [x] `muse-early-access` — program early access Muse
- [x] `muse-feedback` — kirim masukan ke tim Muse

---

## 🔌 Akun & Connector Terhubung

| Layanan | Status | Dipakai untuk |
| --- | --- | --- |
| Instagram `@musekonten` | ✅ Terhubung | Posting Reels, balas komentar |
| Threads `@musekonten` | ✅ Terhubung | Posting video, balas komentar |
| Facebook | ✅ Terhubung | Posting Reels, balas komentar |
| Instagram Messages | ✅ Terhubung | Baca/kirim DM |
| GitHub `musekonten` | ✅ Terhubung | Repo, file, issue, PR |
| X `@MuseKonten` | 🔐 Login tersimpan | Posting lewat tab browser pengguna |
| TikTok `@musekonten` | 🔐 Login tersimpan | Unggah lewat TikTok Studio |
| YouTube | 🔐 Login Google tersimpan | Unggah Shorts |
| Claude AI | 🔐 Login tersimpan | Lewat browser pengguna (bukan untuk video lagi) |

> Katalog connector Muse berisi **361 layanan** (Gmail, Google Calendar/Docs/Drive, Spotify, Canva, Figma, dll.) yang bisa dihubungkan kapan pun dibutuhkan — belum semuanya terhubung ke akun ini.

---

## 📋 Aturan Produksi yang Berlaku

1. **Gaya video bervariasi** — rotasi: stickman, Lemo, motion graphics, infografik, 3D.
2. **Tanpa Google Flow** sejak 19 Des 2026 — pakai tool & skill dari pengguna.
3. **Teks di layar wajib** di setiap video, bukan hanya narasi.
4. **Riset + naskah dulu** sebelum produksi video narasi/cerita/sejarah.
5. **Persetujuan persis** untuk video + caption sebelum posting; balas komentar otomatis.
6. **Slot harian:** 12.00, 16.00, 19.30 WIB — slot kosong lebih baik daripada dipaksakan.
7. **Tool baru:** analisa dulu → uji kecil → laporkan kekurangan → baru dipakai sungguhan.

---

*Dibuat oleh Muko untuk Muse Konten · Terakhir diperbarui: 20 Desember 2026*
