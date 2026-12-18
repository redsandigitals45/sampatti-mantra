// Contact details, WhatsApp Community links and enquiry forms. Values come from config.js
function whatsappLink() {
  return CONFIG.whatsappCommunity || 'contact.html';
}

$$('[data-show]').forEach(element => {
  const key = element.dataset.show;
  const value = CONFIG[key];
  if (value) element.textContent = value;
});

if (CONFIG.email) {
  const mailHref = 'mailto:' + CONFIG.email;
  $$('[data-email]').forEach(link => { link.href = mailHref; });
}

function wireCommunityLinks(root = document) {
  root.querySelectorAll('[data-wa-community]').forEach(link => {
    if (CONFIG.whatsappCommunity) {
      link.href = CONFIG.whatsappCommunity;
      link.target = '_blank';
      link.rel = 'noopener';
      return;
    }
    link.removeAttribute('target');
    link.removeAttribute('rel');
    link.href = '#whatsapp-community';
  });
}

wireCommunityLinks();

document.addEventListener('click', event => {
  const link = event.target.closest('[data-wa-community]');
  if (!link || CONFIG.whatsappCommunity) return;
  event.preventDefault();
  toast('WhatsApp Community link coming soon. Email sampattimantra@gmail.com or submit the enquiry form.');
});

$$('[data-enquiry]').forEach(form => {
  form.onsubmit = event => {
    event.preventDefault();
    const status = form.querySelector('.status');
    const subject = form.dataset.enquiry;
    const answers = [...new FormData(form)].filter(([, value]) => value).map(([name, value]) => name + ': ' + value);
    const text = [subject, ...answers].join('\n');

    if (CONFIG.email) {
      location.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
      status.textContent = 'Your email app is opening. Press send there to finish.';
    } else if (CONFIG.whatsappCommunity) {
      open(CONFIG.whatsappCommunity, '_blank', 'noopener');
      status.textContent = 'WhatsApp Community is opening.';
    } else {
      status.textContent = 'Not sent. Enquiries are not connected in this draft.';
    }
  };
});

// Reveal specific Land / Plot category dropdown on Contact page when Land or Plots is selected
const interestSelect = $('#contact-interest');
const lpWrap = $('#contact-lp-wrap');
const lpSelect = $('#contact-lp-category');
if (interestSelect && lpWrap && lpSelect) {
  const syncLpCategory = () => {
    const show = /land|plot/i.test(interestSelect.value);
    lpWrap.hidden = !show;
    lpSelect.disabled = !show;
    if (!show) lpSelect.value = '';
  };
  interestSelect.addEventListener('change', syncLpCategory);
  syncLpCategory();
}
