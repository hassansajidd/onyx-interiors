{
const all = [];
for (let i = 0; i < Math.max(...PRODUCTS.map(p => p.photos.length)); i++)
  for (const p of PRODUCTS) if (p.photos[i]) all.push({ src: p.photos[i][0], title: p.photos[i][1], p });
let view = [];

$('tabs').innerHTML = [{ id: 'all', name: 'All' }, ...PRODUCTS].map(p => `<button data-id="${p.id}">${p.name}</button>`).join('');

/* rows of three and two, each with its own rhythm of widths */
const WIDTHS = { 1: [[1]], 2: [[7, 5], [5, 7]], 3: [[5, 3, 4], [3, 5, 4], [4, 3, 5]] };
const draw = id => {
  const product = PRODUCTS.find(p => p.id === id);
  view = product ? all.filter(x => x.p === product) : all;
  let html = '', i = 0, r = 0;
  while (i < view.length) {
    const left = view.length - i;
    const n = left <= 3 ? left : left === 4 ? 2 : r % 2 ? 2 : 3;
    const w = WIDTHS[n][(left === 2 ? 1 : r >> 1) % WIDTHS[n].length];
    html += `<div class="line n${n}">` + view.slice(i, i + n).map((x, k) => `<button class="shot" style="flex-grow:${w[k]}" data-i="${i + k}">
      <span class="ph"><img src="${pic(x.src, 1000)}" alt="" loading="lazy"></span><span class="cap"><b>${x.title}</b>${product ? '' : `<i>${x.p.name}</i>`}</span></button>`).join('') + '</div>';
    i += n; r++;
  }
  $('rows').innerHTML = html;
  $('about').textContent = product ? product.text : 'Glass, lighting, surfaces and furniture. Choose a category, or wander through everything.';
  const tabs = $('tabs');
  tabs.querySelectorAll('button').forEach(b => {
    const on = b.dataset.id === (product ? id : 'all');
    b.setAttribute('aria-pressed', on);
    if (on) tabs.scrollTo({ left: b.offsetLeft - tabs.clientWidth / 2 + b.offsetWidth / 2 });
  });
};
const fromHash = () => draw(location.hash.slice(1));
$('tabs').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  history.replaceState(null, '', '#' + b.dataset.id);
  draw(b.dataset.id);
};
addEventListener('hashchange', () => { fromHash(); scrollTo(0, 0); });
fromHash();

/* photo viewer */
let at = 0;
const show = i => {
  at = (i + view.length) % view.length;
  const x = view[at];
  $('v-img').src = pic(x.src, 1400); $('v-img').alt = x.title;
  $('v-title').textContent = x.title; $('v-cat').textContent = x.p.name;
  $('v-ask').href = wa(`Hello Onyx Interiors, I am interested in ${x.p.name}: "${x.title}" from your website gallery.`);
};
$('rows').onclick = e => { const t = e.target.closest('.shot'); if (t) { show(+t.dataset.i); $('viewer').showModal(); } };
$('prev').onclick = () => show(at - 1);
$('next').onclick = () => show(at + 1);
/* swipe between photos */
let from = null;
$('viewer').addEventListener('touchstart', e => { from = e.touches.length === 1 ? e.touches[0] : null; }, { passive: true });
$('viewer').addEventListener('touchend', e => {
  if (!from) return;
  const dx = e.changedTouches[0].clientX - from.clientX, dy = e.changedTouches[0].clientY - from.clientY;
  from = null;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) show(at + (dx < 0 ? 1 : -1));
});
$('close').onclick = () => $('viewer').close();
$('viewer').onclick = e => { if (e.target === $('viewer')) $('viewer').close(); };
$('viewer').onkeydown = e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); };

}
