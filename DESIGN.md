# DESIGN.md: Swirl-Inspired Portfolio Design System

> Sumber pengukuran: stylesheet live `https://foldline.co/demo/swirl` (diukur dari CSS yang dimuat di Chrome DevTools).
> Target: Web Portofolio, About Me, dan Kontak **Riffal Utama Wibawa** untuk klien freelance dan instansi.
> Filter aktif: `antislop` (DURING), Dial: `ENERGY 2 / RHYTHM 3 / MOTION 2`.

## 1. `:root` CSS Custom Properties

```css
:root {
  /* Color Palette (Measured from Swirl) */
  --bg-canvas: #FDF7F9;
  --ink-primary: #2B1D24;
  --ink-primary-hover: #46323C;
  --ink-secondary: #605058;
  --ink-mono: #7B6470;
  --ink-muted: #886878;
  --border-hairline: rgba(43, 29, 36, 0.14);
  --border-soft: rgba(43, 29, 36, 0.09);

  /* Accent & Signal (Measured) */
  --accent-rose: #EB4285;
  --accent-berry: #B91455;

  /* Surfaces */
  --surface-nav: rgba(255, 255, 255, 0.92);
  --surface-nav-border: rgba(255, 255, 255, 0.95);
  --surface-card: rgba(255, 255, 255, 0.92);
  --surface-btn-secondary: rgba(255, 255, 255, 0.42);
  --surface-btn-secondary-hover: rgba(255, 255, 255, 0.72);

  /* Shadows */
  --shadow-floating-nav: 0 16px 40px -20px rgba(150, 70, 120, 0.45);
  --shadow-card-soft: 0 18px 42px -28px rgba(43, 29, 36, 0.22);

  /* Typography */
  --font-sans: "Inter", "Helvetica Neue", ui-sans-serif, system-ui, -apple-system, sans-serif;
  --font-mono: "Fragment Mono", ui-monospace, "Cascadia Code", Menlo, Consolas, monospace;

  /* Spacing & Radii */
  --gutter-outer: clamp(20px, 3vw, 44px);
  --padding-section-x: clamp(20px, 7.6vw, 110px);
  --radius-pill: 999px;
  --radius-card: 22px;
  --radius-preview: 14px;

  /* Motion */
  --ease-master: cubic-bezier(0.22, 1, 0.36, 1);
  --dur-press: 150ms;
  --dur-ui: 200ms;
  --dur-rail-bar: 400ms;
  --dur-nav-slide: 450ms;
}
```

## 2. Aturan Penerapan (`antislop` DURING)
* Aura pastel hanya di **Hero** dan **Kontak** agar konten proyek di tengah tetap bersih dan mudah dibaca pihak instansi.
* Kontras teks wajib >= `4.5:1` (`#2B1D24`, `#605058`, `#7B6470`, dan `#B91455` pada `#FDF7F9`).
* Seluruh proyek menggunakan data nyata (SIMPEL BDK Bandung V2, SIPRAKOM, Repositori Perpustakaan BDK Bandung, SANTUN).
* Tidak menggunakan em dash, statistik fiktif, testimoni fiktif, atau kontrol mati.
