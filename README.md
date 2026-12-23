# teastytummy | Food ordering and delivery

Version 5 · Rishabh Shah · [GitHub](https://github.com/shahrishabh1513-jsk)

## Start here

| Goal | What to open | What works |
|---|---|---|
| College demo or static website | Open **public/index.html** in your browser, or use VS Code Live Server on that file. | Complete customer flow, seven simulated payment choices, sample bills, local tracking and demo dashboards. |
| Local multi-device development | From the project root run **npm start** using Node.js 24 or later. Visit [localhost:3000](http://localhost:3000). | Node server, SQLite, guest ordering, optional payment gateway and staff access. |
| Real checkout | Run the server on an HTTPS host with persistent storage and the operator settings below. | Only your configured service area and menus. Confirm participating restaurants and set up delivery operations first. |

**To share the portfolio today**, deploy just the **public** folder to a static host. Its index.html must be at the published root. No build command is needed. In the static version, each visitor has a separate simulation. Do not upload .env, storage or server files to a static web root.

The private preview and static website do not take real payments, forward orders or assign real riders. Brand links open external websites. Those pages supply no automatic ordering integration.

## A two-minute demonstration

1. Select Bharuch. Use the orange add button beside the featured Veg Whopper and set the quantity to three.
2. Open Cart. Keep delivery selected, apply **BITE20** and check that ₹357 + ₹30 − ₹71 = ₹316. Switch to pickup to see the fee removed.
3. Continue to checkout. Use the prefilled sample identity and choose a payment method. The demo never requests a card number, PIN, CVV or OTP.
4. Choose **Place demo order**. Follow the status in My orders, use **Simulate next step**, or open Restaurant and Delivery partner from the footer in the same tab. Pickup orders finish in the kitchen queue.
5. Choose **View bill**, then **Print / Save PDF**. Select a printer or Save as PDF in the browser. Use the order history to reorder, rate a completed order or clear demo history.

## Editing guide

| File | What to change |
|---|---|
| public/index.html | Metadata and script loading |
| public/css/style.css, mobile.css, print.css | Desktop, phone and print styles |
| public/js/core.js | Header, footer, location options, cart state, developer credit |
| public/js/explore.js | Hero, search, category shortcuts, restaurant cards and sample reviews |
| public/js/orders.js | Cart, checkout, bills, order history and dashboards |
| public/js/app.js | Routes and event handling |
| public/data/brands.js | Restaurant names, slugs and official links |
| public/data/menu.js | Vegetarian catalogue, illustrative prices, portions and photo mappings |
| public/data/pricing.js | Shared quantity limits, offers, delivery charge, totals and validation |
| public/assets/images/brand/ | The supplied teastytummy and Rishabh Shah logos |
| public/assets/food/ | Locally bundled generated illustrations of dishes. Several menu entries share a representative photo. |
| server/main.js | Guest sessions, order database, API routes and staff access |
| server/payments.js | Online checkout creation, payment verification and webhook authentication |
| tests/store.test.js | Automated tests, including a mock payment provider |

The three sample reviews have placeholder wording. Replace them with approved quotes before representing them as genuine customer feedback. The live server mode omits sample testimonials. The [menu directory](menu-links.md) lists the official pages included with the v4 project.

## Run the server locally

Use Node.js 24 or later. The server uses built-in modules including node:sqlite. No third-party server packages need installing.

```sh
npm test
npm start
```

The default test server stores data in storage/test.sqlite and accepts test cash orders. For a local staff demo, copy .env.example to .env and set STAFF_TOKEN to a private, randomly generated value of at least 32 characters. Generate one locally with this command.

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Restart after configuration changes. Use the same origin as PUBLIC_ORIGIN, including its port. The staff token grants the operator access to every order in this store. Keep it private, sign out when done and limit shared access to trusted operators. Guest orders are tied to an HTTP-only browser cookie. Guest history does not follow the user across devices. Staff queues refresh every 15 seconds. Manual status changes provide tracking. There is no GPS integration.

## Razorpay sandbox

1. In the host's secret settings or a local untracked .env, set ORDER_MODE=test and use a test pair for RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET. Use the key pair from the same account.
2. Set a distinct RAZORPAY_WEBHOOK_SECRET. In Razorpay, configure an HTTPS webhook at your site's **/api/webhook** endpoint using that same webhook secret. Select payment.captured and order.paid. Enable automatic capture. For a local-only trial, checkout verification can work without webhooks, but payment recovery requires a reachable endpoint.
3. Choose Online at checkout. The hosted Razorpay screen determines which UPI, credit and debit cards, net banking, wallets, EMI or pay-later options are eligible. Cash is handled separately by the operator. The website itself never collects bank credentials.
4. Verify successful, declined and closed-window cases with the provider's test instruments. Check that a captured payment appears once, its reference matches the payment record, and an incomplete payment stays out of the kitchen queue. Confirm the bill total and receipt details.
5. To resume after closing checkout, first check My orders. Reconcile any pending payment in the provider dashboard before trying again. Paid-order cancellations and refunds require operator handling in the payment dashboard. Refund automation is outside this version.

The server recalculates the amount and offer, creates the Razorpay order in paise, verifies the checkout response or signed webhook and checks captured amount, currency and order ID with Razorpay. No real merchant keys were used in development. Automated tests use a mock gateway.

[Checkout integration](https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps/) · [Webhook verification](https://razorpay.com/docs/webhooks/validate-test/) · [Payment methods](https://razorpay.com/docs/payments/payment-methods/)

## Operator launch checklist

- Confirm fulfilment arrangements, brand permissions, actual menu prices, availability, offers, packaging, delivery fees and service times. Update photos and menu data first. The sample menus do not confer a partnership or route orders to any chain.
- This server is designed for a single trusted operator, a single city and one collection address. Use staff to coordinate the kitchen and riders. Add separate staff accounts, branch-specific permissions, monitoring and capacity controls before serving independent restaurant teams.
- Deploy the entire project as a Node service with a permanent disk. Set HOST=0.0.0.0 on a managed host when needed. Use the host-provided PORT, set PUBLIC_ORIGIN to the exact HTTPS origin without a path, and set DB_PATH to an absolute SQLite file on the private persistent volume. Keep one server instance, enable backups and restrict database access.
- Configure CITY, comma-separated six-digit DELIVERY_PINS, PICKUP_ADDRESS, SUPPORT_CONTACT and STAFF_TOKEN. Configure ACTIVE_BRANDS with only approved slugs. Use the menu directory to find the slugs. Set MENU_CONFIRMED=yes only after checking the menu, prices and fulfilment arrangements.
- To take real online payments, use an activated merchant account, live keys and a live webhook secret. Set ORDER_MODE=live only after testing. For cash only, leave the three gateway settings empty and set CASH_ENABLED=true.
- Review the privacy, cancellation, refund, tax and contact information for your business. The printed bill is an order summary. The system does not issue a GST tax invoice or calculate tax automatically.
- Run an authorised end-to-end pilot and test support procedures before accepting public orders. Check HTTPS, customer data retention, backups and your host's access and rate controls.

