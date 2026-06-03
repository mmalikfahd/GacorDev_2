PROMPT WEB PORTOFOLIO:

Buatkan kode Landing Page Web Portofolio Personal modern dan profesional menggunakan React JS (Single File Component) dan inline CSS / CSS-in-JS. Tidak menggunakan Tailwind CSS, tidak menggunakan Next.js.
Data Pemilik:

NAMA: [Malik Fahd]
PROFESI/TAGLINE: Frontend Developer · Crafting Clean & Creative Web Experiences
DESKRIPSI SINGKAT: Seorang web developer muda yang passionate dalam membangun antarmuka web yang elegan, responsif, dan fungsional. Berfokus pada kualitas kode dan pengalaman pengguna.

Bagian About Me — Skills:

Hello,
I’m Muhammad Malik Fahd, a Students from HSI BOARDING SCHOOL and creative web developer who enjoys building clean, modern, and user-friendly websites. I focus on simple layouts, smooth interactions, and designs that feel easy to understand.

skills

Bahasa: Bahasa Inggris, Bahasa Arab
Tech: HTML5, CSS3, Vanilla JavaScript, React JS

Bagian Projects (4 project card):

Project 1 — Aplikasi Card (Array of Objects) | Menyusun Array of Objects menjadi tampilan berbasis Card, contoh: Buku Tahunan / Profil Siswa | Stack: HTML, CSS, Vanilla JS
Project 2 — To-Do List (Catatan Tugas) | Tambah tugas dengan Spread Operator, hapus tugas dengan .filter() | Stack: HTML, CSS, Vanilla JS
Project 3 — Dashboard Cuaca (CSS Modules) | Layout dashboard aplikasi cuaca dengan data statis lokal, komponen terisolasi menggunakan CSS Modules | Stack: React JS, CSS Modules
Project 4  — Aplikasi Penghitung Hafalan | Aplikasi dinamis yang memodifikasi antarmuka tanpa reload halaman | Stack: React JS, useState

Bagian Contact:

Email: [mmalikfahd@gmail.com]
WhatsApp: [+62 878-9987-2624]
Instagram: [m_fahd.28]
GitHub: [mmalikfahd]

Aturan Teknis:

Tulis dalam satu file .jsx dengan export default
Gunakan useState dan useEffect dari React untuk interaktivitas (navbar scroll, mobile menu toggle, active section highlight)
Semua styling menggunakan objek style JavaScript inline atau tag <style> di dalam JSX — tanpa Tailwind, tanpa CSS module eksternal
Google Fonts boleh di-import via @import di dalam tag <style>

openKomponen Visual Wajib — WebGL Shader Background:
Implementasikan WebGL animated shader sebagai background Hero Section menggunakan THREE.js. Detail teknis:

Buat <canvas> fixed fullscreen sebagai layer paling bawah di Hero Section (z-index rendah)
Gunakan THREE.WebGLRenderer, THREE.OrthographicCamera, dan THREE.RawShaderMaterial
Vertex Shader: posisi standar gl_Position = vec4(position, 1.0)
Fragment Shader: efek gelombang warna-warni dengan distorsi chromatic aberration — hitung p dari gl_FragCoord, pisahkan channel r/g/b berdasarkan distortion, hasilkan garis neon bergerak dengan 0.05 / abs(p.y + sin(...)) pada tiap channel
Uniforms: resolution (vec2), time (float, increment 0.01 per frame), xScale (1.0), yScale (0.5), distortion (0.05)
Geometry: THREE.BufferGeometry dengan 2 segitiga membentuk quad fullscreen
Cleanup wajib: cancelAnimationFrame, geometry.dispose(), material.dispose(), renderer.dispose() di return useEffect
Handle resize: update renderer.setSize dan uniforms.resolution saat window resize

Komponen Visual Wajib — Liquid Glass Button:
Gunakan efek Liquid Glass pada tombol CTA utama di Hero Section. Detail teknis:

Tombol berbentuk border-radius: 999px (pill shape) dengan ukuran besar (padding 14px 36px)
Layer 1 — div absolute fullscreen rounded-full dengan box-shadow berlapis untuk efek glass bevel: kombinasi inset shadow terang di atas, inset shadow gelap di bawah, outer glow putih tipis
Layer 2 — div absolute dengan backdropFilter: 'url("#container-glass")' untuk distorsi blur refractive
Layer 3 — SVG <filter> tersembunyi dengan id container-glass berisi: feTurbulence (fractalNoise, baseFrequency 0.05), feGaussianBlur (stdDeviation 2), feDisplacementMap (scale 70, channel R/B), feGaussianBlur final (stdDeviation 4)
Teks tombol berada di z-index tertinggi agar tidak tertutup efek
Hover: transform: scale(1.05) dengan transition: 300ms
Gunakan untuk tombol "Lihat Project" dan "Hubungi Saya" di Hero Section

Aturan Desain & UI/UX:

Gaya Visual: Dark mode elegan ala developer portfolio — nuansa gelap dengan aksen neon/electric
Warna Tema: Background #0D0D0D atau #0F172A, aksen utama Electric Blue #3B82F6 atau Cyan #06B6D4, teks Off-White #F1F5F9
Sudut Elemen: Konsisten borderRadius membulat (12px–999px) di semua card, tombol, dan badge skill
Efek: Glassmorphism pada navbar dan card; soft glow shadow pada elemen penting; grain/noise texture pada background
Animasi: CSS keyframe fadeUp + slideIn pada Hero Section; hover lift pada project card; typing effect opsional pada headline

Struktur Halaman (Single Page, urut dari atas):

Navbar — sticky/fixed, nama/logo, link anchor smooth scroll ke tiap section (Home, About, Projects, Contact), hamburger menu mobile, glassmorphism saat scroll
Hero Section — Salam pembuka, nama besar, profesi/tagline animasi, deskripsi singkat, 2 tombol CTA: "Lihat Project" (anchor ke #projects) dan "Hubungi Saya" (anchor ke #contact), visual dekoratif (geometric shape atau floating blobs), badge skill mini
About Me — Foto avatar placeholder (inisial nama), paragraf bio, grid skill dengan icon emoji + label: 🌐 HTML5, 🎨 CSS3, ⚡ Vanilla JS, ⚛️ React JS, 🇬🇧 English, 🕌 Arabic
Projects — Grid 3 kolom (1 kolom di mobile), card per project dengan: thumbnail placeholder berwarna, nama project, deskripsi singkat, badge tech stack, tombol "Lihat Project" (link eksternal)
Contact — Teks ajakan, grid 2×2 card kontak (Email, WhatsApp, Instagram, GitHub) masing-masing dengan icon emoji, label, dan link; form kontak sederhana (nama, email, pesan) — hanya UI, tidak perlu backend
Footer — Nama + tagline singkat, link sosial media, copyright © 2025 [Nama Kamu]. All rights reserved.

Pastikan:

100% responsif (mobile-first) dengan media query @media (max-width: 768px)
Semua link eksternal pakai target="_blank" rel="noopener noreferrer"
Kode bersih, terstruktur, mudah dibaca, dan siap di-render langsung di browser dengan ReactDOM.createRoot
Tidak ada library eksternal selain React itu sendiri