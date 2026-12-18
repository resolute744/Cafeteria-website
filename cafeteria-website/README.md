# CampusBite

A responsive campus cafeteria ordering prototype with three distinct block menus, separate food and drink sections, price and preparation-time filters, a cart, checkout, pickup tokens, and order cancellation.

## Run locally

Open `index.html` in a browser, or start a local server from this folder.

```powershell
python -m http.server 8765
```

Visit http://localhost:8765.

## Demo behavior

The student login accepts addresses ending in `.edu` or `.ac.in`. It stores the entered address and orders in the browser on the current device. Payment methods are simulated and no money is charged. Each block has its own sample menu in `menu-data.js`.

Cancel a confirmed order from My orders and confirm the cancellation. The order remains visible as cancelled, and its pickup token is marked invalid in the demo. Switching blocks with items in the cart asks before clearing the cart.

For a college deployment, connect the college identity provider, configure the actual college email domain and block menus, integrate a payment provider, and store paid orders and pickup tokens in a shared backend for cafeteria staff to verify. The current token display is a local demonstration.

## Tests

```powershell
node tests.js
```

Menu cards use inline food and drink illustrations.
