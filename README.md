<p align="center">
  <img src="./docs/readme/poster.webp" width="100%" alt="TeastyTummy delivery rider heading into the sunset between a burger and a pizza. Developed by Rishabh Shah.">
</p>

<h1 align="center">TeastyTummy – Online Food Ordering & Delivery Platform</h1>

<p align="center">
  <strong>12 sample menus</strong> &nbsp; · &nbsp; <strong>410 vegetarian items</strong> &nbsp; · &nbsp; <strong>7 demo payment options</strong>
</p>

<p align="center">
  <a href="#quick-start"><img src="./docs/readme/start.svg" height="44" alt="Quick start"></a>
  <a href="#try-an-order"><img src="./docs/readme/order.svg" height="44" alt="Try an order"></a>
  <a href="#features"><img src="./docs/readme/features.svg" height="44" alt="Features"></a>
  <a href="#tech-stack"><img src="./docs/readme/code.svg" height="44" alt="Tech stack"></a>
</p>

<p align="center">
  <a href="#menu-guide">Menu guide</a> &nbsp; · &nbsp;
  <a href="#project-files">Project files</a> &nbsp; · &nbsp;
  <a href="#developer">Meet the developer</a>
</p>

Order three burgers in Bharuch, switch to the kitchen to mark them ready, then take the rider’s view to complete the delivery. **TeastyTummy** lets you follow the same order from four perspectives on a phone or desktop.

## Quick start

**Browser demo** · Open `public/index.html` in a browser or with VS Code Live Server. The demo saves orders in that browser. Use the sample checkout details. No money changes hands and no restaurant receives the order.

**Local server** · For shared staff queues and SQLite storage, use **Node.js 24 or later**. Run these commands from the folder containing `package.json`. The server uses built-in modules, so you can skip `npm install`.

```sh
npm test
npm start
```

