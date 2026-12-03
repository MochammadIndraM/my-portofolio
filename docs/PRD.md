# PRD — Web Portofolio Mochammad Indra Maulidana

Dec 3, 2026 · @Indra

## Ringkasan produk

Kita membangun web portofolio berbentuk *scroll story* untuk Mochammad Indra Maulidana, Front-End Developer asal Jember. Proyek, pengalaman, dan keahliannya diceritakan lewat motion, parallax, dan animasi yang digerakkan oleh scroll. Struktur dan standar gerakannya mengikuti prompt "Tides in Motion" (Tidewell), tetapi tema, isi, dan asetnya dibuat ulang untuk identitas Indra.

Konsep kreatifnya **"Interfaces in Motion"**: setiap efek besar mewakili cara Indra bekerja.

- **Piksel jadi huruf**: 7 ikon piksel bertema front-end berubah menjadi nama "Indra Maulidana", dari piksel menjadi antarmuka.
- **Kartu proyek yang berkumpul**: 12 kartu tangkapan layar proyek menyebar, menumpuk, lalu berputar seperti roda galeri.
- **Zoom ke layar laptop**: panel tumbuh dari tengah, laptop 3D berputar pelan lalu kamera masuk ke layarnya, menuju bagian pengalaman kerja.
- **Manifesto horizontal**: satu kalimat besar bergeser ke samping, dengan stiker teknologi yang muncul satu per satu.

Yang dikirim pada rilis pertama:

- Satu halaman utama dengan 7 bagian: Hero, Selected Work, Panel Laptop, Experience, Skills & Certifications, About, Manifesto + Contact.
- 4 halaman studi kasus di `/work/[slug]`.
- Dibangun dengan Next.js, React, dan Tailwind CSS, stack utama di CV. Semua visual, termasuk objek 3D (Three.js) dan awan bergerak (shader), dibuat dalam kode. Situsnya sendiri menjadi bukti kemampuan.
- Setiap animasi punya versi *reduced motion*, dan semua konten tetap terbaca tanpa JavaScript.

Di luar cakupan: blog, CMS, tombol mode gelap, dan formulir kontak dengan backend. Formulir dan versi Bahasa Indonesia masuk Fase 2.

## Tujuan, pengguna, dan metrik

Tujuan utamanya: mengubah kunjungan recruiter dan klien menjadi kontak (email, WhatsApp, LinkedIn) atau unduhan CV. Motion harus memperkuat kesan, tetapi tidak boleh memperlambat orang yang hanya punya 30 detik.

| Pengguna | Yang dicari | Waktu yang dimiliki | Yang harus langsung ditemukan |
| --- | --- | --- | --- |
| Recruiter / HR | Peran, pengalaman, CV | 30–60 detik | Nama, peran, tombol **Download CV** di nav sejak detik pertama |
| Tech lead / engineering manager | Kualitas kode dan keputusan teknis | 3–5 menit | Studi kasus, tautan GitHub, performa situs itu sendiri |
| Klien freelance / agensi | Contoh hasil kerja, cara menghubungi | 1–2 menit | Galeri proyek, tombol WhatsApp |

Target usulan, diukur 3 bulan setelah rilis (sesuaikan setelah 2 minggu data pertama):

| Metrik | Target | Cara ukur |
| --- | --- | --- |
| Klik kontak (email, WhatsApp, LinkedIn) | ≥ 5% kunjungan | Event analitik `contact_*` |
| Unduhan CV | ≥ 8% kunjungan | Event `cta_download_cv` |
| Studi kasus dibuka | ≥ 25% kunjungan | Event `case_study_open` |
| Scroll sampai bagian Contact | ≥ 35% kunjungan | Event `section_view` pada Contact |
| Lighthouse mobile | Performance ≥ 90, Accessibility ≥ 95 | Lighthouse CI di setiap deploy |
| Core Web Vitals (p75) | LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 | Vercel Speed Insights |

## Arah visual

Kanvas terang yang hangat dengan tinta navy, diselingi dua bagian gelap. Aksen biru elektrik hanya dipakai untuk aksi, fokus, dan kursor. Objek 3D bergaya *soft clay* pastel, ikon piksel 9×9, dan tangkapan layar proyek berbingkai kartu membentuk satu bahasa visual.

### Token warna

| Token | Hex | Penggunaan |
| --- | --- | --- |
| bg | `#F2EFEA` | Kanvas halaman (putih kertas hangat) |
| ink | `#1B2030` | Headline, tombol gelap, garis ikon piksel |
| subtle | `#5B5A62` | Link nav, sub-line, teks kecil sekunder (kontras 5,9:1 di bg) |
| muted | `#7F7A85` | Kata aksen abu di headline besar saja (kontras 3,6:1, hanya untuk teks ≥ 24 px) |
| dark | `#0E1016` | Latar Experience, Manifesto, Contact, blackout |
| grey-on-dark | `#6E7180` | Kata aksen abu di latar gelap (kontras 3,9:1, hanya teks besar) |
| accent | `#4F7CFF` | Kursor, ring fokus, highlight. Tidak untuk teks kecil (kontras 3,2:1) |
| cta-hover | `#2B3245` | Hover tombol gelap |
| peach | `#F3BCA4` | Stiker, ikon piksel |
| lavender | `#BAB6E0` | Stiker |
| mint | `#A8DCCB` | Stiker |
| lemon | `#F2E08A` | Stiker |
| sky | `#BFD8EE` | Stiker, latar panel laptop |
| pixel-blue | `#7C9CF0` | Isi ikon piksel |

### Tipografi

- **Inter** variable (100–900), self-hosted lewat `next/font`, `font-display: swap`. Body weight 500, headline hero 560 dengan tracking −0,035em.
- **JetBrains Mono** untuk aksen kode: nomor bagian (`// 02 — Selected Work`), angka statistik, label stack.
- Fallback: `system-ui, -apple-system, "Segoe UI", sans-serif`.

### Sistem skala

