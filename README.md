# COLONY CONVERT

**CONVERT • TRANSFORM • CREATE**

Responsive browser-based file tools with the COLONY black-and-gold identity. The official repository logo is stored at `Colony Convert Gold Logo.png` and is used as the site logo and favicon.

## Privacy architecture
- No accounts, database, Worker, or server-side file storage.
- File reading, conversion, and output generation happen locally in the user's browser.
- User files are not uploaded to COLONY servers.
- PDF libraries are loaded from jsDelivr; they process file bytes locally in the browser.

## Current tools

### Images
- Convert up to 20 browser-decodable images per batch to PNG, JPEG, or WebP. Multiple results are delivered as a ZIP archive.
- Browser decoding and Canvas encoding; output MIME is checked before download.

### Documents
- Convert between PDF, DOCX (Word), XLSX/XLS/CSV (Excel) and TXT.
- SheetJS reads and writes spreadsheets; Mammoth extracts text from DOCX; docx generates DOCX files; PDF.js extracts selectable PDF text; Tesseract.js OCR recognizes scanned/image-only PDF pages in Arabic, French and English when the OCR option is enabled.
- PDF output is prepared in a print window so Arabic and other system fonts render using the browser; the user chooses “Save as PDF”.
- Text and table data are carried across formats. Complex Word page layouts, spreadsheet styling, embedded images, formulas, and complex layouts are not preserved by this lightweight browser pipeline. OCR extracts text from scanned PDF pages; recognition quality depends on scan clarity and language.
- Batch-convert up to 10 documents at once (50 MB combined). Multiple non-PDF outputs are packaged into a ZIP; PDF batch output is combined in a print-ready document.
- Conversion libraries are loaded only when needed.

### Audio
- Convert audio using a lazily loaded single-thread FFmpeg.wasm engine: MP3, WAV, OGG, FLAC, AAC and M4A output.
- Selectable audio bitrate for lossy outputs (128, 192 or 320 kbps).
- Maximum input size: 100 MB; actual codecs depend on the selected FFmpeg core build.

### Video
- Convert using FFmpeg.wasm to MP4, WebM, MOV, AVI or GIF, with high, balanced and smaller-file presets.
- Maximum input size: 100 MB; browser memory and codec availability affect large or unusual files.

### Image batches
- Convert up to 20 images in one batch; multiple outputs are packaged into a ZIP locally.

## Media engine and third-party notices
- The FFmpeg JavaScript wrapper is loaded on demand. A small same-origin `ffmpeg-worker.js` bridge is hosted by this Pages site so the browser worker remains same-origin; the single-thread FFmpeg core and WebAssembly binary are fetched from jsDelivr only when conversion is requested.
- FFmpeg core is licensed under GPL-2.0-or-later. Review the FFmpeg and bundled codec licensing obligations before redistributing or embedding this engine in another product. See the [FFmpeg.wasm project](https://github.com/ffmpegwasm/ffmpeg.wasm) and [FFmpeg licensing](https://ffmpeg.org/legal.html).

## Smart file routing
The app inspects file signatures and available MIME metadata. When a supported file is dropped into the wrong category, it offers a one-click move to the detected category while keeping the original File object in browser memory. It does not silently redirect the user.

## Languages
Arabic, French, and English. Arabic uses RTL layout.

## Deployment — Cloudflare Pages
- Production branch: `main`
- Framework preset: None
- Build command: leave empty
- Build output directory: `.` (repository root)

No Cloudflare Worker is required. GitHub pushes to `main` trigger Pages deployments when Git integration is enabled.

## Compatibility notes
Browser codec and MediaRecorder support varies by device and browser. A file may be recognized by its signature but still be unsupported by the browser's decoder. The app reports failures rather than renaming extensions or claiming a conversion succeeded.
