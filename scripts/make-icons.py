"""Single source of the launcher icon: writes Android vector drawables and store/icon.svg."""
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
RES = ROOT / 'android-wrapper/app/src/main/res'

def c(x, y, r): return f'M{x-r},{y}a{r},{r} 0,1 0,{2*r} 0a{r},{r} 0,1 0,{-2*r} 0z'

HILL = 'M-4,80 C16,86 30,79 46,73 C64,66 78,61 112,66'
BG = [('#4B2A7B', 'M0,0h108v108h-108z'), ('#7A3F7D', 'M0,34h108v74h-108z'), ('#B9567C', 'M0,48h108v60h-108z'),
      ('#E98074', 'M0,60h108v48h-108z'), ('#FFB36B', c(70, 42, 21)), ('#FFE27A', c(70, 42, 16)),
      ('#7A3F7D', 'M-2,74 C14,52 26,54 40,68 C54,54 66,58 110,76 V108 H-2z'),
      ('#1F9E89', HILL + ' V112 H-4z'), ('#3B2350', 'M-4,87 C16,93 30,86 46,80 C64,73 78,68 112,73 V112 H-4z'),
      ('#2A1840', 'M-4,99 C20,103 34,96 52,92 C70,87 84,82 112,86 V112 H-4z')]
CAR = [('#24163A', 'M29,52 L33,43 L47,42 L64,42 L77,46 L80,55 L78,58 L30,58z'),
       ('#FFD23F', 'M32,53 L35,45.5 L47,44.5 L64,44.5 L75,48 L77,55 L32,55z'), ('#FFF3B0', 'M38,47.5h26v2h-26z'),
       ('#E8486B', 'M47,44.5 C47,37 61,37 61,44.5z'), ('#F2B58C', c(55, 32.5, 7)), ('#1F9E89', 'M47.5,32 A7.5,7.5 0 0 1 62.5,32 L66,32 L66,34 L47.5,34z'), ('#24163A', c(58.5, 35, 1.2)),
       ('#FFF6B0', c(75.5, 51.5, 2))]
for wx in (39, 69):
    CAR += [('#140C22', c(wx, 60, 10.5)), ('#3A3348', c(wx, 60, 7)), ('#E6E0F0', c(wx, 60, 4)), ('#24163A', c(wx, 60, 1.4))]
ROT = (-16, 54, 56)
MONO = [('#FFFFFF', 'M32,53 L35,45 L47,44 C47,38 48,37 49,36.5 A7.5,7.5 0 1 1 61,36.5 C62,38 62,40 62,44 L75,47 L78,56 L32,56z')] + \
       [('#FFFFFF', c(w, 60, 9)) for w in (39, 69)]
MONO_HILL = [('#FFFFFF', 'M14,84 C26,85 34,82 46,78 C62,72 76,68 94,71 V76 C76,73 62,77 46,83 C34,87 26,90 14,89z')]

def xml(flat, rotated, size=108):
    path = lambda f, d: f'<path android:fillColor="{f}" android:pathData="{d}"/>\n'
    s = (f'<vector xmlns:android="http://schemas.android.com/apk/res/android"\n    android:width="{size}dp" android:height="{size}dp"\n'
         '    android:viewportWidth="108" android:viewportHeight="108">\n')
    s += ''.join('    ' + path(*p) for p in flat)
    if rotated:
        s += f'    <group android:rotation="{ROT[0]}" android:pivotX="{ROT[1]}" android:pivotY="{ROT[2]}">\n'
        s += ''.join('        ' + path(*p) for p in rotated) + '    </group>\n'
    return s + '</vector>\n'

(RES / 'drawable/ic_launcher_background.xml').write_text(xml(BG, []))
(RES / 'drawable/ic_launcher_foreground.xml').write_text(xml([], CAR))
(RES / 'drawable/ic_launcher_monochrome.xml').write_text(xml(MONO_HILL, MONO))
# Android 6-7 have no adaptive icons and need one flat drawable.
for name in ('ic_launcher', 'ic_launcher_round'):
    (RES / f'mipmap/{name}.xml').write_text(xml(BG, CAR, 48))
    (RES / f'mipmap-anydpi-v26/{name}.xml').write_text('''<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@drawable/ic_launcher_background"/>
    <foreground android:drawable="@drawable/ic_launcher_foreground"/>
    <monochrome android:drawable="@drawable/ic_launcher_monochrome"/>
</adaptive-icon>
''')
svg = lambda ps: ''.join(f'<path fill="{f}" d="{d}"/>' for f, d in ps)
(ROOT / 'store/icon.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="18 18 72 72">{svg(BG)}<g transform="rotate({ROT[0]} {ROT[1]} {ROT[2]})">{svg(CAR)}</g></svg>\n')
