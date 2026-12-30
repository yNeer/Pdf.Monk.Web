# PDF Monk Web

100% client-side, offline **PDF Monk Web App** matching the Android UI — zero uploads, zero tracking, runs entirely in your browser.

- **Android App:** [yNeer/Pdf.Monk](https://github.com/yNeer/Pdf.Monk)
- **Desktop App (Linux, Windows, macOS):** [yNeer/Pdf.Monk.Desktop](https://github.com/yNeer/Pdf.Monk.Desktop)
- **Community:** [t.me/PDFmonk](https://t.me/PDFmonk) · [@Pdfmonkbot](https://t.me/Pdfmonkbot)

## Features
- **4-Theme Skin Switcher** (`Calm Saffron`, `One UI`, `iOS`, `M3E`) + Light / Dark mode
- **Image Studio** — tabbed `Crop | Rotate | Compress` workflow with 4-corner drag crop, aspect presets, `90° L/R/180°/Flip H/B&W`, `JPG/WEBP/PNG` quality slider with live size estimate, resize presets, and `Continue →` flow
- **Watermark Studio** — `Text | Image` watermark with opacity/lighted mode, angle, tiled grid, `None / Thin / Bold / Double` borders, and instant download
- **Visual Compare** — `Diff | Split | File 1 | File 2` pixel diff + zoom slider
- **Files & Profile** — session export history and quick links

## Running Locally
Simply open `index.html` in any modern browser, or serve it with:
```bash
python3 -m http.server 8080
```
Then visit `http://localhost:8080`.

## Hosting on GitHub Pages
A GitHub Actions workflow (`.github/workflows/pages.yml`) automatically deploys this repository to GitHub Pages on every push to `main`.
Enable it in **Settings → Pages → Source: GitHub Actions**.

## License
Licensed under **Apache-2.0**.
