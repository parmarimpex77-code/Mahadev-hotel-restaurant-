# MAHADEV HOTEL & RESTAURANT digital menu

This lightweight static site is published with GitHub Pages. Its permanent menu address is:

<https://parmarimpex77-code.github.io/Mahadev-hotel-restaurant-/>

The print-ready QR image in `assets/menu-qr.svg` points to that address, not to a PDF or a versioned menu file. Keep the address and QR image unchanged when updating menu items; the QR will continue to open the latest published menu.

## Updating the menu

Edit `menu-data.js`. Each category contains `[English name, price in rupees]` pairs. Preserve the printed menu's names and prices, then push the change to `main`; the Pages workflow republishes the site. The menu items and prices are rendered from this file.

The current menu was transcribed from the five supplied PDF pages. Two rice dishes printed on the Starter page (Veg. Fry Rice and Schezwan Rice) are listed in the Rice category for easier browsing. All prices are whole rupees as printed.

## Local preview

Serve this directory with any static web server, for example:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.
