# Iron Arena

A gym and fight club website built with Next.js (App Router), React, Tailwind CSS v4, Lucide icons and SQLite.

## Requirements

Node.js 22.13 or newer. The database is SQLite through `@libsql/client`: a local file in development, Turso in production.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env.local`.
3. Set `SESSION_SECRET` (32+ random characters). To generate one:
   `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
4. Set `ADMIN_USERNAME` and `ADMIN_PASSWORD` (12+ characters).
5. `npm run create-admin` (run it again to reset the password).
6. `npm run dev`, or for production `npm run build` then `npm start`.

Open http://localhost:3000. The admin dashboard is at `/admin`.
Without `SESSION_SECRET`, enquiries and admin login return an error.

## Editing content

| What | Where |
| --- | --- |
| Business name, address, phone, WhatsApp, map, socials, site URL | `.env.local`, then restart |
| Prices, programs, trainers, timetable, FAQs | `lib/data.js`, then rebuild |
| Opening hours | `lib/site.js` |
| Photos | `lib/images.js` |

The membership and program tables are refreshed from `lib/data.js` on each start. Enquiries are never overwritten.
Until `WHATSAPP_NUMBER` is set, WhatsApp buttons lead to the enquiry form.
The home page and membership description mention sample prices; update them if you change fees.

## Before going live

- Replace sample trainers, testimonials, timetable, slot counts and prices with real information.
- Check every photo on screen. They load from Unsplash and need an internet connection.
- Social links point to platform home pages until you set your own.
- Serve over HTTPS behind a proxy that sets `X-Forwarded-For` and `X-Forwarded-Proto`, and set `SITE_URL`.
- On Vercel, set `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`.
- Back up the Turso database regularly.
- Add a privacy policy that says how enquiry details are kept and deleted.

## Spam protection

Hidden honeypot field, minimum fill time, per-address and global rate limits, duplicate suppression and an origin check.

## Licences

Barlow Condensed: SIL Open Font License (`app/fonts/OFL.txt`). Photos: hotlinked, not bundled; see the Unsplash License.
