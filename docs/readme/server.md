# TeastyTummy server guide

[Back to the README](../../README.md#quick-start) · [Restaurant directory](./menus.md)

For a presentation or static portfolio, open `public/index.html` or publish the contents of `public/`. The browser keeps its own sample orders. Use the Node.js server when you want a shared order queue, a persistent database or a payment provider.

## Local test orders

1. Use Node.js 24 or later. Open a terminal in the directory containing `package.json`.
2. Run `npm test` to check pricing, order handling, receipts and the mock payment integration.
3. Run `npm start`, then open [http://localhost:3000](http://localhost:3000). Use the sample address in Bharuch and select cash.
4. Choose **Test checkout**. Open **My orders** in the same browser to find the order and print the bill.

By default, the server creates `storage/test.sqlite`. It uses an HTTP-only cookie to find that browser’s orders. A second browser has a separate guest history. Use the exact scheme, host and port configured in `PUBLIC_ORIGIN`.

## Staff access

Copy `.env.example` to `.env` at the project root. Generate a private staff token locally.

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Set `STAFF_TOKEN` in `.env` to the generated value, then restart the server. Open **Team access** in the footer and choose **Restaurant**, **Delivery partner** or **Admin**. The token grants access to every order in the store. Keep it private and sign out after use.

The kitchen marks orders ready. For delivery, the rider confirms pickup and delivery. For collection, the kitchen confirms the handoff. The queues refresh periodically. Tracking reflects manual updates and does not use GPS.

## Optional Razorpay test checkout

Keep `ORDER_MODE=test` while testing. Store credentials in your untracked `.env` or host secret settings. Keep them out of `public/` and Git.

| Setting | Value for testing |
| --- | --- |
| `RAZORPAY_KEY_ID` | A test key ID from your account |
| `RAZORPAY_KEY_SECRET` | The secret paired with that test key |
| `RAZORPAY_WEBHOOK_SECRET` | A separate secret matching the webhook configuration |
| `CASH_ENABLED` | `true` to keep cash alongside online checkout |

1. Restart the server and select **Online** at checkout. Use test payment details in the hosted checkout.
2. For payment recovery, configure a reachable HTTPS endpoint at `/api/webhook`. The server handles `payment.captured` and `order.paid` events. Enable automatic capture for this flow.
3. Test a completed payment, a declined payment and a closed checkout. Check that the completed payment appears once and that pending payments stay out of the kitchen queue.
4. If checkout closes, check **My orders** and the merchant dashboard before retrying. Refunds require operator action.

The server recomputes the amount, checks the signature on the checkout response or webhook and verifies the captured amount, currency and order ID with the provider. The automated suite uses a mock provider. A successful test run does not establish that a live merchant account is configured.

## Before accepting real orders

The included menus, prices and review text are examples. This version assumes one trusted operator, one city and one collection address. The sample brand links do not send orders to those companies.

- Confirm restaurant participation, prices, food availability, photos, delivery coverage and staffing. Replace all unapproved sample content.
- Deploy a single Node.js service with persistent storage. Set `PUBLIC_ORIGIN` to the exact HTTPS origin, use the host’s `PORT` and set `HOST` as required. Point `DB_PATH` at a private persistent file outside `public/`. Keep test and live data separate and configure backups.
- Set `CITY`, `DELIVERY_PINS`, `PICKUP_ADDRESS`, `SUPPORT_CONTACT` and `STAFF_TOKEN`. Use comma-separated six-digit delivery PINs. Set `ACTIVE_BRANDS` to a comma-separated list of approved slugs from the [directory](./menus.md).
- Confirm the menu before setting `MENU_CONFIRMED=yes`. For cash only, set `CASH_ENABLED=true` and leave the gateway credentials empty. For online orders, configure an activated account, live keys and a live webhook secret.
- Review customer data handling, refunds, support and invoicing. The print view is an order summary. It does not calculate taxes or issue a GST invoice.
- Test the complete handoff with the operator before switching to `ORDER_MODE=live`. Separate staff accounts and restaurant-specific permissions would be needed for independent teams.

[Return to TeastyTummy](../../README.md)
