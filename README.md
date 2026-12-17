# Sethupathy Goldcorp website

A rebuild of sethupathy.com in React + Vite, using the original site's content.

## Run it

```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Stack

- React 19, Vite, React Router
- Framer Motion for page transitions, scroll reveals, parallax and micro-interactions
- Lenis for smooth scrolling
- Lucide icons
- Recharts for the purity chart, gold value calculator, EMI buyback planner and gold release estimator

## Where things live

- `src/data/content.js`: all site copy, contact details and FAQs. Edit text here.
- `src/pages/`: one file per page.
- `src/components/`: navigation, footer, shared sections, motion helpers and chart tools.
- `public/img/`: images taken from the original site.

## Hosting

The site uses client-side routing. `public/_redirects` (Netlify) and `vercel.json` (Vercel) send every path to `index.html`. On Apache or Nginx, add an equivalent fallback rule.

The contact form opens the visitor's email app, or WhatsApp, with the message pre-filled. It does not send through a server.