Ukuran dihitung di JavaScript saat load dan resize, lalu ditulis sebagai CSS custom property di `:root`. `W = innerWidth`, `H = innerHeight`. Layout mobile berlaku saat `W < 820 && W < H × 1,1`. Ponsel landscape memakai layout desktop.

| Variabel | Mobile | Desktop | Untuk |
| --- | --- | --- | --- |
| `--u` | min(W/1440, H/800) | sama | Unit desain (ukuran kursor terbang) |
| `--n` | min(1, W/560) | clamp(W/1440, 0,62, 1,25) | Nav dan jarak tepi |
| `--hfs` | min(W×0,12, H×0,09) | min(W×0,074, H×0,135) | Headline hero (≈106 px di 1440×900) |
| `--ic` | hfs×0,62 | sama | Ikon piksel |
| `--pfs` | min(W×0,085, 40) | min(W×0,0335, H×0,062) | Headline Selected Work |
| `--sfs` | min(W×0,09, 44) | min(W×0,042, H×0,078) | Kata di panel laptop |
| `--mfs` | min(W×0,11, H×0,075) | min(W×0,05, H×0,1) | Baris manifesto |
| `--lapw` | min(W×0,7, H×0,36) | min(W×0,26, H×0,4) | Lebar laptop 3D |
| `--cw` | min(W×0,30, H×0,2) | min(W/1440, H/780)×218 | Lebar kartu proyek |

Kartu proyek: tinggi `cw × 1,32`, radius `cw × 0,075`, berpusat pada titik transform. Bayangan `0 cw×0,03 cw×0,09 rgba(27,32,48,.16)` ditambah `inset 0 0 0 1px rgba(255,255,255,.35)`.

## Struktur halaman dan navigasi

Halaman utama berupa satu scroll panjang ± 2.460vh di desktop, dibagi 8 bagian berurutan. Tiga bagian pertama berbagi satu panggung *sticky* di dalam `#story`, persis seperti referensi.

| # | Bagian | Elemen | Tinggi | Latar | Perilaku |
| --- | --- | --- | --- | --- | --- |
| 1 | Hero | `<header>` di dalam `#story` | 100vh | Terang | Menggulung pergi 1:1 sementara panggung di bawahnya tetap terpasang |
| 2 | Selected Work | Panggung sticky `#story` | (bagian dari story) | Terang | Kartu: kipas → sebar → tumpuk → roda berputar |
| 3 | Panel laptop | Panggung sticky `#story` | (bagian dari story) | Langit pastel → hitam | Panel tumbuh dari tengah, laptop berputar lalu zoom ke layar |
| — | **Total `#story`** | `<section id="story">` | **1.100vh** |  |  |
| 4 | Experience | `#experience` | 300vh | Gelap | Kolom kiri sticky, kartu kanan dengan parallax |
| 5 | Skills & Certifications | `#skills` | 220vh | Gelap → terang | Pinned: chip skill berkumpul, kartu sertifikat menyebar |
| 6 | About | `#about` | auto (± 140vh) | Terang | Scroll biasa dengan parallax 3 lapis |
| 7 | Manifesto | `#manifesto` | 600vh | Gelap | Pinned: satu baris teks bergeser horizontal |
| 8 | Contact + footer | `#contact` | 100vh | Gelap | Scroll biasa, CTA besar |

Di mobile, `#story` menjadi 900vh dan `#manifesto` 450vh agar tidak terlalu panjang dengan jempol.

### Nav tetap (z 50)

- Tinggi `86n`, padding samping `40n`, flex space-between. Hanya anak-anaknya yang menerima pointer.
- **Logo**: monogram "IM" 46n persegi, kotak ink radius 12n, huruf tersusun dari blok piksel berwarna bg. Menuju atas halaman, `aria-label="Indra Maulidana — beranda"`.
- **Link tengah** (15n, weight 400, tracking −0,005em, jarak 28n, warna subtle, aktif/hover ink): Home, Work, Experience, Skills, About, Contact.
- **Tombol** pil gelap **Download CV** + ikon panah bawah 16n: tinggi 42n, padding 0 16n 0 20n, radius 12n, latar ink, teks bg, 15n weight 500. Mengunduh PDF CV.
- **Mobile (< 820 px)**: link tengah diganti tombol menu. Menu membuka overlay layar penuh; link muncul bertahap 60 ms per item, naik 12 px.
- **Mode gelap nav**: aktif di p story > 0,985, Experience, paruh pertama Skills, Manifesto, dan Contact. Logo putih, link `#8C8F9A`, link aktif putih, tombol putih dengan teks ink.
- **Lompatan anchor**: Work → p story 0,45 (roda terlihat). Bagian lain → bagian atasnya. Jika jarak > 3 layar, lompat langsung dengan fade 200 ms agar tidak memutar ulang seluruh animasi.

### Halaman studi kasus `/work/[slug]`

- Dibuka dari kartu di roda. Kartu membesar menjadi gambar hero studi kasus (View Transitions API, fallback crossfade 300 ms).
- Tombol "← Back to work" mengembalikan scroll ke roda dengan kartu tadi di posisi tengah.
- Isi mengikuti template di bagian Konten.

## Koreografi motion

Semua gerakan scroll dihitung dari satu nilai progres per bagian, lewat satu loop `requestAnimationFrame`. Gerakan berbasis waktu (intro, reveal teks) berjalan sekali dan bisa dilewati. Hanya `transform`, `opacity`, `clip-path`, dan sedikit `filter: blur` yang dianimasikan.

### Prinsip dan easing

