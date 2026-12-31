# RAZY Discount Calculator

Work out the real final price after a percent-off discount, an extra coupon discount, GST/tax and quantity — with exact savings and the effective discount. Runs entirely in the browser.

## Features

- Percent-off discount plus an optional extra coupon discount (stacked correctly: 50% + 10% = 55% off, not 60%)
- Tax / GST applied after discount, quantity support, per-item and total prices
- Savings amount and effective discount percentage
- Quick preset buttons (10% / 25% / 50% / 70% off)
- Indian (en-IN) ₹ formatting with paise-accurate rounding
- Copyable result, inputs auto-save in the browser (localStorage), responsive layout, no sign-up

## Tech

- Plain HTML, CSS and JavaScript — no build step, no dependencies
- Pure logic in `src/logic.js`, covered by Node tests (including a reverse "price before discount" helper)
- UI wiring in `src/app.js`

## Run locally

```bash
npm start        # serves the folder
# or open index.html in a browser
```

## Test

```bash
npm test         # node --test tests/*.test.js
```

## Project structure

```
index.html      Page markup
styles.css      Styling
src/logic.js    Pure discount logic (browser + Node)
src/app.js      UI wiring
tests/          Node test suite for the logic
```

## Author

Rishi Singh — Full Stack Developer | Product & Brand Designer, building **RAZY** (websites, apps & UI/UX).
Portfolio: https://www.razy.dpdns.org

## Licence

MIT — see [LICENSE](LICENSE).
