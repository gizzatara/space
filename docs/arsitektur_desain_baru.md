# 🏛️ Dokumentasi Arsitektur Redesain Portfolio Gizzatara

> **Tema**: 3D Dark Monolithic Pavilion (Seni Fisik, Arsitektur Monolitik, & Creative Graphics)  
> **Filosofi Desain**: *Anti-AI Slop (Taste-Skill)*, Terinspirasi oleh [samsy.ninja](https://samsy.ninja/) & Paviliun Multimedia Venice Biennale / Tate Modern.  
> **Domain**: `gizzatara.space`

---

## 📂 1. Struktur Folder Baru yang Rapi

Struktur proyek kini tertata rapi secara modular:

```text
WEBSITE PORTO GIZZA/
├── assets/
│   ├── projects/          # Aset visual proyek (samudera-harapan.png, roh-halus.png, dll)
│   └── docs/              # Dokumen PDF (creative-log-gizzatara.pdf)
├── docs/                  # Catatan pembaruan, deployment, & arsitektur desain
├── archive_legacy/        # Cadangan versi lama (retro pixel arcade) agar aman
├── mockups/               # 6 Opsi mockup HTML yang dibuat selama proses eksplorasi
├── projects/              # Sub-proyek mandiri (roh-halus, habisin-duit-bgn, ragdoll-cannon-js, greating)
├── CNAME                  # Custom domain gizzatara.space
├── index.html             # Website 3D utama (Paviliun Monolitik)
├── style.css              # Desain sistem & antarmuka HUD
└── script.js              # Engine Three.js, kamera waypoints, & Web Audio
```

---

## 🎨 2. Fitur Utama Website Baru

1. **Ruang Paviliun 3D Monolitik (Three.js WebGL2)**:
   * Menggunakan material obsidian gelap, lantai marmer berbayang halus, pilar arsitektural, dan pencahayaan spotlight terarah ala galeri pameran seni kontemporer.
2. **Kamera Sinematik & Guided Spatial Waypoints**:
   * Pengunjung dapat melakukan **drag orbit bebas** dengan mouse/touchscreen untuk melihat sekeliling ruangan.
   * Mengklik nomor/nama proyek di rak navigasi bawah atau mengklik instalasi 3D langsung akan memicu transisi kamera (*smooth bezier fly-in glide*) persis ke depan karya tersebut.
3. **Curatorial Dossier Modal**:
   * Panel kuratorial meluncur dari sisi kanan menampilkan ringkasan konsep, medium, kurasi peran di *Kongan Kooperatif*, core stack, serta tautan langsung untuk menjalankan simulasi/demo.
4. **Ambient Soundscape (Web Audio API Synthesizer)**:
   * Soundscape atmosferik ruangan galeri sintetis (tanpa perlu download file audio berat).
   * Default berada dalam status `SOUND: OFF` yang sopan, dan bisa dinyalakan sewaktu-waktu melalui tombol HUD di pojok kanan atas.
5. **Anti-AI Slop**:
   * Bebas dari gradient ungu klise, kartu melayang generik, atau font Inter template.
   * Tipografi arsitektural tajam: `Syne`, `Bricolage Grotesque`, dan `JetBrains Mono`.
