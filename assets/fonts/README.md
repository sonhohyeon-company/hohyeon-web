# Local font

Source: [Pretendard v1.3.9](https://github.com/orioncactus/pretendard/releases/tag/v1.3.9), `PretendardVariable.woff2` from its official distribution.

Copyright (c) 2021, Kil Hyung-jin. SIL Open Font License 1.1 is retained in `OFL.txt` and served as `/fonts/OFL.txt`.

`scripts/prepare-font.mjs` generates `app/fonts/pretendard-subset.woff2` before development and production builds. It includes characters found in app sources and the variable weight range 400–700. The generated file is ignored by Git and recreated when copy changes. `next/font/local` supplies the internal CSS family and a hashed local file URL; no font CDN is used.
