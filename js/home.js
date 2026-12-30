// Opening logo reveal (about 4.3s, then the splash parts like doors)
const introSplash = $('#intro-splash');
if (introSplash) {
  const skipBtn = introSplash.querySelector('.intro-skip');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let closed = false;
  let closeTimer;

  function closeIntro() {
    if (closed) return;
    closed = true;
    clearTimeout(closeTimer);
    document.documentElement.classList.remove('intro-open');
    introSplash.classList.add('is-hiding');
    setTimeout(() => introSplash.remove(), 1300);
  }

  if (reducedMotion) {
    closeIntro();
  } else {
    document.documentElement.classList.add('intro-open');
    closeTimer = setTimeout(closeIntro, 4300);
    if (skipBtn) skipBtn.onclick = closeIntro;
  }
}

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
  const chosenType = searchForm.ptype.value;
  if (category === 'Land & Plots') {
    const isPlot = chosenType.includes('Plot');
    const target = isPlot ? 'explore-plots.html' : 'explore-land.html';
    const mappedType = chosenType.startsWith('Explore All') ? '' : chosenType;
    location.href = target + '?' + new URLSearchParams({
      type: mappedType,
      area: searchForm.area.value,
    });
    return;
  }
  location.href = 'properties.html?' + new URLSearchParams({
    kind: category,
    area: searchForm.area.value,
    ptype: chosenType,
  });
};

const propCards = $$('#properties .grid [data-category]');
const propsDecks = $('#props-decks');

function createDeck(cardsList, direction) {
  const viewport = document.createElement('div');
  viewport.className = 'deck-viewport';
  viewport.dataset.deck = direction;

  const track = document.createElement('div');
  track.className = 'deck-track';

  // Repeat until each half has at least 3 cards so the -50% loop has zero gap
  const half = [];
  while (half.length < 3) {
    cardsList.forEach(card => half.push(card));
  }

  [false, true].forEach(isDuplicate => {
    half.forEach(sourceCard => {
      const clone = sourceCard.cloneNode(true);
      clone.hidden = false;
      const img = clone.querySelector('img');
      if (img) img.loading = 'eager';
      if (isDuplicate) {
        clone.setAttribute('aria-hidden', 'true');
        clone.querySelectorAll('a, button').forEach(el => { el.tabIndex = -1; });
      }
      track.appendChild(clone);
    });
  });

  viewport.appendChild(track);
  return viewport;
}

function renderPropsDecks(choice) {
  if (!propsDecks || !propCards.length) return;
  const visible = propCards.filter(card => choice === 'all' || card.dataset.category === choice);
  propsDecks.innerHTML = '';
  if (!visible.length) return;

  const splitAt = Math.ceil(visible.length / 2);
  const deck1Cards = visible.slice(0, splitAt);
  const deck2Cards = visible.length > 1 ? visible.slice(splitAt) : visible.slice(0);

  propsDecks.appendChild(createDeck(deck1Cards, 'rtl'));
  propsDecks.appendChild(createDeck(deck2Cards, 'ltr'));
}

renderPropsDecks('all');

$$('[data-filter]').forEach((button, index, buttons) => {
  button.onclick = () => {
    const choice = button.dataset.filter;
    press(buttons, button);
    propCards.forEach(card => { card.hidden = choice !== 'all' && card.dataset.category !== choice; });
    renderPropsDecks(choice);
  };
});

// Interactive Wealth Advisory bento cards (auto-glow sequential every 2 seconds)
const wealthCards = $$('[data-wealth-card]');
if (wealthCards.length) {
  let activeWealthIndex = 0;
  let wealthTimer;

  function setWealthCard(idx) {
    activeWealthIndex = (idx + wealthCards.length) % wealthCards.length;
    wealthCards.forEach((c, i) => {
      const active = i === activeWealthIndex;
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-pressed', String(active));
    });
  }

  function startWealthCycle() {
    clearInterval(wealthTimer);
    wealthTimer = setInterval(() => setWealthCard(activeWealthIndex + 1), 2000);
  }

  wealthCards.forEach((card, i) => {
    card.onclick = () => {
      setWealthCard(i);
      startWealthCycle();
    };
  });

  const wealthGroup = $('.wealth-cards');
  if (wealthGroup) {
    wealthGroup.addEventListener('mouseenter', () => clearInterval(wealthTimer));
    wealthGroup.addEventListener('mouseleave', startWealthCycle);
  }

  setWealthCard(0);
  startWealthCycle();
}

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

