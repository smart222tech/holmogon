// Renders the Google Play images from the real game: node scripts/make-store-images.js (needs Playwright).
const { chromium } = require('playwright'), fs = require('node:fs'), path = require('node:path');
const root = path.resolve(__dirname, '..'), out = l => path.join(root, 'fastlane/metadata/android', l, 'images');
const LANGS = ['ru-RU', 'de-DE', 'en-US'];
// m: map, c: vehicle, x: start position, wait: ms before the picture, t: caption per language
const SHOTS = [
  { m: 0, c: 0, x: 1000, air: 1, t: ['Покоряй холмы!', 'Bezwing die Hügel!', 'Conquer the hills!'] },
  { m: 1, c: 2, x: 7900, wait: 700, t: ['День сменяется ночью', 'Der Tag wird zur Nacht', 'Day turns into night'] },
  { garage: 1, m: 2, c: 6, t: ['30 видов транспорта', '30 Fahrzeuge', '30 vehicles'] },
  { m: 6, c: 1, x: 3000, flip: 1, t: ['Крути сальто', 'Schlag Saltos', 'Do flips'] },
  { m: 5, c: 16, x: 3000, wait: 650, t: ['Катайся на динозавре', 'Reite einen Dino', 'Ride a dinosaur'] },
  { m: 0, c: 4, x: 2500, t: ['Плыви по волнам', 'Fahr über die Wellen', 'Sail the waves'] },
  { result: 1, m: 1, c: 0, t: ['Собирай звёзды', 'Sammle Sterne', 'Collect stars'] },
  { m: 4, c: 22, x: 5200, t: ['Лети над Марсом', 'Flieg über den Mars', 'Fly over Mars'] },
];
const save = lang => ({ coins: 2450, best: 1000, lang, langChosen: true, music: 0, mute: 1, engine: 3, speed: 2, tank: 2,
  own2: [...Array(30).keys()], maps: [0, 1, 2, 3, 4, 5, 6], stars: [7, 3, 1, 0, 0, 0, 0], ach: [0, 1, 2, 3, 4, 5, 6, 7, 8] });
async function game(b, lang, w, h, scale) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  p.on('pageerror', e => { throw e; });
  await p.addInitScript(s => { localStorage.holmogon = JSON.stringify(s); }, save(lang));
  await p.goto('file://' + path.join(root, 'holmogon.html'));
  return p;
}
async function stage(p, s) {
  await p.evaluate(s => {
    save.map = s.m; save.car = s.c;
    if (s.garage) { tab = 0; page = 0; menu('', ''); return; }
    start();
    if (s.result) { picks = NEED() + 9; got = 320; time = 31; flipsRun = 2; dist = LEN(); step(); return; }
    // Move the vehicle along the track and let the game run from there.
    const d = s.x - car.a.x;
    for (const q of [car.a, car.b, car.c]) { q.x += d; q.px = q.x - 2.6; const y = ground(s.x) - ground(60) - (s.flip ? 150 : s.air ? 80 : 15); q.y += y; q.py = q.y; }
    nextX = Math.floor(s.x / 400) * 400; spawn();
    if (s.flip) { // Halfway through a backflip, still rotating.
      const cx = car.a.x + 35, cy = car.a.y, turn = (q, w, kx, ky) => { const u = q[kx] - cx, v = q[ky] - cy; return [cx + u * Math.cos(w) - v * Math.sin(w), cy + u * Math.sin(w) + v * Math.cos(w)]; };
      for (const q of [car.a, car.b, car.c]) { const now = turn(q, -2.5, 'x', 'y'), old = turn(q, -2.47, 'x', 'y'); [q.x, q.y] = now; q.px = old[0] - 2.6; q.py = old[1] + 1.5; }
      for (const [u, v] of [[-60, 40], [90, 60]]) burst(cx + u, cy - v, 14);
    }
    keys.gas = s.flip ? 0 : 1;
  }, s);
  await p.waitForTimeout(s.wait || (s.result ? 1300 : s.flip ? 170 : s.air ? 700 : 1500));
}
(async () => {
  const b = await chromium.launch();
  await Promise.all(LANGS.map(async (l, li) => {
    const dir = path.join(out(l), 'phoneScreenshots'); fs.mkdirSync(dir, { recursive: true });
    for (const [i, s] of SHOTS.entries()) {
      const p = await game(b, li, 400, 711, 2.25); await stage(p, s);
      const shot = (await p.screenshot()).toString('base64'); await p.close();
      const q = await b.newPage({ viewport: { width: 1080, height: 1920 } });
      await q.setContent(`<style>*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;background:linear-gradient(#4b2a7b,#b9567c 60%,#ffb36b);font-family:system-ui,sans-serif;text-align:center}
        h1{height:250px;display:flex;align-items:center;justify-content:center;padding:0 40px;color:#fff;font-size:84px;font-weight:900;text-shadow:0 6px 0 #24163a;line-height:1.05}
        img{display:block;margin:0 auto;width:900px;height:1600px;border-radius:56px;border:12px solid #24163a;box-shadow:0 30px 80px #24163a99}</style><h1>${s.t[li]}</h1><img src="data:image/png;base64,${shot}">`);
      await q.evaluate(() => document.querySelector('img').decode());
      await q.screenshot({ path: path.join(dir, `${i + 1}.jpg`), type: 'jpeg', quality: 90 }); await q.close();
    }
    const p = await game(b, li, 1024, 500, 1);
    await p.addStyleTag({ content: '.ped,#top,#menu{display:none!important}#t{position:fixed;left:0;right:0;top:54px;text-align:center;color:#fff;font:900 118px system-ui;text-shadow:0 8px 0 #24163a;-webkit-text-stroke:3px #24163a;paint-order:stroke fill}' });
    await p.evaluate(t => { hud = () => {}; say = () => {}; const e = document.createElement('div'); e.id = 't'; e.textContent = t; document.body.append(e); }, li ? 'Holmogon' : 'Холмогон');
    await stage(p, { m: 0, c: 0, x: 4300 }); await p.screenshot({ path: path.join(out(l), 'featureGraphic.png') }); await p.close();
    const ic = await b.newPage({ viewport: { width: 512, height: 512 } });
    await ic.setContent('<style>*{margin:0}svg{width:512px;height:512px;display:block}</style>' + fs.readFileSync(path.join(root, 'store/icon.svg'), 'utf8'));
    await ic.screenshot({ path: path.join(out(l), 'icon.png') }); await ic.close();
  }));
  await b.close();
})();
