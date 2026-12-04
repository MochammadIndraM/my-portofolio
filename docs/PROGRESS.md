# Progres Pembangunan

Terakhir diperbarui: 4 Des 2026 · Branch kerja: `feat/portofolio-v1` (belum ada remote)

## Status fase

| Fase                                  | Status                                                                                            |
| ------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 1 · Fondasi                           | ✅ Selesai — lint, build, screenshot 375×812 & 1440×900 (motion, reduced, no-JS) lulus            |
| 2 · Hero dan intro                    | ✅ Selesai — intro diverifikasi per frame (0,5–4,6 s), skip, fade scroll, mode statis             |
| Gerbang A · Mockup 12 tampilan proyek | ✅ Selesai — 13 mockup kode (12 kartu + 1 layar studi kasus), data contoh                         |
| 3 · Selected Work + 4 studi kasus     | ✅ Selesai — koreografi p 0,03–0,60 diverifikasi, keyboard roda, buka & kembali dari studi kasus  |
| 4 · Panel laptop + Experience         | ✅ Selesai — panel, laptop 3D, zoom, blackout, timeline Experience diverifikasi (motion + statis) |
| 5 · Skills, About, Manifesto, Contact | ✅ Selesai — semua bagian diverifikasi (motion, reduced, no-JS)                                   |
| 6 · QA dan rilis                      | ✅ Selesai — axe 0 pelanggaran, 7 ukuran layar lulus, Lighthouse 91/100/100/100 (lihat catatan)   |
| Gerbang B · Rilis                     | ⏳ Menunggu isian Indra (daftar di bawah) dan uji di Safari/Firefox + perangkat nyata             |

## Yang sudah ada (Fase 1)

- **Token & skala**: warna/font/easing di `app/globals.css` (`@theme`), variabel skala PRD (`--u --n --hfs --ic --pfs --sfs --mfs --lapw --cw`) sebagai fallback CSS + ditulis ulang oleh JS (`lib/motion/scale.ts`, `lib/motion/viewport.ts`).
- **Nav** (`components/nav/`): logo piksel "IM", link tengah, tombol Download CV, menu mobile `<details>` (jalan tanpa JS), intro nav murni CSS, mode gelap + link aktif + lompatan anchor (modul `lib/motion/modules/nav.ts`).
- **Engine inti** (`lib/motion/engine.ts`): satu loop rAF, Lenis (hanya pointer halus), berhenti saat idle/tab tersembunyi, `measure()` via ResizeObserver, `jumpTo()` dengan fade jika > 3 layar.
- **Data konten**: `content/profile.ts`, `content/projects.ts` (4 proyek, 12 kartu), `content/manifesto.ts`.
- **Semua bagian versi statis** (`components/home/*`): Hero, Selected Work (kartu placeholder), panel, Experience, Skills, About, Manifesto, Contact + footer. Ini juga tampilan no-JS / reduced motion.
- **Aset dari kode** (`npm run assets`): `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`, dan CV PDF placeholder dari `content/profile.ts`.
- **QA**: `scripts/shoot.mjs` (Playwright + Chrome lokal) → screenshot, cek scroll horizontal, teks terpotong, error konsol.

## Yang sudah ada (Fase 2)

- 7 ikon piksel 9×9 (`content/pixel-icons.ts`, `components/pixel/PixelIcon.tsx`), run horizontal digabung, sel 1,02.
- Kursor terbang SVG soft clay (`components/home/FlyingCursor.tsx`) di jalur Catmull-Rom PRD, ujung panah di depan.
- Timeline intro murni + tata letak morph (`lib/motion/intro.ts`), diuji di `lib/motion/intro.test.ts`.
- Modul `hero` (kursor, ikon, morph huruf, sub-line/chip/badge, fade saat scroll) dan `story` (kipas + kartu naik backOut 1,15 + inersia per kartu).
- Skip intro: scroll/klik/tombol apa pun → keadaan akhir + event `intro_skipped` (`lib/motion/modules/intro-state.ts`).
- Mode statis: nama lengkap + kipas dekoratif CSS di hero, tanpa kursor.
- `npm test` (node:test, 12 tes) untuk pose, skala, easing, dan timeline.

## Yang sudah ada (Gerbang A + Fase 3)

