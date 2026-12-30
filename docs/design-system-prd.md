# PRD & Design System — xcodetech°

**Produk:** Landing Page SaaS & Jasa Pembuatan Website / Produk Digital (`xcodetech°`)  
**Bahasa Konten:** Bahasa Indonesia  
**Stack:** Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lucide React  
**Versi:** 1.0  

---

## 1. Tujuan & Ringkasan Produk

`xcodetech°` adalah platform layanan jasa pembuatan website, aplikasi SaaS, dan produk digital untuk bisnis dan startup. Landing page dirancang agar terasa **tenang, editorial, presisi, dan interaktif**—menghindari tampilan template generik dengan memadukan tipografi editorial (*Newsreader* + *Inter*), palet 3 warna yang disiplin, serta animasi berbasis scroll dan interaksi pointer.

### Target Pengguna
- Founder startup yang membutuhkan MVP SaaS siap rilis.
- Pemilik bisnis & tim produk yang membutuhkan landing page konversi tinggi atau web app kustom.
- Perusahaan yang membutuhkan partner engineering & UI/UX berkelanjutan (*retainer*).

---

## 2. Prinsip Desain (Design Principles)

1. **Disiplin 3 Warna**: Seluruh halaman menggunakan 2 warna netral utama dan 1 warna aksen tunggal agar hierarki visual tetap fokus.
2. **Editorial & Taktil**: Memadukan heading serif *Newsreader* (roman + italic) dengan body sans-serif *Inter* serta angka `tabular-nums` / monospace untuk label teknis.
3. **Gerakan Bermakna (Purposeful Motion)**: Animasi merespons scroll dan pointer secara organik (orbit 3D, *card dealing* melengkung 24-strip, *parallax scrollytelling*, dan *edge-fade marquee*) serta menghormati `prefers-reduced-motion`.
4. **Komponen Modular**: Setiap section dipisah ke dalam komponen independen di `components/landing/` dan komponen UI reusable di `components/ui/`.

---

## 3. Design Tokens

### 3.1 Palet Warna (Color System)

| Peran | Nama Token | Hex | Penggunaan |
| :--- | :--- | :--- | :--- |
| **Background Utama** | Warm Paper | `#fbfaf7` | Latar halaman utama, section `OrbitHero`, `ProjectsSection`, `CtaFooter` |
| **Surface Card / Elevated** | Alabaster | `#fdfdfc` | Permukaan card, tombol sekunder, pill badge, input |
| **Surface Sekunder** | Soft Sand | `#f5f3ed` / `#f7f5f0` | Latar section `HowItWorksSection`, `PricingSection`, hover state |
| **Border & Divider** | Hairline Stone | `#e5e2da` / `#ebe9e4` | Garis tepi card, divider tabel/daftar, badge border |
| **Tinta Utama & Surface Gelap** | Obsidian Ink | `#0e0e10` / `#141414` | Teks utama, tombol CTA primer, section `CardDeal`, card `HowItWorks`, paket populer |
| **Tinta Sekunder (Muted)** | Warm Grey | `#7d7c79` / `#8b8a87` | Subjudul, deskripsi, label metadata |
| **Aksen Tunggal** | Champagne Gold | `#c6a56b` | Indikator aktif, radial light bloom, ikon aksen, progress bar, badge highlight |

### 3.2 Tipografi

Dikonfigurasi melalui `next/font/google` di `app/layout.tsx`:

- **Display / Editorial Serif**: `Newsreader` (`--font-orbit-newsreader`), bobot `400` (*italic* untuk penekanan frasa) & `500` (*normal* untuk headline utama).
- **UI & Body Sans**: `Inter` (`--font-orbit-inter`), bobot `400`, `500`, `600`.
- **Mono / Teknis**: `Geist Mono` (`--font-geist-mono`) untuk nomor urut (`01`, `02`), status live, dan metrik.

### 3.3 Radii & Elevation

- **Pill / CTA Button**: `rounded-full`
- **Card Utama / Stage**: `rounded-[24px]` – `rounded-[30px]`
- **Inner Thumbnail / Input**: `rounded-xl` (`12px`) – `rounded-[14px]`
- **Shadow**: Lembut dan hangat (`rgba(30, 25, 18, 0.18–0.24)` untuk permukaan terang, `rgba(0, 0, 0, 0.55–0.65)` untuk permukaan obsidian).

---

## 4. Arsitektur Informasi & Section Landing Page

Urutan section pada `app/page.tsx`:

