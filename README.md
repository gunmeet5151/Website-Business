# SOCHSMART — Premium Agency Website

A production-ready React + Vite static site for SOCHSMART, a web design agency.

## Setup

```bash
npm install
npm run dev      # local dev server
npm run build    # outputs to /dist
```

## Deploy to Tencent EdgeOne Pages

1. Run `npm run build`
2. Upload the contents of the `dist/` folder to EdgeOne Pages
3. No server, API routes, or database required — fully static

## Before going live

1. **Contact form**: Open `src/sections/Contact.jsx` and replace `YOUR_WEB3FORMS_ACCESS_KEY` with a free key from [web3forms.com](https://web3forms.com) (takes 1 minute, just needs your email).
2. **WhatsApp number**: Update the phone number in `src/components/Loader.jsx` (`WhatsAppButton`, currently `919999999999`).
3. **Domain**: Update `https://sochsmart.in` references in `index.html` and `public/sitemap.xml` to your real domain.
4. **Contact info**: Update email/phone/address in `src/components/Footer.jsx`.
5. **OG image**: Add a real `og-image.jpg` to `/public` (referenced in `index.html`).

## Structure

- `src/sections/` — homepage sections (Hero, Services, Gallery, Pricing, etc.)
- `src/demos/` — the 10 unique concept websites shown in the gallery, each fully distinct in layout/typography/color
- `src/components/` — shared UI (Navbar, Footer, Cursor, buttons)
- `src/pages/Home.jsx` — assembles the main site
- `src/pages/DemoSite.jsx` — router for `/demo/:slug` concept pages

## Notes

- Custom cursor disables itself automatically on touch devices.
- All testimonials and demo businesses are fictional, clearly labeled as concept/demonstration content per the brief.
