# Calicut Sky Tech (CST) — Website

Static multi-page website for **Calicut Sky Tech**, Kozhikode's mosquito-proofing experts since 2000.
Aluminium-framed insect screens for windows, doors, ventilators, pergolas and balconies across Kerala.

No build step and no framework: plain HTML, one shared stylesheet and one shared script.
Open `index.html` in a browser, or deploy the folder to any static host (Vercel, Netlify, GitHub Pages, cPanel).

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| About | `about.html` |
| Services (overview) | `services.html` |
| Window Insect Screens | `window-insect-screens.html` |
| Mosquito Net Doors | `mosquito-net-doors.html` |
| Ventilator Screens | `ventilator-screens.html` |
| Pergola Mosquito Nets | `pergola-mosquito-nets.html` |
| Balcony Enclosures | `balcony-enclosures.html` |
| Commercial Projects | `commercial-mosquito-screens.html` |
| Gallery (filter + lightbox) | `gallery.html` |
| Areas served | `areas.html` |
| Kozhikode / Malappuram / Kannur | `mosquito-net-kozhikode.html`, `mosquito-net-malappuram.html`, `mosquito-net-kannur.html` |
| FAQ | `faq.html` |
| Contact (form + map) | `contact.html` |
| Privacy | `privacy.html` |
| Not found | `404.html` |

## Structure

```
*.html         pages
css/style.css  all styles (typography, layout, components)
js/main.js     menu, scroll effects, sliders, gallery, WhatsApp forms
images/        photos
favicon.svg    site icon
vercel.json    clean URLs on Vercel (/about instead of /about.html)
sitemap.txt    list of pages
```

## Forms

All estimate forms build a WhatsApp message to +91 99615 10000 — nothing is stored on a server.

## Replacing photos

Current photos are sample stock images (Unsplash, plus one Wikimedia Commons mosquito photo).
Replace them with CST's own installation photos by overwriting the file with the same name in `images/`.
Gallery photos are `images/g01.jpg` … `images/g16.jpg`; their captions and categories are in `gallery.html`.

## Still to confirm with the client

- Service-area and locality lists
- Product options on each service page (e.g. hinged / sliding / pleated types actually offered)
- Opening hours
- Starting price per sq.ft (pages currently point to WhatsApp for the price guide)
- Real Google reviews and project photos
