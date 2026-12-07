# Third-party notices

This2That is built on [This2That](https://this2that.vercel.app) (MIT, Copyright 2026 This2That). That copyright and permission notice stays in `LICENSE`.

Libraries below are the ones the conversion path actually loads. Versions match `package.json` at the time of this inventory. Transitive licences are not exhaustively vendored here; run `npm ls` after install before a release if you need the full tree.

## Application code

| Project | Version | Licence | Notes |
| --- | --- | --- | --- |
| This2That | 1.2.0 (upstream tree) | MIT | Rebranded as This2That. Do not drop the MIT notice. |

## PDF, images, archives, data

| Package | Licence (package metadata) | Use |
| --- | --- | --- |
| pdf-lib | MIT | Create and edit PDFs |
| @cantoo/pdf-lib | MIT | Encryption helpers |
| pdfjs-dist | Apache-2.0 | Render and extract PDF text |
| jspdf | MIT | HTML and page drawing |
| jszip | MIT or GPL-3.0 (dual) | ZIP. This2That uses it as a library (MIT terms). |
| @zip.js/zip.js | BSD-3-Clause | ZIP |
| fflate | MIT | Deflate and ZIP |
| @jsquash/jpeg, png, webp, avif, oxipng, jxl, qoi | Apache-2.0 (wrappers; codecs vary) | Image codecs in WASM |
| heic2any | MIT | HEIC, via libheif (LGPL). Keep it as a separate WASM/JS load, not copied into MIT sources. |
| @imagemagick/magick-wasm | Apache-2.0 (ImageMagick itself is also under its own licence) | Extra image formats |
| mammoth, docx | MIT / Apache-2.0 style (see each package) | DOCX read and write. Not a full Word layout engine. |
| xlsx (SheetJS tarball 0.20.3) | Apache-2.0 for the community build | CSV and XLSX. Confirm the SheetJS terms for your deployment before relying on it commercially. |
| papaparse | MIT | CSV |
| exifr, piexifjs | MIT | Image metadata |

## Audio and video (do not treat as MIT)

| Component | Licence | Obligation |
| --- | --- | --- |
| @ffmpeg/ffmpeg and @ffmpeg/util 0.12.x | MIT | JavaScript loader only |
| @ffmpeg/core WASM (the usual 0.12 single-thread build, including the copy under `public/ffmpeg` when present) | GPL-2.0-or-later | The published core is built with `--enable-gpl` and GPL codecs such as x264. Shipping that binary means GPL-2.0-or-later applies to that core. This2That does not modify the bytes. Corresponding source is the ffmpeg.wasm release that produced that exact build: https://github.com/ffmpegwasm/ffmpeg.wasm and https://ffmpeg.org/download.html |
| gifenc | MIT | GIF encoding without the GPL core |

Audio and video tools stay enabled only with this notice. If you cannot meet the GPL source offer, remove `public/ffmpeg` and disable the `audio` and `video` categories before launch.

## Models and other WASM

| Package | Licence | Note |
| --- | --- | --- |
| @huggingface/transformers, onnxruntime-web | Apache-2.0 | Model weights have their own licences. They download on first use. |
| @imgly/background-removal | AGPL-3.0 | On-device background removal. AGPL obligations apply if you keep this tool. Disable `background-remover` if you have not accepted AGPL. |
| tesseract.js | Apache-2.0 | OCR language data is downloaded per language |
| 7z-wasm | MIT (wrapper); 7-Zip is LGPL | Archive tools that use it |
| hash-wasm, noble, openpgp | MIT or Apache-2.0 | Local hashes and crypto |

## Not integrated

Squoosh, wasmtools, and Transmute were not merged into this tree. Image codecs already come from `@jsquash`, which is the maintained Squoosh codec line.

## Ads

No ad script is bundled. Placeholders in `src/components/AdSlot.tsx` do not receive files.
