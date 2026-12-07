# Network surface

This2That is a static site. The host serves JavaScript, CSS, fonts, and WebAssembly. It does not receive file bytes for conversion.

## Allowed traffic

| What | Where | Carries a user file? |
| --- | --- | --- |
| App code, CSS, fonts, icons | This host | No |
| FFmpeg core | `public/ffmpeg` on this host, with a CDN fallback inside `src/lib/ffmpeg-core.ts` if the local file is missing | No. The core is the engine, not the file. |
| OCR language data, ONNX / Transformers.js weights, background-removal model | Public model hosts, first use, then cache | No |
| Health check | `GET /api/health` | No. Name, version, region, time only. |
| OpenStreetMap or Google Fonts | Only after the user opens a map preview or a font stylesheet inside a specific tool | No file upload. A map preview can reveal a GPS point the user chose to show. |

## Removed or refused

| Route or feature | Behavior |
| --- | --- |
| `GET /api/fetch-page` | HTTP 410. HTML to PDF no longer loads a URL. |
| `GET /api/meta` | HTTP 410. No server-side link preview. |
| Workspace "add from URL" | Removed. `fromUrl` throws and does not `fetch`. |
| Currency converter | Not in the catalog. It called `api.frankfurter.dev`. |
| DNS lookup | Not in the catalog. It called Cloudflare and Google DNS. |

## Advertising

Ad slots are empty labeled boxes in `src/components/AdSlot.tsx`. They are not wired to file state. When an ad script is added, it must load only inside those slots and must not read `File`, `Blob`, or file names.

## What still is not a conversion upload

IndexedDB and localStorage keep favorites, recents, and settings on the device. Recent entries can store a file name and size locally. Do not send that store to analytics.
