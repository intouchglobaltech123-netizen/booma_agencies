# Booma Agencies — Website

Next.js 14 (App Router, static export) · TypeScript · Tailwind CSS. No animation or 3D libraries.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site written to /out, upload to any host
```

## Before launch: fill these in
1. **Logo:** `public/logo.png` (header-light bg), `public/logo-nav.png` (white text, for the navy nav), `public/logo-light.png` (footer). Replace with the original transparent PNGs for sharpest results.
2. **Contact details:** in `lib/site.ts`, set `phone`, `email`, `mapsUrl`, `mapsEmbed`, `social`. Empty values show a "[to be added]" note.
3. **Product types/sizes/grades:** fill each product's `types: []` in `lib/site.ts` once confirmed. Hidden while empty.
4. **About copy:** story, vision, mission, values in `app/about/page.tsx` are drafts. Replace with company-approved text.
5. **Enquiry form:** set `NEXT_PUBLIC_ENQUIRY_ENDPOINT` in `.env.local` (Formspree, Web3Forms, etc.). Until set, the form validates but does not send.
6. **Domain:** `metadataBase` in `app/layout.tsx`.

## Photos (WebP, ~1600–2400px wide for heroes, ≤300 KB each)
Any missing file shows a material texture labelled with the shot needed.

| File in `public/images/` | Shot |
|---|---|
| hero-materials.webp | All five materials on concrete plinths, studio light, soft building backdrop (portrait-ish, ~4:5) |
| cement / bricks / steel / jallis / pipes `.webp` | Main product photo per category |
| `{product}-thumb.webp` | Square thumbnail for the nav dropdown |
| `{product}-texture.webp` | Close-up texture, 3:4 |
| `{product}-hero.webp`, `{product}-detail-1/2/3.webp` | Product page imagery |
| warehouse.webp, about-hero.webp, about-story.webp, cta-materials.webp | Yard / architecture shots |
| app-residential / commercial / industrial / infrastructure `.webp` | Application photos (wide) |
| gallery/`{product}-1/2.webp`, gallery/stock-1/2.webp | Gallery. Add more in `components/GalleryGrid.tsx` |