Open [localhost:3000](http://localhost:3000). The server starts in test mode with cash checkout. See the [server guide](./docs/readme/server.md) to enable staff access or try Razorpay in test mode.

## Try an order

<p align="center">
  <img src="./docs/readme/order-ticket.png" width="100%" alt="Burger King sample delivery in Bharuch. Three Veg Whoppers at ₹119 each cost ₹357. Add ₹30 delivery and subtract ₹71 with BITE20 for a total of ₹316.">
</p>

1. In the **browser demo**, select **Bharuch** and add three **Veg Whoppers** from Burger King.
2. Open **Cart**, choose **Delivery** and apply `BITE20`. The total is **₹316**. Switch to **Pickup** to see it drop to **₹286**, then switch back to delivery.
3. Select **Continue to checkout**, choose a payment option and press **Place demo order**.
4. In **My orders**, choose **Simulate next step** to advance the order. To run the kitchen and delivery yourself, use the [staff views](#features) instead.
5. Open **View bill → Print / Save PDF** to keep an itemised order summary.

<details>
<summary><strong>Try two more coupon codes</strong></summary>

Use one code per order. The minimum spend applies to the items before the delivery fee.

| Code | Minimum spend | Saving |
| --- | ---: | --- |
| `BITE20` | ₹249 | 20% off, up to ₹100 |
| `FREEDEL` | ₹149 | Waives the ₹30 delivery fee |
| `FEAST75` | ₹399 | ₹75 off |

</details>

## Features

In the browser demo, open **Demo dashboards** in the footer to change roles. Stay in the same browser so each view shows the order you just placed.

| View | What you can do |
| --- | --- |
| **Customer** | Search dishes, filter by budget, save favourite restaurants and build a cart from one restaurant. Rate or reorder a past meal. |
| **Restaurant** | Choose **Start preparing** and **Mark ready**. For pickup orders, choose **Confirm collection** to finish. |
| **Delivery partner** | Find ready orders, confirm pickup at the restaurant and confirm delivery at the door. |
| **Admin** | Review orders, check how many are complete and see their combined value. |

**Checkout** supports previews of UPI, credit or debit cards, net banking, wallets, EMI, Pay Later and cash. In server mode, Razorpay determines the online methods available for each order.

**Tracking** follows staff updates. Pickup orders end at **Collected** and skip the delivery queue. Printable bills show the items, offer, fees and total. The app does not issue GST tax invoices.

## Menu guide

In **Menu**, search for `Paneer Tikka` and set the budget to **Up to ₹200**. Of the six matches, only Domino’s **Paneer Tikka Stuffed Garlic Bread** at **₹169** fits the budget.

<details>
<summary><strong>Explore all 12 sample menus and example prices</strong></summary>

| Restaurant | Try searching for | Demo price |
| --- | --- | ---: |
| Domino’s | Margherita | ₹149 |
| Burger King | Veg Whopper | ₹119 |
| Subway | Paneer Tikka Sub | ₹219 |
| Taco Bell | Crunchy Taco Veg | ₹129 |
| McDonald’s | McAloo Tikki | ₹109 |
| Starbucks | Cappuccino | ₹290 |
| Tea Post | Ginger Tea | ₹30 |
| Pizza Hut | Veggie Supreme | ₹229 |
| KFC | Veg Rice Bowl | ₹189 |
| La Pino’z Pizza | Paneer Makhani | ₹219 |
| Honest | Paneer Tikka | ₹220 |
| Havmor | Choco Brownie Sundae | ₹60 |

</details>

The sample prices and reviews are illustrative. The [restaurant links](./docs/readme/menus.md) open the brands’ own sites. TeastyTummy has no ordering connection to those restaurants.

## Tech stack

| Layer | How it works |
| --- | --- |
| **Interface** | HTML, CSS and vanilla JavaScript handle responsive menus, checkout, dashboards and bill printing. |
| **Browser demo** | Local storage keeps the cart, favourite restaurants and demo orders in the current browser. |
| **Order service** | Node.js and SQLite store guest orders. The server recalculates prices and discounts using the same rules as the cart. |
| **Payments** | The optional Razorpay integration verifies checkout responses, webhook signatures and captured amounts on the server. |
| **Tests** | The Node.js test runner checks pricing, order access, status changes, receipts and payment handling with a mock gateway. |

## Project files

<details>
<summary><strong>Find the right file to edit</strong></summary>

| To change | Open |
| --- | --- |
| Page title, metadata and scripts | `public/index.html` |
| Desktop, mobile and print layouts | `public/css/style.css`, `mobile.css` and `print.css` |
| Brand logos and food images | `public/assets/images/brand/` and `public/assets/food/` |
| Restaurants, dishes and offers | `public/data/brands.js`, `menu.js` and `pricing.js` |
| Navigation, cart state and events | `public/js/core.js` and `app.js` |
| Hero, search and sample reviews | `public/js/explore.js` |
| Checkout, order status, bills and staff views | `public/js/orders.js` |
| Guest sessions, database and API | `server/main.js` |
| Payment verification and webhooks | `server/payments.js` |
| Automated tests | `tests/store.test.js` |
| Poster, buttons and README artwork | `docs/readme/` |

</details>

**Publishing the demo** · Serve the contents of `public/` from your static host’s root. Keep `.env`, server code and storage outside the web root. See the [setup and launch guide](./docs/readme/server.md) for the separate Node.js service.

## Developer

<p align="center">
  <a href="https://github.com/shahrishabh1513-jsk"><img src="./docs/readme/rishabh-shah.png" width="222" alt="Rishabh Shah · View GitHub profile"></a>
</p>

<p align="center"><strong>Designed and developed by Rishabh Shah</strong></p>

<p align="center">
  <a href="https://rishabh-shah-portfolio.netlify.app/"><img src="./docs/readme/portfolio.svg" height="42" alt="Rishabh Shah’s portfolio"></a>
  <a href="https://github.com/shahrishabh1513-jsk"><img src="./docs/readme/github.svg" height="42" alt="GitHub profile"></a>
  <a href="https://www.linkedin.com/in/rishabh-alpeshabhai-shah-91b9072a6/"><img src="./docs/readme/linkedin.svg" height="42" alt="LinkedIn profile"></a>
</p>

<p align="center">
  <sub>© 2026 Rishabh Shah · TeastyTummy &nbsp; · &nbsp; <a href="#quick-start">Back to quick start ↑</a></sub>
</p>
