const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const { waNumber, email } = document.body.dataset;
$('.menu').onclick = e => e.target.setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
if (waNumber) $$('[data-wa]').forEach(a => { a.href = `https://wa.me/${waNumber}?text=${encodeURIComponent('Hello, I would like details about ' + a.dataset.wa)}`; a.target = '_blank'; a.rel = 'noopener'; });
const listing = $('.listing');
if (listing) {
  const q = new URLSearchParams(location.search), form = $('.listing form');
  for (const s of form.querySelectorAll('select')) { const v = q.get(s.name); if (v && [...s.options].some(o => o.value === v)) s.value = v; }
  const [lo, hi] = (q.get('budget') || '').split('-').map(Number); let n = 0;
  $$('.listing .card').forEach(c => { const d = c.dataset, p = +d.price;
    const ok = ['type', 'city', 'status'].every(k => !q.get(k) || d[k] === q.get(k)) && (!q.get('budget') || (p > 0 && p >= lo && p <= hi));
    c.hidden = !ok; n += ok; });
  $('#count').textContent = `${n} ${n === 1 ? 'listing' : 'listings'}`; $('#none').hidden = n > 0;
}
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
$$('[data-calc]').forEach(f => { const out = $(`[data-out=${f.dataset.calc}]`);
  const run = () => {
    if (!f.checkValidity()) { out.textContent = 'Enter a value within range in each field.'; return; }
    const [p, r, n] = ['p', 'r', 'n'].map(k => +f.elements[k].value), m = n * 12, i = r / 1200;
    const row = (a, b, c) => out.innerHTML = `<p>${a[0]}</p><b>${inr(a[1])}</b><p>${b[0]}: ${inr(b[1])}</p><p>${c[0]}: ${inr(c[1])}</p>`;
    if (f.dataset.calc === 'emi') { const e = i ? p * i / (1 - (1 + i) ** -m) : p / m; row(['Monthly EMI', e], ['Total interest', e * m - p], ['Total payment', e * m]); }
    else { const v = i ? p * (((1 + i) ** m - 1) / i) * (1 + i) : p * m; row(['Projected value', v], ['Amount invested', p * m], ['Projected gain', v - p * m]); }
  };
  f.oninput = run; f.onsubmit = e => e.preventDefault(); run(); });
$$('[data-enquiry]').forEach(f => f.onsubmit = e => { e.preventDefault();
  const text = [f.dataset.enquiry, ...[...new FormData(f)].filter(x => x[1]).map(([k, v]) => `${k}: ${v}`)].join('\n'), note = f.querySelector('.note');
  if (waNumber) { open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener'); note.textContent = 'WhatsApp is opening. Press send there to finish.'; }
  else if (email) { location.href = `mailto:${email}?subject=${encodeURIComponent(f.dataset.enquiry)}&body=${encodeURIComponent(text)}`; note.textContent = 'Your email app is opening. Press send there to finish.'; }
  else note.textContent = 'Not sent: this preview has no WhatsApp number or email connected yet.'; });
