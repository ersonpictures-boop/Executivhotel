# Hotel Executivo — Deployment & Maintenance Guide

Maintained by **Erson Pictures**.

## Architecture Summary

- **Framework**: React 19 + TypeScript + Vite (static-first SPA build outputting to `dist/`)
- **Styling**: Tailwind CSS v4 with custom hospitality design tokens (`src/index.css`)
- **Routing**: Lightweight zero-dependency bilingual History API router (`src/lib/router.tsx`) with context-preserving language switching across `/pt/...` and `/en/...`
- **No database / No admin dashboard**: All hotel data, contacts, room categories, gallery references, and translations live in structured static files under `src/data/`.
- **Hosting SPA fallback**: `public/_redirects` included for Cloudflare Pages and Netlify (`/* /index.html 200`).

## Environment Variables

Configure these in your hosting platform (Cloudflare Pages / Netlify) before production deployment:

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_SITE_URL` | Recommended | Production domain (e.g. `https://hexecutivo.com`) used for canonical URLs, `hreflang`, OpenGraph, and JSON-LD. |
| `VITE_RESERVATION_FORM_ENDPOINT` | Required for automatic email forwarding | HTTPS POST endpoint from an external form service (e.g. Formspree, Web3Forms, or a Cloudflare Pages / Netlify Function) configured to deliver inquiries to `reservas@hexecutivo.com`. Never place SMTP passwords or secret API keys in `VITE_*` variables. |
| `VITE_WHATSAPP_NUMBER` | Recommended | Confirmed WhatsApp number in international digits-only format (default: `244931870987`). |

## Setting Up Automated Email Forwarding

1. Create a form endpoint on Formspree, Web3Forms, or a serverless function configured to forward submissions to `reservas@hexecutivo.com`.
2. Set `VITE_RESERVATION_FORM_ENDPOINT` in your host's environment variables.
3. Rebuild and deploy (`npm run build`).
4. While `VITE_RESERVATION_FORM_ENDPOINT` is empty, forms remain functional by preparing a pre-filled email (`mailto:`) and pre-filled WhatsApp inquiry so visitors are never misled about delivery status.

## Pre-Launch Verification Checklist (Content & Contacts)

All editable records live in `src/data/`:

- **`src/data/siteConfig.ts`**: Confirm whether secondary promotional contacts (`+244 925 599 159`, `+244 936 628 033`, `+244 936 628 035`, `reservas@hotelexecutivo.ao`) are active, confirm which number runs WhatsApp, and add verified social media URLs to `socialLinks`.
- **`src/data/rooms.ts`**: Replace pending (`null`) fields with confirmed official category names, floor areas (`sizeSqm`), capacities (`maxGuests`), bed configurations (`bedConfig`), rates (`rateDisplay`), and authentic interior room photos.
- **`src/data/gallery.ts`**: Add official interior, reception, and room photographs to `public/assets/rooms/` and `public/assets/hotel/interior/` and register them in `GALLERY_ITEMS`.
- **`public/sitemap.xml`**: Update the base domain and room slugs if commercial room URLs change.
