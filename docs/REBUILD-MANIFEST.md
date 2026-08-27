# Rebuild manifest

## Source and traceability

The immutable reference is `ODOO-WEB-EXFIL-2026-08-27/`. Page structure, commercial doctrine, form fields, policy language, appointment behavior, and CRM expectations were reconstructed from its rendered snapshots, inventories, screenshots, and manifests. The preservation directory is copied unchanged into this repository.

## Route map

| Replacement route | Preserved source |
| --- | --- |
| `/` | `01-PAGES/homepage-rendered.txt` |
| `/pricing` | `01-PAGES/pricing-rendered.txt` |
| `/solutions` | `01-PAGES/solutions-rendered.txt` |
| `/how-we-work` | `01-PAGES/how-we-work-rendered.txt` |
| `/start-a-project` | `01-PAGES/start-a-project-rendered.txt`, `04-FORMS/` |
| `/appointment/3` | `07-APPOINTMENTS/`, `05-COMMERCIAL-FLOW/` |
| legal routes | respective files under `01-PAGES/` |

## Commercial behavior

- Strategy Consultation is $500 USD, one time, no tax.
- Custom tools start at $1,000+.
- The booking form exposes exactly two paths: Consultation only and Include tool order.
- Include tool order reveals the $500 consultation-credit disclosure.
- The booking policy is visible before checkout and states the fee is non-refundable while eligible rescheduling does not cause another payment.
- Failed, canceled, missing, or pending payment must never become paid, WON, or fulfillment-ready.

## Replacement-host dependencies

The static customer experience is complete. Production activation still needs server-owned integrations:

1. A booking endpoint that validates the request, deduplicates customer/appointment/opportunity creation, and returns a secure provider checkout URL.
2. A live payment provider configured for exactly $500 USD and zero tax. Secrets remain server-side.
3. A verified payment webhook that records order/reference state and transitions only the canonical opportunity.
4. Transactional confirmation and cancellation/reschedule email delivery with exactly-once protection.
5. CRM/fulfillment mapping preserving customer, contact, meeting/timezone, interest, booking path, payment reference, tool intent, consultation notes, and $500 credit eligibility.

## Safe preview behavior

No integration endpoint is invented. When endpoints are absent, submission stops with an explicit message and creates no payment or customer state. Success and cancel pages are informational; neither establishes payment state.

## Visual reconstruction note

The preserved logo image was an upstream camera placeholder rather than usable owned brand artwork. The replacement uses a simple text/Z system mark and retains the preserved high-contrast black, ivory, and acid-green visual character. This is documented reconstruction, not a claim that source artwork was exported.
