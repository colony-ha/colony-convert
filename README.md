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
- Convert browser-decodable images to PNG, JPEG, or WebP.
- Browser decoding and Canvas encoding; output MIME is checked before download.

### Documents
- Convert between PDF, DOCX (Word), XLSX/XLS/CSV (Excel) and TXT.
- SheetJS reads and writes spreadsheets; Mammoth extracts text from DOCX; docx generates DOCX files; PDF.js extracts selectable PDF text.
- PDF output is prepared in a print window so Arabic and other system fonts render using the browser; the user chooses “Save as PDF”.
- Text and table data are carried across formats. Complex Word page layouts, spreadsheet styling, embedded images, formulas, and scanned PDF OCR are not preserved by this lightweight browser pipeline.
- One document per conversion; maximum input size 50 MB. Conversion libraries are loaded only when needed.

### Audio
- Convert audio files that the browser can decode to PCM WAV.
- Uses the Web Audio API; supports up to 10 minutes and 2 channels, with a 100 MB input limit.

### Video
- Re-encode browser-playable video to WebM using MediaRecorder and a captured media stream.
- Browser support varies; conversion is limited to 10 minutes and 100 MB.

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