- **eOut** = cubic out, **eInOut** = cubic in-out, **eGlide** = `cubic-bezier(.25,.75,.2,1)`, **backOut(1,15)** = pegas dengan overshoot 1,15.
- **Smooth scroll** (desktop dengan pointer halus saja): target scroll bergerak `deltaY × 0,75` (×32 untuk delta mode baris). Nilai halus `sy` mengejarnya dengan `sy += (ty − sy) × (1 − (1 − 0,06)^(dt/16,67))`, meluncur ± 0,8 s. Tanpa event wheel 250 ms, target disinkron ulang ke posisi scroll asli. Perangkat sentuh memakai scroll native.
- **Inersia per elemen**: pose tampil bergerak ke target sebesar `k = 1 − (1 − w)^(dt/16,67)` per frame. Kartu memakai `w = 0,055 + (i mod 4) × 0,008`, sehingga tiba satu per satu.
- **Progres bagian**: `p = clamp((sy − section.top) / (section.height − H), 0, 1)`.
- **Intro bisa dilewati**: scroll, klik, atau tombol apa pun selama intro langsung melompat ke keadaan akhir. Recruiter tidak dipaksa menunggu 5 detik.

### Load sequence hero (t dalam detik sejak load)

| t | Yang terjadi |
| --- | --- |
| 0,15–0,35 | Logo muncul (eOut) |
| 0,20 + i×0,03 → 0,42 + i×0,03 | Tiap link nav muncul dan naik 6 px, kiri ke kanan |
| 0,23–0,42 | Tombol Download CV terbuka dari tepi kanan (`clip-path: inset` dari kiri, round 12n), eOut |
| 0,33–1,27 | Kursor panah besar (62u) terbang di jalur Catmull-Rom melalui (t, x% W, y% H): (0,33, −3, 73), (0,45, 4, 71), (0,60, 13, 65), (0,70, 22, 55), (0,80, 31, 44), (0,87, 32,5, 47,5), (0,93, 26, 48), (1,00, 21,5, 45), (1,07, 22,5, 51,5), (1,15, 27, 52). Rotasinya mengikuti arah gerak, offset disetel agar ujung panah di depan. Mendarat di slot ikon pertama pada 1,27 s |
| 1,27–1,33 | Kursor besar mengecil ke 0,6 dan memudar, digantikan ikon piksel kursor |
| 0,53, 0,60, 0,63, 0,70, 0,80, 0,86 | Kartu hero naik dari bawah layar (y awal H + cw×1,2, rotasi awal +8°) urutan kartu 5, 2, 0, 1, 3, 4. Masing-masing 0,7 s, backOut(1,15) |
| 1,27 + (0,03 + j×0,07) | Ikon piksel 2–7 muncul di kanan ikon kursor (skala backOut 0,32 s, fade 0,12 s). Baris 7 ikon berpusat di garis headline |
| 1,9 → ± 5,2 | **Morph ikon ke huruf.** Tiap 0,22 s satu karakter "Indra Maulidana" (15 karakter termasuk spasi) muncul. Ikon paling kiri memipih jadi goresan tinta: scaleY 1→0,16, scaleX 1→1,25, rotate 0→−28° di 45% pertama langkah, lalu berputar −62° lagi dan hilang, brightness 1→0. Huruf baru terbuka kiri ke kanan dengan clip-path di 32–90% langkahnya. Sisa ikon = `ceil(7 × hurufTersisa / 14)`. Huruf dan ikon tetap satu grup berpusat yang meluncur dengan eGlide |
| 5,2–5,9 | Sub-line "Front-End Developer · React · Next.js · Tailwind CSS", chip "Jember, ID", dan badge "Open to work" muncul dan naik 10 px, jeda 0,12 s antar elemen |

Jarak antar ikon = 0,2 × ukuran ikon. Jarak huruf terakhir ke ikon pertama = 1,6 × jarak itu.

### Ikon piksel

SVG 9×9 dengan `shape-rendering: crispEdges`, tiap sel rect 1,02. Palet: **k** ink `#1B2030`, **b** pixel-blue `#7C9CF0`, **w** putih, **p** peach `#F3BCA4`. Urutan dan baris (atas ke bawah, `.` = kosong):

1. **Kursor**: `k........` `kk.......` `kbk......` `kbbk.....` `kbwbk....` `kbwwbk...` `kbbkkkk..` `kk.kbk...` `....kk...`
2. **Tag kode** `</>`: `.........` `.....b...` `..k..bk..` `.k..b..k.` `k...b...k` `.k..b..k.` `..kb..k..` `...b.....` `.........`
3. **Jendela browser**: `kkkkkkkkk` `kpkbkwkkk` `kkkkkkkkk` `kwwwwwwwk` `kwbbbwwwk` `kwwwwwwwk` `kwbbwppwk` `kwwwwwwwk` `kkkkkkkkk`
4. **Checkbox** (validasi form): `kkkkkkkkk` `kwwwwwwwk` `kwwwwwwbk` `kwwwwwbbk` `kwbwwbbwk` `kwbbbbwwk` `kwwbbwwwk` `kwwwwwwwk` `kkkkkkkkk`
5. **Ponsel** (responsif): `..kkkkk..` `..kwwwk..` `..kbbbk..` `..kbwbk..` `..kbbbk..` `..kpbbk..` `..kbbbk..` `..kwkwk..` `..kkkkk..`
6. **Blok komponen**: `kkkk.kkkk` `kbbk.kppk` `kbbk.kppk` `kkkk.kkkk` `.........` `kkkk.kkkk` `kwwk.kbbk` `kwwk.kbbk` `kkkk.kkkk`
7. **Globe** (multibahasa): `..kkkkk..` `.kbbkbbk.` `kbwbkbbbk` `kbbbkbbbk` `kkkkkkkkk` `kbbbkbbbk` `kbbbkbbbk` `.kbbkbbk.` `..kkkkk..`

Bitmap ini usulan awal; boleh dirapikan saat implementasi.

### Pose kartu proyek

Pose = `[x, y, rotasi°, skala, opacity]`, x/y = pusat kartu dalam px panggung. Jarak sudut antar kartu `step(R) = 2·asin(1,05·cw / (2R))`, sehingga selalu ada celah ± 5% lebar kartu.

