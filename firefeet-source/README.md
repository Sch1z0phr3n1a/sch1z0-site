# firefeet source

The Python build scripts and static HTML for the Win98-style sch1z0 site, kept here for reference.

- `build.py`, `build_home.py`: build one self-contained HTML file per page.
- `pages.py`: the page table.
- `c1.py`, `c2.py`: the page content.
- `icons.py`, `responsive.py`, `base.css`, `app.js`: the shared parts.
- `landing-v4.html`: a built landing page.

The scripts read `/downloads/firefeet-live.html` and write to `/downloads/site`, and that HTML file is not in this folder. Until it is added and the paths are changed, the scripts won't run as they are.

The Vite app does not serve this folder, so the live site is unchanged.
