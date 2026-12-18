# COLONY CONVERT

**CONVERT • TRANSFORM • CREATE**

A responsive file-conversion website with the COLONY black-and-gold identity. The official repository logo is stored at `Colony Convert Gold Logo.png` and is used directly by the site as its header logo and favicon.

## Privacy architecture
- No accounts, database, Worker, or server-side file storage.
- Local browser processing only for implemented conversion tools.
- Files are not uploaded to COLONY servers.
- Output options must only be exposed after the conversion path has been verified.

## Current implementation
- Arabic, French, and English interface.
- Responsive image conversion: PNG, JPEG, and WebP using browser image decoding and Canvas.
- Content-based file signature detection for common image, PDF, and ZIP-based document types.
- Wrong-category rejection with detected type feedback.
- Conversion is revalidated before processing.
- PDF, audio, and video sections are visibly marked as in preparation and are not presented as working converters.

## Deployment — Cloudflare Pages
Connect this repository to Cloudflare Pages:
- Production branch: `main`
- Framework preset: None
- Build command: leave empty
- Build output directory: `/`

No Cloudflare Worker is required for the current architecture.

## Important
Browser image codec support varies by browser. Only PNG, JPEG, and WebP output are offered, and the app checks that the browser produced the requested MIME type before downloading.
