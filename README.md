# Portfolio Website

Template portfolio profesional berbasis **Next.js** dan **Tailwind CSS**. Dirancang untuk mahasiswa, fresh graduate, dan profesional teknologi yang ingin menampilkan profil, pengalaman, proyek, dan kontak secara profesional.

**Fitur:**
- Desain clean & minimalis (putih, abu-abu, biru)
- Dark mode otomatis
- Mobile responsive
- Smooth scroll & animasi sederhana
- SEO friendly + Open Graph meta tags
- Tombol Back to Top
- Semua data dikelola dari **satu file**: `data/portfolio.ts`

---

## Cara Menjalankan

### Install Dependency

```bash
npm install
```

### Jalankan (Development)

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Build Production

```bash
npm run build
npm run start
```

---

## Cara Mengganti Data Portfolio

Buka file:

```
data/portfolio.ts
```

Semua data website ada di file ini. Kamu **tidak perlu menyentuh file lain** untuk mengubah konten.

---

### Mengubah Nama

Cari:

```ts
name: "John Doe",
```

Ganti menjadi:

```ts
name: "Nama Kamu",
```

---

### Mengubah Role / Jabatan

Cari:

```ts
role: "Data Analyst & Software Engineer",
```

Ganti sesuai profesimu:

```ts
role: "IT Support Specialist",
```

---

### Mengubah Tagline

Cari:

```ts
tagline: "Saya membantu perusahaan ...",
```

Ganti dengan kalimat singkat yang menggambarkan dirimu.

---

### Mengganti Foto Profil

1. Letakkan foto kamu di folder `public/` dengan nama `profile.jpg`
2. Pastikan nama file di `portfolio.ts` sesuai:

```ts
profileImage: "/profile.jpg",
```

---

### Mengganti File CV

1. Letakkan file CV kamu di folder `public/` dengan nama `cv.pdf`
2. Pastikan nama file di `portfolio.ts` sesuai:

```ts
cvFile: "/cv.pdf",
```

---

### Mengubah Pendidikan

Cari:

```ts
education: [
  {
    institution: "Universitas Indonesia",
    degree: "S1 Ilmu Komputer",
    year: "2020 – 2024",
  },
],
```

Ganti dengan data pendidikanmu. Bisa lebih dari satu:

```ts
education: [
  {
    institution: "Universitas Gadjah Mada",
    degree: "S1 Sistem Informasi",
    year: "2021 – 2025",
  },
  {
    institution: "SMK Negeri 1 Jakarta",
    degree: "Rekayasa Perangkat Lunak",
    year: "2018 – 2021",
  },
],
```

---

### Mengubah Minat Karier

Cari:

```ts
careerInterests: ["Data Analytics", "Business Intelligence", ...],
```

Ganti dengan minat kariermu:

```ts
careerInterests: ["IT Support", "Network Engineer", "Cloud Computing"],
```

---

### Mengubah Skills

Cari:

```ts
skills: {
  technical: ["SQL", "Python", "JavaScript"],
  tools: ["Power BI", "Excel", "Git"],
  soft: ["Communication", "Problem Solving", "Teamwork"],
},
```

Tambah atau hapus skill sesuai kebutuhan:

```ts
skills: {
  technical: ["SQL", "Python", "Power BI", "Excel"],
  tools: ["Jira", "Slack", "Notion", "VS Code"],
  soft: ["Communication", "Adaptability", "Time Management"],
},
```

---

### Menambahkan Pengalaman

Cari:

```ts
experiences: [
```

Tambahkan objek baru di dalam array:

```ts
{
  company: "PT ABC Indonesia",
  position: "IT Support",
  period: "Jan 2025 – Sekarang",
  description: "Membantu troubleshooting dan maintenance sistem komputer kantor.",
},
```

---

### Menambahkan Project

Cari:

```ts
projects: [
```

Tambahkan objek baru:

```ts
{
  title: "Sales Dashboard",
  description: "Dashboard analisis penjualan menggunakan Power BI.",
  technologies: ["Power BI", "SQL"],
  github: "https://github.com/username/sales-dashboard",
  demo: "https://sales-dashboard.vercel.app",
  image: "/projects/sales-dashboard.png",
},
```

> **Catatan:** Letakkan gambar project di folder `public/projects/`. Jika tidak ada gambar, kosongkan field `image: ""`.

---

### Menambahkan Sertifikasi

Cari:

```ts
certifications: [
```

Tambahkan objek baru:

```ts
{
  name: "Google Data Analytics Professional Certificate",
  issuer: "Google / Coursera",
  year: "2024",
  link: "https://coursera.org/verify/...",
},
```

---

### Mengubah Kontak

Cari:

```ts
contacts: {
  email: "johndoe@email.com",
  linkedin: "https://linkedin.com/in/johndoe",
  github: "https://github.com/johndoe",
  instagram: "https://instagram.com/johndoe",
},
```

Isi dengan data kontakmu. Jika tidak punya salah satu, kosongkan stringnya:

```ts
contacts: {
  email: "namakamu@gmail.com",
  linkedin: "https://linkedin.com/in/namakamu",
  github: "https://github.com/namakamu",
  instagram: "",  // kosong = tidak ditampilkan
},
```

---

## Struktur Folder

```
portfolio/
│
├── app/
│   ├── layout.tsx       ← Root layout + metadata SEO
│   ├── page.tsx         ← Halaman utama (merakit semua section)
│   └── globals.css      ← Global styles + Tailwind
│
├── components/
│   ├── Navbar.tsx           ← Navigasi + dark mode toggle
│   ├── HeroSection.tsx      ← Section pertama (foto, nama, tombol)
│   ├── AboutSection.tsx     ← About me, pendidikan, minat
│   ├── SkillsSection.tsx    ← Skills dalam bentuk badge
│   ├── ExperienceSection.tsx ← Timeline pengalaman
│   ├── ProjectsSection.tsx  ← Card project
│   ├── CertificationsSection.tsx ← Card sertifikasi
│   ├── ContactSection.tsx   ← Link kontak
│   ├── BackToTop.tsx        ← Tombol kembali ke atas
│   └── ThemeProvider.tsx    ← Context dark mode
│
├── data/
│   └── portfolio.ts     ← ⭐ FILE UTAMA — edit di sini
│
├── public/
│   ├── profile.jpg      ← Foto profil kamu
│   ├── cv.pdf           ← File CV kamu
│   └── projects/        ← Gambar-gambar project
│
├── README.md
└── package.json
```

---

## Tips

- **Foto profil** sebaiknya berukuran minimal 400×400 px dan berbentuk persegi agar tampil bagus di lingkaran.
- **Gambar project** sebaiknya berukuran 800×450 px (rasio 16:9).
- Setelah edit `data/portfolio.ts`, simpan file dan browser akan otomatis refresh (hot reload).
- Untuk deploy gratis, gunakan [Vercel](https://vercel.com) — cukup connect repo GitHub dan deploy otomatis.
