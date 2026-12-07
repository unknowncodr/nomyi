# nomyi.com

The mod portfolio and wikis. Plain HTML and one stylesheet: no build step on GitHub's side.

## Editing

The pages are generated. Change the text or facts in `tools/build_website.py` (in the mod repo), the look
in `website/assets/style.css`, then rebuild from the mod repo's root:

```
python tools/build_website.py
```

To preview, serve the folder (`python -m http.server 8765 --directory website`) and open
http://localhost:8765.

## Screenshots

Each mod has a gallery folder: `website/assets/gallery/tensura/` and `website/assets/gallery/spectacle/`.
Drop images in (.png, .jpg, .webp), rebuild, and they appear on the mod's page and on the home page. They
show in file-name order, so name them `01-…`, `02-…`; the first one is the big picture. For captions, add a
`captions.json` next to them: `{"01-disintegration.png": "Disintegration at dusk"}`. 1920×1080 (16:10 or
16:9) screenshots work best; keep each under about 1 MB (WebP or a JPEG at quality 85).

## Wiki button for Modrinth and CurseForge

`website/assets/badges/wiki.svg` is the button; `wiki.png` is it rendered at 2×. Ready-to-paste snippets
are on https://nomyi.com/badges/.

## Publishing on GitHub Pages

1. Make a new GitHub repository (for example `nomyi.com`) and put the contents of this folder at its root,
   including `CNAME` and `.nojekyll`.
2. In the repository: Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. At your domain registrar, point `nomyi.com` at GitHub Pages:
   - four `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - optionally a `CNAME` record for `www` pointing to `<your-github-username>.github.io`
4. Back in Settings → Pages, enter `nomyi.com` as the custom domain and tick "Enforce HTTPS" once it's offered.
