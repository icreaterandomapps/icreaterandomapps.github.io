# ICRA — icreaterandomapps.github.io

The personal homepage of **ICRA** ([github.com/icreaterandomapps](https://github.com/icreaterandomapps)),
built on top of the **Microsoft Corporation homepage exactly as it looked on 26–27 December 2009**.

The entire 2009 chrome is the original one: the archived HTML, the aggregated
2009 stylesheets, Microsoft's own JavaScript (menus, vertical tab module, Bing
search component, jQuery 1.3.2) and all 54 archived assets. Every headline,
link, image and dropdown now points at ICRA's 20 public repositories.

## What's inside

| Path | What it is |
| --- | --- |
| `index.html` | The homepage. Rotating hero (4 creatives), NEWS band, 6-tab project module, GitHub-wired search. |
| `about.html` | Who is ICRA + how this tribute was made + the full repo table. |
| `assets/icra/` | ICRA assets: logo wordmarks, 4 hero creatives (690×325), 20 repo box-art icons, carousel + search script (`icra.js`), `patch.css` (2 rules fixing the offline ad slots). |
| `assets/` | The untouched 2009 archive (CSS, JS, images) recovered from the Wayback Machine / arquivo.pt. |

## Deploy (GitHub Pages)

1. Copy **every file and folder** of this directory into the root of the
   `icreaterandomapps.github.io` repository. Keep `.nojekyll` — it stops
   GitHub Pages from mangling the original 2009 asset paths (they contain `@`).
2. Commit and push.
3. Open <https://icreaterandomapps.github.io> — done.

No build step, no dependencies, works fully offline.

## How the dynamic bits work

- **Hero**: in 2009 this was a Silverlight window pane. Modern visitors get the
  same thing non-Silverlight visitors got: a 690×325 image with an image map.
  `icra.js` rotates four creatives every 6.5 s (pauses on hover) and rewrites
  the three click targets per slide.
- **Search**: typing + Enter searches `user:icreaterandomapps` on GitHub; the
  orange Web button searches Bing.
- **Tabs & menus**: Microsoft's original 2009 scripts, unmodified.

## Credits

- **Microsoft** — original December 2009 homepage design and chrome assets
  (preserved here for nostalgia/preservation).
- [**arquivo.pt**](https://arquivo.pt) and the
  [**Wayback Machine**](https://web.archive.org/web/20091227025300/http://www.microsoft.com/en/us/default.aspx)
  — where the page and its assets were recovered from.
- **ICRA** — the repositories, and the reason it all exists.