// Scroll-driven winding highway + Thar SUV on homepage
const roadLayer = $('.road-layer');
const mainEl = $('#main');
const heroEl = $('.hero');
if (roadLayer && mainEl && heroEl) {
  const svg = roadLayer.querySelector('.road-svg');
  const lanePaths = [...svg.querySelectorAll('.road-lanes path')];
  const measurePath = roadLayer.querySelector('#expressway-path');
  const revPath = roadLayer.querySelector('#expressway-rev');
  const car = roadLayer.querySelector('.thar-car');

  let totalLen = 0;
  let roadTop = 0;
  let roadHeight = 0;
  let targetProgress = 0;
  let currentProgress = 0;
  let direction = 1;
  let lastScrollY = window.scrollY;
  let currentAngle = null;
  let rafId = 0;

  function buildRoad() {
    const width = mainEl.clientWidth;
    roadTop = heroEl.offsetHeight;
    roadHeight = Math.max(400, mainEl.scrollHeight - roadTop);

    roadLayer.style.top = roadTop + 'px';
    roadLayer.style.height = roadHeight + 'px';
    svg.setAttribute('viewBox', `0 0 ${width} ${roadHeight}`);

    const isMobile = width < 640;
    const scale = isMobile ? 0.65 : 1;
    svg.querySelector('.road-shoulder').style.strokeWidth = 148 * scale;
    svg.querySelector('.road-asphalt').style.strokeWidth = 132 * scale;
    svg.querySelector('.road-center').style.strokeWidth = 6 * scale;
    svg.querySelectorAll('.road-label').forEach(el => el.setAttribute('dy', isMobile ? '-14' : '-22'));

    const bends = 5;
    const segH = roadHeight / bends;
    const midX = width * 0.5;
    const swing = isMobile ? width * 0.34 : Math.min(width * 0.38, 480);
    const startX = isMobile ? 22 : 40;
    const endX = width - startX;

    const points = [startX];
    for (let i = 1; i < bends; i++) {
      points.push(i % 2 === 1 ? midX + swing : midX - swing);
    }
    points.push(endX);

    let d = `M ${points[0]} 0`;
    for (let i = 0; i < bends; i++) {
      const y0 = i * segH;
      const y1 = (i + 1) * segH;
      const cy1 = y0 + segH * 0.52;
      const cy2 = y1 - segH * 0.52;
      d += ` C ${points[i]} ${cy1}, ${points[i + 1]} ${cy2}, ${points[i + 1]} ${y1}`;
    }

    let dRev = `M ${points[bends]} ${roadHeight}`;
    for (let i = bends - 1; i >= 0; i--) {
      const y0 = i * segH;
      const y1 = (i + 1) * segH;
      const cy1 = y0 + segH * 0.52;
      const cy2 = y1 - segH * 0.52;
      dRev += ` C ${points[i + 1]} ${cy2}, ${points[i]} ${cy1}, ${points[i]} ${y0}`;
    }

    lanePaths.forEach(p => p.setAttribute('d', d));
    if (revPath) revPath.setAttribute('d', dRev);
    totalLen = measurePath.getTotalLength();
    updateProgress();
    placeCar(currentProgress);
  }

  function placeCar(progress) {
    if (!totalLen) return 0;
    const dist = Math.max(0, Math.min(1, progress)) * totalLen;
    const pt = measurePath.getPointAtLength(dist);
    const ahead = measurePath.getPointAtLength(Math.min(totalLen, dist + 4));
    const behind = measurePath.getPointAtLength(Math.max(0, dist - 4));
    const baseAngle = Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * (180 / Math.PI);
    const targetAngle = direction === 1 ? baseAngle : baseAngle + 180;
    if (currentAngle === null) currentAngle = targetAngle;
    const angleDiff = ((targetAngle - currentAngle + 540) % 360) - 180;
    currentAngle += Math.abs(angleDiff) < 0.25 ? angleDiff : angleDiff * 0.22;
    car.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) translate(-50%, -50%) rotate(${currentAngle.toFixed(2)}deg)`;
    return Math.abs(angleDiff);
  }

  function updateProgress() {
    const y = window.scrollY;
    const scrollDelta = y - lastScrollY;
    if (y <= 10 || scrollDelta > 2) {
      direction = 1;
    } else if (scrollDelta < -2) {
      direction = -1;
    }
    lastScrollY = y;

    const viewProbe = y + window.innerHeight * 0.52;
    const raw = (viewProbe - roadTop) / Math.max(1, roadHeight - 80);
    targetProgress = Math.max(0, Math.min(1, raw));
  }

  function tick() {
    const diff = targetProgress - currentProgress;
    if (Math.abs(diff) > 0.0005) {
      currentProgress += diff * 0.14;
    } else {
      currentProgress = targetProgress;
    }
    const remainingAngle = placeCar(currentProgress);
    if (Math.abs(diff) > 0.0005 || remainingAngle > 0.25) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = 0;
    }
  }

  function onScroll() {
    updateProgress();
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  buildRoad();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', buildRoad);
  window.addEventListener('load', buildRoad);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(buildRoad).observe(mainEl);
}
