# Strapi CMS for site content

This folder contains Strapi backend for all editable website content.

## Local run

1. Install dependencies:
   - `npm install`
2. Create env file:
   - `cp .env.example .env`
3. Start Strapi:
   - `npm run develop`
4. Open admin:
   - `http://localhost:1337/admin`

## Docker run

From repository root:

- `npm run docker:up` - start site + Strapi
- `npm run docker:down` - stop site + Strapi

Strapi admin stays at `http://localhost:1337/admin`.

## Admin access

- Admin panel is built into Strapi.
- First login flow creates the first Super Admin.
- Publish content after changes, otherwise frontend receives draft fallback data.

## Main content types

- `service` (collection)
- `blog-post` (collection)
- `about-page` (single)
- `pricing-page` (single)
- `quiz-page` (single)
- `privacy-page` (single)
- `contacts-page` (single)
- `portfolio-page` (single)
- `not-found-page` (single)
- `home-page` (single)
- `layout-content` (single; header/footer/lead modal/trust marquee)
- `site-setting` (single)

## Layout Content (new)

`layout-content` controls:

- Header links and CTA labels
- Footer links, contact text, social links
- Lead modal labels/placeholders/success texts
- Trust marquee clients list (including optional logo upload per client)

For client logos use `trustedClients -> logo` media field.
