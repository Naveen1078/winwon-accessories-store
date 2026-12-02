# Winwon Accessories Store — Quick Edit Guide

Your website is saved in:
`winwon-accessories-store/`

You can open `index.html` directly in any web browser (Chrome, Edge, Safari, or mobile browser) — no server or installation is required!

## Files Included
- `index.html` — Page layout, hero banner, inquiry form, and footer
- `styles.css` — Colors, typography, responsive grid, cart drawer, and modal styling
- `app.js` — Product catalog, prices, categories, search, shopping cart, and WhatsApp order message generator
- `images/` — Product photos (`bluetooth-audio.jpg`, `cable-earphone.jpg`, `stand-magnifier.jpg`, `wallets-belts.jpg`, `artificial-jewellery.jpg`)

## How to Change Prices or Edit Products
1. Open `app.js` in Notepad, VS Code, or any text editor.
2. Scroll to `const PRODUCTS = [ ... ]`.
3. Update `name`, `price`, `mrp`, `shortDesc`, or `specs` for any product.
4. To add a new product, copy one `{ ... }` block inside `PRODUCTS`, give it a unique `id`, and set its `image` path (e.g., `"images/my-photo.jpg"`).

## How to Change Phone / WhatsApp Number
In `app.js`, line 1:
```js
const STORE_PHONE = "917982239378";
```
And in `index.html`, search for `7982239378` if you ever want to update the displayed number or `tel:` / `wa.me` links.

## How to Put Your Store Online (Free Options)
- **Netlify Drop**: Go to `app.netlify.com/drop` and drag the entire `winwon-accessories-store` folder to publish instantly.
- **GitHub Pages / Vercel**: Upload the folder contents to a repository and deploy as a static site.
