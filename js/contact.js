// Contact details, WhatsApp links and enquiry forms. Values come from config.js
function whatsappLink(text) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent('Hello Sampatti Mantra, ' + text)}`;
}

function formatWhatsapp(digits) {
  if (!digits) return '';
  if (/^91\d{10}$/.test(digits)) return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  return '+' + digits;
}

$$('[data-show]').forEach(element => {
  const key = element.dataset.show;
  const value = key === 'whatsapp' ? formatWhatsapp(CONFIG.whatsapp) : CONFIG[key];
  if (value) element.textContent = value;
});

if (CONFIG.phone) {
  const telHref = 'tel:' + CONFIG.phone.replace(/\s/g, '');
  $$('[data-phone]').forEach(link => { link.href = telHref; });
}

if (CONFIG.email) {
  const mailHref = 'mailto:' + CONFIG.email;
  $$('[data-email]').forEach(link => { link.href = mailHref; });
}

$$('[data-wa]').forEach(link => {
  if (!CONFIG.whatsapp) return;
  link.href = whatsappLink(link.dataset.wa);
  link.target = '_blank';
  link.rel = 'noopener';
});

$$('[data-enquiry]').forEach(form => {
  form.onsubmit = event => {
    event.preventDefault();
    const status = form.querySelector('.status');
    const subject = form.dataset.enquiry;
    const answers = [...new FormData(form)].filter(([, value]) => value).map(([name, value]) => name + ': ' + value);
    const text = [subject, ...answers].join('\n');

    if (CONFIG.whatsapp) {
      open(whatsappLink(text), '_blank', 'noopener');
      status.textContent = 'WhatsApp is opening. Press send there to finish.';
    } else if (CONFIG.email) {
      location.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
      status.textContent = 'Your email app is opening. Press send there to finish.';
    } else {
      status.textContent = 'Not sent. Enquiries are not connected in this draft.';
    }
  };
});
