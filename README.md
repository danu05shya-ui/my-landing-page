# Solstice Trail Co — Responsive Landing Page

A responsive landing page with a fixed navigation menu that:
- switches from transparent to a solid, blurred bar once you scroll past the hero
- shows a "waypoint" marker that glides beneath whichever menu item you hover
- stays fixed and identical across every page (`index.html` and `gear.html`)
- collapses into a mobile menu below 820px

## Files
```
solstice-trail-co/
├── index.html     # home page
├── gear.html      # second page — proves the nav is consistent site-wide
├── styles.css      # all styling, incl. nav states & responsive breakpoints
├── script.js       # scroll detection, hover waypoint, mobile toggle
└── README.md
```

## Run it locally
No build step needed — it's plain HTML/CSS/JS. Just open `index.html` in a
browser, or serve it so relative paths behave the same as production:

```bash
cd solstice-trail-co
python3 -m http.server 8000
# visit http://localhost:8000
```

## Put it on GitHub

```bash
cd solstice-trail-co
git init
git add .
git commit -m "Responsive landing page with interactive fixed nav"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## Deploy free with GitHub Pages
1. On GitHub, open your repo → **Settings** → **Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Pick branch **main**, folder **/ (root)**, then **Save**.
4. Wait ~1 minute, then your site is live at:
   `https://<your-username>.github.io/<repo-name>/`

Every time you `git push` after that, the live site updates automatically.

## How the nav satisfies the brief
- **Fixed position, visible on all pages** — `.nav { position: fixed }` in
  `styles.css`, and the identical `<nav>` markup + `script.js` is included on
  both `index.html` and `gear.html`.
- **Changes on scroll** — `script.js` adds `.is-scrolled` to the nav once
  `window.scrollY > 40`, which triggers the background/blur/shadow transition
  defined in `.nav.is-scrolled`.
- **Changes on hover** — hovering a link fires `placeWaypoint()`, which
  animates the underline marker to that link's position; leaving the menu
  returns it to the current page's active link.

## If your task needs its own content instead
Swap the copy in `index.html`/`gear.html`, adjust the color tokens at the top
of `styles.css` (`--bg`, `--orange`, etc.), and the nav behavior in
`script.js` will keep working unchanged — it reads link positions and scroll
offset generically, nothing is hardcoded to this brand.