- **Kipas (hero, kartu 0–5)**. Desktop: `R = 1250·W/1440`, `θ = (i − 2,5)·step(R)`, pusat `(W·0,55, H·0,86 + R)`, x = `cx + R·sinθ − W·0,02`, y = `cy − R·cosθ`, rotasi θ. Mobile: `R = W·1,35`, pusat `(W·0,5, H·0,86 + R)`, y + `cw·0,2`. Kartu 6–11 menunggu tersembunyi di `(W·0,5, H·1,4)`.
- **Sebar** (pecahan W, H, rotasi). Desktop: 0 (0,08, 0,46, −20), 1 (0,20, 0,86, −12), 2 (0,80, 0,84, 14), 3 (0,38, 1,04, −8), 4 (0,92, 0,42, 16), 5 (0,62, 1,04, 9). Mobile: (0,06, 0,60, −20), (0,45, 0,66, 12), (0,94, 0,60, 16), (0,22, 0,93, −14), (0,72, 0,96, 9), (0,5, 1,3, 0). Layar < 500 px tingginya: y < 0,1 dinaikkan 0,08. Tidak ada kartu yang menutupi nav atau teks.
- **Tumpuk**: x = `W·0,5 + ((i mod 3) − 1)·cw·0,08`, y = `H·0,62 + (((i·7) mod 5) − 2)·cw·0,04`, rotasi ±(4 + i·1,3)° berselang-seling.
- **Roda**: 12 slot, `slot = ((i + rot) mod 12) − 6`, sudut = slot·step(R). Desktop `R = 900·W/1440`, pusat `(W·0,5, H·0,82 + R)`; mobile `R = W·1,2`, pusat `(W·0,5, H·0,76 + R)`. Terlihat jika |sudut| < 62°. Offset −6 (bukan −5,5 seperti referensi) agar satu kartu tepat di tengah atas: itulah **kartu aktif**, skala 1,08.

### Koreografi scroll `#story` (1.100vh)

| p | Gerakan |
| --- | --- |
| 0 → 0,06 | Hero menggulung pergi 1:1. Headline memudar 1→0 saat bagian atasnya bergerak dari `tinggiNav + 1,9×fontSize` ke `tinggiNav + 0,55×fontSize`, jadi hilang sebelum menyentuh nav |
| 0,004 → 0,085 | Kartu berpindah dari kipas ke sebar (eInOut) |
| 0,05 → 0,075 | Blok proses muncul (opacity mengikuti p). Di bawah 0,05 blok tersembunyi dan reveal kata di-reset |
| > 0,078 | Kata proses muncul sekali: kata i fade, naik dari 0,35em, blur 6 px→0 selama 0,55 s, mulai i×0,11 s (eOut). Sub-line 0,7–1,2 s, tombol 0,85–1,35 s |
| 0,21 → 0,31 | Semua kartu berkumpul jadi tumpukan di tengah (eInOut). Kartu 6–11 muncul di sini |
| 0,31 → 0,41 | Tumpukan membuka jadi roda di bawah (eGlide) |
| 0,41 → 0,57 | Roda berputar 3 slot, kanan ke kiri, **bertahap**: tiap slot 70% bergerak (eInOut) lalu 30% diam. Setiap berhenti, caption kartu aktif berganti |
| 0,57 → 0,62 | Diam. Kartu aktif menampilkan tombol "View case study →" |
| 0,62 → 0,74 | **Panel laptop (bergerbang)**: baru mulai setelah roda selesai DAN semua kartu menetap (selisih ≤ 3 px / 1°). Progres tampil mengejar scroll dengan bobot 0,09 per frame. Panel tumbuh dari jendela bulat (desktop 17% × 20%, pusat 12% di atas tengah; mobile 42% × 16%, 6% di atas) ke layar penuh, `clip-path: inset` radius 14→0 px (eInOut). Gradien dan awan shader berskala 1,18→1, laptop 0,5→1 |
| Panel penuh | Kata muncul: "Not", "just", "pixels" di 0, 0,12, 0,24 s; "Real", "products", "that", "ship" di 0,45, 0,57, 0,69, 0,81 s. Masing-masing 0,6 s: fade, naik 0,3em, blur 6 px→0 |
| 0,74 → 0,88 | Laptop berputar (yaw) −10°→+10° (perspektif 900 px) dan mengambang ±6n px pada sinus 1,6 rad/s |
| 0,88 → 0,97 | **Zoom ke layar**: `q = ((p − 0,88)/0,09)^1,6 × gerbang` (0 sampai panel ≥ 90%, 1 saat penuh). Skala `1 + q²×28`, `transform-origin` di tengah layar laptop. Layar laptop menampilkan judul "Experience" di latar gelap, sehingga zoom terasa masuk ke bagian berikutnya. Blackout muncul di q 0,45→0,85 |
| > 0,985 | Nav berganti ke mode gelap |

**Caption kartu aktif** (di atas roda, di bawah blok proses): nama proyek (pfs×0,42, weight 600), baris meta "Peran · Tahun · Stack" (pfs×0,25, subtle). Saat berganti: keluar 150 ms, masuk 200 ms dengan geser 8 px searah putaran.

### Experience (gelap, 300vh)

- Desktop: kolom kiri 40% *sticky* di top 18vh berisi nomor `// 03`, judul "Experience", dan periode aktif. Digit tahun berganti dengan efek gulung (rolling digits) 0,4 s.
- Garis vertikal SVG di tengah tergambar mengikuti scroll (`stroke-dashoffset`). Titik tiap pengalaman menyala saat kartunya melewati 50% viewport.
- Kartu kanan: fade, naik 40 px, blur 6→0 px selama 0,6 s (eOut) saat 20% terlihat.
- Parallax dekorasi: stiker bergerak `Δscroll × (kedalaman − 1)`, kedalaman 0,7–1,3.
- Angka statistik (30+, 10K+, 30+) menghitung naik sekali dalam 1,2 s (eOut).
- Stiker stack (Next.js, Zustand, Tailwind CSS, WordPress) muncul dengan jeda 120 ms, skala 0→1 backOut(1,15) 0,5 s, rotasi −14° ke sudut istirahat.
- Mobile: satu kolom, header periode menempel di atas kartu.

