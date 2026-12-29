{
/* dimmer */
const hero = document.querySelector('.hero');
$('dim').oninput = e => hero.style.setProperty('--lum', e.target.value / 100);

/* collection: one scene per group, photos melting into each other */
$('chapters').innerHTML = GROUPS.map(g => `<div class="chapter">
  <h3>${g.name}</h3>
  <div class="panels">${g.items.map((p, i) => `<a class="panel${i ? '' : ' on'}" href="gallery.html#${p.id}">
    <img src="${pic(p.photos[0][0], 1000)}" alt="" loading="lazy">
    <span><b>${p.name}</b><em>${p.text}</em></span></a>`).join('')}</div>
</div>`).join('');
document.querySelectorAll('.panels').forEach(row => {
  const open = e => {
    const p = e.target.closest('.panel');
    if (p) row.querySelectorAll('.panel').forEach(x => x.classList.toggle('on', x === p));
  };
  row.addEventListener('pointerover', open);
  row.addEventListener('focusin', open);
});

/* chandelier maker */
const opts = (box, name, values) => $(box).innerHTML = values.map((v, i) =>
  `<label><input type="radio" name="${name}" value="${v}"${i ? '' : ' checked'}><span>${v}</span></label>`).join('');
opts('shapes', 'shape', SHAPES.map(s => s[0]));
opts('finishes', 'finish', ['Polished gold', 'Matte black', 'Chrome', 'Antique brass']);
opts('rooms', 'room', ['Lounge', 'Dining room', 'Stairwell', 'Bedroom', 'Office']);
const picked = () => Object.fromEntries(new FormData($('maker')));
const line = () => { const c = picked(); return `${c.shape} chandelier in ${c.finish.toLowerCase()}, for the ${c.room.toLowerCase()}.`; };
const update = e => {
  if (!e || e.target.name === 'shape') {
    const s = SHAPES.find(s => s[0] === picked().shape);
    swap($('shape-photo'), pic(s[1], 1200), s[0] + ' chandelier');
  }
  $('summary').textContent = line();
};
$('maker').onchange = update;
$('maker').onsubmit = e => { e.preventDefault(); window.open(wa('Hello Onyx Interiors, I would like a custom chandelier: ' + line()), '_blank', 'noopener'); };
update();

/* backlit onyx slab, painted once */
const paint = () => {
  const c = $('onyx'), g = c.getContext('2d'), W = c.width, H = c.height, im = g.createImageData(W, H);
  const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  const noise = (x, y) => {
    const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j;
    u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
    return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v;
  };
  const fbm = (x, y) => noise(x, y) * .5 + noise(x * 2.1, y * 2.1) * .27 + noise(x * 4.3, y * 4.3) * .15 + noise(x * 9, y * 9) * .08;
  const stops = [[104, 52, 18], [176, 104, 42], [222, 156, 74], [238, 190, 112], [248, 219, 160]];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    /* layers of stone: one set of bands, bent by slow noise and roughened by fine noise */
    const a = x / 210, b = y / 210, bend = fbm(a, b + 7), grain = fbm(x / 26, y / 26);
    const d = b * 3 + a * 1.5 + bend * 4.6 + grain * .16;
    const band = noise(d * 1.5, 3) * .55 + noise(d * 5, 9) * .3 + noise(d * 15, 21) * .15;
    const cloud = fbm(a * 2 + 11, b * 2) - .5;
    const k = Math.min(1, Math.max(0, (band - .5) * 1.25 + .6 + cloud * .7)) * 3.99;
    const n = Math.floor(k), f = k - n, o = (y * W + x) * 4, lit = (grain - .5) * 16;
    for (let z = 0; z < 3; z++) im.data[o + z] = stops[n][z] * (1 - f) + stops[n + 1][z] * f + lit;
    im.data[o + 3] = 255;
  }
  g.putImageData(im, 0, 0);
};
const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen.disconnect(); paint(); } }, { rootMargin: '1200px' });
seen.observe($('contact'));
}
