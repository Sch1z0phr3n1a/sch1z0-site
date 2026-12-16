"""Page table for the sch1z0 site."""
import re, pathlib

SRC = (pathlib.Path(__file__).resolve().parent / 'landing-v4.html').read_text(encoding='utf-8')
MARK = re.search(r'<svg class="mark-svg"[^>]*>(.*?)</svg>', SRC, re.S).group(1)

import c1, c2

DOOR_BUTTONS = '\n'.join(
    f'    <button type="button" class="door" data-door="{i:02d}" aria-label="Door {i:02d}">{i:02d}</button>'
    for i in range(1, 52))

HOME = c1.HOME.replace('{MARK}', MARK)
DOORS = c1.DOORS.replace('{DOOR_BUTTONS}', DOOR_BUTTONS)

PAGES = [
    dict(slug='home', href='index.html', icon='home', label='sch1z0', menu='Home',
         title='sch1z0: a cryptic hunt club', win='sch1z0', status='ready', body=HOME),
    dict(slug='about', href='about.html', icon='about', label='About', menu='About sch1z0',
         title='About | sch1z0', win='About sch1z0', status='about the club', body=c1.ABOUT),
    dict(slug='challenges', href='challenges.html', icon='challenges', label='Challenges', menu='Challenge HQ',
         title='Challenge HQ | sch1z0', win='Challenge HQ', status='two tracks', body=c1.CHALLENGES),
    dict(slug='doors', href='doors.html', icon='doors', label='Doors', menu='The 51 doors',
         title='Doors | sch1z0', win='51 doors', status='51 sealed', body=DOORS),
    dict(slug='members', href='members.html', icon='members', label='Members', menu='Members',
         title='Members | sch1z0', win='Members', status='70+ members', body=c2.MEMBERS),
    dict(slug='community', href='community.html', icon='community', label='Community', menu='Community',
         title='Community | sch1z0', win='Community', status='home base', body=c2.COMMUNITY),
    dict(slug='hq', href='hq.html', icon='hq', label='HQ', menu='sch1z0 HQ',
         title='HQ | sch1z0', win='sch1z0 HQ', status='public access', body=c2.HQ),
    dict(slug='resources', href='resources.html', icon='resources', label='Resources', menu='Resources',
         title='Resources | sch1z0', win='Resources', status='external links', body=c2.RESOURCES),
    dict(slug='join', href='join.html', icon='join', label='Enter', menu='How to get in',
         title='Enter | sch1z0', win='Enter sch1z0', status='members only', body=c2.JOIN),
]

# Pages turned off on request (16 Dec 2025: "remove challenges and doors section for
# now just disable it"). Their bodies above stay intact; put a slug back in VISIBLE
# (i.e. delete it from HIDDEN) and rebuild to restore the page and its links.
HIDDEN = {'challenges', 'doors'}
VISIBLE = [p for p in PAGES if p['slug'] not in HIDDEN]

X_ICON = ('<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" shape-rendering="crispEdges">'
          '<circle cx="16" cy="16" r="15" fill="#c0c0c0" stroke="#000" stroke-width="1"/>'
          '<path d="M10 10h4v4h4v-4h4v4h-4v4h4v4h-4v-4h-4v4h-4v-4h4v-4h-4z" fill="#800000"/></svg>')

NOTFOUND = f'''
<div class="toprow">
  <p class="eyebrow">c:\\sch1z0\\404</p>
  <p class="hint">page not found</p>
</div>
<h2 style="margin-top:10px">This page cannot be found</h2>
<div class="rule" role="presentation"></div>
<div class="grid2" style="margin-top:16px">
  <fieldset>
    <legend>Error</legend>
    <div class="field-row" style="align-items:flex-start">
      {X_ICON}
      <div style="margin-left:12px">
        <p>The page you asked for is not on this machine.</p>
        <p>Check the address, or go back to the desktop.</p>
      </div>
    </div>
    <div class="btnrow">
      <a class="btn98 default" href="index.html">Go to the desktop</a>
    </div>
  </fieldset>
  <fieldset>
    <legend>Where things are</legend>
    <ul class="tree-view">
      <li><a href="index.html">Home</a></li>
      <li><a href="about.html">About the club</a></li>
      <li><a href="members.html">Members</a></li>
      <li><a href="community.html">Community</a></li>
      <li><a href="hq.html">HQ</a></li>
      <li><a href="join.html">Enter</a></li>
    </ul>
  </fieldset>
</div>
'''