- 13 mockup UI dalam kode (`components/mockups/Mockup.tsx`, `app/styles/mockups.css`): nama pasien diburamkan, merek klien diganti nama netral ("FinLoan"), data contoh saja.
- Pose murni `scatterPose`, `stackPose`, `wheelPose`, `spinRotation`, `storyTarget` (`lib/motion/poses.ts`), diuji (17 tes).
- Modul `story`: kipas → sebar → tumpuk → roda → putar 3 slot bertahap, inersia per kartu, blok proses (opacity p 0,05→0,075, kata muncul setelah 0,078), caption kartu aktif (keluar 150 ms, masuk 200 ms, geser 8 px), tombol "View case study", roving tabindex + panah ←/→, Enter membuka studi kasus.
- Studi kasus `/work/[slug]` (MDX di `content/case-studies/`), template PRD lengkap, morph kartu → hero (View Transitions, fallback crossfade 300 ms), "Back to work" kembali ke roda dengan kartu tadi di tengah, event `case_study_open`.

## Yang sudah ada (Fase 4)

- Panel laptop (`lib/motion/modules/panel.ts`): jendela membulat (desktop 17%×20%, 12% di atas tengah; mobile 42%×16%, 6% di atas) → layar penuh, radius 14→0 px, gradien + awan berskala 1,18→1, laptop 0,5→1; progres tampil mengejar scroll (bobot 0,09) dan baru mulai setelah roda selesai + kartu menetap.
- Awan bergerak: shader GLSL fbm di canvas WebGL kecil di dalam panel (`lib/motion/clouds.ts`), opacity 0,78.
- Laptop 3D prosedural soft clay (`components/three/Laptop.tsx`: RoundedBox + clearcoat, layar = CanvasTexture "Experience"). Satu canvas global R3F dengan renderer multi-view (`components/three/Scene3D.tsx`, `View.tsx`, `lib/three-bridge.ts`), dimuat terpisah setelah hero tampil, render hanya saat objek 3D terlihat, DPR ≤ 1,5 (mobile 1).
- Yaw −10° → +10° (perspektif 900 px), mengambang ±6n px, zoom `1 + q²×28` ke tengah layar laptop, blackout q 0,45 → 0,85, nav gelap di p > 0,985.
- Experience (`lib/motion/modules/experience.ts`): garis SVG `stroke-dashoffset`, titik menyala di 50% viewport, periode aktif dengan digit tahun bergulung 0,4 s, kartu muncul (fade, naik 40 px, blur) saat 20% terlihat, statistik menghitung 1,2 s, stiker stack muncul dengan pegas (jeda 120 ms, −14° → sudut istirahat), dekorasi parallax kedalaman 0,7–1,3.
- Poster SVG laptop untuk tanpa JS, reduced motion, dan sebelum Three.js termuat.

## Yang sudah ada (Fase 5)

- Skills (`lib/motion/modules/skills.ts`): 220vh ter-pin, latar #0E1016 → #F2EFEA (s 0–0,15, teks & nav berbalik di 0,08), 15 chip terbang dari posisi acak berbenih (z −400…+200, blur 0–6 px, inersia 0,07 + (i mod 5)×0,01), 3 sertifikat BNSP membuka dari tumpukan (eGlide), hover naik 6 px, parallax pointer ±8 px × kedalaman (lerp 0,08).
- About (`lib/motion/modules/about.ts`): potret 3 lapis parallax (0,85 / 1 / 1,15), kata ringkasan menyala 0,15 → 1 (progres 0,1 → 0,6), IPK 0,00 → 3,88 dalam 1,4 s; avatar piksel 32×32 dari kode (`components/home/PixelAvatar.tsx`).
- Manifesto (`lib/motion/modules/manifesto.ts`): 600vh (mobile 450vh), track horizontal W·0,06 → −(lebar − W·0,9), item muncul saat melewati W·0,86 (mobile 0,92) setelah bagian 20% terlihat; huruf jatuh (0,5 s, jeda 35 ms); stiker & objek 3D pop backOut 1,15 berjeda 120 ms; 5 objek 3D (`components/three/ManifestoObjects.tsx`): keycap, mutiara, kursor, bola, kurung kurawal + poster SVG.
- Contact (`lib/motion/modules/contact.ts`): headline huruf jatuh saat 30% terlihat, tombol magnetik maks 8 px (pegas 300 ms), toast "Email copied" 2 s (Motion), garis bawah tersapu 250 ms; titik pengikut kursor 8 px → cincin 36 px di atas link (opsional PRD, sudah dipasang).

## Yang sudah ada (Fase 6)

