# Elevate Creative — Landing Page

A professional dark-theme landing page for Elevate Creative, a design agency.
Built with vanilla HTML / CSS / JS — no build step, no framework, no dependencies.

## What's in the box

```
elevate-creative/
├── index.html            ← landing page (all sections inline)
├── css/
│   └── style.css         ← design system, responsive
├── js/
│   └── main.js           ← nav, mobile menu, contact form
└── assets/
    ├── logo.png          ← primary logo (square)
    ├── header-logo.png   ← wide header logo
    └── logo-black.png    ← black variant (for light backgrounds)
```

## Brand palette (extracted from your logos)

- Background: `#04101f` (void) / `#0a192f` (primary) / `#0b1d34` (secondary)
- Accent: `#0099ff` (electric blue) / `#0050db` (deep blue)
- Text: `#edeff3` (primary) / `#a3b1c2` (secondary) / `#6b7a8c` (muted)
- Font: Inter (display + body) + Geist Mono (technical labels)

## Local preview

```bash
cd elevate-creative
python3 -m http.server 8000
# Open http://localhost:8000
```

---

## Deploy to Vercel — 3 ways

### ✅ Way 1: Drag-and-drop (no GitHub, no token, fastest)

1. Create the zip of the folder (or use `elevate-creative.tar.gz`).
2. Go to https://vercel.com/new — sign up free with email.
3. **Drag the unzipped `elevate-creative/` folder into the page**.
4. Vercel auto-detects it's a static site, builds, and gives you a URL like
   `elevate-creative.vercel.app` in ~30 seconds.
5. Done. You can connect a custom domain later in project settings.

### Way 2: GitHub + Vercel auto-deploy (best for ongoing edits)

1. Push the folder to a new GitHub repo (need a Personal Access Token).
2. Sign in to https://vercel.com with the same GitHub account.
3. Click **Add New → Project** → select the repo → **Deploy**.
4. Every `git push` to the repo auto-deploys.

### Way 3: Vercel CLI (for developers)

```bash
npm i -g vercel
cd elevate-creative
vercel        # follow prompts
vercel --prod # production deploy
```

---

## Customizing the content

All content is in `index.html`. To update:

| What to change | Where |
|---|---|
| Brand name, tagline | `index.html` line ~24 (title), hero section |
| Service offerings | `<section class="services">` |
| Case studies | `<section class="work">` |
| Process steps | `<section class="process">` |
| Testimonial quote | `<section class="quote">` |
| Contact email | `js/main.js` line ~67 (`mailto:hello@...`) |
| Brand colors | `css/style.css` `:root` block (top of file) |
| Logo image | replace `assets/logo.png` |

## Contact form behavior

The form uses a `mailto:` link — opens the user's email client pre-filled with
their message. Zero backend needed. To upgrade to a real form backend:

- **Formspree** (free, 50 submissions/month) — change form `action` to `https://formspree.io/f/YOUR_ID`
- **Web3Forms** (free, unlimited) — similar, JS-based
- **Custom API** — change `handleSubmit` in `js/main.js` to a `fetch()` call

## Updating the contact email

Search-and-replace `hello@elevatecreative.design` in `js/main.js` and the
footer of `index.html` with your real email.
