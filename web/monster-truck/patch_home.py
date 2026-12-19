#!/usr/bin/env python3
"""Monster Truck promo for the eastcoastbazaar.ca homepage (Freya, 2026-12-19).

  python3 patch_home.py preview   -> builds /preview-mt/ (and /preview-mt/fr) only; the live pages are not touched
  python3 patch_home.py live      -> backs up the homepages (*.bak-20261219-mt), then updates them

Adds the Monster Truck slideshow above the studio showreel, puts Monster Truck first in the games row
(in place of the Crossover Fighter placeholder) and in the footer list. Images go to /assets/mt-*.webp.
"""
import hashlib, os, re, shutil, sys, urllib.request

ROOT = '/srv/ecb-site/current'
SRC = 'https://raw.githubusercontent.com/chrispnbc-jpg/ecb-launcher/main/web/monster-truck/'
ASSETS = ['mt-slide-1.webp', 'mt-slide-2.webp', 'mt-slide-3.webp', 'mt-slide-4.webp', 'mt-icon.webp']
ROBLOX = 'https://www.roblox.com/games/95100157275698/Monster-Truck-Total-Carnage'

CARD = ('<article class="game">\n'
        '<div class="art"><img alt="Monster Truck Total Carnage" decoding="async" height="432" loading="lazy" '
        'src="/assets/mt-slide-1.webp" style="width:100%;height:100%;object-fit:cover;display:block" width="768"/>'
        '<span class="tag live" style="left:auto;right:12px">Out now · Roblox</span></div>\n'
        '<div class="txt"><h3>Monster Truck Total Carnage</h3><p>Big-air jumps, desert races, car crushing and a full '
        'season pass across a giant canyon. Free to play on Roblox.</p>'
        f'<p><a class="btn p" href="{ROBLOX}" rel="noopener" style="margin-top:6px" target="_blank">Play free on Roblox</a></p></div>\n'
        '</article>\n')

FIGHTER = re.compile(r'<article class="game">\s*<div class="art"><canvas aria-hidden="true" data-art="rumble"></canvas>.*?</article>\s*', re.S)


def get(name):
    with urllib.request.urlopen(SRC + name, timeout=30) as r:
        return r.read()


def patch(html, section):
    if 'id="monster-truck"' in html:
        raise SystemExit('already has the Monster Truck section')
    reel = '<section aria-label="Studio showreel"'
    if reel not in html:
        raise SystemExit('showreel section not found')
    html = html.replace(reel, section.strip() + '\n' + reel, 1)

    html, n = FIGHTER.subn('', html, count=1)
    if n != 1:
        raise SystemExit('Crossover Fighter card not found')
    grid = '<div class="grid-g">\n'
    i = html.find('id="games"')
    j = html.find(grid, i)
    if i < 0 or j < 0:
        raise SystemExit('games grid not found')
    html = html[:j + len(grid)] + CARD + html[j + len(grid):]

    html = html.replace('<div class="eyebrow">Development slate</div>\n<h2>Coming soon</h2>',
                        '<div class="eyebrow">Games</div>\n<h2>Out now and coming soon</h2>', 1)
    html = html.replace('<p>Original titles in development across six genres. Names, platforms and dates are announced at reveal.',
                        '<p>Monster Truck Total Carnage is out now on Roblox. More original titles are in development across six genres; names, platforms and dates are announced at reveal.', 1)
    html = html.replace('<li><a href="#games">Crossover fighter</a></li>', '', 1)
    html = html.replace('<h4>Coming soon</h4><ul>',
                        f'<h4>Games</h4><ul><li><a href="{ROBLOX}" rel="noopener" target="_blank">Monster Truck Total Carnage</a></li>', 1)
    return html


def homepages():
    found = []
    for p in ['index.html', 'fr.html', 'fr/index.html']:
        f = os.path.join(ROOT, p)
        if os.path.isfile(f):
            found.append(p)
    return found


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else 'preview'
    for a in ASSETS:
        data = get(a)
        if len(data) < 5000:
            raise SystemExit('asset too small: ' + a)
        with open(os.path.join(ROOT, 'assets', a), 'wb') as f:
            f.write(data)
    section = get('section.html').decode('utf-8')
    pages = homepages()
    if 'index.html' not in pages:
        raise SystemExit('homepage not found in ' + ROOT)
    for p in pages:
        src = os.path.join(ROOT, p)
        html = open(src, encoding='utf-8').read()
        out = patch(html, section)
        if mode == 'live':
            shutil.copy2(src, src + '.bak-20261219-mt')
            dst = src
        else:
            out = out.replace('<head>', '<head>\n<meta content="noindex" name="robots"/>', 1)
            dst = os.path.join(ROOT, 'preview-mt', 'fr' if p != 'index.html' else '', 'index.html')
            os.makedirs(os.path.dirname(dst), exist_ok=True)
        with open(dst, 'w', encoding='utf-8') as f:
            f.write(out)
        print(mode.upper(), p, '->', dst, hashlib.md5(out.encode()).hexdigest()[:10])
    print('MT-PROMO-OK')


if __name__ == '__main__':
    main()