- Analitik: Vercel Analytics + Speed Insights (`components/system/AnalyticsProvider.tsx`, aktif hanya di Vercel); event `cta_download_cv`, `contact_email`, `contact_email_copy`, `contact_whatsapp`, `contact_linkedin` (via `data-track`), `case_study_open` (slug), `section_view` (nama bagian), `intro_skipped`.
- SEO: metadata lengkap, gambar OG 1200×630 dari `next/og` (`app/opengraph-image.tsx`), `sitemap.xml`, `robots.txt`, JSON-LD `Person` (`components/system/PersonJsonLd.tsx`).
- Tampilan proyek kini gambar (`public/projects/<id>.png`, 1200×1584) yang dirender dari mockup kode oleh `scripts/render-mockups.mjs` (memotret halaman internal `/mockups`, noindex); `next/image` menyajikan AVIF/WebP. Screenshot asli dengan nama sama otomatis menggantikan.
- Kualitas: Prettier, `npm run typecheck`, `npm test`, `scripts/a11y.mjs` (axe-core), `lighthouserc.json`, workflow `.github/workflows/ci.yml`, README.

### Hasil QA (build produksi lokal, 4 Des 2026)

- axe-core WCAG 2.1 AA: 0 pelanggaran di 5 halaman × reduced/motion × 1440/375.
- 7 ukuran PRD (375×812, 320×568, 812×375, 568×320, 768×1024, 1440×900, 1920×1080) × motion/reduced/no-JS: tanpa scroll horizontal, tanpa teks terpotong, tanpa error konsol.
- Lighthouse mobile (default): Performance 86–91, Accessibility 100, Best Practices 100, SEO 100; TBT 50–130 ms, CLS 0. **LCP lab 3,5–4,0 s** (target 2,5 s belum tercapai): elemen LCP adalah huruf h1 yang baru terbuka di intro (1,9–5,2 s, sesuai PRD). Ukur ulang di Vercel (Speed Insights, perangkat nyata).
- JS awal beranda 168,5 KB gzip (anggaran 180 KB); Three.js + scene (±265 KB) dimuat terpisah saat pengunjung mulai menggulir.

## Cara melanjutkan

```bash
npm install
npm run lint && npm run build
node node_modules/next/dist/bin/next start -p 3100   # jalankan langsung (bukan npx) agar mudah dihentikan
node scripts/shoot.mjs --out <folder> --sizes 375x812,1440x900 --modes motion,reduced,nojs --stops "0,#work,#experience"
```

Lalu minta Claude: "lanjutkan dari docs/PROGRESS.md".

## Langkah berikutnya (setelah isian di bawah)

- Ganti aset sementara (CV, screenshot, foto), deploy ke Vercel, set domain.
- Ukur Core Web Vitals nyata di Speed Insights; bila LCP p75 > 2,5 s, opsi: percepat intro nama atau jadikan screenshot asli sebagai kandidat LCP.
- Fase 2 produk (PRD): versi Bahasa Indonesia, formulir kontak, proyek pribadi di roda.

## Keputusan yang diambil (PRD tidak menjawab / disesuaikan)

