/* shared by every page */
const $ = id => document.getElementById(id);
const pic = (src, w) => /^\d/.test(src)
  ? `https://images.unsplash.com/photo-${src}?auto=format&fit=crop&w=${w}&q=78` : src;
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

const setMenu = open => { $('nav').classList.toggle('open', open); $('menu').setAttribute('aria-expanded', open); };
$('menu').onclick = () => setMenu(!$('nav').classList.contains('open'));
$('nav').onclick = e => { if (e.target.closest('a')) setMenu(false); };
}
