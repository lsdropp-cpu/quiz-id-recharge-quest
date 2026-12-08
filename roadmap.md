# Recharge direct-to-checkout
- [x] Remove the /recharge payment-method step so selecting a pack goes straight to the USD Shopify checkout with campaign parameters preserved.

# XPag local checkout
- [x] Create isolated /local customer details and local payment selection, leaving existing checkouts and funnels untouched.
- [x] Verified account connection and real OXXO/Nequi instruction generation through /local, matching signed totals and pending status polling; eight tests pass and mobile has no horizontal overflow. No payment submitted; paid confirmation and fulfillment remain unverified. Existing advertising requests still report fetch failures.

# Quiz2 Stripe checkout handoff
- [x] Connect all six /recharge2 packages to existing /checkoutt* local-currency Stripe checkouts, preserving campaign and player parameters and leaving other funnels unchanged.
- [x] Verified the complete quiz2 → idplayer2 → recharge2 flow and all six /checkoutt* destinations with campaign parameters and visible billing forms; seven destination tests pass, latest build OK, no charge made.

# Local-currency checkout rules
- [x] Activate Stripe account/country-spec checked currency conversion, one-hour exchange cache and signed 30-minute quotes on the six main checkouts; keep ES fixed EUR. Currency support is based on Stripe account country specifications, not guaranteed issuer approval.
- [x] Preserve billing, wallet/3DS protections and paid-sale reporting; normalize zero-decimal currencies for Utmify, reject expired/tampered local quotes before payment and refresh totals on country changes.
- [x] Passed 44 conversion/billing/Utmify/price tests; real preview verified MXN on all six checkouts, CLP/PYG/EUR/BRL/USD switches, mobile layout, ES unchanged and tampered quote HTTP400. Latest build OK. No live charge or wallet authorization performed; external tracking fetch failures remain observed in preview.

# Uploaded USD checkout replacement
- [x] Replace the six /checkoutt dollar checkout forms with the uploaded address layout while preserving fixed USD prices, Stripe, tracking and EUR pages; uploaded local-currency conversion and replacement server/tracking files were not imported.
- [x] Verify all six forms on desktop/mobile and run 33 billing/payment-price/Utmify tests; a complete billing form reaches Stripe's empty-card validation without charging. Latest build OK; live approvals/wallet payments and external tracking receipt remain unverified, with external fetch failures observed in preview.

# USD and EUR Stripe checkout funnels
- [x] Update recharge and checkout amounts to 9.90/15.90/19.90/25.00/29.90/35.00 in USD and EUR; 16 price tests passed and all twelve button-to-checkout totals verified without charging a card.
- [x] Connect /recharge to existing USD checkouts and /es/recharge to duplicated EUR checkouts, preserving each funnel's prices, wallets, tracking and payment protections.
- [x] Test server-approved amounts/currencies and all twelve button-to-checkout flows without a live charge; 38 focused tests passed, desktop/mobile layouts checked, latest build OK. Live payment approval and external pixel receipt remain unverified without a real transaction.

# Stripe sales to Utmify
- [x] Correct settlement-currency fees before subtracting from USD revenue; reproduced two failing cases then passed 11 tests. Updated the existing sale successfully through Utmify API: gross USD19.90, fee USD1.26, net USD18.64. The reported USD11.47 dashboard notification is not independently reproduced; dashboard refresh/notification behavior remains unverified.
- [x] Configure secure Utmify credentials and verified paid-sale reporting for cards, wallets and 3DS without changing payment rules.
- [x] Run 22 focused tests and mobile checkout/security checks; recover the $19.90 sale from 2026-11-07 03:22 UTC, confirm Utmify API acceptance and persisted duplicate prevention without a new charge. Utmify dashboard display was not independently inspected; deployment requires publishing. Provider outages still require resending; no autonomous retry/webhook was configured.

# Main Shopify-style Stripe checkout
- [x] Create fixed-package versions of /checkoutt and connect all six /recharge buttons, preserving prices, tracking and payment rules.
- [x] Verify all six destinations, prices, campaign parameters and address form on desktop/mobile without making a live payment; 18 focused tests pass. Existing live-viewer hydration warnings and external tracking fetch failures remain outside this checkout change.

# Quiz introduction scenery
- [x] Apply the supplied desktop/mobile hangar artwork only to quiz introductions; preserve the default theme on subsequent steps.
- [x] Verify artwork and starting all five quizzes on desktop/mobile; ID/recharge remain unchanged and both screenshots show readable content.