### Skills & Certifications (220vh, pinned)

Progres lokal `s` dari 0 ke 1.

| s | Gerakan |
| --- | --- |
| 0 → 0,15 | Latar berpindah `#0E1016` → `#F2EFEA`. Warna teks dan nav berbalik di s = 0,08 |
| 0,10 → 0,50 | 15 chip skill terbang dari posisi acak berbenih (z −400 sampai +200 px, blur 0–6 px) ke grid tiga grup: Frontend, Backend & Data, Tools. Inersia `w = 0,07 + (i mod 5) × 0,01` |
| 0,50 → 0,80 | 3 kartu sertifikat BNSP dari tumpukan di tengah membuka jadi satu baris (eGlide), rotasi ke 0°. Hover: naik 6 px |
| 0,80 → 1 | Diam |

Di desktop, chip bergeser ±8 px × kedalaman mengikuti posisi pointer (lerp 0,08).

### About (scroll biasa)

- Potret 3 lapis parallax: bentuk belakang (lavender) kecepatan 0,85, foto 1,0, stiker depan 1,15.
- Paragraf ringkasan: tiap kata menyala dari opacity 0,15 ke 1 mengikuti scroll (progres bagian 0,1→0,6).
- IPK menghitung 0,00 → 3,88 sekali dalam 1,4 s saat kartu pendidikan terlihat.

### Manifesto (gelap, 600vh)

Track horizontal bergeser dari x = `W·0,06` (mobile `W·0,08`) ke `−(lebarTrack − W·0,9)`, berpusat vertikal. Item muncul sekali saat tepi kirinya melewati `W·0,86` (mobile 0,92), dan hanya setelah bagian ini 20% masuk viewport.

- **Kata**: tiap karakter mulai opacity 0, translateY 0,55em, rotate 14° (origin kiri bawah), jatuh ke tempat dalam 0,5 s, jeda 35 ms (eOut).
- **Stiker dan objek 3D**: jeda 120 ms, skala 0→1 backOut(1,15) 0,5 s, rotasi −14° ke sudut istirahat.
- Isi track ada di bagian Konten.

### Contact dan interaksi mikro

- Headline Contact memakai animasi huruf jatuh yang sama saat 30% terlihat.
- Tombol magnetik (desktop): bergeser ke arah pointer maksimal 8 px, kembali dengan pegas 300 ms.
- Salin email: toast "Email copied" 2 s.
- Link: garis bawah tersapu kiri ke kanan 250 ms. Tombol gelap: hover `#2B3245` 150 ms.
- Opsional: titik pengikut kursor 8 px warna accent (lerp 0,2), membesar jadi cincin 36 px di atas link. Kursor native tetap terlihat.

## Konten per bagian

Semua isi diambil dari CV dan ditulis dalam bahasa Inggris untuk rilis pertama. Salah ketik di CV dirapikan di situs: "Agt/Okt/Des" menjadi "Aug/Oct/Dec", "sistem" menjadi "system", "Comunication" menjadi "Communication". Teks bertanda **tebal** di headline = kata abu (muted).

### Hero

- **h1**: "Indra Maulidana" (`aria-label="Mochammad Indra Maulidana"`).
- **Sub-line**: "Front-End Developer · React · Next.js · Tailwind CSS".
- **Chip**: "Jember, ID". **Badge**: "Open to work" (konfirmasi status).

### Selected Work

- **Headline proses**: baris 1 "**From** idea \[chip\] **to** interface", baris 2 "built **through** real process". Chip berisi potongan tangkapan layar proyek terbaik.
- **Sub-line**: "Turning designs into fast, accessible web products."
- **Tombol**: "View All Projects" (lompat ke roda, p = 0,45).

| Proyek | Konteks | Peran | Periode | Stack | Poin utama | Kartu |
| --- | --- | --- | --- | --- | --- | --- |
| MuatMuat — Logistics & E-commerce Platform | MuatMuat, Surabaya (project based) | Front End Developer | Aug–Dec 2025 | Next.js, Zustand | 30+ halaman, 10K+ pengguna bulanan, validasi form lanjutan, multibahasa, tim 30+ orang Agile/Scrum | 4 |
| RSGM UNEJ Hospital Information System | KodeKoding, Jember | Front End Developer | Apr–Oct 2025 | Belum disebut di CV (konfirmasi) | Rekam medis pasien, penjadwalan, modul laporan, performa UI dan aksesibilitas lintas perangkat | 3 |
| Singapore Fintech Loan Platform | SocioDigitals, Surabaya (magang) | Lead Software Engineer, fokus front-end | Aug–Dec 2024 | WordPress, Elementor, Tailwind CSS | Landing page responsif, redesign form pinjaman | 3 |
| Blood Disorder Early Detection (skripsi) | Politeknik Negeri Jember | Developer dan peneliti | 2025 | Forward Chaining + Certainty Factor; stack web belum disebut (konfirmasi) | Sistem pakar deteksi dini kelainan darah | 2 |

Kartu 0–5 (kipas hero) memakai satu layar terbaik dari tiap proyek, ditambah dua layar MuatMuat. Data pasien, klien, dan pengguna wajib diburamkan atau diganti data contoh.

**Template studi kasus**: Overview (1 paragraf) · Meta (Role, Period, Team, Stack, Client) · Problem · What I built (3–5 poin) · Results (angka) · Screens (3–6 gambar) · What I learned.

### Panel laptop

- Kiri atas: "**Not just** pixels". Kanan bawah: "**Real** products **that** ship".

### Experience

1. **Front End Developer (Project Based)** — MuatMuat · Surabaya · Aug 2025 – Dec 2025
   - Built and maintained 30+ pages for a logistics and e-commerce platform serving 10K+ monthly users.
   - Implemented advanced form validation, multilingual support, and state management with Next.js and Zustand.
   - Shipped with a 30+ person team in an Agile/Scrum environment.
   - Statistik animasi: 30+ pages · 10K+ monthly users · 30+ teammates.
