# This2That tool audit

Static review of the This2That catalog after the This2That privacy pass. A grade means the tool is offered and its implementation reads as browser-local. It is not a claim that every output was byte-compared in this pass.

Grades:

- A: browser-local and enabled
- B: local, but limited fidelity, or held for a licence. Held tools are not offered.
- C: needs a server or third party, disabled
- D: not practical locally (none in this pass)

Catalog entries: 590. Enabled: 587. Disabled: 3.

| Grade | Count |
| --- | ---: |
| A | 560 |
| B | 28 |
| C | 2 |
| D | 0 |

## By category

| Category | A | B | C | D | Disabled |
| --- | ---: | ---: | ---: | ---: | ---: |
| 3d | 9 | 0 | 0 | 0 | 0 |
| ai | 0 | 21 | 0 | 0 | 0 |
| archive | 8 | 0 | 0 | 0 | 0 |
| audio | 26 | 0 | 0 | 0 | 0 |
| cad | 6 | 0 | 0 | 0 | 0 |
| convert | 29 | 6 | 0 | 0 | 0 |
| creator | 14 | 0 | 0 | 0 | 0 |
| data | 15 | 0 | 0 | 0 | 0 |
| design | 21 | 0 | 0 | 0 | 0 |
| dev | 64 | 0 | 1 | 0 | 1 |
| ebook | 8 | 0 | 0 | 0 | 0 |
| exports | 9 | 0 | 0 | 0 | 0 |
| finance | 10 | 0 | 0 | 0 | 0 |
| font | 7 | 0 | 0 | 0 | 0 |
| geo | 15 | 0 | 0 | 0 | 0 |
| health | 6 | 0 | 0 | 0 | 0 |
| image | 59 | 1 | 0 | 0 | 1 |
| llm | 9 | 0 | 0 | 0 | 0 |
| office | 19 | 0 | 0 | 0 | 0 |
| pdf | 63 | 0 | 0 | 0 | 0 |
| privacy | 15 | 0 | 0 | 0 | 0 |
| science | 15 | 0 | 0 | 0 | 0 |
| study | 12 | 0 | 0 | 0 | 0 |
| subtitle | 10 | 0 | 0 | 0 | 0 |
| text | 46 | 0 | 1 | 0 | 1 |
| time | 12 | 0 | 0 | 0 | 0 |
| video | 40 | 0 | 0 | 0 | 0 |
| web | 13 | 0 | 0 | 0 | 0 |

## Disabled (C)

- `dns-lookup` (dev): Third-party network API
- `currency-converter` (text): Third-party network API

## Limited fidelity (B), still local

- `pdf-to-word` (convert): Local, limited Office fidelity
- `word-to-pdf` (convert): Local, limited Office fidelity
- `pdf-to-ppt` (convert): Local, limited Office fidelity
- `excel-to-pdf` (convert): Local, limited Office fidelity
- `pdf-to-excel` (convert): Local, limited Office fidelity
- `background-remover` (image): AGPL background removal not accepted yet
- `image-captioner` (ai): On-device model; weights download, file stays local
- `object-detector` (ai): On-device model; weights download, file stays local
- `depth-map` (ai): On-device model; weights download, file stays local
- `image-segmenter` (ai): On-device model; weights download, file stays local
- `image-tagger` (ai): On-device model; weights download, file stays local
- `similar-photo-finder` (ai): On-device model; weights download, file stays local
- `sentiment-analyzer` (ai): On-device model; weights download, file stays local
- `text-classifier` (ai): On-device model; weights download, file stays local
- `entity-extractor` (ai): On-device model; weights download, file stays local
- `semantic-file-search` (ai): On-device model; weights download, file stays local
- `powerpoint-to-pdf` (convert): Local, limited Office fidelity
- `ai-writer` (ai): On-device model; weights download, file stays local
- `sound-classifier` (ai): On-device model; weights download, file stays local
- `near-duplicate-text` (ai): On-device model; weights download, file stays local
- `toxicity-checker` (ai): On-device model; weights download, file stays local
- `object-remover` (ai): On-device model; weights download, file stays local
- `colorize-photo` (ai): On-device model; weights download, file stays local
- `photo-enhancer` (ai): On-device model; weights download, file stays local
- `pdf-summarizer` (ai): On-device model; weights download, file stays local
- `translate-pdf` (ai): On-device model; weights download, file stays local
- `question-generator` (ai): On-device model; weights download, file stays local
- `chat-pdf` (ai): On-device model; weights download, file stays local

## Priority converters checked in source

These pages exist and do not call `/api/fetch-page` or `/api/meta`:

- Image: canvas and `@jsquash` tools under `src/tools/image`
- PDF: pdf-lib and PDF.js tools under `src/tools/pdf`, plus `image-to-pdf` and `pdf-to-image`
- Archives: JSZip, fflate, and zip.js under `src/tools/archive`
- Utilities: word counter, JSON, Base64, hash, QR, and color tools under `src/tools/text`, `src/tools/dev`, and `src/tools/design`
- Documents: local HTML/Markdown/CSV paths; Word and Excel conversions stay enabled with a layout caveat
- Audio and video: `@ffmpeg/ffmpeg` via `src/lib/ffmpeg.ts`, gated by the GPL notice in `THIRD_PARTY_NOTICES.md`

## Full list

