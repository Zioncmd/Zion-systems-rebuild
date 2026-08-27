# Zion Systems public website

Independent reconstruction of the Zion Systems Corporation commercial website from the preserved `ODOO-WEB-EXFIL-2026-08-27` package. The deployable site has no Odoo runtime dependency.

## Local operation

```text
npm install
npm run build
npm test
npm start
```

Open `http://localhost:4173`. Vercel builds with `npm run build` and publishes `dist`.

## Integration boundary

The repository contains no credentials and never marks payment successful in the browser. Configure public server endpoints with `ZION_BOOKING_ENDPOINT`, `ZION_CONTACT_ENDPOINT`, and optionally `ZION_PAYMENT_URL`. The booking endpoint must validate inventory and price server-side, create exactly one canonical CRM opportunity, initiate a live $500 USD/no-tax checkout, and return a provider checkout URL. Payment success, confirmation email, WON, and fulfillment must be driven by a verified provider event—not by the success page.

Without configured endpoints, forms stop safely and clearly state that no booking or payment was created.

## Production freeze boundary

This reconstruction does not alter DNS, Odoo, payment providers, CRM, email, or production hosting. See `docs/REBUILD-MANIFEST.md` for route and integration acceptance details.