2. **Front End Developer** — KodeKoding · Jember · Apr 2025 – Oct 2025
   - Built a web-based hospital management information system for RSGM UNEJ.
   - Delivered patient records, scheduling, and reporting modules with back-end developers and stakeholders.
   - Optimized UI performance and accessibility across devices and browsers.
3. **Lead Software Engineer, Front End Focus (Internship)** — SocioDigitals · Surabaya · Aug 2024 – Dec 2024
   - Built the front end of a web-based loan platform for a Singapore fintech company.
   - Built a responsive landing page with WordPress and Elementor.
   - Redesigned the loan form in Tailwind CSS for better usability and visual consistency.

### Skills & Certifications

| Grup | Chip |
| --- | --- |
| Frontend | HTML, CSS, JavaScript, React, Next.js, Tailwind CSS, Bootstrap, Zustand |
| Backend & Data | PHP, Laravel, MySQL, PostgreSQL |
| Tools | Git, Figma, WordPress + Elementor |

Sertifikat BNSP: **Web Developer** (Jun 2025), **Digital Marketing** (Nov 2022), **Network and Computer System Technician** (May 2021).

### About

- **Ringkasan**: "I'm a front-end developer from Jember who turns designs into fast, accessible web products. I work mostly with React, Next.js, and Tailwind CSS, and I care about solid forms, smooth performance, and interfaces that work on every device."
- **Pendidikan**: Politeknik Negeri Jember, Informatics Engineering, Aug 2021 – Jun 2025, GPA 3.88/4.00.
- **Skripsi**: "Implementation of the Forward Chaining and Certainty Factor Methods in the Early Detection System for Blood Disorders".
- **Soft skills**: Teamwork, Communication, Problem Solving. **Bahasa**: Indonesian (native), English (intermediate).

### Isi track Manifesto

Kata tebal = abu `#6E7180`, sisanya putih. Label besar: font 0,42em, padding 0,28em 0,62em 0,3em, radius 0,16em, teks ink.

1. Blok intro (font 0,72em, 2 baris, jarak 0,26em): "**Designing** interfaces" / "that move **people.**" Tiga label kecil (0,24em): "front-end developer" peach di top −0,95em/left 0, −6°; "based in Jember" lemon di top −1,1em/left 3,4em, −4°; "open to work" mint di bottom −1em/left 0,6em, +4°.
2. Objek keycap 1,25em, −12°.
3. "**Crafting**".
4. Tumpukan vertikal: label "fast" peach (−8°, titik ink di pojok kanan atas) di atas label kecil "and accessible" lavender (+6°).
5. "web" "experiences."
6. Sparkle 0,34em (bintang empat sudut, `#F4E3D3`), bola mutiara 0,8em.
7. "Every" "pixel" "**—**" "**from**" "**sketch**".
8. Label "Figma" sky (−8°), objek kursor 1,05em (+10°), bola 0,5em, sparkle, label "to production" lavender (+3°).
9. "**built**" "**with**", label "Next.js" mint (−10°), objek kurung kurawal 1,05em (−8°).
10. "React," "Tailwind" "**and**" "care" "**for**" "products" "people" "**actually**" "use." lalu spacer 30vw.

### Contact

