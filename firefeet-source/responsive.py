"""One set of rules for every screen size and aspect ratio.

Both builders append this block last, after 98.css and after the page's own
styles, so it is the final word on layout. Nothing here changes how the site
looks at a normal desktop size: it only decides what happens when the screen is
narrow, short, touched, or zoomed.
"""

CSS = '''
/* ---------- every screen: one set of rules ---------- */

/* the taskbar clears the home indicator on a phone */
:root{--taskbar:calc(24px + env(safe-area-inset-bottom, 0px))}

/* the desktop is the scroll container. a window taller than the screen starts
   at the top and scrolls, instead of being cut off above and below it */
.desktop{
  display:flex;align-items:flex-start;justify-content:center;
  overflow-x:hidden;overflow-y:auto;
  -webkit-overflow-scrolling:touch;
}
.window{
  position:relative;left:auto;top:auto;transform:none;
  margin:auto;flex:0 0 auto;max-width:100%;
}
.window.is-max{position:fixed;left:0;right:0;top:0;bottom:var(--taskbar);width:auto;max-width:none;margin:0}

/* ---------- short screens: keep the title bar reachable ---------- */
@media (max-height:660px){
  .desktop{padding-top:6px;padding-bottom:8px}
}

/* ---------- narrow screens: the start menu is the way around ---------- */
@media (max-width:759px){
  .icons,.iconcol{display:none}
  .desktop{padding-left:max(8px, env(safe-area-inset-left, 0px));padding-right:max(8px, env(safe-area-inset-right, 0px))}
}
@media (min-width:760px){
  .icons,.iconcol{display:flex}
  .desktop{padding-left:calc(112px + env(safe-area-inset-left, 0px));padding-right:max(16px, env(safe-area-inset-right, 0px))}
}

/* ---------- touch: thumb-sized controls ---------- */
@media (pointer:coarse){
  :root{--taskbar:calc(40px + env(safe-area-inset-bottom, 0px))}
  .taskbar{gap:6px;padding:3px}
  #start{min-width:66px;min-height:32px;font-size:13px;padding:0 10px}
  .taskbar .task{min-height:32px;font-size:13px;max-width:46vw}
  .taskbar .tray{height:32px;font-size:12px;padding:0 6px}
  #menu{bottom:var(--taskbar);left:2px;right:2px;max-width:calc(100vw - 4px);width:max-content;min-width:196px}
  .start-menu .strip{width:24px}
  .start-menu .items{min-width:0;flex:1 1 auto}
  .start-menu .items > a,.start-menu .items > button{min-height:44px;display:flex;align-items:center;font-size:13px;padding:0 10px}
  .start-menu .sep{min-height:2px;margin:4px 0}
  .icon{padding:6px 4px;gap:5px}
  .icon .label{font-size:12px;max-width:88px}
  .title-bar-controls button{min-width:26px;min-height:22px}
  .title-bar::after{height:18px}
}


/* ---------- the home window positions itself with js; do not centre it twice ---------- */
.page-home .window{
  position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  margin:0;max-width:calc(100% - 16px);
}

/* ---------- content that must be allowed to shrink ---------- */
fieldset,.window-body,.window-body>*{min-width:0}
.window-body{overflow-wrap:anywhere}

@media (max-width:759px){
  /* one column, wrapping text, no element wider than the window */
  .grid2,.grid3{grid-template-columns:1fr}
  .hint,.note,.eyebrow,.mono{white-space:normal}
  table td,table th,.kv th{white-space:normal}
  .sunken-panel{overflow-x:auto;-webkit-overflow-scrolling:touch}
  input,select,textarea{max-width:100%}
  .window-body{padding-left:12px;padding-right:12px}
}

/* ---------- short screens: the landing window fits in one screen ----------
   A phone held sideways is 320 to 420px tall. The v4 window is about 394px
   tall at its normal padding, so it used to scroll inside the desktop. Here
   the vertical spacing gives way, in this order: outer margins, then the
   window's own padding, then the wordmark. Type sizes are untouched. */
@media (max-height:460px){
  .page-home .desktop{padding-top:4px;padding-bottom:4px}
  .page-home .window{--pad-t:10px;--pad-b:8px;--pad-x:16px}
  .page-home .mark{margin:6px 0 0}
  .page-home .mark-svg{width:min(86%, 500px) !important;height:auto !important}
  .page-home .rule{margin:8px 0 0}
  .page-home .row{margin-top:8px;gap:6px}
  .page-home .foot{margin-top:8px}
  .page-home .lede{line-height:17px}
  .page-home .note{line-height:14px}
  /* the icon column scrolls inside itself, so the desktop stays still */
  .icons,.iconcol{max-height:calc(100dvh - var(--taskbar) - 24px);overflow-y:auto;overscroll-behavior:contain}
}

/* ---------- the start menu never runs off the top of a short screen ---------- */
.start-menu{max-height:calc(100vh - var(--taskbar) - 8px);overflow-y:auto;-webkit-overflow-scrolling:touch}

/* ---------- phone toolbars: measure the real viewport ---------- */
@supports (height:100dvh){
  .desktop{min-height:calc(100dvh - var(--taskbar))}
}

/* dino cursor */
html,body,*{cursor:url("cursors/dino.png") 1 1,default}
a,a *,button,button *,[role=menuitem],label,summary,.icon,.icon *,.door{cursor:url("cursors/dino-link.png") 1 1,pointer!important}
input,textarea,[contenteditable]{cursor:text!important}
'''
