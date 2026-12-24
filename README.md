# LTP Media Agency website

Next.js 16 (App Router), TypeScript, Tailwind 4. No database. The contact form needs one email key (see below).

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Contact form

Requests are sent through Resend by `app/api/request/route.ts`. Set `RESEND_API_KEY` in the host's environment variables (see `.env.example`). Without a key, or if sending fails, visitors get a button that opens their own email with everything filled in.

## Where things live

| What | Where |
| --- | --- |
| Ads, captions, case studies, carousels, sites | `lib/work.ts` |
| Services, packages, FAQs | `lib/services.ts` |
| Sample month and replies, by business type | `lib/social.ts` |
| Contact form: options and checks | `lib/request.ts` |
| Contact form: sending | `app/api/request/route.ts` |
| Pages for each type of customer | `lib/industries.ts` |
| Articles and glossary | `lib/lore.ts` |
| Home page film: chapters, words, scroll length | `app/(site)/page.tsx` |
| Scroll engine and timeline | `components/film.tsx` |
| Film shots, widescreen and phone (`-m`), and tile previews (`-scrub`) | `public/film/` |
| Colours, type, motion | `app/globals.css` |
| Concept client sites | `app/concepts/` |
| Video and posters | `public/video/` (`name.mp4` plus `name.jpg`) |

To add a vertical ad: put a 720x1280 MP4 and a JPG poster in `public/video/`, then add an entry to `cuts` in `lib/work.ts`. Captions are timed text in `cues`, so they can be edited without re-exporting video.

To swap a film shot, export it twice (1600x900 and 720x1280) with a keyframe every 4 frames, or scrolling will stutter:

    ffmpeg -i shot.mp4 -an -vf scale=1600:900 -c:v libx264 -crf 25 -g 4 -bf 0 -movflags +faststart public/film/name.mp4
