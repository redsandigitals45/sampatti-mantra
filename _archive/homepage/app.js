const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
let timer;
const toast = t => { $('.toast').textContent = t; clearTimeout(timer); timer = setTimeout(() => $('.toast').textContent = '', 3500); };
const press = (all, on) => all.forEach(b => b.setAttribute('aria-pressed', b === on));
// navigation
const menu = $('.menu'), links = $('#links');
const toggle = open => { links.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
menu.onclick = () => toggle(!links.classList.contains('open'));
$$('.drop button').forEach(b => b.onclick = () => b.setAttribute('aria-expanded', b.parentElement.classList.toggle('open')));
const closeDrops = () => $$('.drop.open').forEach(d => { d.classList.remove('open'); d.querySelector('button').setAttribute('aria-expanded', false); });
document.addEventListener('click', e => { if (!e.target.closest('.drop')) closeDrops(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeDrops(); toggle(false); } });
$$('#links a').forEach(a => a.onclick = () => { toggle(false); closeDrops(); });
// details from config.js
for (const el of $$('[data-show]')) { const v = CONFIG[el.dataset.show]; if (v) el.textContent = v; }
if (CONFIG.phone) $('[data-phone]').href = 'tel:' + CONFIG.phone.replace(/\s/g, '');
const wa = t => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent('Hello Sampatti Mantra, ' + t)}`;
$$('[data-wa]').forEach(a => { if (CONFIG.whatsapp) { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; } });
$$('[data-link]').forEach(a => { const u = CONFIG[a.dataset.link];
  a.onclick = e => { if (a.tagName === 'A' && u) return; e.preventDefault(); u ? open(u, '_blank', 'noopener') : toast('Coming soon'); };
  if (u && a.tagName === 'A') a.href = u; });
// home page search and filters
const types = { Residential: ['Apartment', 'Villa / Independent House', 'Residential Plot'], Commercial: ['Office Space', 'Retail / Shop', 'Commercial Plot'] };
const form = $('.search');
if (form) { let kind = 'Residential';
  const setKind = k => { kind = k; form.ptype.innerHTML = '<option value="">Property type</option>' + types[k].map(t => `<option>${t}</option>`).join(''); };
  setKind(kind);
  $$('.tab').forEach((t, _, all) => t.onclick = () => { press(all, t); setKind(t.dataset.kind); });
  form.onsubmit = e => { e.preventDefault(); location.href = 'properties.html?' + new URLSearchParams({ kind, area: form.area.value, ptype: form.ptype.value }); };
  $$('[data-filter]').forEach((b, _, all) => b.onclick = () => { press(all, b); $$('[data-category]').forEach(c => c.hidden = b.dataset.filter !== 'all' && c.dataset.category !== b.dataset.filter); });
}
// properties page filters
const browse = $('#browse');
if (browse) { const q = new URLSearchParams(location.search), all = [...browse.ptype.options].slice(1).map(o => o.value);
  const fill = () => { const keep = browse.ptype.value, l = types[browse.kind.value] || all; browse.ptype.innerHTML = '<option value="">All types</option>' + l.map(t => `<option>${t}</option>`).join(''); browse.ptype.value = l.includes(keep) ? keep : ''; };
  const run = () => { let n = 0; $$('.browse .card').forEach(c => { const ok = (!browse.kind.value || c.dataset.category === browse.kind.value) && (!browse.area.value || c.dataset.area === browse.area.value) && (!browse.ptype.value || c.dataset.type === browse.ptype.value); c.hidden = !ok; n += ok; }); $('#count').textContent = n + (n === 1 ? ' property' : ' properties'); $('#empty').hidden = n > 0; };
  ['kind', 'area', 'ptype'].forEach(k => { const v = q.get(k); if (v && [...browse[k].options].some(o => o.value === v)) browse[k].value = v; if (k === 'kind') fill(); });
  browse.onsubmit = e => e.preventDefault(); browse.oninput = e => { if (e.target.name === 'kind') fill(); run(); }; browse.onreset = () => setTimeout(() => { fill(); run(); }); run();
}
// enquiries
$$('[data-enquiry]').forEach(f => f.onsubmit = e => { e.preventDefault(); const note = f.querySelector('.status'), text = [f.dataset.enquiry, ...[...new FormData(f)].filter(x => x[1]).map(([k, v]) => k + ': ' + v)].join('\n');
  if (CONFIG.whatsapp) { open(wa(text), '_blank', 'noopener'); note.textContent = 'WhatsApp is opening. Press send there to finish.'; }
  else if (CONFIG.email) { location.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent(f.dataset.enquiry) + '&body=' + encodeURIComponent(text); note.textContent = 'Your email app is opening. Press send there to finish.'; }
  else note.textContent = 'Not sent. Enquiries are not connected in this draft.'; });
// video
$$('[data-inline]').forEach(b => b.onclick = () => { if (!CONFIG.videoId) return toast('Coming soon');
  const f = document.createElement('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${CONFIG.videoId}?autoplay=1`; f.title = 'Featured Sampatti Mantra video'; f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true; b.replaceWith(f); f.focus(); });
const dialog = $('dialog'), frame = $('dialog iframe');
$$('[data-video]').forEach(b => b.onclick = () => { if (!CONFIG.videoId) return toast('Coming soon'); frame.src = `https://www.youtube-nocookie.com/embed/${CONFIG.videoId}?autoplay=1`; dialog.showModal(); });
$('dialog button').onclick = () => dialog.close(); dialog.onclick = e => { if (e.target === dialog) dialog.close(); }; dialog.onclose = () => frame.removeAttribute('src');
$('#year').textContent = new Date().getFullYear();