| Slug | Category | Grade | Offered | Note |
| --- | --- | --- | --- | --- |
| 3d-converter | 3d | A | enabled | Browser-local; size depends on device memory |
| 3d-turntable | 3d | A | enabled | Browser-local; size depends on device memory |
| 3d-viewer | 3d | A | enabled | Browser-local; size depends on device memory |
| extrude-to-3d | 3d | A | enabled | Browser-local; size depends on device memory |
| gcode-viewer | 3d | A | enabled | Browser-local; size depends on device memory |
| gltf-optimizer | 3d | A | enabled | Browser-local; size depends on device memory |
| lithophane-maker | 3d | A | enabled | Browser-local; size depends on device memory |
| point-cloud-converter | 3d | A | enabled | Browser-local; size depends on device memory |
| stl-inspector | 3d | A | enabled | Browser-local; size depends on device memory |
| ai-writer | ai | B | enabled | On-device model; weights download, file stays local |
| chat-pdf | ai | B | enabled | On-device model; weights download, file stays local |
| colorize-photo | ai | B | enabled | On-device model; weights download, file stays local |
| depth-map | ai | B | enabled | On-device model; weights download, file stays local |
| entity-extractor | ai | B | enabled | On-device model; weights download, file stays local |
| image-captioner | ai | B | enabled | On-device model; weights download, file stays local |
| image-segmenter | ai | B | enabled | On-device model; weights download, file stays local |
| image-tagger | ai | B | enabled | On-device model; weights download, file stays local |
| near-duplicate-text | ai | B | enabled | On-device model; weights download, file stays local |
| object-detector | ai | B | enabled | On-device model; weights download, file stays local |
| object-remover | ai | B | enabled | On-device model; weights download, file stays local |
| pdf-summarizer | ai | B | enabled | On-device model; weights download, file stays local |
| photo-enhancer | ai | B | enabled | On-device model; weights download, file stays local |
| question-generator | ai | B | enabled | On-device model; weights download, file stays local |
| semantic-file-search | ai | B | enabled | On-device model; weights download, file stays local |
| sentiment-analyzer | ai | B | enabled | On-device model; weights download, file stays local |
| similar-photo-finder | ai | B | enabled | On-device model; weights download, file stays local |
| sound-classifier | ai | B | enabled | On-device model; weights download, file stays local |
| text-classifier | ai | B | enabled | On-device model; weights download, file stays local |
| toxicity-checker | ai | B | enabled | On-device model; weights download, file stays local |
| translate-pdf | ai | B | enabled | On-device model; weights download, file stays local |
| archive-compare | archive | A | enabled | Browser-local; size depends on device memory |
| archive-converter | archive | A | enabled | Browser-local; size depends on device memory |
| archive-creator | archive | A | enabled | Browser-local; size depends on device memory |
| archive-extractor | archive | A | enabled | Browser-local; size depends on device memory |
| checksum-manifest | archive | A | enabled | Browser-local; size depends on device memory |
| file-compressor | archive | A | enabled | Browser-local; size depends on device memory |
| split-join-files | archive | A | enabled | Browser-local; size depends on device memory |
| zip-repair | archive | A | enabled | Browser-local; size depends on device memory |
| audio-converter | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| audio-editor | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| audio-equalizer | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| audio-merger | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| audio-mixer | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| audio-reverse | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| audio-speed-pitch | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| audio-splitter | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| audio-tag-editor | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| audio-transcriber | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| bpm-finder | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| instrument-tuner | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| loudness-meter | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| metronome | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| midi-player | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| music-visualizer | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| noise-remover | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| pdf-to-speech | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| ringtone-maker | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| silence-remover | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| text-to-speech | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| tone-generator | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| vocal-remover | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| voice-recorder | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| volume-booster | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| waveform-image | audio | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| cad-converter | cad | A | enabled | Browser-local; size depends on device memory |
| dxf-viewer | cad | A | enabled | Browser-local; size depends on device memory |
| gear-generator | cad | A | enabled | Browser-local; size depends on device memory |
| hpgl-viewer | cad | A | enabled | Browser-local; size depends on device memory |
| laser-box-maker | cad | A | enabled | Browser-local; size depends on device memory |
| svg-to-dxf | cad | A | enabled | Browser-local; size depends on device memory |
| any-to-markdown | convert | A | enabled | Browser-local; size depends on device memory |
| document-converter | convert | A | enabled | Browser-local; size depends on device memory |
| docx-to-markdown | convert | A | enabled | Browser-local; size depends on device memory |
| email-viewer | convert | A | enabled | Browser-local; size depends on device memory |
| emf-wmf-converter | convert | A | enabled | Browser-local; size depends on device memory |
| epub-to-pdf | convert | A | enabled | Browser-local; size depends on device memory |
| excel-to-pdf | convert | B | enabled | Local, limited Office fidelity |
| heic-converter | convert | A | enabled | Browser-local; size depends on device memory |
| html-to-pdf | convert | A | enabled | Local HTML only; URL fetch removed |
| image-to-pdf | convert | A | enabled | Browser-local; size depends on device memory |
| markdown-to-docx | convert | A | enabled | Browser-local; size depends on device memory |
| markdown-to-pdf | convert | A | enabled | Browser-local; size depends on device memory |
| mhtml-viewer | convert | A | enabled | Browser-local; size depends on device memory |
| notebook-converter | convert | A | enabled | Browser-local; size depends on device memory |
| office-viewer | convert | A | enabled | Browser-local; size depends on device memory |
| pdf-to-epub | convert | A | enabled | Browser-local; size depends on device memory |
| pdf-to-excel | convert | B | enabled | Local, limited Office fidelity |
| pdf-to-html | convert | A | enabled | Browser-local; size depends on device memory |
| pdf-to-image | convert | A | enabled | Browser-local; size depends on device memory |
| pdf-to-markdown | convert | A | enabled | Browser-local; size depends on device memory |
| pdf-to-odf | convert | A | enabled | Browser-local; size depends on device memory |
| pdf-to-ppt | convert | B | enabled | Local, limited Office fidelity |
| pdf-to-rtf | convert | A | enabled | Browser-local; size depends on device memory |
| pdf-to-svg | convert | A | enabled | Browser-local; size depends on device memory |
| pdf-to-text | convert | A | enabled | Browser-local; size depends on device memory |
| pdf-to-tiff | convert | A | enabled | Browser-local; size depends on device memory |
| pdf-to-word | convert | B | enabled | Local, limited Office fidelity |
| powerpoint-to-pdf | convert | B | enabled | Local, limited Office fidelity |
| rtf-converter | convert | A | enabled | Browser-local; size depends on device memory |
| svg-to-pdf | convert | A | enabled | Browser-local; size depends on device memory |
| table-converter | convert | A | enabled | Browser-local; size depends on device memory |
| text-to-pdf | convert | A | enabled | Browser-local; size depends on device memory |
| word-to-pdf | convert | B | enabled | Local, limited Office fidelity |
| xps-to-pdf | convert | A | enabled | Browser-local; size depends on device memory |
| zip-to-pdf | convert | A | enabled | Browser-local; size depends on device memory |
| audiogram-maker | creator | A | enabled | Browser-local; size depends on device memory |
| caption-styler | creator | A | enabled | Browser-local; size depends on device memory |
| carousel-maker | creator | A | enabled | Browser-local; size depends on device memory |
| chapter-maker | creator | A | enabled | Browser-local; size depends on device memory |
| content-calendar | creator | A | enabled | Browser-local; size depends on device memory |
| giveaway-picker | creator | A | enabled | Browser-local; size depends on device memory |
| hashtag-generator | creator | A | enabled | Browser-local; size depends on device memory |
| link-in-bio-builder | creator | A | enabled | Browser-local; size depends on device memory |
| post-length-checker | creator | A | enabled | Browser-local; size depends on device memory |
| quote-card-maker | creator | A | enabled | Browser-local; size depends on device memory |
| safe-zone-checker | creator | A | enabled | Browser-local; size depends on device memory |
| video-reframe | creator | A | enabled | Browser-local; size depends on device memory |
| word-cloud | creator | A | enabled | Browser-local; size depends on device memory |
| youtube-preview | creator | A | enabled | Browser-local; size depends on device memory |
| csv-editor | data | A | enabled | Browser-local; size depends on device memory |
| data-converter | data | A | enabled | Browser-local; size depends on device memory |
| data-profiler | data | A | enabled | Browser-local; size depends on device memory |
| edi-viewer | data | A | enabled | Browser-local; size depends on device memory |
| geo-converter | data | A | enabled | Browser-local; size depends on device memory |
| json-diff | data | A | enabled | Browser-local; size depends on device memory |
| json-flattener | data | A | enabled | Browser-local; size depends on device memory |
| json-query | data | A | enabled | Browser-local; size depends on device memory |
| json-schema-validator | data | A | enabled | Browser-local; size depends on device memory |
| mock-data-generator | data | A | enabled | Browser-local; size depends on device memory |
| parquet-viewer | data | A | enabled | Browser-local; size depends on device memory |
| sql-ddl-generator | data | A | enabled | Browser-local; size depends on device memory |
| sql-on-files | data | A | enabled | Browser-local; size depends on device memory |
| sqlite-viewer | data | A | enabled | Browser-local; size depends on device memory |
| xml-tools | data | A | enabled | Browser-local; size depends on device memory |
| card-maker | design | A | enabled | Browser-local; size depends on device memory |
| chart-maker | design | A | enabled | Browser-local; size depends on device memory |
| code-to-image | design | A | enabled | Browser-local; size depends on device memory |
| color-blindness-simulator | design | A | enabled | Browser-local; size depends on device memory |
| color-converter | design | A | enabled | Browser-local; size depends on device memory |
| color-palette | design | A | enabled | Browser-local; size depends on device memory |
| contrast-checker | design | A | enabled | Browser-local; size depends on device memory |
| css-studio | design | A | enabled | Browser-local; size depends on device memory |
| diagram-renderer | design | A | enabled | Browser-local; size depends on device memory |
| favicon-generator | design | A | enabled | Browser-local; size depends on device memory |
| gradient-generator | design | A | enabled | Browser-local; size depends on device memory |
| html-to-image | design | A | enabled | Browser-local; size depends on device memory |
| icon-converter | design | A | enabled | Browser-local; size depends on device memory |
| mockup-generator | design | A | enabled | Browser-local; size depends on device memory |
| placeholder-image | design | A | enabled | Browser-local; size depends on device memory |
| printable-paper | design | A | enabled | Browser-local; size depends on device memory |
| sketch-board | design | A | enabled | Browser-local; size depends on device memory |
| social-image-maker | design | A | enabled | Browser-local; size depends on device memory |
| svg-blob-wave | design | A | enabled | Browser-local; size depends on device memory |
| svg-converter | design | A | enabled | Browser-local; size depends on device memory |
| svg-optimizer | design | A | enabled | Browser-local; size depends on device memory |
| barcode-generator | dev | A | enabled | Browser-local; size depends on device memory |
| base64 | dev | A | enabled | Browser-local; size depends on device memory |
| basic-auth-generator | dev | A | enabled | Browser-local; size depends on device memory |
| bip39-generator | dev | A | enabled | Browser-local; size depends on device memory |
| bulk-file-renamer | dev | A | enabled | Browser-local; size depends on device memory |
| cert-decoder | dev | A | enabled | Browser-local; size depends on device memory |
| cheat-sheets | dev | A | enabled | Browser-local; size depends on device memory |
| chmod-calculator | dev | A | enabled | Browser-local; size depends on device memory |
| cipher-tools | dev | A | enabled | Browser-local; size depends on device memory |
| cron-parser | dev | A | enabled | Browser-local; size depends on device memory |
| curl-to-code | dev | A | enabled | Browser-local; size depends on device memory |
| device-info | dev | A | enabled | Browser-local; size depends on device memory |
| dns-lookup | dev | C | disabled | Third-party network API |
| docker-compose-converter | dev | A | enabled | Browser-local; size depends on device memory |
| dummy-file-generator | dev | A | enabled | Browser-local; size depends on device memory |
| encoding-recipes | dev | A | enabled | Browser-local; size depends on device memory |
| encryption-tool | dev | A | enabled | Browser-local; size depends on device memory |
| env-converter | dev | A | enabled | Browser-local; size depends on device memory |
| erd-diagram | dev | A | enabled | Browser-local; size depends on device memory |
| file-carver | dev | A | enabled | Browser-local; size depends on device memory |
| file-identifier | dev | A | enabled | Browser-local; size depends on device memory |
| gettext-converter | dev | A | enabled | Browser-local; size depends on device memory |
| gitignore-license-generator | dev | A | enabled | Browser-local; size depends on device memory |
| har-viewer | dev | A | enabled | Browser-local; size depends on device memory |
| hash-generator | dev | A | enabled | Browser-local; size depends on device memory |
| hash-identifier | dev | A | enabled | Browser-local; size depends on device memory |
| hex-viewer | dev | A | enabled | Browser-local; size depends on device memory |
| html-entities | dev | A | enabled | Browser-local; size depends on device memory |
| html-wysiwyg | dev | A | enabled | Browser-local; size depends on device memory |
| http-status-codes | dev | A | enabled | Browser-local; size depends on device memory |
| iban-validator | dev | A | enabled | Browser-local; size depends on device memory |
| input-device-test | dev | A | enabled | Browser-local; size depends on device memory |
| ip-subnet-calculator | dev | A | enabled | Browser-local; size depends on device memory |
| json-formatter | dev | A | enabled | Browser-local; size depends on device memory |
| json-repair | dev | A | enabled | Browser-local; size depends on device memory |
| json-to-types | dev | A | enabled | Browser-local; size depends on device memory |
| jwt-decoder | dev | A | enabled | Browser-local; size depends on device memory |
| key-generator | dev | A | enabled | Browser-local; size depends on device memory |
| keycode-info | dev | A | enabled | Browser-local; size depends on device memory |
| mac-address-tools | dev | A | enabled | Browser-local; size depends on device memory |
| meta-tag-generator | dev | A | enabled | Browser-local; size depends on device memory |
| mime-lookup | dev | A | enabled | Browser-local; size depends on device memory |
| number-base | dev | A | enabled | Browser-local; size depends on device memory |
| otp-generator | dev | A | enabled | Browser-local; size depends on device memory |
| password-generator | dev | A | enabled | Browser-local; size depends on device memory |
| password-hasher | dev | A | enabled | Browser-local; size depends on device memory |
| password-strength | dev | A | enabled | Browser-local; size depends on device memory |
| patch-viewer | dev | A | enabled | Browser-local; size depends on device memory |
| pgp-tool | dev | A | enabled | Browser-local; size depends on device memory |
| phone-parser | dev | A | enabled | Browser-local; size depends on device memory |
| qr-generator | dev | A | enabled | Browser-local; size depends on device memory |
| qr-scanner | dev | A | enabled | Browser-local; size depends on device memory |
| regex-builder | dev | A | enabled | Browser-local; size depends on device memory |
| regex-tester | dev | A | enabled | Browser-local; size depends on device memory |
| secret-scanner | dev | A | enabled | Browser-local; size depends on device memory |
| semver-calculator | dev | A | enabled | Browser-local; size depends on device memory |
| shamir-secret | dev | A | enabled | Browser-local; size depends on device memory |
| sql-formatter | dev | A | enabled | Browser-local; size depends on device memory |
| string-escape | dev | A | enabled | Browser-local; size depends on device memory |
| timestamp-converter | dev | A | enabled | Browser-local; size depends on device memory |
| torrent-inspector | dev | A | enabled | Browser-local; size depends on device memory |
| url-encoder | dev | A | enabled | Browser-local; size depends on device memory |
| uuid-generator | dev | A | enabled | Browser-local; size depends on device memory |
| wasm-inspector | dev | A | enabled | Browser-local; size depends on device memory |
| yaml-json | dev | A | enabled | Browser-local; size depends on device memory |
| comic-converter | ebook | A | enabled | Browser-local; size depends on device memory |
| ebook-converter | ebook | A | enabled | Browser-local; size depends on device memory |
| ebook-cover-maker | ebook | A | enabled | Browser-local; size depends on device memory |
| ebook-reader | ebook | A | enabled | Browser-local; size depends on device memory |
| ebook-stats | ebook | A | enabled | Browser-local; size depends on device memory |
| epub-editor | ebook | A | enabled | Browser-local; size depends on device memory |
| epub-validator | ebook | A | enabled | Browser-local; size depends on device memory |
| kindle-clippings | ebook | A | enabled | Browser-local; size depends on device memory |
| ai-chat-export-viewer | exports | A | enabled | Browser-local; size depends on device memory |
| data-export-explorer | exports | A | enabled | Browser-local; size depends on device memory |
| instagram-followers-checker | exports | A | enabled | Browser-local; size depends on device memory |
| location-history-converter | exports | A | enabled | Browser-local; size depends on device memory |
| netflix-history-stats | exports | A | enabled | Browser-local; size depends on device memory |
| spotify-history-stats | exports | A | enabled | Browser-local; size depends on device memory |
| whatsapp-chat-analyzer | exports | A | enabled | Browser-local; size depends on device memory |
| x-archive-viewer | exports | A | enabled | Browser-local; size depends on device memory |
| youtube-history-stats | exports | A | enabled | Browser-local; size depends on device memory |
| bank-statement-converter | finance | A | enabled | Browser-local; size depends on device memory |
| compound-interest | finance | A | enabled | Browser-local; size depends on device memory |
| csv-to-ofx | finance | A | enabled | Browser-local; size depends on device memory |
| expense-splitter | finance | A | enabled | Browser-local; size depends on device memory |
| gst-vat-calculator | finance | A | enabled | Browser-local; size depends on device memory |
| loan-calculator | finance | A | enabled | Browser-local; size depends on device memory |
| pdf-statement-to-csv | finance | A | enabled | Browser-local; size depends on device memory |
| receipt-scanner | finance | A | enabled | Browser-local; size depends on device memory |
| statement-analyzer | finance | A | enabled | Browser-local; size depends on device memory |
| transaction-categorizer | finance | A | enabled | Browser-local; size depends on device memory |
| bitmap-font-generator | font | A | enabled | Browser-local; size depends on device memory |
| font-converter | font | A | enabled | Browser-local; size depends on device memory |
| font-renamer | font | A | enabled | Browser-local; size depends on device memory |
| font-subsetter | font | A | enabled | Browser-local; size depends on device memory |
| font-viewer | font | A | enabled | Browser-local; size depends on device memory |
| icon-font-generator | font | A | enabled | Browser-local; size depends on device memory |
| text-to-svg-path | font | A | enabled | Browser-local; size depends on device memory |
| csv-to-map | geo | A | enabled | Browser-local; size depends on device memory |
| distance-bearing-calculator | geo | A | enabled | Browser-local; size depends on device memory |
| geofence-checker | geo | A | enabled | Browser-local; size depends on device memory |
| geojson-measure | geo | A | enabled | Browser-local; size depends on device memory |
| geotag-photos | geo | A | enabled | Browser-local; size depends on device memory |
| gpx-compare | geo | A | enabled | Browser-local; size depends on device memory |
| gpx-editor | geo | A | enabled | Browser-local; size depends on device memory |
| gpx-elevation-profile | geo | A | enabled | Browser-local; size depends on device memory |
| gpx-merge-split | geo | A | enabled | Browser-local; size depends on device memory |
| gpx-privacy-zone | geo | A | enabled | Browser-local; size depends on device memory |
| gpx-simplifier | geo | A | enabled | Browser-local; size depends on device memory |
| gpx-splits | geo | A | enabled | Browser-local; size depends on device memory |
| location-code-converter | geo | A | enabled | Browser-local; size depends on device memory |
| photo-location-map | geo | A | enabled | Browser-local; size depends on device memory |
| route-heatmap | geo | A | enabled | Browser-local; size depends on device memory |
| apple-health-export | health | A | enabled | Browser-local; size depends on device memory |
| bmi-bmr-calculator | health | A | enabled | Browser-local; size depends on device memory |
| fit-file-converter | health | A | enabled | Browser-local; size depends on device memory |
| heart-rate-zones | health | A | enabled | Browser-local; size depends on device memory |
| meal-photo-logger | health | A | enabled | Browser-local; size depends on device memory |
| pace-calculator | health | A | enabled | Browser-local; size depends on device memory |
| add-text-to-image | image | A | enabled | Browser-local; size depends on device memory |
| animated-converter | image | A | enabled | Browser-local; size depends on device memory |
| apng-maker | image | A | enabled | Browser-local; size depends on device memory |
| aseprite-converter | image | A | enabled | Browser-local; size depends on device memory |
| background-remover | image | B | disabled | AGPL background removal not accepted yet |
| blur-faces | image | A | enabled | Browser-local; size depends on device memory |
| collage-maker | image | A | enabled | Browser-local; size depends on device memory |
| color-picker-image | image | A | enabled | Browser-local; size depends on device memory |
| compress-to-size | image | A | enabled | Browser-local; size depends on device memory |
| dicom-viewer | image | A | enabled | Browser-local; size depends on device memory |
| exif-editor | image | A | enabled | Browser-local; size depends on device memory |
| gif-analyzer | image | A | enabled | Browser-local; size depends on device memory |
| gif-combine | image | A | enabled | Browser-local; size depends on device memory |
| gif-editor | image | A | enabled | Browser-local; size depends on device memory |
| gif-effects | image | A | enabled | Browser-local; size depends on device memory |
| gif-maker | image | A | enabled | Browser-local; size depends on device memory |
| gif-optimizer | image | A | enabled | Browser-local; size depends on device memory |
| gif-overlay | image | A | enabled | Browser-local; size depends on device memory |
| gif-repair | image | A | enabled | Browser-local; size depends on device memory |
| gif-speed-reverse | image | A | enabled | Browser-local; size depends on device memory |
| gif-splitter | image | A | enabled | Browser-local; size depends on device memory |
| gif-to-bitmap | image | A | enabled | Browser-local; size depends on device memory |
| gif-transform | image | A | enabled | Browser-local; size depends on device memory |
| halftone-generator | image | A | enabled | Browser-local; size depends on device memory |
| hdr-exr-viewer | image | A | enabled | Browser-local; size depends on device memory |
| image-compare | image | A | enabled | Browser-local; size depends on device memory |
| image-compressor | image | A | enabled | Browser-local; size depends on device memory |
| image-converter | image | A | enabled | Browser-local; size depends on device memory |
| image-cropper | image | A | enabled | Browser-local; size depends on device memory |
| image-dpi-tool | image | A | enabled | Browser-local; size depends on device memory |
| image-filters | image | A | enabled | Browser-local; size depends on device memory |
| image-metadata-remover | image | A | enabled | Browser-local; size depends on device memory |
| image-recolor | image | A | enabled | Browser-local; size depends on device memory |
| image-resizer | image | A | enabled | Browser-local; size depends on device memory |
| image-rotate-flip | image | A | enabled | Browser-local; size depends on device memory |
| image-splitter | image | A | enabled | Browser-local; size depends on device memory |
| image-stitcher | image | A | enabled | Browser-local; size depends on device memory |
| image-to-ascii | image | A | enabled | Browser-local; size depends on device memory |
| image-to-base64 | image | A | enabled | Browser-local; size depends on device memory |
| image-to-svg | image | A | enabled | Browser-local; size depends on device memory |
| image-upscaler | image | A | enabled | Browser-local; size depends on device memory |
| image-watermark | image | A | enabled | Browser-local; size depends on device memory |
| jxl-maker | image | A | enabled | Browser-local; size depends on device memory |
| layer-editor | image | A | enabled | Browser-local; size depends on device memory |
| legacy-anim-converter | image | A | enabled | Browser-local; size depends on device memory |
| lottie-converter | image | A | enabled | Browser-local; size depends on device memory |
| meme-generator | image | A | enabled | Browser-local; size depends on device memory |
| motion-photo-extractor | image | A | enabled | Browser-local; size depends on device memory |
| passport-photo | image | A | enabled | Browser-local; size depends on device memory |
| photo-effects | image | A | enabled | Browser-local; size depends on device memory |
| pixel-art-converter | image | A | enabled | Browser-local; size depends on device memory |
| pro-image-converter | image | A | enabled | Browser-local; size depends on device memory |
| psd-viewer | image | A | enabled | Browser-local; size depends on device memory |
| raw-converter | image | A | enabled | Browser-local; size depends on device memory |
| rounded-corners | image | A | enabled | Browser-local; size depends on device memory |
| screenshot-studio | image | A | enabled | Browser-local; size depends on device memory |
| signature-cleaner | image | A | enabled | Browser-local; size depends on device memory |
| sprite-sheet | image | A | enabled | Browser-local; size depends on device memory |
| static-to-gif | image | A | enabled | Browser-local; size depends on device memory |
| webp-maker | image | A | enabled | Browser-local; size depends on device memory |
| dataset-converter | llm | A | enabled | Browser-local; size depends on device memory |
| embedding-playground | llm | A | enabled | Browser-local; size depends on device memory |
| finetune-dataset-checker | llm | A | enabled | Browser-local; size depends on device memory |
| llm-stream-viewer | llm | A | enabled | Browser-local; size depends on device memory |
| mcp-config-builder | llm | A | enabled | Browser-local; size depends on device memory |
| model-file-inspector | llm | A | enabled | Browser-local; size depends on device memory |
| prompt-template-filler | llm | A | enabled | Browser-local; size depends on device memory |
| rag-chunker | llm | A | enabled | Browser-local; size depends on device memory |
| token-counter | llm | A | enabled | Browser-local; size depends on device memory |
| column-splitter | office | A | enabled | Browser-local; size depends on device memory |
| csv-splitter | office | A | enabled | Browser-local; size depends on device memory |
| csv-to-excel | office | A | enabled | Browser-local; size depends on device memory |
| docx-cleaner | office | A | enabled | Browser-local; size depends on device memory |
| docx-find-replace | office | A | enabled | Browser-local; size depends on device memory |
| docx-merger | office | A | enabled | Browser-local; size depends on device memory |
| ics-viewer | office | A | enabled | Browser-local; size depends on device memory |
| office-media-extractor | office | A | enabled | Browser-local; size depends on device memory |
| pivot-table | office | A | enabled | Browser-local; size depends on device memory |
| pptx-to-images | office | A | enabled | Browser-local; size depends on device memory |
| remove-duplicate-rows | office | A | enabled | Browser-local; size depends on device memory |
| sheet-cleaner | office | A | enabled | Browser-local; size depends on device memory |
| sheet-join | office | A | enabled | Browser-local; size depends on device memory |
| sheet-to-csv-json | office | A | enabled | Browser-local; size depends on device memory |
| sort-filter-rows | office | A | enabled | Browser-local; size depends on device memory |
| spreadsheet-compare | office | A | enabled | Browser-local; size depends on device memory |
| vcard-converter | office | A | enabled | Browser-local; size depends on device memory |
| xlsx-merger | office | A | enabled | Browser-local; size depends on device memory |
| xlsx-splitter | office | A | enabled | Browser-local; size depends on device memory |
| add-blank-pages | pdf | A | enabled | Browser-local; size depends on device memory |
| alternate-mix-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| bates-numbering | pdf | A | enabled | Browser-local; size depends on device memory |
| compare-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| compress-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| cover-letter-builder | pdf | A | enabled | Browser-local; size depends on device memory |
| create-pdf-form | pdf | A | enabled | Browser-local; size depends on device memory |
| crop-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| delete-pdf-pages | pdf | A | enabled | Browser-local; size depends on device memory |
| e-invoice-generator | pdf | A | enabled | Browser-local; size depends on device memory |
| e-invoice-viewer | pdf | A | enabled | Browser-local; size depends on device memory |
| edit-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| extract-pdf-images | pdf | A | enabled | Browser-local; size depends on device memory |
| extract-pdf-pages | pdf | A | enabled | Browser-local; size depends on device memory |
| fill-pdf-form | pdf | A | enabled | Browser-local; size depends on device memory |
| flatten-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| flip-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| invoice-generator | pdf | A | enabled | Browser-local; size depends on device memory |
| linearize-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| merge-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| nup-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| ocr-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| organize-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| overlay-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| pdf-accessibility-check | pdf | A | enabled | Browser-local; size depends on device memory |
| pdf-adjust-colors | pdf | A | enabled | Browser-local; size depends on device memory |
| pdf-attachments | pdf | A | enabled | Browser-local; size depends on device memory |
| pdf-bookmarks | pdf | A | enabled | Browser-local; size depends on device memory |
| pdf-embed-code | pdf | A | enabled | Browser-local; size depends on device memory |
| pdf-grayscale | pdf | A | enabled | Browser-local; size depends on device memory |
| pdf-header-footer | pdf | A | enabled | Browser-local; size depends on device memory |
| pdf-inspector | pdf | A | enabled | Browser-local; size depends on device memory |
| pdf-link-editor | pdf | A | enabled | Browser-local; size depends on device memory |
| pdf-metadata | pdf | A | enabled | Browser-local; size depends on device memory |
| pdf-page-numbers | pdf | A | enabled | Browser-local; size depends on device memory |
| pdf-poster | pdf | A | enabled | Browser-local; size depends on device memory |
| pdf-reader | pdf | A | enabled | Browser-local; size depends on device memory |
| pdf-scan-effect | pdf | A | enabled | Browser-local; size depends on device memory |
| pdf-stamps | pdf | A | enabled | Browser-local; size depends on device memory |
| pdf-to-json | pdf | A | enabled | Browser-local; size depends on device memory |
| pdf-to-long-image | pdf | A | enabled | Browser-local; size depends on device memory |
| pdf-to-pdfa | pdf | A | enabled | Browser-local; size depends on device memory |
| pdf-viewer-preferences | pdf | A | enabled | Browser-local; size depends on device memory |
| pdf-watermark | pdf | A | enabled | Browser-local; size depends on device memory |
| protect-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| rasterize-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| redact-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| remove-annotations | pdf | A | enabled | Browser-local; size depends on device memory |
| remove-blank-pages | pdf | A | enabled | Browser-local; size depends on device memory |
| repair-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| resize-pdf-pages | pdf | A | enabled | Browser-local; size depends on device memory |
| resume-builder | pdf | A | enabled | Browser-local; size depends on device memory |
| rotate-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| sanitize-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| scan-to-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| search-pdfs | pdf | A | enabled | Browser-local; size depends on device memory |
| sign-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| sign-pdf-certificate | pdf | A | enabled | Browser-local; size depends on device memory |
| split-page-halves | pdf | A | enabled | Browser-local; size depends on device memory |
| split-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| unlock-pdf | pdf | A | enabled | Browser-local; size depends on device memory |
| validate-pdfa | pdf | A | enabled | Browser-local; size depends on device memory |
| verify-pdf-signature | pdf | A | enabled | Browser-local; size depends on device memory |
| checksum-verifier | privacy | A | enabled | Browser-local; size depends on device memory |
| csv-anonymizer | privacy | A | enabled | Browser-local; size depends on device memory |
| email-header-analyzer | privacy | A | enabled | Browser-local; size depends on device memory |
| entropy-analyzer | privacy | A | enabled | Browser-local; size depends on device memory |
| hidden-character-detector | privacy | A | enabled | Browser-local; size depends on device memory |
| leak-checker | privacy | A | enabled | Browser-local; size depends on device memory |
| media-metadata-remover | privacy | A | enabled | Browser-local; size depends on device memory |
| metadata-scrubber | privacy | A | enabled | Browser-local; size depends on device memory |
| pii-redactor | privacy | A | enabled | Browser-local; size depends on device memory |
| secret-link | privacy | A | enabled | Browser-local; size depends on device memory |
| self-decrypting-file | privacy | A | enabled | Browser-local; size depends on device memory |
| steganography | privacy | A | enabled | Browser-local; size depends on device memory |
| url-tracking-cleaner | privacy | A | enabled | Browser-local; size depends on device memory |
| voice-anonymizer | privacy | A | enabled | Browser-local; size depends on device memory |
| zip-encrypt | privacy | A | enabled | Browser-local; size depends on device memory |
| chemical-equation-balancer | science | A | enabled | Browser-local; size depends on device memory |
| csv-grapher | science | A | enabled | Browser-local; size depends on device memory |
| function-plotter | science | A | enabled | Browser-local; size depends on device memory |
| half-life-calculator | science | A | enabled | Browser-local; size depends on device memory |
| latex-equation | science | A | enabled | Browser-local; size depends on device memory |
| matrix-calculator | science | A | enabled | Browser-local; size depends on device memory |
| molar-mass-calculator | science | A | enabled | Browser-local; size depends on device memory |
| periodic-table | science | A | enabled | Browser-local; size depends on device memory |
| ph-calculator | science | A | enabled | Browser-local; size depends on device memory |
| physics-formula-solver | science | A | enabled | Browser-local; size depends on device memory |
| prime-factorizer | science | A | enabled | Browser-local; size depends on device memory |
| scientific-notation | science | A | enabled | Browser-local; size depends on device memory |
| significant-figures | science | A | enabled | Browser-local; size depends on device memory |
| solution-calculator | science | A | enabled | Browser-local; size depends on device memory |
| truth-table-generator | science | A | enabled | Browser-local; size depends on device memory |
| bibliography-converter | study | A | enabled | Browser-local; size depends on device memory |
| citation-generator | study | A | enabled | Browser-local; size depends on device memory |
| cornell-notes | study | A | enabled | Browser-local; size depends on device memory |
| crossword-maker | study | A | enabled | Browser-local; size depends on device memory |
| flashcard-maker | study | A | enabled | Browser-local; size depends on device memory |
| gpa-calculator | study | A | enabled | Browser-local; size depends on device memory |
| grade-calculator | study | A | enabled | Browser-local; size depends on device memory |
| math-worksheet | study | A | enabled | Browser-local; size depends on device memory |
| notes-to-flashcards | study | A | enabled | Browser-local; size depends on device memory |
| quiz-maker | study | A | enabled | Browser-local; size depends on device memory |
| typing-test | study | A | enabled | Browser-local; size depends on device memory |
| word-search-maker | study | A | enabled | Browser-local; size depends on device memory |
| extract-subtitles | subtitle | A | enabled | Browser-local; size depends on device memory |
| lrc-editor | subtitle | A | enabled | Browser-local; size depends on device memory |
| subtitle-cleaner | subtitle | A | enabled | Browser-local; size depends on device memory |
| subtitle-converter | subtitle | A | enabled | Browser-local; size depends on device memory |
| subtitle-editor | subtitle | A | enabled | Browser-local; size depends on device memory |
| subtitle-merger | subtitle | A | enabled | Browser-local; size depends on device memory |
| subtitle-split-join | subtitle | A | enabled | Browser-local; size depends on device memory |
| subtitle-sync | subtitle | A | enabled | Browser-local; size depends on device memory |
| subtitle-to-text | subtitle | A | enabled | Browser-local; size depends on device memory |
| subtitle-translator | subtitle | A | enabled | Browser-local; size depends on device memory |
| ascii-art | text | A | enabled | Browser-local; size depends on device memory |
| ascii-table-generator | text | A | enabled | Browser-local; size depends on device memory |
| case-converter | text | A | enabled | Browser-local; size depends on device memory |
| column-extractor | text | A | enabled | Browser-local; size depends on device memory |
| coordinate-converter | text | A | enabled | Browser-local; size depends on device memory |
| currency-converter | text | C | disabled | Third-party network API |
| date-calculator | text | A | enabled | Browser-local; size depends on device memory |
| diff-checker | text | A | enabled | Browser-local; size depends on device memory |
| duplicate-line-remover | text | A | enabled | Browser-local; size depends on device memory |
| emoji-picker | text | A | enabled | Browser-local; size depends on device memory |
| fancy-text | text | A | enabled | Browser-local; size depends on device memory |
| find-replace-text | text | A | enabled | Browser-local; size depends on device memory |
| html-to-markdown | text | A | enabled | Browser-local; size depends on device memory |
| keyword-extractor | text | A | enabled | Browser-local; size depends on device memory |
| leet-speak | text | A | enabled | Browser-local; size depends on device memory |
| line-numbers | text | A | enabled | Browser-local; size depends on device memory |
| line-sorter | text | A | enabled | Browser-local; size depends on device memory |
| list-tools | text | A | enabled | Browser-local; size depends on device memory |
| lorem-ipsum | text | A | enabled | Browser-local; size depends on device memory |
| markdown-editor | text | A | enabled | Browser-local; size depends on device memory |
| math-evaluator | text | A | enabled | Browser-local; size depends on device memory |
| morse-code | text | A | enabled | Browser-local; size depends on device memory |
| multi-file-replace | text | A | enabled | Browser-local; size depends on device memory |
| nato-alphabet | text | A | enabled | Browser-local; size depends on device memory |
| numbers-to-words | text | A | enabled | Browser-local; size depends on device memory |
| pig-latin | text | A | enabled | Browser-local; size depends on device memory |
| random-generator | text | A | enabled | Browser-local; size depends on device memory |
| readability-score | text | A | enabled | Browser-local; size depends on device memory |
| roman-numerals | text | A | enabled | Browser-local; size depends on device memory |
| slug-generator | text | A | enabled | Browser-local; size depends on device memory |
| spell-checker | text | A | enabled | Browser-local; size depends on device memory |
| statistics-calculator | text | A | enabled | Browser-local; size depends on device memory |
| stopwatch-timer | text | A | enabled | Browser-local; size depends on device memory |
| text-cleaner | text | A | enabled | Browser-local; size depends on device memory |
| text-encoding-converter | text | A | enabled | Browser-local; size depends on device memory |
| text-extractor | text | A | enabled | Browser-local; size depends on device memory |
| text-repeater | text | A | enabled | Browser-local; size depends on device memory |
| text-reverser | text | A | enabled | Browser-local; size depends on device memory |
| text-similarity | text | A | enabled | Browser-local; size depends on device memory |
| text-to-handwriting | text | A | enabled | Browser-local; size depends on device memory |
| text-wrapper | text | A | enabled | Browser-local; size depends on device memory |
| time-zone-converter | text | A | enabled | Browser-local; size depends on device memory |
| unicode-inspector | text | A | enabled | Browser-local; size depends on device memory |
| unit-converter | text | A | enabled | Browser-local; size depends on device memory |
| upside-down-text | text | A | enabled | Browser-local; size depends on device memory |
| vowel-remover | text | A | enabled | Browser-local; size depends on device memory |
| word-counter | text | A | enabled | Browser-local; size depends on device memory |
| age-calculator | time | A | enabled | Browser-local; size depends on device memory |
| csv-to-ics | time | A | enabled | Browser-local; size depends on device memory |
| duration-calculator | time | A | enabled | Browser-local; size depends on device memory |
| ics-creator | time | A | enabled | Browser-local; size depends on device memory |
| ics-merger | time | A | enabled | Browser-local; size depends on device memory |
| printable-calendar | time | A | enabled | Browser-local; size depends on device memory |
| printable-planner | time | A | enabled | Browser-local; size depends on device memory |
| recurring-dates | time | A | enabled | Browser-local; size depends on device memory |
| shift-rota-planner | time | A | enabled | Browser-local; size depends on device memory |
| sunrise-sunset | time | A | enabled | Browser-local; size depends on device memory |
| timesheet-calculator | time | A | enabled | Browser-local; size depends on device memory |
| week-number | time | A | enabled | Browser-local; size depends on device memory |
| add-audio-to-video | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| add-text-to-video | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| blur-video | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| burn-subtitles | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| countdown-video | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| device-test | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| extract-audio | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| freeze-frame | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| images-to-video | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| media-info | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| merge-videos | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| mute-video | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| pdf-to-video | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| remove-black-bars | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| screen-recorder | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| split-screen-video | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| teleprompter | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-background-remover | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-compressor | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-contact-sheet | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-converter | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-crop | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-delogo | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-effects | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-filters | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-fps | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-frames | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-loop | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-overlay | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-repair | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-resize | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-reverse | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-rotate | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-speed | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-stabilizer | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-to-gif | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-trimmer | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-upscaler | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| video-watermark | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| webcam-recorder | video | A | enabled | ffmpeg.wasm in the tab; GPL core; memory bound |
| hreflang-generator | web | A | enabled | Browser-local; size depends on device memory |
| link-extractor | web | A | enabled | Browser-local; size depends on device memory |
| llms-txt-generator | web | A | enabled | Browser-local; size depends on device memory |
| meta-description-writer | web | A | enabled | Browser-local; size depends on device memory |
| redirect-generator | web | A | enabled | Browser-local; size depends on device memory |
| robots-txt-generator | web | A | enabled | Browser-local; size depends on device memory |
| schema-generator | web | A | enabled | Browser-local; size depends on device memory |
| security-headers-generator | web | A | enabled | Browser-local; size depends on device memory |
| security-txt-generator | web | A | enabled | Browser-local; size depends on device memory |
| seo-audit | web | A | enabled | Browser-local; size depends on device memory |
| sitemap-checker | web | A | enabled | Browser-local; size depends on device memory |
| sitemap-generator | web | A | enabled | Browser-local; size depends on device memory |
| utm-builder | web | A | enabled | Browser-local; size depends on device memory |
