# Check the seller before you pay

![license](https://img.shields.io/badge/license-MIT-green)

Profile photos on classifieds are often stolen. A quick check takes a minute. This repo is a Next.js page for second-hand marketplace buyers, with the ai and deepfake detector widget on the page.

> Small and still changing.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FACESEEK_REF`.
3. `npm run dev`

```bash
npm run dev
```

## The embed code

```html
<script src="https://www.faceseek.online/ai-widget.js" data-ref="YOURCODE"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="https://www.faceseek.online/ai-image-detector" target="_blank" rel="noopener">FaceSeek</a> — free AI &amp; deepfake detector</p>
```

Replace `YOURCODE` with your own referral code. Keep the "Powered by" line; it is part of the snippet.

## How it works

App Router page with a `"use client"` component that injects the script in an effect. The referral code comes from `NEXT_PUBLIC_FACESEEK_REF`.

## Good to know

- The widget component must stay a client component; the page itself can remain a server component.
- If you set a Content-Security-Policy header in `next.config.js`, allow https://www.faceseek.online for scripts.

Use the marketplace's protected payment option.

Be kind with it: your own photos, or someone's with their say-so. More in [docs/NOTES.md](docs/NOTES.md).

## Roadmap

- Metadata per page
- Edge-cached landing variants
- Lighthouse pass

## See also

This repo works fully offline. For a hosted face-search API, see https://www.faceseek.online/resources#api.

## License

MIT
