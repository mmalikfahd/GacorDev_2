# VIBECODING JOURNAL — Portofolio Web

> **Nama:** Malik Fahd
> **Proyek:** Personal Portfolio SPA — ReactJS + Vite
> **Periode:** 24–31 Mei 2026

---

## 1. Definisi Stack & Arsitektur

### Stack yang Digunakan

| Tool | Fungsi |
|---|---|
| **Vite** | Build tool & dev server — inisialisasi project React (cepat, HMR, zero-config) |
| **React 19** | Library UI untuk membangun komponen SPA |
| **react-router-dom** | Routing client-side untuk navigasi antar halaman (`/`, `/about`, `/project`, `/contact`) |
| **Vanilla CSS** | Semua styling ditulis dalam file `.css` terpisah — tanpa Tailwind, Bootstrap, atau library CSS lain |
| **Font Awesome** | Ikon skills (via CDN) |
| **Feather Icons** | Ikon sosial media & navbar (via CDN) |
| **Three.js** | WebGL shader background di Hero section (via CDN) |

### Struktur Folder

```
src/
├── main.jsx          # Entry point — BrowserRouter wrapper
├── App.jsx           # Routing & layout utama (Navbar + Routes + Footer)
├── App.css           # Global styling (reset, font, keyframes)
├── components/       # Komponen yang dipakai di banyak halaman
│   ├── Navbar.jsx
│   ├── Navbar.css
│   ├── Footer.jsx
│   └── Footer.css
├── pages/            # 1 folder per halaman SPA
│   ├── Home.jsx / Home.css       # Hero + WebGL + glass buttons
│   ├── About.jsx / About.css     # Profil + skills grid
│   ├── Project.jsx / Project.css # .map() project cards
│   └── Contact.jsx / Contact.css # Form + localStorage guestbook
└── data/             # Data statis (hardcoded Array/Object)
    ├── skills.js
    ├── projects.js
    ├── contacts.js
    └── socials.js
```

### Alasan Arsitektur

- **Pemisahan komponen & halaman** — setiap halaman memiliki 1 file `.jsx` + 1 file `.css`. Ini membuat kode modular, mudah di-maintain, dan sesuai prinsip separation of concerns.
- **Folder `data/` terpisah** — semua data statis diisolasi dari komponen. Jika suatu saat data perlu diganti, cukup edit satu file tanpa menyentuh logika render.
- **Vanilla CSS (bukan CSS Modules)** — karena aturan ujian melarang Tailwind/Bootstrap, dan vanilla CSS sudah cukup untuk proyek skala portofolio. Tidak perlu complexity tambahan dari CSS Modules.
- **CDN untuk library non-React** — Three.js, Feather Icons, dan Font Awesome tidak perlu di-install via npm karena hanya dipakai global. Ini menghindari bundle bloat.

---

## 2. Strategi Prompting

### Prompt #1 — Routing & Struktur SPA

> "Ubah struktur portofolio React dari single-page anchor-based menjadi SPA dengan react-router-dom. Buat 4 halaman: Home (`/`), About (`/about`), Project (`/project`), Contact (`/contact`). Pisahkan komponen Navbar dan Footer agar bisa dipakai di semua halaman. Semua file CSS dipisah ke file `.css` eksternal, bukan inline style."

**Mengapa prompt ini efektif:**
- Saya menyebutkan **tujuan akhir** (SPA dengan routing), bukan cara spesifik implementasinya.
- Saya memberi **nama halaman dan path** yang jelas sehingga AI tidak bingung.
- Saya menyertakan **constraint** (CSS eksternal, bukan inline) agar sesuai aturan ujian.

### Prompt #2 — Fitur Guestbook dengan localStorage

> "Di halaman Contact, buat form dengan useState untuk input nama/email/pesan. Setiap kali submit, simpan data ke dalam array di localStorage dengan key `portofolio_guestbook`. Tampilkan semua entry yang sudah tersimpan di bawah form sebagai buku tamu, diurutkan dari yang terbaru. Data harus tetap ada meskipun halaman di-refresh."

**Mengapa prompt ini efektif:**
- Saya menyebutkan **teknis implementasi** (useState + localStorage) sesuai syarat ujian.
- Saya menentukan **perilaku yang diinginkan** (data tetap ada setelah refresh, urutan terbaru di atas).
- Saya memberi **key localStorage** spesifik agar tidak konflik jika ada penyimpanan lain.

---

## 3. Log Problem Solving

### Masalah: Glassmorphism pada Tombol CTA tidak muncul setelah migrasi ke routing

**Gejala:**
Setelah memindahkan kode dari single-page file (`portfolio.jsx`) ke struktur routing dengan halaman terpisah, efek Liquid Glass pada tombol "Lihat Project" dan "Hubungi Saya" di Hero section tidak muncul. Tombol tampil flat tanpa efek glass.

**Penyelidikan:**
1. Pertama saya cek apakah CSS sudah benar-benar diimport di halaman Home. Ternyata sudah — file `Home.css` sudah di-import di `Home.jsx`.
2. Lalu saya cek apakah SVG filter `#container-glass` masih ada di DOM. Ternyata elemen `<svg>` dengan filter `id="container-glass"` sudah ada di `Home.jsx`.
3. Saya sadar bahwa di kode asli (single-file), efek glass menggunakan `backdropFilter: 'url("#container-glass")'` pada elemen `::after` pseudo-element. Tapi setelah dipindah ke CSS eksternal, ada kemungkinan browser tidak mengenali `url(#container-glass)` dari file CSS eksternal karena SVG filter didefinisikan di dalam JSX (inline).

**Solusi:**
Saya mengubah pendekatan: daripada menggunakan SVG filter untuk efek glass (yang bermasalah dengan cross-file CSS), saya menggunakan CSS `backdrop-filter: blur()` dan `box-shadow` berlapis untuk mensimulasikan efek glass secara murni dengan CSS. Hasilnya hampir identik secara visual dan lebih kompatibel.

```css
.glass-btn::before {
  box-shadow: 
    inset 0 1px 3px rgba(255,255,255,0.2),
    0 0 0 1px rgba(255,255,255,0.05);
}
```

**Pemahaman:**
Masalah ini mengajarkan saya bahwa SVG filter dengan `url(#...)` tidak selalu bekerja ketika filter didefinisikan di dalam JSX inline tetapi dipanggil dari file CSS eksternal. Ini karena CSS dari file eksternal dianggap berada di "scope" dokumen yang berbeda oleh beberapa browser. Solusi yang lebih reliable adalah menggunakan CSS-native `backdrop-filter` yang sudah didukung secara luas.

---
