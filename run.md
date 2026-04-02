# Toronto Osteopathy & Wellness

## Overview
A professional website for Toronto Osteopathy & Wellness clinic, built with React, TypeScript, and Vite. Features include service pages, blog integration with WordPress, contact form, and an AI-powered chat widget.

## Tech Stack
- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4 (local build via PostCSS)
- **Routing**: React Router DOM (BrowserRouter)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **AI Chat**: Google Gemini (optional - requires GEMINI_API_KEY)
- **Blog**: WordPress API integration
- **Booking**: Scale Selling CRM API integration

## Project Structure
```
/
├── App.tsx              # Main app with routing
├── index.tsx            # React entry point
├── index.html           # HTML template with SEO meta tags & schema
├── server.js            # Production Express server with dynamic sitemap
├── vite.config.ts       # Vite configuration
├── postcss.config.js    # PostCSS config (Tailwind v4)
├── styles/globals.css   # Tailwind CSS entry point with @theme config
├── components/          # Reusable UI components
├── pages/               # Page components (Home, Services, About, Blog, Contact, Booking, Local SEO pages)
├── hooks/               # Custom React hooks (useSEO for meta management)
├── services/            # API services (chatService for Gemini AI)
├── public/              # Static assets
└── types/               # TypeScript type definitions
```

## Development
- **Dev Server**: `npm run dev` (runs on port 5000)
- **Build**: `npm run build`
- **Preview**: `npm run preview`

## Environment Variables
- `GEMINI_API_KEY`: Google Gemini API key — used by the AI chat widget
- `OSTEO_CRM_API_KEY`: Scale Selling CRM Private Integration Token for booking API
- `OSTEO_CRM_LOCATION_ID`: Scale Selling CRM location ID for the clinic

## SEO Implementation
- **Dynamic Sitemap**: server.js generates sitemap.xml dynamically, including all blog posts from WordPress API
- **Meta Tags**: Each page has unique title, description via useSEO hook
- **Schema Markup**: 
  - LocalBusiness schema in index.html for Google Business visibility
  - BlogPosting schema for individual blog posts with publisher info
  - WebSite schema with search action
- **Open Graph & Twitter Cards**: Configured in index.html and managed per-page
- **Canonical URLs**: Set per page to prevent duplicate content
- **robots.txt**: Allows all crawlers, points to sitemap

## Booking System
- **Flow**: Service selection (hardcoded menu) → Practitioner selection (from CRM calendars) → Date/time picker → Contact form → Review & confirm → Success page
- **Services**: Initial Assessment ($140/1hr), 60 Min Follow-Up ($140/1hr), 45 Min Follow-Up ($120/45min), 30 Min Follow-Up ($95/30min)
- **Intake Form**: 3-step health history form (Profile → Questionnaire → Consents with signature) shown after booking confirmation; submits all answers as a note on the CRM contact via POST /api/booking/intake
- **API Proxy Endpoints** (server.js): GET /api/booking/calendars, GET /api/booking/slots/:calendarId, POST /api/booking/contact, POST /api/booking/appointment, POST /api/booking/intake
- **Scale Selling CRM API**: Base URL `https://services.leadconnectorhq.com`, Version headers `2021-04-15` (calendars) and `2021-07-28` (contacts)
- **Hidden Calendars**: Calendars with "Scale Selling" or "Ana Shevchuk" in the name are filtered out (only Alok Kumar bookable)
- All site-wide booking links point to `/book` (no external Jane App links remain)
- **Rate Limiting**: POST booking endpoints limited to 10 requests/minute per IP

## Server Features
- **Compression**: gzip via `compression` package for all responses
- **llms.txt**: Structured AI-readable site summary at `/llms.txt`

## Blog Content Sanitization
- **`sanitizePostContent(html, postTitle)`** (server.js): Applied to all `/api/posts` and `/api/posts/:slug` proxy responses AND `fetchBlogPost()` (SSR path). Strips: (1) inline base64 images (reduced a 4.5MB Google Docs post to 22KB), (2) `data-*` attributes, (3) `class=` attributes (Elementor + Google Docs c-class names), (4) `id=` attributes, (5) editor positioning styles (overflow/transform/inline-block), (6) empty spans, (7) empty paragraphs, (8) duplicate title paragraph (Google Docs exports include the article title as first `<p>`).
- `sanitizeWordPressContent()` remains unchanged for SSR HTML template rendering.