1. **Hero (`#top` — `OrbitHero`)**
   - File: `components/ui/orbit-cards-hero.tsx`
   - Panggung 1440×981 yang otomatis terskala (`Math.min(width / 1440, vh / 981)`) pada desktop/tablet agar muat dalam 1 layar penuh, serta tata letak vertikal responsif di mobile (`< 768px`).
   - Berisi navbar mengambang (`Layanan`, `Alur Kerja`, `Teknologi`, `Paket`), headline *Newsreader*, 2 CTA (`Mulai proyek`, `Lihat alur`), ring 3D berputar dengan panel melengkung (`SaaS`, `Website`, `UI/UX`, `API`, `Produk`, `Aman`), 2 floating cards, dan badge berputar.

2. **Layanan (`#features` — `CardDeal`)**
   - File: `components/landing/features-section.tsx` & `components/ui/card-deal.tsx`
   - Section *scroll-driven* berlatar obsidian `#0e0e10` dengan transisi gradasi atas (`#fbfaf7`) dan bawah (`#f5f3ed`).
   - 4 kartu pilar layanan (**01 Desain**, **02 Bangun**, **03 Rilis**, **04 Rawat**) terbang masuk dari sudut bawah sambil melengkung secara 3D (24 strip per kartu), terisi cahaya `#c6a56b`, lalu merata ke grid 2×2 dengan cahaya latar yang mengikuti kursor.

3. **Alur Kerja (`#how-it-works` — `HowItWorksSection`)**
   - File: `components/landing/how-it-works-section.tsx`
   - *Sticky parallax scrollytelling* (`md:h-[240vh]`): kolom kiri menampilkan progres langkah (`01 Konsultasi & Arsitektur`, `02 Desain & Pengembangan`, `03 Peluncuran & Skalabilitas`) yang dapat diklik.
   - Kolom kanan memunculkan kartu obsidian satu per satu dari sudut kanan atas ke tengah, lalu keluar ke sudut kanan bawah saat di-scroll lewat, lengkap dengan *corner bleed watermark icon* di pojok kanan bawah.

4. **Teknologi & Integrasi (`#integrations` — `IntegrationsSection`)**
   - File: `components/landing/integrations-section.tsx`
   - *Dual infinite marquee* dua arah berlawanan dengan *edge-fade mask* kiri-kanan (otomatis jeda saat hover) menampilkan stack teknologi (`Next.js 16`, `Supabase`, `Vercel Edge`, `Xendit & Stripe`, `Cloudflare`, `Headless CMS`, `WhatsApp API`, `PostgreSQL`, `Custom Domain`, `Edge Analytics`).
   - Diikuti strip metrik 3 kolom (`99.9%` Uptime terkelola, `< 1.0s` Kecepatan muat, `24/7` Monitoring aktif).

5. **Portofolio Proyek (`#projects` — `ProjectsSection` & `HeroParallax`)**
   - File: `components/landing/projects-section.tsx` & `components/ui/hero-parallax.tsx`
   - Menggunakan `framer-motion` (`useScroll` + `useSpring` tanpa *bounce* berlebih) untuk menggerakkan 3 baris kartu proyek berbingkai `#fdfdfc` secara berlawanan arah dengan perspektif 3D yang melurus halus saat di-scroll.

6. **Paket Layanan (`#pricing` — `PricingSection`)**
   - File: `components/landing/pricing-section.tsx`
   - 3 paket layanan (**Landing Page**, **SaaS & Web App** [Populer — obsidian], **Dedicated Partner**) dengan toggle interaktif **Per Proyek** vs **Retainer (Hemat 20%)**.

7. **CTA Penutup & Footer (`CtaFooter`)**
   - File: `components/landing/cta-footer.tsx`
   - Banner ajakan konsultasi gratis dan footer minimalis dengan tautan navigasi dan hak cipta `© 2026 xcodetech`.

---

## 5. Struktur Direktori Proyek

```text
app/
├── globals.css
├── layout.tsx
└── page.tsx
components/
├── ui/
│   ├── card-deal.tsx
│   ├── hero-parallax.tsx
│   └── orbit-cards-hero.tsx
└── landing/
    ├── cta-footer.tsx
    ├── features-section.tsx
    ├── how-it-works-section.tsx
    ├── integrations-section.tsx
    ├── pricing-section.tsx
    └── projects-section.tsx
docs/
└── design-system-prd.md
lib/
└── utils.ts
components.json
next.config.ts
```

---

## 6. Standar Kualitas & Aksesibilitas

- **Reduced Motion**: Seluruh animasi CSS (`@keyframes`) dan animasi JS (`CardDeal`) mematuhi media query `prefers-reduced-motion: reduce`.
- **Responsivitas**: Mendukung viewport mobile (`< 640px` / `< 768px`) hingga desktop lebar tanpa *horizontal overflow*.
- **Verifikasi Build**: Wajib lolos `npx tsc --noEmit`, `npm run lint`, dan `npm run build` (Next.js static prerender tanpa error).
