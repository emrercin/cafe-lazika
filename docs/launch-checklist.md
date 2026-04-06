# Cafe Lazika Launch Checklist

## Phase 1: Foundation

- [ ] Confirm domain and Vercel project connection
- [ ] Configure production environment variables
- [ ] Verify email sender domain (Resend) for deliverability

## Phase 2: Content + Assets

- [ ] Replace placeholder copy in `content/site.json`
- [ ] Optimize and add real images/webp assets
- [ ] Validate brand typography and color usage against brand guide

## Phase 3: Lead Capture QA

- [ ] Validate required fields and error messages
- [ ] Verify Turnstile blocks invalid/empty token submissions
- [ ] Confirm email notifications are delivered to franchise team
- [ ] Confirm backup webhook receives payloads

## Phase 4: Tracking + Analytics

- [ ] Add GA4 ID and verify page view + conversion events
- [ ] Add Meta Pixel ID and verify custom form events
- [ ] Confirm no duplicate event firing

## Phase 5: Performance + Accessibility

- [ ] Run Lighthouse on mobile (target >= 90 performance, >= 90 accessibility)
- [ ] Verify keyboard navigation and visible focus states
- [ ] Confirm form can be completed fully on iOS and Android

## Phase 6: Launch

- [ ] Smoke test homepage and `/privacy` on production URL
- [ ] Submit a real test lead and verify end-to-end flow
- [ ] Share handover notes (env vars, content edits, monitoring)