# Shopify checkout destinations
- [x] Direct every funnel to the matching existing Shopify package, preserving displayed prices and campaign attributes.
- [x] Verify all 30 recharge buttons and 16 legacy checkout handoffs without submitting payments; real USD and Brazilian Shopify checkouts open. Shopify catalog pricing remains controlled by each store.

# TikTok purchase measurement
- [ ] Install requested Utmify TikTok loader for the Shopify funnel only. Blocker: supplied loader automatically captures name/email and sends customer data to Utmify without verified collection/withdrawal controls; leave existing Stripe pixel intact. Shopify-to-Utmify paid-order connection must be checked in those services; site scripts alone do not confirm a paid order.
- [x] Preserve all six supplied TikTok campaign fields, including utm_id, in Shopify checkout URLs and order attributes; global Utmify UTMs loader already exists.
- [x] Install the requested pixel once across pages with regional consent, withdrawal and linked disclosure.
- [x] Attach Purchase to verified Stripe success branches; isolated browser tests verify amount, currency, rejection and duplicate prevention without submitting a payment.
- [ ] Verify published tracking and an end-to-end Stripe test purchase with TikTok receipt. Blockers: publishing not requested, checkout currently uses live Stripe, no TikTok account access; sandbox SDK transmissions had aborted requests, so receipt remains unverified.

# French funnel
- [x] Create isolated /fr quiz → ID → recharge in French with translated images, euro offers, provided Shopify links and unchanged Spanish tracking scripts.
- [x] Verify complete French flow, all checkout links and UTM cart attributes; confirm existing funnels remain unchanged.

# Brazilian funnel
- [x] Create separate Brazilian Portuguese quiz, ID and recharge routes without changing the Spanish funnel.
- [x] Translate embedded banner text and customer-facing copy; keep current USD packages and Shopify links.
- [x] Verify quiz → ID → recharge → Shopify link with UTMs; external checkout payment controls render in pt-BR.
- [x] Apply Halloween visuals to the Brazilian funnel and PIX checkout without changing offers or tracking.
- [x] Verify quiz → ID → recharge → checkout with UTMs preserved, plus desktop/mobile Halloween layout; no PIX charge generated.

# Spanish Halloween
- [x] Add immersive Halloween scenery and multiple seasonal details throughout the main Spanish funnel, without changing its logic.
- [x] Verify Spanish quiz → ID → recharge and unchanged Shopify handoff with URL UTMs and cart attributes on desktop/mobile; Brazilian visuals remain isolated.

# Naruto quiz variant
- [x] Duplicate /quiz at /quiz2 with an isolated Free Fire × Naruto background, preserving questions, result, navigation, and tracking.
- [x] Verify /quiz2 through result → ID with UTMs and confirm /quiz stays unchanged.
- [x] Replace the alternate quiz scenery with the user's Naruto artwork and keep characters visible above the quiz.
- [x] Create /idplayer2 and /recharge2 with Naruto styling and connect /quiz2 to the new flow.
- [x] Verify alternate funnel navigation, checkout UTMs, and unchanged original pages.
- [x] Make Naruto artwork background-only and verify centered alternate funnel content without artwork-induced spacing on mobile and desktop.
- [x] Give /quiz2 the same page structure as /quiz (title band, side art, footer, fading scenery banner) and verify identical layout metrics on mobile and desktop.
- [x] Apply the main funnel's Halloween theme to /quiz2, /idplayer2 and /recharge2 so the variant matches /quiz exactly; verify identical layout metrics and the full flow with UTMs.
# Recharge Shopify handoff
- [x] Restore fixed USD prices on /recharge and route every selected payment method to the matching USD Shopify checkout, preserving campaign parameters and required pack/method selection; /local remains available as a standalone checkout.

# Meta browser-only measurement
- [x] Install the requested Pixel on the main funnel with shared consent, disclosure and XPag paid-only purchase events; do not install CAPI or customer matching.
- [x] Ten focused tests and browser checks confirm consent blocking, SDK load after acceptance, withdrawal and synthetic paid-only/duplicate/replay gates; no synthetic purchases sent to Meta and no charge made.
- [ ] Verify a real paid XPag purchase and Meta receipt after publishing; blocked by the absence of a safe paid test and Events Manager access. The SDK request was observed, not a Facebook conversion receipt.
