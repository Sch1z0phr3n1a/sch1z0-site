#!/usr/bin/env python3
"""Rebuild index.html from the v4 landing page, adding only navigation."""
import re, pathlib, build

V4 = pathlib.Path('/downloads/index-b837f2bd.html')
OUT = pathlib.Path('/downloads/site/out/index.html')

html = V4.read_text(encoding='utf-8')
assert V4.stat().st_size == 74915, V4.stat().st_size

# Turned off on request (16 Dec): leave the row in the table, list it in HIDDEN.
HIDDEN = {'challenges', 'doors'}

PAGES = [
    ('about', 'About', 'about.html'),
    ('challenges', 'Challenges', 'challenges.html'),
    ('doors', 'Doors', 'doors.html'),
    ('members', 'Members', 'members.html'),
    ('community', 'Community', 'community.html'),
    ('hq', 'HQ', 'hq.html'),
    ('resources', 'Resources', 'resources.html'),
    ('join', 'Enter', 'join.html'),
]
PAGES = [p for p in PAGES if p[0] not in HIDDEN]


def icon(key, label, href):
    return ('<a class="icon" href="%s">%s<span class="label">%s</span></a>'
            % (href, build.px(build.ICONS[key]), label))


# --- 1. wrap the single desktop icon in a column and add the rest -----------
start = html.index('<button class="icon" id="icon"')
end = html.index('</button>', start) + len('</button>')
original_icon = html[start:end]
# the club's desktop icon, redrawn at 32x32 with the rest of the set
original_icon = ('<button class="icon" id="icon" type="button" aria-label="sch1z0 \u2014 open the window">'
                 + build.px(build.ICONS['home'])
                 + '<span class="label">sch1z0</span></button>')
col = ('<nav class="iconcol" aria-label="Desktop">\n' + original_icon + '\n'
       + '\n'.join(icon(k, l, h) for k, l, h in PAGES) + '\n</nav>')
html = html[:start] + col + html[end:]

# --- 2. add the pages to the start menu ------------------------------------
sep = '    <div class="sep" role="separator"></div>'
i = html.index(sep)
menu_items = '\n'.join('    <a role="menuitem" href="%s">%s</a>' % (h, l) for k, l, h in PAGES)
html = html[:i] + menu_items + '\n' + html[i:]

# --- 3. styles for the icon column only (nothing else changes) -------------
extra = '''
/* navigation only: the icon column and its links. nothing else is touched. */
.iconcol{position:absolute;top:14px;left:14px;width:82px;display:flex;flex-direction:column;gap:2px;z-index:5}
.iconcol .icon{position:static;left:auto;top:auto;width:82px}
a.icon{text-decoration:none;color:var(--ink)}
/* desktop labels: white on the wallpaper with a hard shadow, navy when picked */
.iconcol .icon .label{background:transparent;box-shadow:none;color:#fff;
  text-shadow:1px 1px 0 #000,-1px 0 0 #000,0 -1px 0 #000,1px 0 0 #000,0 1px 0 #000}
a.icon:hover .label,a.icon:focus-visible .label{background:var(--navy);color:#fff;text-shadow:none}
@media (max-width:627px){.iconcol{display:none}}

/* surface only: the photo sits behind the window, the window is untouched */
html{background:#3b4c1a;overflow-x:hidden}
/* the bar fits its own buttons: no empty silver band under them */
.taskbar{box-sizing:border-box}
/* the photo paints on the canvas: body itself must stay transparent, or its own
   background (the old checkerboard) covers the wallpaper layer */
body{background:transparent;overflow-x:hidden;overscroll-behavior:none}
body{position:relative;min-height:100vh}
body::before{
  content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;
  background:#3b4c1a url("bliss-1280.jpg") no-repeat center 60%;
  background-size:cover;
}
/* one photograph at three widths: the browser takes the file that fits the viewport */
@media (min-width:1281px){body::before{background-image:url("bliss-1920.jpg")}}
@media (min-width:1921px){body::before{background-image:url("bliss-2560.jpg")}}
@media (min-resolution:1.5dppx) and (min-width:628px){body::before{background-image:url("bliss-1920.jpg")}}
@media (min-resolution:1.5dppx) and (min-width:1921px){body::before{background-image:url("bliss-2560.jpg")}}
/* narrow screens get a portrait crop, so the photo is never upscaled to fit a phone */
@media (max-width:627px){
  body::before{background-image:url("bliss-tall.jpg");background-position:center 52%}
}
'''
html = html.replace('<body>', '<body class="page-home">', 1)
html = html.replace('<meta name="viewport" content="width=device-width, initial-scale=1">',
                    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">', 1)
html = html.replace('</style>', extra + build.RESPONSIVE + '</style>', 1)

RECENTRE = """
<script>
/* sch1z0-recentre: the landing page measures the window before the wordmark has
   settled, and it restores a remembered position that may come from a much bigger
   screen. once everything is laid out, centre the window again whenever it is
   tight against the desktop - unless the visitor dragged it on a roomy screen. */
(function () {
  var win = document.getElementById('win'), desk = document.getElementById('desktop');
  if (!win || !desk) return;
  var moved = false;
  win.addEventListener('pointerdown', function () { moved = true; });
  function centre() {
    if (win.classList.contains('is-max') || win.classList.contains('is-min')) return;
    var d = desk.getBoundingClientRect(), r = win.getBoundingClientRect();
    if (!r.width || !d.width) return;
    var tight = d.width < 900 || r.width > d.width * 0.62 || r.height > d.height;
    if (moved && !tight) return;
    win.style.transform = 'none';
    win.style.margin = '0';
    win.style.left = Math.max(8, Math.round((d.width - r.width) / 2)) + 'px';
    win.style.top = Math.max(8, Math.round((d.height - r.height) / 2)) + 'px';
  }
  function later() {
    requestAnimationFrame(function () { requestAnimationFrame(centre); });
    setTimeout(centre, 200);
    setTimeout(centre, 700);
  }
  if (document.readyState === 'complete') later(); else window.addEventListener('load', later);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(centre, 0); });
  window.addEventListener('resize', function () { setTimeout(centre, 60); });
})();
</script>
"""
html = html.replace('</body>', RECENTRE + '</body>', 1)
OUT.write_text(html, encoding='utf-8')
print('index.html', len(html), 'bytes')
print('icons:', html.count('class="icon"'))
print('menu links:', html.count('role="menuitem"'))
