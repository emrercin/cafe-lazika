# Cafe Lazika Franchise Landing

Single-page franchise website for `cafelazika.com`, built with:

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- Framer Motion
- Zod validation
- Cloudflare Turnstile spam protection
- Resend email notifications

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Configure env vars:

```bash
cp .env.example .env.local
```

3. Start dev server:

```bash
npm run dev
```

## Form Flow

`/api/franchise` validates payloads with Zod, verifies Turnstile, then:

1. Sends email notification via Resend (if configured)
2. Sends backup webhook copy (for Sheets/CRM) when `FRANCHISE_BACKUP_WEBHOOK_URL` is set

## Build Phases + Quality Checkpoints

1. **Core stack setup**
   - Next.js app scaffolded
   - shadcn + motion + validation dependencies installed
2. **Single-page UI build**
   - Hero, story, franchise value, process, FAQ, contact sections
   - Mobile-first responsive layout and sticky header CTA
3. **Lead capture flow**
   - Franchise form fields, consent, inline validation
   - Server-side validation and anti-spam verification
4. **Analytics**
   - Optional GA4 and Meta Pixel scripts
   - Conversion events for form lifecycle
5. **Launch readiness**
   - Run lint/build checks
   - Verify performance and accessibility in Lighthouse

## Recommended Launch Targets

- Lighthouse performance (mobile): `>= 90`
- Accessibility: `>= 90`
- First visual load around `<= 2.5s` on 4G
- Form submission success rate: `>= 99%`