1. Kerja di branch `feat/portofolio-v1`, commit per fase (`fase N: …`).
2. Smooth scroll pakai **Lenis** (lerp 0,06, wheelMultiplier 0,75, delta mode baris ×32 lewat hook `virtualScroll`), hanya di `(pointer: fine)`; sentuh = native.
3. Skrip di `<head>` memasang kelas `js`, `motion` (bukan reduced motion), `intro` (beranda tanpa hash), `can-blur` (desktop & > 4 core). Tanpa `.motion` = layout statis. Failsafe: jika engine belum jalan 5 s setelah `load`, kembali ke layout statis.
4. Intro nav (logo, link, tombol CV) murni CSS agar tombol CV terlihat ≤ 0,42 s tanpa menunggu JS.
5. Ukuran nav mengikuti `n` PRD, tetapi teks min. 12 px dan area sentuh min. 44 px (angka PRD terlalu kecil di 820–1000 px dan ponsel).
6. `aria-label` logo = "Indra Maulidana — home" (PRD menulis "beranda", sedangkan situs `lang="en"`).
7. `W = innerWidth` untuk skala (sesuai PRD & media query); posisi elemen memakai lebar layout (`clientWidth`); `H` dari probe `100svh` agar bilah alamat ponsel tidak memicu re-layout.
8. Penomoran bagian: 01 Hero, 02 Selected Work, 03 Experience, 04 Skills, 05 About, 06 Contact; Manifesto tanpa nomor (h2 `sr-only`).
9. Lompatan jauh: tirai masuk 120 ms, keluar 200 ms; fokus pindah ke bagian tujuan; hash URL diperbarui dengan `replaceState`.
10. Nav di Skills berbalik di s = 0,08 (PRD menyebut "paruh pertama Skills" dan "berbalik di s = 0,08"; dipakai yang spesifik).
11. Link aktif: Work untuk story p 0,05–0,86, Experience mulai p 0,86; Manifesto tanpa link aktif; Contact + footer → Contact.
12. CV PDF placeholder dibuat dari data CV di PRD supaya tombol Download CV tidak 404. **Harus diganti CV resmi.**
13. "Results" studi kasus hanya memuat fakta dari CV; metrik yang belum ada ditandai `TODO(indra)`.
14. Cache Components aktif: jangan pakai `Date.now()`/`Math.random()` saat render (pakai PRNG berbenih `mulberry32`).
15. Kursor besar memutar balik ke 0° pada pendekatan akhir (1,15 → 1,27 s) agar mendarat tegak tepat di ujung ikon kursor piksel (serah-terima mulus).
16. "Rotasi awal +8°" kartu naik ditafsirkan sebagai rotasi kipas + 8°.
17. Ikon kursor piksel (ikon 1) muncul 1,27–1,33 s (fade + skala 0,8 → 1) bersamaan dengan kursor besar mengecil.
18. Morph: ikon yang dikonsumsi bergeser ke huruf baru; brightness turun di 45% pertama, lalu memudar saat berputar −62°.
19. Sub-line dan chip ikut aturan fade judul (masing-masing dari posisi atasnya) agar tidak menyelinap ke bawah nav.
20. Huruf h1 dibungkus span `inline-block` (perlu untuk clip-path per huruf); kerning antarhuruf tidak berlaku — selisihnya kecil.
21. Kipas statis (tanpa JS/reduced motion) memakai CSS: sudut tetap 10,5° (desktop) / 13,4° (mobile), titik putar via `transform-origin`.
22. Hook QA `window.__INTRO_FREEZE__ = detik` membekukan jam intro (dipakai screenshot Playwright).
23. Kartu yang "melompat" melewati sisi bawah roda (bungkus slot ±6, tak terlihat) di-snap, bukan dianimasikan melintasi layar.
24. Caption berganti saat roda **berhenti** (setelah 70% gerakan satu slot), bukan di tengah gerakan.
25. Tombol "View case study →" adalah label visual di atas kartu aktif (klik tetap mengenai kartu/link di bawahnya).
26. Fokus keyboard ke kartu saat roda tidak terlihat → lompat ke p 0,57 dengan kartu yang difokus di puncak; fokus ke blok proses sebelum terlihat → lompat ke p 0,1.
27. Hero studi kasus menampilkan layar pertama proyek; morph dari kartu lain proyek yang sama tetap ke kartu hero itu.
28. "Layar < 500 px tingginya: y < 0,1 dinaikkan 0,08" diterapkan apa adanya (tidak ada nilai y < 0,1 di tabel sebar, jadi saat ini tidak berpengaruh).
29. Halaman studi kasus memakai latar memudar di belakang nav agar teks panjang tidak bertabrakan dengan nav.
30. Panel muncul dengan fade di 6% pertama progresnya (PRD tidak menyebut cara jendela awal muncul).
31. Awan dirender di canvas WebGL kecil di dalam panel (bukan canvas global) agar ikut terpotong clip-path dan berada di belakang teks; laptop & objek manifesto tetap di satu canvas global.
32. Renderer multi-view sendiri menggantikan drei `<View>`: posisi 3D dihitung engine (tanpa getBoundingClientRect per frame) dan zoom ×29 memakai `setViewOffset` (tanpa viewport raksasa).
33. Laptop mengambang hanya sebelum zoom (amplitudo menuju 0 pada q 0 → 0,15) agar titik zoom tidak bergoyang ×29.
34. Kotak view laptop = 1,75 × lebar laptop dengan pusat layar di tengah; pusat visual laptop 0,17 lebar di bawah pusat layar.
35. Experience di mobile: tinggi mengikuti konten (satu kolom), dekorasi disembunyikan agar tidak menabrak konten.
36. Skills hanya di-pin jika isinya muat dalam satu layar (cek saat measure); jika tidak (mis. 568×320, 320×568), bagian menggulung biasa dengan animasi yang sama mengikuti posisi scroll.
37. Di mobile, 3 sertifikat tetap satu baris (kartu ringkas) agar Skills muat dalam satu layar ter-pin.
38. Chip mulai tak terlihat lalu muncul (opacity 0 → 1 di 30% pertama terbangnya); sertifikat muncul di s 0,42 → 0,52 sebelum membuka.
39. Objek 3D manifesto berayun (±0,5 rad) alih-alih berputar penuh agar objek pipih tidak terlihat dari samping.
40. Titik pengikut kursor (opsional di PRD) dipasang di rilis pertama: hanya pointer halus, kursor bawaan tetap terlihat.
41. Avatar piksel dibangkitkan dari bentuk sederhana (kepala, rambut, bahu) + garis tinta otomatis — netral, tidak meniru wajah asli; ganti dengan foto bila tersedia.
42. Variabel skala tidak lagi ditulis ulang oleh JS ke `:root`: CSS sudah menghitung rumus PRD yang sama (100vw/100svh), dan penulisan ulang memicu layout ulang seluruh dokumen (±200 ms). JS tetap menghitung nilainya untuk pose.
43. Three.js dimuat saat pengunjung mulai menggulir ke Selected Work (story p > 0,1), bukan otomatis saat idle — laptop baru muncul di p 0,62.
44. Modul di bawah lipatan (Experience → Contact) didaftarkan saat browser idle agar tugas boot pendek.
45. `content-visibility: auto` pada kartu 6–11, layar studi kasus, panggung Skills & Manifesto (ukurannya eksplisit; isi diukur saat bagian mendekat).
46. Link kartu tidak prefetch saat terlihat, hanya saat hover/fokus; link nav tidak prefetch di beranda (lompatan dalam halaman).
47. Mockup dirender jadi PNG (lebih murah di-layout & di-raster dibanding ±1.000 node DOM); kode mockup tetap jadi sumber dan fallback.
48. Toast "Email copied" (Motion) dimuat dinamis saat pertama kali menyalin, agar Motion tidak masuk JS awal.
49. Teks abu & tombol aksen di mockup digelapkan agar kontras ≥ 4,5:1; nama pasien berupa bilah skeleton (tanpa filter blur).
50. Kata About diredupkan (0,15) hanya saat bagian sudah dekat layar, agar teks di luar layar tetap terbaca utuh.
51. Layar pendek (≤ 560 px tinggi): sub-line dan tombol "View All Projects" disembunyikan di mode motion agar tidak bertabrakan dengan caption roda.
52. Lighthouse CI: Accessibility/Best Practices/SEO = error, Performance = warn (≥ 0,9, median 3 run) karena variasi run lokal 86–91; laporan disimpan sebagai artefak, tidak diunggah publik.

