// Homepage search box and property filter
const searchForm = $('.search');
let category = 'Residential';

function setCategory(name) {
  category = name;
  searchForm.ptype.innerHTML = '<option value="">Property type</option>' +
    propertyTypes[name].map(type => `<option>${type}</option>`).join('');
}

setCategory(category);

$$('.tab').forEach((tab, index, tabs) => {
  tab.onclick = () => { press(tabs, tab); setCategory(tab.dataset.kind); };
});

searchForm.onsubmit = event => {
  event.preventDefault();
  location.href = 'properties.html?' + new URLSearchParams({
    kind: category,
    area: searchForm.area.value,
    ptype: searchForm.ptype.value,
  });
};

$$('[data-filter]').forEach((button, index, buttons) => {
  button.onclick = () => {
    const choice = button.dataset.filter;
    press(buttons, button);
    $$('[data-category]').forEach(card => { card.hidden = choice !== 'all' && card.dataset.category !== choice; });
  };
});

// News single-card carousel (5s auto-advance + touch/scroll swipe)
const newsCarousel = $('[data-news-carousel]');
if (newsCarousel) {
  const track = newsCarousel.querySelector('.news-track');
  const slides = [...track.children];
  const dots = [...newsCarousel.querySelectorAll('.news-dots button')];
  const prev = newsCarousel.querySelector('[data-news-prev]');
  const next = newsCarousel.querySelector('[data-news-next]');
  let index = 0;
  let timer;

  function updateDots(active) {
    index = active;
    dots.forEach((dot, i) => dot.setAttribute('aria-selected', String(i === active)));
  }

  function goTo(i) {
    const target = (i + slides.length) % slides.length;
    updateDots(target);
    track.scrollTo({ left: target * track.clientWidth, behavior: 'smooth' });
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(() => goTo(index + 1), 5000);
  }

  function stopAuto() {
    clearInterval(timer);
  }

  prev.onclick = () => { goTo(index - 1); startAuto(); };
  next.onclick = () => { goTo(index + 1); startAuto(); };
  dots.forEach((dot, i) => {
    dot.onclick = () => { goTo(i); startAuto(); };
  });

  let scrollTick;
  track.addEventListener('scroll', () => {
    clearTimeout(scrollTick);
    scrollTick = setTimeout(() => {
      if (!track.clientWidth) return;
      const current = Math.round(track.scrollLeft / track.clientWidth);
      if (current >= 0 && current < slides.length) updateDots(current);
    }, 80);
  }, { passive: true });

  newsCarousel.addEventListener('mouseenter', stopAuto);
  newsCarousel.addEventListener('mouseleave', startAuto);
  track.addEventListener('touchstart', stopAuto, { passive: true });
  track.addEventListener('touchend', startAuto, { passive: true });

  startAuto();
}
