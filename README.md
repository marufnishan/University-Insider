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

## Database

Content, inquiries, newsletter sign-ups, uploads and the admin login use Supabase. The connection is in `src/supabase.js`.

| File | Purpose |
| --- | --- |
| `supabase/schema.sql` | Tables, access rules and image storage. Run once on a new project |
| `supabase/seed.sql` | Sample starting content |
| `supabase/add-admin.sql` | Gives a person access to `/admin` |

Visitors can read published content and send forms. Only people in the `admins` table can read inquiries or change anything, and the database enforces this.

## Before going live

1. **Sample content.** Universities, academics, scholarships and news are fictional. The country information is general and needs checking against official sources.
2. **Placeholders.** Logo, contact details, WhatsApp number, social links, team members, and the privacy and terms pages.
3. **Inquiry alerts.** Inquiries appear in the admin panel. No email is sent when one arrives.
4. **Spam.** The forms have no CAPTCHA or rate limit.
5. **SEO.** Titles and descriptions are set per page in the browser. For the best results on search engines and in social previews, add pre-rendering and a sitemap.

## Where things are

| Path | Purpose |
| --- | --- |
| `src/pages` | Public pages |
| `src/store.jsx` | Loads and saves all data |
| `src/components` | Header, footer, cards, forms |
| `src/admin` | Admin panel |
| `src/data/defaults.js` | Default page wording, photos and lists, until changed in the admin panel |
| `src/data/seed.js` | Source of the sample content in `supabase/seed.sql` |
| `src/styles.css` | Colours, type and layout |

Google Analytics: copy `.env.example` to `.env` and set `VITE_GA_ID`. Check whether you need a cookie consent banner first.

Photographs are from Unsplash; flags are from flagcdn.com.