## Yang masih perlu diisi Indra

1. **CV resmi** → ganti `public/CV-Mochammad-Indra-Maulidana.pdf` (sekarang CV sementara yang dibuat dari data PRD).
2. **Konfirmasi status**: badge "Open to work" dan kalimat "Open to full-time roles and freelance projects." (`content/profile.ts`).
3. **Stack** RSGM UNEJ dan stack web sistem pakar skripsi (`content/projects.ts`, saat ini "—" / hanya metode).
4. **URL GitHub** (`profile.githubUrl`); repo ini juga perlu dibuat publik di GitHub (remote belum ada).
5. **Metrik hasil** studi kasus RSGM, SocioDigitals, skripsi (akurasi, pengguna, dll.) + tinjau bagian Problem/What I learned di `content/case-studies/*.mdx` (bertanda `TODO(indra)`).
6. **Ukuran tim** SocioDigitals (opsional).
7. **Screenshot asli** 12 tampilan (+1 rules skripsi) → `public/projects/<id>.(avif|webp|jpg|png)` 1200×1584, data pasien/klien/pengguna diburamkan. Izin menampilkan screenshot MuatMuat, RSGM UNEJ, SocioDigitals perlu dipastikan.
8. **Foto potret** (opsional) untuk menggantikan avatar piksel di About.
9. **Domain** → set `NEXT_PUBLIC_SITE_URL` di Vercel (dipakai sitemap, robots, canonical, OG).
10. **Deploy** ke Vercel, aktifkan Analytics + Speed Insights, lalu uji di Safari, Firefox, dan Android kelas menengah (kriteria penerimaan PRD yang tidak bisa diuji di sini).
11. **Nomor telepon**: saat ini hanya tombol WhatsApp (tidak ditampilkan sebagai teks) — konfirmasi.
