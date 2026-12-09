# prusik-site

Static Next.js site for prusik.rocks (GitHub Pages, deployed from `main`).

## Editing

All copy, prices and links live in `lib/content.ts`. Components never hard-code wording.

## Adding photos

Cards have no image until a photo is set. To add one:

1. Put the file in `public/images/` (landscape, about 1600px wide, JPEG or WebP).
2. In `lib/content.ts`, set `photo` on the service (or `HERO.photo` for the top of the page):

   ```ts
   photo: { src: "/images/guiding-day.jpg", alt: "Short description of the photo" },
   ```

Remove the line to go back to a text-only card.

## Scroll behavior

On desktop (wide, tall enough, motion allowed) the Services section pins and the cards slide
sideways as the page scrolls. On phones, tablets, short screens and with "reduce motion" on,
it is a normal vertical list.
