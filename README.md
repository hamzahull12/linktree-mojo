# 🚀 Linktree Mojo - Standalone Bio Link Builder

Application web **standalone** untuk membuat, mengkustomisasi, melacak analitik, dan mengekspor halaman link bio pribadi (Linktree) tanpa membutuhkan backend atau database server sama sekali.

---

## ✨ Fitur Utama

- ⚡ **100% Standalone Client-Side**: Berjalan langsung di browser dan menyimpan data secara otomatis di `localStorage`.
- 📱 **Dual View Mode**:
  - **Editor & Builder**: Panel admin intuitif untuk mengatur profil, daftar link, sosmed, tema visual, dan melihat statistik analitik.
  - **Live Smartphone Preview**: Visualisasi real-time tampilan bio di dalam frame smartphone.
  - **Bio View Full**: Mode tampilan bio halaman penuh.
- 🎨 **Kustomisasi & Preset Tema Visual**:
  - 5 Preset Tema: *Cyber Neon*, *Glassmorphism Dark*, *Sunset Glow*, *Emerald Minimal*, & *Luxury Gold*.
  - Pilihan bentuk tombol (*Pill*, *Rounded*, *Sharp*, *Glass*, *Outline*).
  - Pilihan font typography (Outfit, Plus Jakarta Sans, Inter, Space Grotesk).
  - Efek animasi tombol (*Pulse Glow*, *Bounce*, *Shimmer*).
- 🔗 **Manajemen Link Lengkap**:
  - Tambah, edit, hapus, dan atur urutan link (naik/turun).
  - Pilihan ikon FontAwesome & badge label kustom (*NEW*, *HOT*, *50% OFF*, dll).
- 📤 **Ekspor HTML Standalone (Single-File)**:
  - Unduh 1 file `.html` mandiri dengan 1-klik yang berisi seluruh data, style, dan icon tanpa dependensi external server. Siap di-deploy langsung ke **GitHub Pages**, **Netlify**, **Vercel**, atau host server apa saja.
- 📷 **Generator QR Code**:
  - Buat dan unduh QR Code instant untuk membagikan bio link kamu.
- 📊 **Local Analytics Tracker**:
  - Lacak total kunjungan bio dan jumlah klik tiap link.

---

## 🛠️ Cara Menjalankan Secara Lokal

1. Buka terminal di folder project ini:
   ```bash
   cd c:\fullsatack\linktree-mojo
   ```

2. Jalankan development server dengan Vite:
   ```bash
   npm run dev
   ```

3. Buka browser pada alamat `http://localhost:3000`.

---

## 📄 Struktur File Project

```text
linktree-mojo/
├── index.html       # Struktur HTML utama & komponen UI Modal
├── styles.css       # Design system CSS, Glassmorphism, Theme Variables, & Responsive layout
├── app.js           # Logika aplikasi JS, manajemen state, rendering, & Exporter HTML Standalone
├── package.json     # Konfigurasi npm & Vite dev server
└── README.md        # Panduan penggunaan
```

---
*Dibuat untuk kebutuhan aplikasi Standalone Linktree modern & cepat.*