- **Headline**: "Let's build something that **moves.**"
- **Sub-line**: "Open to full-time roles and freelance projects." (konfirmasi)
- **Tombol**: Email (mmochammadindra@gmail.com, plus tombol salin) · WhatsApp (`wa.me/6285955167029`) · [LinkedIn](https://linkedin.com/in/mochammad-indra-maulidana-a7b704276/) · Download CV.
- **Footer**: "© 2026 Mochammad Indra Maulidana · Built with Next.js & Tailwind CSS" + "Back to top ↑".

## Persyaratan teknis

Situs dibangun dengan Next.js App Router dan Tailwind CSS. Koreografi scroll memakai satu mesin animasi kecil buatan sendiri, bukan pustaka timeline. Konten dirender di server, jadi recruiter dan mesin pencari membaca semuanya meski JavaScript gagal.

| Lapisan | Pilihan | Alasan |
| --- | --- | --- |
| Framework | Next.js (App Router), React, TypeScript (disarankan; JavaScript juga bisa) | Stack utama di CV; situs jadi bukti kemampuan |
| Styling | Tailwind CSS + CSS custom property untuk token dan ukuran dinamis | Token warna dan skala di satu tempat |
| Smooth scroll | Lenis, atau smoother kustom seperti referensi (wheelMultiplier 0,75, lerp ± 0,06, mati di layar sentuh) | Satu sumber nilai `sy` untuk semua bagian |
| Koreografi scroll | Mesin kustom: satu loop rAF + fungsi pose murni per elemen | Presisi seperti referensi, mudah diuji, tanpa konflik antar pustaka |
| Animasi komponen | Motion (motion.dev) untuk reveal, hover, dan transisi ke studi kasus | Deklaratif dan menyatu dengan React |
| 3D | Three.js lewat React Three Fiber + drei: satu canvas global tetap, `<View>` per objek yang mengikuti elemen DOM-nya, geometri prosedural, pencahayaan `Lightformer` dalam kode | Semua objek 3D dibuat dalam kode, tanpa file model atau HDR; satu canvas lebih hemat daripada banyak canvas |
| Latar panel | Gradien CSS + shader GLSL awan (fbm noise) | Menggantikan video: lebih ringan, warnanya bisa diatur |
| Konten | File data bertipe (`content/profile.ts`, `content/projects.ts`) + MDX untuk studi kasus | Satu sumber isi; siap ditambah versi Bahasa Indonesia |
| Gambar | `next/image`, AVIF/WebP | Hanya untuk aset dari Indra: screenshot proyek, foto, CV |
| Hosting | Vercel + domain sendiri | Deploy preview tiap push |
| Analitik | Vercel Analytics atau Plausible | Event untuk metrik di atas |

### Alur satu frame

1. Lenis memperbarui `sy`.
2. Setiap bagian yang terlihat menghitung progresnya sendiri.
3. Fungsi pose menghitung target tiap elemen dari progres itu.
4. Inersia mendekatkan pose tampil ke target.
5. Hasilnya ditulis sebagai `transform` dan `opacity` dalam satu batch, tanpa membaca layout.

### Performa

- Animasikan hanya `transform`, `opacity`, `clip-path`. Blur hanya di desktop dengan `hardwareConcurrency > 4`.
- Ukuran elemen di-cache lewat `ResizeObserver`; loop rAF tidak pernah membaca layout.
- `will-change` hanya saat bagian aktif. Loop berhenti saat tab tersembunyi atau semua bagian di luar layar.
- Bagian berat (panggung story, manifesto) dimuat dengan `next/dynamic` setelah hero tampil.
- Anggaran: JavaScript awal halaman utama ≤ 180 KB gzip, gambar di atas lipatan ≤ 300 KB, 60 fps di Android kelas menengah. Three.js dan scene 3D dimuat terpisah setelah hero tampil; DPR canvas maksimal 1,5 (mobile 1), dan render berhenti saat tidak ada objek 3D di layar.

### SEO dan berbagi

- Metadata lengkap, gambar Open Graph 1200×630, `sitemap.xml`, `robots.txt`.
- JSON-LD `Person` dengan nama, jabatan, lokasi, dan tautan LinkedIn.
- Satu `h1` (nama), lalu `h2` per bagian. Atribut `lang="en"`.

### Event analitik

`cta_download_cv`, `contact_email`, `contact_email_copy`, `contact_whatsapp`, `contact_linkedin`, `case_study_open` (dengan slug), `section_view` (dengan nama bagian), `intro_skipped`.

### Kualitas kode

Repo publik di GitHub dengan README, ESLint, Prettier, typecheck, dan Lighthouse CI di setiap pull request. Tech lead kemungkinan membuka repo ini.

## Responsif, aksesibilitas, dan reduced motion

Situs harus tetap lengkap dan bisa dipakai di ponsel, dengan keyboard, dan tanpa animasi. Motion adalah lapisan tambahan, bukan satu-satunya cara membaca isi.

### Responsif

- Di bawah breakpoint mobile, berlaku kipas, sebar, roda, jendela panel, dan ukuran font versi mobile dari bagian Arah visual dan Koreografi.
- Uji di 375×812, 320×568, 812×375, 568×320, 768×1024, 1440×900, dan 1920×1080. Syarat: tidak ada scroll horizontal, tidak ada yang terpotong, semua kontrol terlihat.
- Tinggi panggung memakai `100svh` agar tidak melompat saat bilah alamat ponsel muncul atau hilang.
- Target sentuh minimal 44×44 px.

### Aksesibilitas

- HTML semantik: `header`, `nav`, `main`, `section` dengan `aria-labelledby`, `footer`.
- `h1` memakai `aria-label` nama lengkap; span huruf dan ikon piksel memakai `aria-hidden="true"`.
- Tautan "Skip to content" muncul saat fokus pertama.
- Ring fokus 2 px warna accent dengan offset 2 px di semua elemen interaktif.
- Kartu di roda bisa dijangkau keyboard: panah kiri/kanan memutar roda, Enter membuka studi kasus.
- Kontras: teks kecil ≥ 4,5:1, teks besar ≥ 3:1 (lihat kolom penggunaan di token warna).
- Canvas 3D dan awan shader bersifat dekoratif (`aria-hidden`). Gambar proyek punya `alt` deskriptif.

### `prefers-reduced-motion: reduce`

- Intro langsung ke keadaan akhir: nama lengkap tampil, kartu dalam posisi kipas, tanpa kursor terbang.
- Shader awan tidak dijalankan; gradien diam yang tampil. Objek 3D dirender sekali dalam pose diam.
- Inersia kartu, smoothing roda, smooth scroll, dan parallax dimatikan.
- `#story`, `#skills`, dan `#manifesto` kehilangan tinggi ekstra. Panggung sticky menjadi blok biasa, kartu tampil sebagai grid, manifesto menjadi paragraf yang membungkus.
- Reveal teks menjadi fade 150 ms tanpa gerakan.

## Aset yang perlu disiapkan

Hampir semua aset dibuat langsung dalam kode, jadi Claude Code bisa membangunnya tanpa file dari luar. Hanya screenshot proyek asli, CV, dan foto (opsional) yang harus datang dari Indra. Sampai file itu ada, situs memakai mockup UI dan avatar piksel.

Objek 3D memakai Three.js dengan gaya *soft clay* pastel yang seragam: material clearcoat, sudut membulat, cahaya lembut dari `Lightformer`.

| Aset | Spesifikasi | Cara membuat | Status |
| --- | --- | --- | --- |
| 12 tampilan proyek | Rasio kartu 1:1,32, 1200×1584 px | Sementara: mockup UI dalam kode (komponen React, data contoh). Sebelum rilis: screenshot asli dari Indra | Belum ada |
| Gambar chip proses | 600×525 px | Potongan dari tampilan proyek | Belum ada |
| Kursor besar (terbang) | SVG berlapis dengan gradien dan bayangan lembut, gaya soft clay | Kode (SVG), supaya siap sebelum Three.js dimuat | Belum ada |
| Laptop 3D | Model prosedural: badan dan layar dari `RoundedBox`; layar = tekstur kanvas bertuliskan "Experience" di latar gelap | Kode: React Three Fiber + drei | Belum ada |
| Latar panel | Gradien sky `#BFD8EE` ke peach `#F3BCA4` | Kode: CSS (juga fallback) | Belum ada |
| Awan bergerak | Shader fbm noise di atas gradien, kecepatan 0,6×, opacity 0,78 | Kode: shader GLSL | Belum ada |
| Objek 3D manifesto | Keycap, kursor, kurung kurawal, bola mutiara; material clearcoat pastel | Kode: React Three Fiber, satu canvas global + drei `View` | Belum ada |
| 7 ikon piksel | SVG 9×9 sesuai bitmap di bagian Koreografi | Kode | Sedang dibuat |
| Logo monogram IM | SVG 48×48, versi terang dan gelap | Kode | Belum ada |
| Potret | Pilihan A: foto latar transparan, tinggi ≥ 1600 px. Pilihan B: avatar piksel 32×32 | Foto dari Indra, atau kode | Belum ada |
| CV PDF | Versi terbaru dengan salah ketik diperbaiki, `CV-Mochammad-Indra-Maulidana.pdf` | Dari Indra | Sedang dibuat |
| Gambar Open Graph | 1200×630, nama + peran + satu kartu proyek | Kode: `next/og` | Belum ada |
| Favicon | SVG, PNG 32 px, apple-touch 180 px | Kode, dari logo | Belum ada |
| Font | Inter variable, JetBrains Mono | `next/font` | Siap |

## Ruang lingkup dan milestone

Rilis pertama memuat seluruh halaman utama dan 4 studi kasus, dalam estimasi ± 7 minggu. Fitur pelengkap menyusul di Fase 2 setelah ada data pengunjung.

**Rilis pertama (MVP)**

- 8 bagian halaman utama dengan seluruh koreografi di dokumen ini.
- 4 studi kasus di `/work/[slug]`.
- Download CV, tombol kontak, analitik, dan SEO.
- Versi reduced motion dan aksesibilitas lengkap.

**Fase 2**

- Versi Bahasa Indonesia dengan tombol EN/ID, sekaligus memamerkan pengalaman multibahasa dari MuatMuat.
- Formulir kontak dengan backend email.
- Proyek pribadi tambahan di roda kartu.
- Titik pengikut kursor, jika belum masuk rilis pertama.

**Roadmap rilis pertama (estimasi 15–20 jam kerja per minggu)**

| Fase | Minggu | Isi |
| --- | --- | --- |
| 1 · Fondasi | 1 | Next.js, token, nav, data konten |
| 2 · Hero dan intro | 2 | Ikon piksel, morph, kursor terbang |
| Gerbang A | — | Tampilan proyek siap (mockup kode boleh dipakai dulu) |
| 3 · Selected Work | 3–4 | Kartu, roda, 4 studi kasus |
| 4 · Panel dan Experience | 5 | Laptop 3D, zoom, timeline kerja |
| 5 · Skills sampai Contact | 6 | Skills, About, Manifesto, Contact |
| 6 · QA dan rilis | 7 | Aksesibilitas, performa, analitik |
| Gerbang B | — | Semua kriteria penerimaan lulus, lalu rilis |

## Kriteria penerimaan

Rilis dianggap selesai saat semua butir di bawah lulus di Chrome, Safari, dan Firefox terbaru, desktop dan ponsel.

- [ ] Headline hero tersusun dari 7 ikon piksel menjadi "Indra Maulidana" dan lengkap di ± 5,2 s; kursor terbang mendarat tepat di ikon pertama.
- [ ] Scroll, klik, atau tombol selama intro langsung melompat ke keadaan akhir.
- [ ] Tombol Download CV terlihat dan berfungsi sejak detik pertama, di desktop dan mobile.
- [ ] Hero menggulung pergi sebagai bagiannya sendiri; headline hilang sebelum menyentuh nav dan tidak pernah menimpa teks proses saat scroll balik.
- [ ] Kartu: kipas → sebar (tidak menutupi nav dan teks) → tumpuk → roda → roda berputar kanan ke kiri, dengan inersia bertahap.
- [ ] Setiap kali roda berhenti, satu kartu tepat di tengah dan caption-nya benar; klik atau Enter membuka studi kasus yang sesuai.
- [ ] Panel tumbuh dari jendela bulat di tengah, hanya setelah roda selesai; laptop berputar lalu zoom ke layar hingga hitam.
- [ ] Experience, Skills, About, Manifesto, dan Contact berjalan sesuai tabel koreografi.
- [ ] Manifesto: huruf jatuh dan stiker muncul dengan pegas saat baris bergeser ke samping.
- [ ] Tidak ada scroll horizontal dan tidak ada elemen terpotong di 7 ukuran layar uji.
- [ ] Mode reduced motion menampilkan semua isi tanpa animasi dan tanpa tinggi scroll ekstra.
- [ ] Seluruh isi tetap terbaca dengan JavaScript dimatikan.
- [ ] Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO 100.
- [ ] Animasi stabil di 60 fps di Android kelas menengah (diukur dengan Performance panel Chrome).
- [ ] Semua event analitik terkirim dan terlihat di dasbor.
- [ ] Tidak ada data pasien, klien, atau pengguna asli yang terbaca di tangkapan layar.

## Pertanyaan terbuka

Delapan keputusan ini perlu dijawab sebelum Fase 2 dimulai; dua yang pertama memengaruhi aset paling banyak.

- [ ] Apakah tangkapan layar MuatMuat, RSGM UNEJ, dan platform pinjaman SocioDigitals boleh ditampilkan? Jika tidak, pakai mockup ulang dengan data contoh.
- [ ] Stack apa yang dipakai di RSGM UNEJ dan di sistem pakar skripsi?
- [ ] Nama domain: misalnya `indramaulidana.dev` atau `indra.dev`? Perlu dicek ketersediaannya.
- [ ] Status kerja yang ditampilkan: full-time, freelance, atau keduanya? Badge "Open to work" dipakai atau tidak?
- [ ] Nomor telepon ditampilkan sebagai teks, atau cukup tombol WhatsApp?
- [ ] Ada proyek pribadi atau repo GitHub publik yang layak ditambahkan ke roda?
- [ ] Pakai foto potret asli, atau avatar piksel yang dibuat dalam kode?
- [ ] Versi Bahasa Indonesia perlu di rilis pertama, atau cukup di Fase 2?
