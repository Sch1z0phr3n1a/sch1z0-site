#!/usr/bin/env python3
"""Build the sch1z0 site: 98.css pages, one self-contained file each."""
import re, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE
OUT = HERE.parent / 'site'
SRC = (HERE / 'landing-v4.html').read_text(encoding='utf-8')

fonts = '\n'.join(re.findall(r'@font-face\{[^}]*\}', SRC))
css98 = SRC[SRC.find('/*! 98.css'):SRC.find('/*# sourceMappingURL')]
mark = re.search(r'<svg class="mark-svg"[^>]*>(.*?)</svg>', SRC, re.S).group(1)
favicon = re.search(r'<link rel="icon" href="([^"]+)"', SRC).group(1)
base = (ROOT / 'base.css').read_text(encoding='utf-8')
js = (ROOT / 'app.js').read_text(encoding='utf-8')

from icons import ICONS, svg as px
from responsive import CSS as RESPONSIVE


DISCORD = 'https://discord.com/channels/1579076413795864729'
EMAIL = 'keys@sch1z0.org'
INSTA = 'https://www.instagram.com/sch1.z0/'


def icon(key, label, href, current):
    cur = ' aria-current="page"' if current else ''
    return (f'<a class="icon" href="{href}"{cur} aria-label="{label}">{px(ICONS[key])}'
            f'<span class="label">{label}</span></a>')


def shell(slug, title, wintitle, status, body, head_extra=''):
    from pages import VISIBLE
    icons = ''.join(icon(p['icon'], p['label'], p['href'], p['slug'] == slug) for p in VISIBLE)
    items = ''.join(
        f'<a role="menuitem" href="{p["href"]}">{p["menu"]}</a>' for p in VISIBLE if p['slug'] != slug)
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="sch1z0: a student-led cryptic hunt and CTF club. members only.">
<meta name="color-scheme" content="light">
<link rel="icon" href="{favicon}">
<style>
{fonts}
{css98}
{base}
{RESPONSIVE}
</style>
{head_extra}
</head>
<body class="page-{slug}">
<main class="desktop" id="desktop">
<nav class="icons" aria-label="Desktop">{icons}</nav>
<section class="window" id="win" aria-label="{wintitle}">
<div class="title-bar" id="handle" tabindex="0" role="group" aria-label="{wintitle} window. Drag it, or use the arrow keys, to move it.">
<div class="title-bar-text">{wintitle}</div>
<div class="title-bar-controls">
<button type="button" id="btn-min" aria-label="Minimize"></button>
<button type="button" id="btn-max" aria-label="Maximize"></button>
<button type="button" id="btn-close" aria-label="Close"></button>
</div>
</div>
<div class="window-body">
{body}
</div>
<div class="status-bar">
<p class="status-bar-field grow" id="status" aria-live="polite">{status}</p>
<p class="status-bar-field">51 doors</p>
<p class="status-bar-field">members only</p>
</div>
</section>
</main>
<div class="start-menu" id="menu" role="menu" aria-label="Start" hidden>
<div class="strip" aria-hidden="true"><span>sch1z0</span></div>
<div class="items">
{items}
<div class="sep" role="separator"></div>
<a role="menuitem" href="{DISCORD}" target="_blank" rel="noopener">Enter club server</a>
<a role="menuitem" href="{INSTA}" target="_blank" rel="noopener">Instagram</a>
<a role="menuitem" href="mailto:{EMAIL}">Write to the club</a>
</div>
</div>
<div class="window dialog" id="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" hidden>
<div class="title-bar"><div class="title-bar-text" id="dialog-title">sch1z0</div>
<div class="title-bar-controls"><button type="button" data-close aria-label="Close"></button></div></div>
<div class="window-body"><div id="dialog-body"></div>
<div class="btnrow"><button type="button" class="default" data-close>OK</button></div></div>
</div>
<div class="taskbar" role="toolbar" aria-label="Taskbar">
<button type="button" class="start" id="start" aria-haspopup="menu" aria-expanded="false" aria-controls="menu">Start</button>
<button type="button" class="task is-pressed" id="task" aria-pressed="true">{wintitle}</button>
<div class="tray"><span id="clock">--:--</span></div>
</div>
<script>
{js}
</script>
</body>
</html>
'''


def build():
    from pages import VISIBLE, HIDDEN, PAGES, NOTFOUND
    out = OUT
    out.mkdir(exist_ok=True)
    for p in VISIBLE:
        html = shell(p['slug'], p['title'], p['win'], p['status'], p['body'])
        (out / p['href']).write_text(html, encoding='utf-8')
        print(f"{p['href']:18s} {len(html):7d} bytes")
    for p in PAGES:
        if p['slug'] in HIDDEN:
            stale = out / p['href']
            if stale.exists():
                stale.unlink()
                print(f"{p['href']:18s} removed (disabled)")
    extra = {'404.html': shell('404', 'Not found | sch1z0', 'sch1z0', 'page not found', NOTFOUND)}
    for name, html in extra.items():
        (out / name).write_text(html, encoding='utf-8')
        print(f'{name:18s} {len(html):7d} bytes')
    (out / 'robots.txt').write_text('User-agent: *\nAllow: /\n', encoding='utf-8')


if __name__ == '__main__':
    build()
