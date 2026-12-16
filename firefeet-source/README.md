# firefeet source

The Python build scripts and static HTML for the Win98-style sch1z0 site, kept here for reference.

- `build.py`, `build_home.py`: build one self-contained HTML file per page.
- `pages.py`: the page table.
- `c1.py`, `c2.py`: the page content.
- `icons.py`, `responsive.py`, `base.css`, `app.js`: the shared parts.
- `landing-v4.html`: a built landing page.

The scripts read `/downloads/firefeet-live.html` and write to `/downloads/site`, and that HTML file is not in this folder. Until it is added and the paths are changed, the scripts won't run as they are.



## Now the live site

`npm run build:site` rebuilds the pages into `site/`, and `npm run build` (what Vercel runs) copies `site/` to `dist/`. The wallpaper JPGs, the dino cursors and the brand files in `site/` are kept by hand. The old React OS is still in `src/`; `npm run build:os` builds it.
