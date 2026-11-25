# icreaterandomapps — portfolio (plain HTML edition)

Two files. No build. No Node. No GitHub Actions. Just HTML.

```
index.html      <- the entire site (styles + scripts inline)
the-vibes.mp4   <- needed by the easter egg. keep it next to index.html
```

## deploy to GitHub Pages (60 seconds)

1. Create a repository — either `icreaterandomapps.github.io` (your user site) or any name like `portfolio`.
2. Upload **both files** to the repo root (same folder, no subfolders). Add → file → drag & drop works.
3. Repo **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, folder: `/ (root)` → Save.
4. Wait ~1 minute. Done.

Everything uses relative paths, so it works at `username.github.io` AND at `username.github.io/repo-name/` with zero configuration.

## run it locally

Just open `index.html` in a browser. Or, if you want it served properly:

```
python -m http.server 8000
```

then open http://localhost:8000

## easter eggs (spoilers)

- type `sudo rm -rf /` in the terminal... and see what you've done
- `↑ ↑ ↓ ↓ ← → ← → B A`
- `cat secret.txt`
- press F at the memorial
- try `reboot`, `neofetch`, `vibe`, `mineoptiport`
