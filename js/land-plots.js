// Dynamic Category & Six-Filter Discovery Engine for Explore Land and Explore Plots
(() => {
  const mode = document.body.dataset.lpMode; // 'land' or 'plot'
  if (!mode) return;

  const isLand = mode === 'land';
  const categories = isLand ? LAND_CATEGORIES : PLOT_CATEGORIES;
  const inventory = getLandPlotInventory().filter(item => item.kind === mode);

  const catGrid = $('#category-cards');
  const catBanner = $('#category-banner');
  const resultsGrid = $('#results-grid');
  const resultsCount = $('#results-count');
  const emptyState = $('#results-empty');
  const filterForm = $('#lp-filter-form');
  const sortSelect = $('#lp-sort');
  const sidebar = $('#lp-sidebar');
  const openDrawerBtn = $('#open-filters');
  const closeDrawerBtn = $('#close-filters');
  const budgetHelper = $('#budget-helper');

  // Populate location dropdowns dynamically from inventory (multi-state, multi-city)
  function populateLocationSelects() {
    const unique = key => [...new Set(inventory.map(item => item[key]).filter(Boolean))].sort();
    const fillSelect = (select, label, values) => {
      if (!select) return;
      select.innerHTML = `<option value="">All ${label}</option>` +
        values.map(v => `<option value="${escapeHTML(v)}">${escapeHTML(v)}</option>`).join('');
    };

    fillSelect(filterForm.state, 'States', unique('state'));
    fillSelect(filterForm.city, 'Cities', unique('city'));
    fillSelect(filterForm.locality, 'Localities', unique('locality'));
    fillSelect(filterForm.areaName, isLand ? 'Areas / Neighbourhoods' : 'Sectors / Areas', unique('areaName'));

    const datalist = $('#location-suggestions');
    if (datalist) {
      const terms = new Set();
      inventory.forEach(item => {
        [item.state, item.city, item.locality, item.areaName].filter(Boolean).forEach(t => terms.add(t));
      });
      datalist.innerHTML = [...terms].sort().map(t => `<option value="${escapeHTML(t)}">`).join('');
    }
  }

  function renderCategoryCards(activeType) {
    if (!catGrid) return;
    catGrid.innerHTML = categories.map(cat => {
      const pressed = activeType === cat.id;
      const count = inventory.filter(item => item.category === cat.id).length;
      return `
        <button class="cat-card${cat.restricted ? ' restricted' : ''}" type="button" data-cat="${escapeHTML(cat.id)}" aria-pressed="${pressed}">
          <span class="cat-tag">${cat.restricted ? 'Restricted / Verification' : `${count} listing${count === 1 ? '' : 's'}`}</span>
          <h3>${escapeHTML(cat.title)}</h3>
          <p>${escapeHTML(cat.summary)}</p>
          <div class="cat-examples"><b>Examples:</b> ${escapeHTML(cat.examples.slice(0, 4).join(', '))}</div>
        </button>
      `;
    }).join('');

    catGrid.querySelectorAll('.cat-card').forEach(btn => {
      btn.onclick = () => {
        const chosen = btn.dataset.cat;
        filterForm.type.value = filterForm.type.value === chosen ? '' : chosen;
        applyAndRender();
      };
    });
  }

  function renderCategoryBanner(activeType) {
    if (!catBanner) return;
    const cat = categories.find(c => c.id === activeType);
    if (!cat) {
      catBanner.hidden = true;
      return;
    }
    const chips = (cat.displays || cat.examples || []).map(item => `<span class="chip">${escapeHTML(item)}</span>`).join('');
    const note = cat.warning
      ? `<p><strong>${escapeHTML(cat.warning)}</strong></p>`
      : '';
    catBanner.className = 'cat-detail-banner' + (cat.warning ? ' warn' : '');
    catBanner.hidden = false;
    catBanner.innerHTML = `
      <h3>${escapeHTML(cat.title)}</h3>
      <p>${escapeHTML(cat.summary)}</p>
      ${note}
      <div class="chip-row">${chips}</div>
    `;
  }

  function buildApprovalBadge(item) {
    const status = item.approvalStatus || '';
    if (item.availability === 'Restricted / Non-Saleable') {
      return '<span class="lp-badge danger">Restricted / Non-Saleable</span>';
    }
    if (status.includes('Unapproved') || status.includes('Unauthorised') || status.includes('Unverified')) {
      return `<span class="lp-badge danger">${escapeHTML(status)}</span>`;
    }
    if (status.includes('Pending') || status.includes('Under Verification')) {
      return `<span class="lp-badge warn">${escapeHTML(status)}</span>`;
    }
    return `<span class="lp-badge ok">${escapeHTML(status)}</span>`;
  }

  function buildVerificationFlags(item) {
    const tags = item.verificationTags || {};
    const out = [];
    if (tags.approvedLayout && tags.approvedLayout.active) {
      out.push(`<span class="lp-badge ok">Approved Layout (${escapeHTML(tags.approvedLayout.authority)})</span>`);
    }
    if (tags.unapprovedPlotting && tags.unapprovedPlotting.active) {
      out.push('<span class="lp-badge danger">Caution: Unapproved / Non-Urban</span>');
    }
    if (tags.ancestralSubdivision && tags.ancestralSubdivision.active) {
      out.push('<span class="lp-badge warn">Ancestral Land Subdivision</span>');
    }
    if (tags.nearPark && tags.nearPark.active) {
      out.push('<span class="lp-badge ok">Adjacent to Approved Park</span>');
    }
    if (tags.residentialAtCommercialRate && tags.residentialAtCommercialRate.active) {
      out.push('<span class="lp-badge warn">Permitted Use: Residential Only</span>');
    }
    return out.join('');
  }

  function renderCards(items) {
    resultsCount.textContent = `${items.length} ${isLand ? 'land' : 'plot'} listing${items.length === 1 ? '' : 's'} found`;
    emptyState.hidden = items.length > 0;

    resultsGrid.innerHTML = items.map(item => {
      const restricted = item.availability === 'Restricted / Non-Saleable';
      const detailUrl = `land-plot-details.html?id=${encodeURIComponent(item.id)}`;
      const waMsg = `I would like to enquire about ${item.title} (${item.locality}, ${item.city}).`;
      const waUrl = CONFIG.whatsapp ? whatsappLink(waMsg) : 'contact.html';

      const extraRow = isLand
        ? `<div><span>Conversion Status</span><strong>${escapeHTML(item.conversionStatus || 'N/A')}</strong></div>`
        : `<div><span>Road &amp; Access</span><strong>${escapeHTML(item.roadAccess || 'N/A')}${item.roadWidthFt ? ` (${item.roadWidthFt} ft)` : ''}</strong></div>`;

      const priceSub = isLand
        ? escapeHTML(item.pricePerUnit || 'On enquiry')
        : escapeHTML([item.pricePerSqYd, item.pricePerSqFt].filter(Boolean).join(' · ') || item.pricePerUnit || 'On enquiry');

      return `
        <article class="lp-card${restricted ? ' is-restricted' : ''}">
          <div class="lp-card-media">
            <img loading="lazy" width="900" height="560" src="${escapeHTML(item.image)}" alt="${escapeHTML(item.title)}">
            <span class="lp-type-pill">${isLand ? 'LAND LISTING' : 'PLOT LISTING'}</span>
            <span class="lp-avail-pill${restricted ? ' warn' : ''}">${escapeHTML(item.availability || 'Available')}</span>
          </div>
          <div class="lp-card-body">
            <h3>${escapeHTML(item.title)}</h3>
            <p class="lp-desc">${escapeHTML(item.shortDesc)}</p>
            <div class="lp-specs">
              <div><span>Type</span><strong>${escapeHTML(item.category)}</strong></div>
              <div><span>Location</span><strong>${escapeHTML([item.locality, item.city, item.state].filter(Boolean).join(', '))}</strong></div>
              <div><span>Area</span><strong>${escapeHTML(item.areaValue)} ${escapeHTML(item.areaUnit)}</strong></div>
              <div><span>Asking Price</span><strong>${escapeHTML(item.priceDisplay || formatINR(item.priceTotal))}</strong></div>
              <div><span>Price Per Unit</span><strong>${priceSub}</strong></div>
              <div><span>Land Use</span><strong>${escapeHTML(item.landUse)}</strong></div>
              ${extraRow}
              <div><span>Authority</span><strong>${escapeHTML(item.authority || 'Verify locally')}</strong></div>
            </div>
            <div class="lp-badges">
              ${buildApprovalBadge(item)}
              ${buildVerificationFlags(item)}
            </div>
            <div class="lp-card-cta">
              <a class="btn dark" href="${detailUrl}">View Details</a>
              ${restricted
                ? '<a class="btn outline" style="color:var(--navy);border-color:var(--navy)" href="' + detailUrl + '">Legal Warning</a>'
                : `<a class="btn wa-btn" href="${waUrl}" target="_blank" rel="noopener">Enquire Now</a>`
              }
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function updateBudgetHint() {
    if (!budgetHelper) return;
    const minB = Number(filterForm.minBudget.value);
    const maxB = Number(filterForm.maxBudget.value);
    const parts = [];
    if (minB > 0) parts.push(`Min: ${formatINR(minB)}`);
    if (maxB > 0) parts.push(`Max: ${formatINR(maxB)}`);
    budgetHelper.textContent = parts.length ? parts.join(' · ') : 'Enter amounts in ₹ (e.g. 5000000 for ₹50 Lakh)';
  }

  function filterAndSort() {
    const type = filterForm.type.value;
    const search = (filterForm.locationSearch.value || '').trim().toLowerCase();
    const state = filterForm.state.value;
    const city = filterForm.city.value;
    const locality = filterForm.locality.value;
    const areaName = filterForm.areaName.value;
    const minArea = Number(filterForm.minArea.value) || 0;
    const maxArea = Number(filterForm.maxArea.value) || 0;
    const sizeUnit = filterForm.sizeUnit.value || 'Square Feet';
    const minBudget = Number(filterForm.minBudget.value) || 0;
    const maxBudget = Number(filterForm.maxBudget.value) || 0;

    const minSqFt = minArea > 0 ? toSqFt(minArea, sizeUnit) : 0;
    const maxSqFt = maxArea > 0 ? toSqFt(maxArea, sizeUnit) : 0;

    let filtered = inventory.filter(item => {
      if (type && item.category !== type) return false;
      if (state && item.state !== state) return false;
      if (city && item.city !== city) return false;
      if (locality && item.locality !== locality) return false;
      if (areaName && item.areaName !== areaName) return false;

      if (search) {
        const hay = [item.state, item.city, item.locality, item.areaName, item.title].join(' ').toLowerCase();
        if (!hay.includes(search)) return false;
      }

      const itemSqFt = toSqFt(item.areaValue, item.areaUnit);
      if (minSqFt > 0 && itemSqFt < minSqFt) return false;
      if (maxSqFt > 0 && itemSqFt > maxSqFt) return false;

      if (minBudget > 0 && (!item.priceTotal || item.priceTotal < minBudget)) return false;
      if (maxBudget > 0 && (!item.priceTotal || item.priceTotal > maxBudget)) return false;

      if (isLand) {
        const conv = filterForm.conversionStatus.value;
        const appr = filterForm.approvalStatus.value;
        if (conv && item.conversionStatus !== conv) return false;
        if (appr && item.approvalStatus !== appr) return false;
      } else {
        const appr = filterForm.approvalStatus.value;
        const access = filterForm.roadAccess.value;
        const minRoad = Number(filterForm.minRoadWidth.value) || 0;
        if (appr && item.approvalStatus !== appr) return false;
        if (access && item.roadAccess !== access) return false;
        if (minRoad > 0 && (Number(item.roadWidthFt) || 0) < minRoad) return false;
      }

      return true;
    });

    const sortBy = sortSelect ? sortSelect.value : 'recent';
    filtered.sort((a, b) => {
      if (sortBy === 'price-asc') return (a.priceTotal || Infinity) - (b.priceTotal || Infinity);
      if (sortBy === 'price-desc') return (b.priceTotal || 0) - (a.priceTotal || 0);
      if (sortBy === 'area-desc') return toSqFt(b.areaValue, b.areaUnit) - toSqFt(a.areaValue, a.areaUnit);
      return String(b.addedAt || '').localeCompare(String(a.addedAt || ''));
    });

    return filtered;
  }

  function applyAndRender() {
    updateBudgetHint();
    const activeType = filterForm.type.value;
    renderCategoryCards(activeType);
    renderCategoryBanner(activeType);
    renderCards(filterAndSort());
  }

  // Apply URL parameters if linked from Hero search or Dropdown
  function hydrateFromQuery() {
    const params = new URLSearchParams(location.search);
    if (params.get('type') && [...filterForm.type.options].some(o => o.value === params.get('type'))) {
      filterForm.type.value = params.get('type');
    }
    if (params.get('area')) filterForm.locationSearch.value = params.get('area');
    if (params.get('city') && [...filterForm.city.options].some(o => o.value === params.get('city'))) {
      filterForm.city.value = params.get('city');
    }
  }

  populateLocationSelects();
  hydrateFromQuery();
  applyAndRender();

  filterForm.onsubmit = event => {
    event.preventDefault();
    applyAndRender();
    if (sidebar) sidebar.classList.remove('open');
  };

  filterForm.oninput = () => applyAndRender();
  filterForm.onreset = () => {
    setTimeout(() => {
      applyAndRender();
      if (sidebar) sidebar.classList.remove('open');
    }, 0);
  };

  if (sortSelect) sortSelect.onchange = applyAndRender;

  const resetEmptyBtn = $('#reset-empty');
  if (resetEmptyBtn) resetEmptyBtn.onclick = () => filterForm.reset();

  if (openDrawerBtn && sidebar) {
    openDrawerBtn.onclick = () => sidebar.classList.add('open');
  }
  if (closeDrawerBtn && sidebar) {
    closeDrawerBtn.onclick = () => sidebar.classList.remove('open');
  }
})();
