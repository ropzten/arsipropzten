# Arsip Saya

Situs statis GitHub Pages untuk katalog fanfic GL dan novel 52shuku.

URL: https://ropzten.github.io/ropzten-arsip/

## Pengembangan

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

## Menambah halaman

1. Letakkan sumber React di `src/pages/<group>/nama.canvas.tsx`. File itu boleh mengimpor `Page` dan hook dari `grok/canvas`.
2. Tambahkan entri ke `manifest.json` (`folder`, `slug`, `title`, `group`, `file`, dan `id` jika ada tautan lama).
3. Jika grupnya baru, tambahkan juga di `manifest.groups` dan, bila perlu, seksi baru di `manifest.home.sections`.
4. Jalankan `npm run build`. Skrip `prepare:pages` membuat HTML dan entry untuk setiap halaman di manifest.

Tautan antarhalaman memakai path situs, misalnya `/ropzten-arsip/52shuku/52shuku-rak-01/`.
