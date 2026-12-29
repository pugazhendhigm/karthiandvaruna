# Karthi & Varuna — Wedding Invitation

A responsive editorial-style wedding reception website built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Customize the placeholders

Edit `src/app/page.tsx`:
- Update the date in the countdown `new Date('2027-02-14T18:30:00+05:30')`.
- Update the hero date, location, venue, address, schedule and RSVP deadline.
- Replace the `photos` URLs with the couple's photos.
- Replace FAQ answers and event details as needed.

## RSVP integration

The two RSVP forms are separate and currently demonstrate client-side success states only. Connect each form's `submit` handler to your API route, database, Google Sheets, Formspree or another RSVP service to persist submissions. Include a server-side validation and spam protection before launch.

## Notes

- The image URLs are Unsplash placeholders and require internet access.
- Fonts are loaded through `next/font/google` at build time.
- Replace placeholder event information before publishing.