## Google Ads Landing Pages
High-conversion landing pages created for Google Ads campaigns. Each page has the "Book Appointment" CTA visible above the fold without scrolling.

| URL | Page | Component |
|-----|------|-----------|
| `/services/pediatric-infant-care` | Infant & Pediatric Care | PediatricCarePage.tsx |
| `/pediatric-infant-osteopathy` | Pediatric Osteopathy (alt domain) | PediatricCarePage.tsx |
| `/services/general-osteopathy` | Back & Sciatica Relief | BackSciaticaPage.tsx |
| `/back-pain-sciatica` | Back Pain & Sciatica (alt domain) | BackSciaticaPage.tsx |
| `/registered-massage-therapy` | RMT Landing Page | RMTLandingPage.tsx |
| `/book-now` | Booking redirect | 302 redirect → Jane in server.js |

All pages include: schema markup, sitemap entries, SEO meta, direct billing callout, phone CTA, and a final CTA section.

## Practitioner Page
- **URL**: `/alok-kumar-osteopath-toronto`
- **Component**: `pages/AlokKumarPage.tsx`
- **Purpose**: Dedicated SEO page for Alok Kumar's professional profile — targets name searches, E-E-A-T signals for Google
- **Schema**: `Person` (with `alumniOf`, `worksFor`, `hasCredential`, `knowsAbout`) + `BreadcrumbList`
- **Internal links**: About page links to it via "Full practitioner profile →"; page links to all service pages

## Recent Changes
- 2026-03-27: Removed programmatic blog generator script (generate-blog.js) from this project
- 2026-03-26: SEO audit fixes — internal linking improved across all condition pages, orphaned sitemap pages resolved, blog cross-links added
- 2026-03-20: Google redirect URL unwrapping in blog content — sanitizePostContent() now converts `href="https://www.google.com/url?q=ENCODED_URL&..."` to the real direct URL
- 2026-03-20: Contact wizard updated to 6 steps — new Step 1 asks "What brings you here today?" with 10 treatment option buttons
- 2026-03-20: Blog rendering regression fixes — typography plugin, table overflow fix, featured image guard
- 2026-03-19: Page speed & Core Web Vitals — hero image 1.8MB→79KB JPEG / 139KB WebP; JS bundle split into 32 chunks; favicons compressed
- 2026-03-12: Blog SSR SEO fixes — single H1, meta description, author mapping, Elementor wrapper removal
- 2026-03-12: Blog content sanitization — sanitizePostContent() strips base64 images, class names, data attributes, empty tags
- 2026-03-12: Migrated Tailwind CSS from CDN to local build (v4 via @tailwindcss/postcss)
- 2026-03-12: SEO quick fixes: 301 redirects for /home and /our-services, blog post title truncation, Related Reading links, llms.txt
- 2026-03-09: Added patient intake form (3-step: Profile, Questionnaire, Consents) after booking confirmation, saves to CRM contact notes
- 2026-03-09: SEO audit fixes — gzip compression, title tags shortened to <60 chars, Services dropdown in Header, comprehensive footer links
- 2026-03-09: Built native CRM booking system at /book with 4-step flow, replaced all Jane App external links with internal /book route
- 2026-03-05: Added /services/osteopathy and /services/rmt dedicated service pages with MedicalTherapy schema
- 2026-03-05: Added 8 more SEO pages: service+location, informational, and 3 Toronto zone pages
- 2026-02-27: Added 3 neighbourhood SEO pages (North York, Midtown Toronto, Scarborough)
- 2026-02-19: Added 6 local SEO pages (osteopath near me, back pain, neck pain, sports injury, sciatica, TMJ)
- 2026-02-05: Comprehensive SEO improvements (dynamic sitemap, schema markup, meta tags)
- 2026-02-05: Fixed noindex issue on blog posts
- 2026-01-29: Configured for Scale environment (port 5000, allowed hosts)
- 2026-01-29: Switched from HashRouter to BrowserRouter for proper SEO/Google indexing
- 2026-01-29: Added Express server for production SPA routing
