# Aarvi Foods website

One-page bilingual website (English / ગુજરાતી) for Aarvi Foods, Navsari.
Plain HTML, CSS and JavaScript, with no build step. It runs on GitHub Pages.

```
index.html        the page
css/style.css     design and colours
js/main.js        contact details, language switch, enquiry form
images/           logo pieces and favicon
```

## 1. Put in your contact details

Open `js/main.js`. At the top, change the `CONFIG` block:

| Field | Example |
|---|---|
| `whatsapp` | `919898752434` (country code 91 + number, digits only) |
| `phoneDisplay` / `phoneLink` | phone 1 (call + WhatsApp) |
| `phone2Display` / `phone2Link` / `whatsapp2` | phone 2 (call + WhatsApp) |
| `email` | `rvfoods24@gmail.com` |
| `instagram` / `instagramHandle` | Instagram page link and handle |
| `mapEmbed` | the `src` link from Google Maps → Share → Embed a map |
| `address` | full unit address |
| `hoursEn` / `hoursGu` | working hours in English / Gujarati |
| `mapLink` | your Google Maps share link ("Get directions" button) |
| `mapQuery` | full address, or the business name as it appears on Google Maps (embedded map) |

To add the founder photo, save it as `images/founder.jpg` and follow the comment in the Founder part of `index.html`.

Every phone, WhatsApp, email, address and map entry on the site updates from this block.

To change the product names, edit the `PRODUCTS` section in `index.html`.

## 2. Upload to GitHub

1. Sign in at github.com and click **New repository**. Name it, e.g. `aarvi-foods`, set it to **Public**, and create it.
2. Click **Add file → Upload files**. Drag in everything inside this folder (`index.html`, `css`, `js`, `images`, `README.md`), then click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, and click **Save**.
4. After about a minute the site is live at `https://YOUR-USERNAME.github.io/aarvi-foods/`.

## 3. Connect your domain (e.g. aarvifoods.com)

**In GitHub:** go to **Settings → Pages → Custom domain**, type `www.yourdomain.com`, and click **Save**. GitHub then creates a `CNAME` file for you.

**At your domain provider** (GoDaddy, Hostinger, BigRock, etc.), open DNS settings and add:

| Type | Name / Host | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | YOUR-USERNAME.github.io |

Delete any old A records for `@` (for example, a "parked" page) first.

DNS can take from a few minutes up to 24 hours. Once the domain shows a green check in **Settings → Pages**, tick **Enforce HTTPS**.

## How the enquiry form works

GitHub Pages cannot send email on its own. When a customer submits the form, it opens
**WhatsApp** (or their **email app**) with the enquiry already written, and the customer presses Send.
You don't need any account or extra service for this.
