/* shared by every page */
const $ = id => document.getElementById(id);
/* phones get smaller photos so pages open quickly on mobile data */
const PHONE = matchMedia('(max-width:600px)').matches;
const pic = (src, w) => /^\d/.test(src)
  ? `https://images.unsplash.com/photo-${src}?auto=format&fit=crop&w=${PHONE ? Math.min(w, 800) : w}&q=${PHONE ? 70 : 78}` : src;
const wa = text => `https://wa.me/${CONTACT.international}?text=${encodeURIComponent(text)}`;
const GROUPS = [...new Set(PRODUCTS.map(p => p.group))].map(name => ({ name, items: PRODUCTS.filter(p => p.group === name) }));
const swap = (img, src, alt) => {
  img.src = src; img.alt = alt;
  img.classList.remove('fade'); void img.offsetWidth; img.classList.add('fade');
};
{
const each = (q, f) => document.querySelectorAll(q).forEach(f);
each('[data-phone]', e => e.textContent = CONTACT.phone);
each('[data-address]', e => e.textContent = CONTACT.address);
each('[data-call]', e => e.href = 'tel:+' + CONTACT.international);
each('[data-wa]', e => e.href = wa(e.dataset.wa));
each('[data-map]', e => e.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(CONTACT.address));
$('year').textContent = new Date().getFullYear();
$('foot-lists').innerHTML = GROUPS.map(g => `<div><h3>${g.name}</h3>${g.items.map(p => `<a href="gallery.html#${p.id}">${p.name}</a>`).join('')}</div>`).join('');

/* phones: call and WhatsApp stay within thumb reach once the first screen is passed */
document.body.insertAdjacentHTML('beforeend', `<div class="reach" inert><a class="btn glass" href="tel:+${CONTACT.international}">Call</a><a class="btn" href="${wa('Hello Onyx Interiors, I would like to discuss a project.')}" target="_blank" rel="noopener">WhatsApp</a></div>`);
const reach = document.querySelector('.reach');
const onScroll = () => { const on = scrollY > innerHeight * .6; reach.classList.toggle('on', on); reach.inert = !on; };
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const setMenu = open => { $('nav').classList.toggle('open', open); $('menu').setAttribute('aria-expanded', open); };
$('menu').onclick = () => setMenu(!$('nav').classList.contains('open'));
$('nav').onclick = e => { if (e.target.closest('a')) setMenu(false); };
}
