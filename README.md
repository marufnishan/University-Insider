# University Insider

React (Vite) front end for the University Insider study abroad platform.

```
npm install
npm run dev      # development server
npm run build    # production files in dist/
npm run preview  # serve the production build
```

- Website: `/`
- Admin panel: `/admin`

## Before going live

This is a front-end preview. These points need work before real visitors use it:

1. **Backend and login.** Content, inquiries and newsletter sign-ups are stored in the browser's localStorage. Visitors do not see admin changes, and the owner does not receive inquiries. `/admin` has no login. All data access is in `src/store.jsx`, so that is the file to connect to an API.
2. **Sample content.** Universities, academics, scholarships and news in `src/data/seed.js` are fictional. The country information is general and needs checking against official sources.
3. **Placeholders.** Logo, contact details, WhatsApp number, social links, team members, and the privacy and terms pages.
4. **Hosting.** Send all unknown paths to `index.html`, because routing happens in the browser.
5. **SEO.** Titles and descriptions are set per page in the browser. For the best results on search engines and in social previews, add pre-rendering and a sitemap.

## Where things are

| Path | Purpose |
| --- | --- |
| `src/pages` | Public pages |
| `src/components` | Header, footer, cards, forms |
| `src/admin` | Admin panel |
| `src/data/seed.js` | Starter content and filter options |
| `src/styles.css` | Colours, type and layout |

Google Analytics: copy `.env.example` to `.env` and set `VITE_GA_ID`. Check whether you need a cookie consent banner first.

Photographs are from Unsplash; flags are from flagcdn.com.
