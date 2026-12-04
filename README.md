# Oz Pilot Cars — Homepage (React + Vite)

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production files in /dist — upload these to your host
```

Needs Node.js 20 or newer.

## Edit content

All text, phone, WhatsApp, email, services, states and FAQs live in **`src/data/site.js`**.
Change them there and the whole page updates.

Before going live:

1. Replace the placeholder phone, WhatsApp and email in `src/data/site.js`.
2. Confirm the facts with the client (25+ years, licensed & insured, states covered).
3. Connect the quote form: see the `TODO` in `src/components/QuoteForm.jsx`
   (e.g. Formspree, EmailJS or your own API).

## Structure

```
src/
  App.jsx                 page layout
  index.css               all styles (mobile-first breakpoints at 1024, 860, 560px)
  data/site.js            all content + contact details
  hooks/useReveal.js      scroll fade-in animation
  components/
    Header.jsx            sticky header + mobile menu
    Hero.jsx              headline + quote form
    QuoteForm.jsx         2-step quote form with validation
    Sections.jsx          trust strip, services, how it works, why us, coverage, FAQ, CTA
    Footer.jsx            footer, mobile action bar, WhatsApp button
    Icon.jsx              SVG icons
public/logo.png           Oz Pilot Cars logo
```

Website by Gaurav Digital.
