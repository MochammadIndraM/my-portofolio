# Portofolio Indra Maulidana

Spesifikasi lengkap ada di `docs/PRD.md`. Baca seluruhnya sebelum menulis kode, dan ikuti angka di dalamnya (warna, ukuran, timing, easing, rentang scroll) persis.

## Cara kerja
- Kerjakan fase demi fase sesuai tabel "Roadmap rilis pertama" di PRD. Jangan lompat fase.
- Setelah tiap fase: jalankan `npm run lint`, `npm run build`, dan cek halaman di 375×812 dan 1440×900 (Playwright screenshot jika tersedia). Perbaiki semua error sebelum lanjut.
- Commit di akhir tiap fase dengan pesan `fase N: <ringkasan>`.
- Catat progres di `docs/PROGRESS.md`: fase yang selesai, yang belum, dan keputusan yang diambil.
- Semua aset dibuat dalam kode (SVG, Three.js via React Three Fiber + drei, shader GLSL, `next/og`). Jangan menunggu file aset dari luar.
- Tampilan proyek pakai mockup UI dalam kode dengan data contoh sampai screenshot asli tersedia di `public/projects/`.
- Jika PRD tidak menjawab sesuatu, ambil pilihan paling masuk akal, tulis di `docs/PROGRESS.md`, lalu lanjutkan.

## Stack
Next.js App Router, React, TypeScript, Tailwind CSS, Lenis, Motion, Three.js (React Three Fiber + drei).
