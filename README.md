# TerraHarvest — Android-First Deployable Pi App v2.1

**Name:** TerraHarvest • **Subtitle:** Farm to World, Paid in Pi • **Tagline:** Harvest the World. Pay in Pi.

## NEW in v2.1 — Register Now + Request Page
- **Register Now:** Farmer / Seller / Buyer / Logistics / Warehouse / Mechanization Owner. Form → Registration ID TH-REG-xxxx → seller listing auto-created in Marketplace (TERRA-REG-xxx) OR buyer request auto-created in Request Page. Backend: POST /api/registrations, GET /api/registrations.
- **Request Page:** Post BUY/SELL/LOGISTICS/WAREHOUSE/MECHANIZATION requests, filter + search, Respond → Messages thread, Make Offer in Pi → Cart → Checkout. Backend: POST /api/requests, GET /api/requests. Seeded with 6 requests.

## Android phone version
Mobile-first PWA: max 430px phone shell on desktop, full-width on phone, bottom navigation, 48px touch targets, sticky Pay with Pi, portrait manifest, service worker.
- Android Chrome: Menu → Add to Home Screen
- Production target: Pi Browser on Android → open Production / PiNet URL.
- Test on a real Android phone in Pi Browser — desktop browser cannot do real Pi auth/payments.

## Quick start
1. Node 20+  2. `cp .env.example .env` (PI_API_KEY from Developer Portal, Testnet first)  3. `npm install`  4. `npm run dev` → http://localhost:3000
5. Open in Pi Browser on Android (pi://develop.pinet.com for Portal).

## Pi flow (real)
Pi.init({version:'2.0'}) → Pi.authenticate(['username','payments'], onIncompletePayment) → Pi.createPayment({amount,memo,metadata:{orderId}}) → backend approve → user signs → backend complete {txid} → escrow held → evidence → release/dispute.

## Deploy
- Production: https://app.terraharvest.app , Testnet: https://testnet.terraharvest.app (separate — one URL per app)
- Domain: serve validation-key.txt from root, Validate in Portal.
- PiNet subdomain in App Checklist. PI_SANDBOX=false for Mainnet.
- Privacy: /privacy.html

## Reward List (5.6π total)
Tier1 0.1π: Register app, Configure hosting • Tier2 0.5π: Create Wallet, Read Docs & Code, Configure Dev URL, Run in Sandbox • Tier3 5π: Deploy to Production, Validate Domain, Process a Transaction. Claims in Pi Browser Portal, Testnet app required.

## Hackathon — Pi Next
Deadline 2027-01-05 11:59 PM PST / 2027-01-06 07:59 UTC. 200,000 USDT + up to 20M Pi growth. Developer Web Console → Hackathon tab, every member registers individually, one submits, demo video <3 min.

## Contents
45 produce (incl Cocoa, Ginger, Turmeric), 36 Farm Mechanization machines, Logistics, Warehousing, Wallet, Gateway/Checkout, Orders/Escrow, Traceability, Notifications, Messages, Register Now, Request Page, Pi Browser Deploy, Reward List, Hackathon, Deploy/Code.
