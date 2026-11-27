# MtaaConnect — Local Services Marketplace MVP

A responsive Kenya-focused marketplace prototype for customers to discover approved service providers (fundis), submit bookings, enter M-Pesa transaction references for manual verification, and send feedback. Includes a Node/Express API and a lightweight JSON data store.

## Included
- Responsive homepage and service categories
- Provider search by service and town/estate
- Customer and worker account registration/login (bcrypt password hashing, JWT sessions)
- Worker profile submission with admin approval workflow
- Booking creation and booking-fee reference submission
- Feedback/help/report form
- Admin API for approving providers and verifying payment references
- Optional email notifications through SMTP
- Demo provider cards appear when the API is unavailable; they are clearly sample profiles and cannot be booked without an account/API.

## Run locally (Windows)
1. Install Node.js LTS from the official Node website.
2. Extract this ZIP.
3. Open the `MtaaConnect` folder in VS Code.
4. Copy `.env.example` to `.env` and set a strong `JWT_SECRET` and `ADMIN_KEY`.
5. Open Terminal in the folder and run:
   ```bash
   npm install
   npm start
   ```
6. Open `http://localhost:3000`.

## Configure email
In `.env`, configure SMTP. For Gmail, use a Google App Password with 2-Step Verification; do not use your normal Gmail password. Email notifications are optional and will be skipped if SMTP credentials are absent.

## Admin API
Use your `ADMIN_KEY` as the `x-admin-key` header. The admin endpoints are API-only in this MVP; there is not yet a visual admin dashboard.
- `GET /api/admin/summary` — workers, bookings, feedback, payment references
- `POST /api/admin/workers/:id/approve` with JSON `{ "approved": true, "verified": true }`
- `POST /api/admin/bookings/:id/verify` with JSON `{ "verified": true }`

Use the worker or booking IDs returned by the API/admin summary. Never expose the admin key in frontend JavaScript or a public repository.

## Payment and production warning
The KSh 100 booking fee is configurable using `BOOKING_FEE_KES`. This package does **not** automatically collect or verify M-Pesa payments. It records a transaction reference for manual review. Before taking real payments, confirm the correct paybill/till/phone payment instructions and integrate Safaricom Daraja (STK Push + callback verification) on a secure server. Do not ask customers to pay an unverified personal number or mark payments as verified solely from a screenshot/reference.

## Before public launch
- Deploy the API to a Node-compatible host and use HTTPS.
- Replace the JSON store with MySQL/PostgreSQL for concurrent users and reliable backups.
- Add rate limiting, email verification, password reset, privacy policy, terms, consent, audit logs and admin dashboard.
- Configure production secrets through host environment settings, not in source control.
- Use real provider profiles only with their consent; verify identity/credentials carefully.

Contact configured by default: `malialexander254@gmail.com` and WhatsApp `+254706756141` (edit `.env` as needed).
