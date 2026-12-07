# Licences

## This2That application

MIT. See `LICENSE`. Copyright 2026 This2That. The product name in the interface is This2That. The MIT grant still requires the copyright and permission notice to stay with the code.

## How to read third-party licences

1. `THIRD_PARTY_NOTICES.md` names the engines that matter for conversion and the obligations that block a careless launch.
2. Each package under `node_modules` keeps its own `LICENSE` file after `npm install`.
3. WebAssembly binaries are not covered by the JavaScript wrapper licence. Read the core's licence, not only `@ffmpeg/ffmpeg`.

## Decisions for this tree

| Piece | Decision |
| --- | --- |
| FFmpeg core | Kept, unmodified, and documented as GPL-2.0-or-later. Audio and video tools may ship only with that notice and a source offer. |
| @imgly/background-removal | Present upstream. AGPL-3.0. Leave the tool disabled in production if AGPL is not acceptable. The catalog still lists it until you remove the package. |
| SheetJS `xlsx` | Community tarball. Confirm Apache-2.0 community terms for your host before a commercial launch. |
| heic2any / libheif | LGPL. Used as a library, not copied into the MIT sources. |
| Server conversion APIs | None. Paid conversion APIs are not dependencies. |

## What we did not copy

No GPL application source was pasted into the MIT modules. The FFmpeg core, if present under `public/ffmpeg`, stays a separate binary with this notice.
