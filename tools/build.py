#!/usr/bin/env python3
"""Assemble src/* into the single offline index.html.
Authoring aid only: the shipped file has no build step."""
import os, re, subprocess, sys

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def rd(p):
    p = os.path.join(R, p)
    return open(p, encoding='utf-8').read() if os.path.exists(p) else ''


def bi(s):
    return re.sub(r'\{\{(.*?)\|\|(.*?)\}\}', r'<span class="le">\1</span><span class="lz">\2</span>', s, flags=re.S)


def lockup():
    """Inline the shipped lineup artwork as symbols: the page shows the kit's files, never a redraw."""
    out = []
    for name, f in (('lk-full', 'kit/logos/lineup/iscc-lineup-full-dark.svg'), ('lk-icon', 'kit/logos/lineup/iscc-lineup-icon-dark.svg')):
        s = rd(f)
        vb = re.search(r'viewBox="([^"]+)"', s).group(1)
        paths = re.findall(r'<path fill="(#[0-9A-Fa-f]{6})" d="([^"]+)"', s)
        body = ''.join('<path style="fill:var(%s)" d="%s"/>' % ('--lk-w,#EFE9DA' if c.upper() == '#EFE9DA' else '--lk-a,#C9A44C', d) for c, d in paths)
        out.append('<symbol id="%s" viewBox="%s">%s</symbol>' % (name, vb, body))
    # the crosshair alone, for 24px and below: the icon's second path
    s = rd('kit/logos/lineup/iscc-lineup-icon-dark.svg')
    d = re.findall(r'<path fill="#[0-9A-Fa-f]{6}" d="([^"]+)"', s)[-1]
    out.append('<symbol id="lk-x" viewBox="155 37 74 74"><path style="fill:var(--lk-a,#C9A44C)" d="%s"/></symbol>' % d)
    return '\n    '.join(out)


page = bi(rd('src/page.html')).replace('<!--@lockup-->', lockup())
hud = bi(rd('src/hud.html'))
css = '\n'.join(rd(f) for f in ('src/tokens.css', 'src/page.css', 'src/fx.css', 'src/hud.css', 'src/overrides.css'))
js = '\n'.join('<script>\n%s\n</script>' % rd(f) for f in ('src/fx.js', 'src/cup.js', 'src/hud.js', 'src/page.js') if rd(f))
tmp = (page.replace('<!--@hud-->', hud)
           .replace('<!--@css-->', '<style>\n%s\n</style>' % css)
           .replace('<!--@js-->', js))
scan = os.path.join(R, 'tools/.scan.html')
open(scan, 'w', encoding='utf-8').write(tmp)
if '--fonts' in sys.argv or not rd('src/fonts.css'):
    subprocess.check_call([sys.executable, os.path.join(R, 'tools/subset_fonts.py'),
                           '--out', os.path.join(R, 'src/fonts.css'), scan])
out = tmp.replace('<!--@fonts-->', '<style>\n%s\n</style>' % rd('src/fonts.css'))
open(os.path.join(R, 'index.html'), 'w', encoding='utf-8').write(out)
print('index.html', len(out.encode()), 'bytes')
