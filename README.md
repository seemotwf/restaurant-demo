# Dar Tikiouine — restaurant landing page

A single-page restaurant site: hero, menu with prices, WhatsApp booking, Google Maps, reviews,
opening hours and footer. Black + orange, built to look good on a phone first.

**This copy is a portfolio concept, not a real restaurant.** Dar Tikiouine, its address, phone,
reviews and 4.8 rating are invented. So that nobody mistakes the demo for a real business or
messages a stranger, the page carries a "Portfolio concept" bar at the top, the reviews and rating
are labelled as sample content, the map is marked illustrative, the contact details carry
placeholder pills, and the booking buttons open a short in-page note instead of a WhatsApp chat.

## Putting it on a real restaurant's site

1. Delete the `<div class="demo-bar">` block in `index.html` (top of `<body>`).
2. Delete the `<div class="demo-note">` block near the bottom of `index.html`.
3. Replace the sample reviews, the rating line and the "sample" note above the reviews with the
   restaurant's own reviews, and remove the placeholder pills.
4. Point every `href="#demo-note" data-demo-note` link at the restaurant's real
   `https://wa.me/<their number>?text=...` link, and delete the `data-demo-note` attribute.
5. Swap the map coordinates in the iframe and the "Get directions" link for the real location,
   and remove the "Illustrative map" label.

## Files

```
index.html          all the content (text, dishes, prices, reviews)
assets/style.css    all the design (colours, fonts, layout, mobile rules)
script.js           small extras: mobile menu, sticky bar, today's opening hours, fade-in
assets/             photos (JPG) and fonts (WOFF2) — everything is stored locally
```

The page works offline. Only two things need the internet: the Google Maps frame and the
WhatsApp link.

## How to edit the menu and the prices

Open `index.html` and search for `MENU — EDIT YOUR DISHES AND PRICES HERE`.
Every dish is one block like this:

```html
<li class="mi">
  <div class="mi__txt">
    <div class="mi__name">Lamb tagine, prunes <span class="tag">Signature</span></div>
    <div class="mi__desc">Shoulder of lamb, prunes, fried almonds, sesame</div>
  </div>
  <div class="mi__price">180 <small>MAD</small></div>
</li>
```

Change the name, the description and the price. Copy a whole `<li>` block to add a dish,
delete one to remove it. The Arabic name is optional: `<span class="mi__ar arabic">طاجين اللحم</span>`.

## Other things you will want to change

| What | Where |
| --- | --- |
| WhatsApp number | every `https://wa.me/212661347712` link (5 places) — replace `212661347712` |
| WhatsApp prefilled message | the `?text=...` part of the same links |
| Phone number | `href="tel:+212528823407"` and the visible number |
| Address | the `Address` block, the footer and the `application/ld+json` block in `<head>` |
| Map location | in the `<iframe src="https://maps.google.com/maps?q=LAT,LNG&z=16&output=embed">` |
| Opening hours | the `<table class="hours">` — each row has `data-day="0-6"` (0 = Sunday) |
| Reviews | the three `<article class="review">` blocks |
| Colours | `:root` at the top of `assets/style.css` (`--orange`, `--ink`, `--cream`) |
| Photos | replace the JPG files in `assets/`, keeping the same file names |

## Publish it

Any static host works — GitHub Pages, Netlify, Vercel, or normal web hosting.
For GitHub Pages: create a repository, upload these files to the `main` branch,
then Settings → Pages → Source: `main` / root.

## Credits

Photography from [Pexels](https://www.pexels.com) (free to use). Fonts: Fraunces, Inter and Amiri
(Google Fonts, open source, stored locally so the page loads without an internet connection).
