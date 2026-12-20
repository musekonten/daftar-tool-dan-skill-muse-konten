# Video Skenario Apa Jika

## Pahami gaya videonya

- Video ini vertikal 9 banding 16, sekitar 60 detik, 30 fps, dengan narasi suara dan musik latar.

- Sistem visualnya seperti majalah tempel. Latar belakang kertas putih kusam bertekstur, foto hitam putih dengan tepi robek dan selotip, satu warna aksen merah untuk lingkaran dan kata kunci, tipografi hitam tebal sangat besar untuk kata kunci, dan label data kecil di sudut (nama latin, jumlah, waktu, tempat, suhu).

- Setiap bab ditandai stempel lingkaran bernomor di kanan atas (01, 02, dan seterusnya) dan label waktu di kiri atas (HARI 1, MINGGU 1, BULAN 1, TAHUN 1, TAHUN 10, TAHUN ???).

- Strukturnya selalu naik dari dekat ke jauh. Mulai dari hook premis, lalu manfaat langsung untuk manusia, lalu efek berantai ke ekosistem yang makin jauh, lalu kursi kosong yang diisi hal lain, lalu efek domino, dan ditutup pertanyaan pilihan untuk penonton plus ajakan tulis di komentar.

- Narasinya kalimat pendek bahasa Indonesia santai (nggak, lu), satu ide per gambar, dan subtitle di bawah layar mengikuti persis kata yang diucapkan.

## Riset rantai faktanya dulu

- Cari fakta dari sumber web yang kuat sebelum menulis naskah. Setiap klaim angka, spesies, dan mekanisme harus punya sumber yang bisa dicek ulang.

- Susun rantai sebab akibat dalam lima sampai enam langkah waktu: Hari 1, Minggu 1, Bulan 1, Tahun 1, Tahun 10, dan Tahun tidak pasti.

- Kalau para ahli benar benar belum sepakat, tulis ketidaksepakatan itu di naskah apa adanya, jangan memilih satu sisi. Video referensinya menutup dengan dua pandangan yang bertentangan.

- Jangan mengarang angka. Kalau angka tidak bisa diverifikasi, lunakkan kalimatnya atau buang klaimnya.

## Tulis naskahnya

- Tulis hook dalam satu kalimat pendek yang menyatakan premisnya secara ekstrem, misalnya semua nyamuk di bumi hilang.

- Tulis satu atau dua kalimat per bab, masing masing satu ide. Kalimat narasi total sekitar 20 sampai 25 baris pendek untuk video 60 detik.

- Pilih satu kata kunci per bab untuk ditampilkan raksasa di layar, misalnya hilang, pesta, lenyap, anjlok, berubah, kosong, parah.

- Tutup dengan pertanyaan pilihan dua opsi yang memancing komentar, lalu kartu akhir berisi pertanyaan judul video.

- Tunjukkan naskah persis ke pengguna dan tunggu persetujuannya sebelum membuat video.

## Bangun videonya

- Siapkan satu foto hitam putih per bab dengan tepi robek. Foto bisa dibuat dengan alat pembuat gambar atau diambil dari sumber bebas lisensi yang cocok.

- Rakit dengan Remotion atau ffmpeg: foto dengan gerakan zoom perlahan, teks besar yang muncul per kata kunci, label data kecil di sudut, stempel nomor bab, dan lingkaran merah sebagai aksen.

- Bakar subtitle ke video dari naskah persis, dengan gaya bungkus yang membuat teks tetap di dalam bingkai. Di ASS, pakai WrapStyle 0 supaya teks membungkus ke dalam.

- Buat narasi dengan TTS memakai suara yang sudah dipilih pengguna untuk proyek itu, satu segmen per baris naskah, lalu selaraskan dengan waktu munculnya teks di layar.

- Tambahkan musik latar dramatis yang pelan di bawah narasi bila tersedia, dan jaga level audio akhir tetap sehat tanpa clipping.

## Verifikasi sebelum diserahkan

- Ekstrak beberapa frame dan periksa teksnya terbaca, ejaannya benar, dan tidak ada teks yang keluar bingkai.

- Periksa durasi, resolusi 720x1280 atau 1080x1920, dan level audio dengan ffprobe sebelum melapor selesai.

- Serahkan video final sebagai lampiran dan sebutkan apa yang masih bisa diubah.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Kalau pekerjaan kolase dan animasi teksnya berat, minta Claude AI membuat bagian visualnya dengan skill skenario apa jika versi Claude, lalu tempelkan voice over dan gabungkan di sini seperti alur video Kentongan.

- Kalau premisnya sensitif atau klaimnya diperdebatkan, jadikan ketidakpastian itu bagian dari naskah dan tanyakan ke pengguna sebelum videonya dibuat.
