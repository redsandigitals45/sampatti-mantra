// Admin CMS for Land & Plot Inventory Management (persisted in localStorage + JSON export)
(() => {
  const cmsForm = $('#cms-form');
  if (!cmsForm) return;

  const tabLand = $('#tab-land');
  const tabPlot = $('#tab-plot');
  const customBox = $('#cms-custom-fields');
  const listEl = $('#cms-inventory-list');
  const statusEl = $('#cms-status');
  const exportBtn = $('#cms-export');
  const resetBtn = $('#cms-reset');
  const cancelEditBtn = $('#cms-cancel-edit');

  let activeKind = 'land';
  let editingId = null;

  function renderCategoryOptions() {
    const cats = activeKind === 'land' ? LAND_CATEGORIES : PLOT_CATEGORIES;
    cmsForm.category.innerHTML = cats.map(c => `<option value="${escapeHTML(c.id)}">${escapeHTML(c.title)}</option>`).join('');

    const apprList = activeKind === 'land' ? LAND_APPROVAL_OPTIONS : PLOT_APPROVAL_OPTIONS;
    cmsForm.approvalStatus.innerHTML = apprList.map(a => `<option>${escapeHTML(a)}</option>`).join('');

    const unitList = activeKind === 'land'
      ? ['Square Feet', 'Square Yards', 'Square Metres', 'Acres', 'Hectares', 'Bigha']
      : ['Square Feet', 'Square Yards', 'Square Metres', 'Bigha'];
    cmsForm.areaUnit.innerHTML = unitList.map(u => `<option>${escapeHTML(u)}</option>`).join('');
  }

  function renderCategorySpecificFields(existing) {
    const cat = cmsForm.category.value;
    const specs = (existing && existing.specs) || {};
    const tags = (existing && existing.verificationTags) || {};

    if (activeKind === 'plot') {
      customBox.innerHTML = `
        <h3>Plot-Specific &amp; Verification Fields (${escapeHTML(cat)})</h3>
        <label>Dimensions<input name="spec_dimensions" value="${escapeHTML(existing?.dimensions || '')}" placeholder="e.g. 45 ft × 50 ft"></label>
        <label>Road Width (ft)<input name="spec_roadWidthFt" type="number" min="0" value="${escapeHTML(existing?.roadWidthFt || '')}" placeholder="e.g. 30"></label>
        <label>Road Connectivity<select name="spec_roadAccess">${PLOT_ACCESS_OPTIONS.map(o => `<option${existing?.roadAccess === o ? ' selected' : ''}>${escapeHTML(o)}</option>`).join('')}</select></label>
        <label>Price Per Sq. Yard<input name="spec_pricePerSqYd" value="${escapeHTML(existing?.pricePerSqYd || '')}" placeholder="e.g. ₹60,000 / Sq. Yard"></label>
        <label>Price Per Sq. Foot<input name="spec_pricePerSqFt" value="${escapeHTML(existing?.pricePerSqFt || '')}" placeholder="e.g. ₹6,667 / Sq. Foot"></label>
        <label>Approval Reference No.<input name="tag_ref" value="${escapeHTML(tags.approvedLayout?.referenceNo || '')}" placeholder="e.g. MDDA/LP/2025/102"></label>
        <label>Approval Date<input name="tag_date" type="date" value="${escapeHTML(tags.approvedLayout?.approvalDate || '')}"></label>
        <label>Special Verification Tag<select name="tag_special">
          <option value="">None</option>
          <option value="approvedLayout"${tags.approvedLayout?.active ? ' selected' : ''}>Approved Layout</option>
          <option value="unapprovedPlotting"${tags.unapprovedPlotting?.active ? ' selected' : ''}>Unapproved / Illegal Plotting Warning</option>
          <option value="ancestralSubdivision"${tags.ancestralSubdivision?.active ? ' selected' : ''}>Ancestral Land Subdivision</option>
          <option value="nearPark"${tags.nearPark?.active ? ' selected' : ''}>Plot Adjacent to Approved Park</option>
          <option value="residentialAtCommercialRate"${tags.residentialAtCommercialRate?.active ? ' selected' : ''}>Residential Plot Sold at Commercial Rates Warning</option>
        </select></label>
        <label class="wide">Verification / Tag Note<input name="tag_note" value="${escapeHTML(tags.residentialAtCommercialRate?.note || tags.unapprovedPlotting?.note || tags.nearPark?.note || '')}" placeholder="Note shown on property detail page"></label>
      `;
      return;
    }

    const landFieldSets = {
      'Agricultural Land': `
        <label>Conversion Status<select name="spec_conversion">${LAND_CONVERSION_OPTIONS.map(o => `<option${existing?.conversionStatus === o ? ' selected' : ''}>${escapeHTML(o)}</option>`).join('')}</select></label>
        <label>Irrigation Availability<input name="spec_irrigation" value="${escapeHTML(specs.irrigation || '')}" placeholder="e.g. Canal & borewell"></label>
        <label>Water Resources<input name="spec_waterResources" value="${escapeHTML(specs.waterResources || '')}" placeholder="e.g. Tube well / river"></label>
        <label>Existing Agricultural Use<input name="spec_existingUse" value="${escapeHTML(specs.existingUse || '')}" placeholder="e.g. Orchard / farming"></label>
        <label class="wide">Road Accessibility<input name="spec_roadAccess" value="${escapeHTML(specs.roadAccess || '')}" placeholder="e.g. 20 ft paved road"></label>
      `,
      'Residential Land': `
        <label>Conversion Status<select name="spec_conversion">${LAND_CONVERSION_OPTIONS.map(o => `<option${existing?.conversionStatus === o ? ' selected' : ''}>${escapeHTML(o)}</option>`).join('')}</select></label>
        <label>Permitted Residential Use<input name="spec_permittedUse" value="${escapeHTML(specs.permittedUse || '')}" placeholder="e.g. Housing / apartments"></label>
        <label>Road Width<input name="spec_roadWidth" value="${escapeHTML(specs.roadWidth || '')}" placeholder="e.g. 40 ft"></label>
        <label>Applicable FAR<input name="spec_applicableFar" value="${escapeHTML(specs.applicableFar || '')}" placeholder="e.g. As per authority bye-laws"></label>
        <label class="wide">Development Potential &amp; Regulations<input name="spec_regulations" value="${escapeHTML(specs.regulations || '')}" placeholder="Setbacks, height limits"></label>
      `,
      'Commercial Land': `
        <label>Conversion Status<select name="spec_conversion">${LAND_CONVERSION_OPTIONS.map(o => `<option${existing?.conversionStatus === o ? ' selected' : ''}>${escapeHTML(o)}</option>`).join('')}</select></label>
        <label>Approved Commercial Use<input name="spec_approvedUse" value="${escapeHTML(specs.approvedUse || '')}" placeholder="e.g. Retail / Hotel / Office"></label>
        <label>Road Frontage<input name="spec_roadFrontage" value="${escapeHTML(specs.roadFrontage || '')}" placeholder="e.g. 100 ft"></label>
        <label>Road Width &amp; Access<input name="spec_roadWidth" value="${escapeHTML(specs.roadWidth || '')}" placeholder="e.g. 45 m sector road"></label>
        <label class="wide">Permitted Construction &amp; Potential<input name="spec_permittedConstruction" value="${escapeHTML(specs.permittedConstruction || '')}"></label>
      `,
      'Industrial Land': `
        <label>Conversion Status<select name="spec_conversion">${LAND_CONVERSION_OPTIONS.map(o => `<option${existing?.conversionStatus === o ? ' selected' : ''}>${escapeHTML(o)}</option>`).join('')}</select></label>
        <label>Industrial Zoning<input name="spec_industrialZoning" value="${escapeHTML(specs.industrialZoning || '')}" placeholder="e.g. Non-polluting manufacturing"></label>
        <label>Electricity Availability<input name="spec_electricity" value="${escapeHTML(specs.electricity || '')}" placeholder="e.g. 33 kV feeder"></label>
        <label>Water Availability<input name="spec_waterAvailability" value="${escapeHTML(specs.waterAvailability || '')}" placeholder="e.g. Industrial water supply"></label>
        <label class="wide">Transport Connectivity &amp; Environmental Permissions<input name="spec_environmentalPermissions" value="${escapeHTML(specs.environmentalPermissions || '')}"></label>
      `,
      'Institutional Land': `
        <label>Conversion Status<select name="spec_conversion">${LAND_CONVERSION_OPTIONS.map(o => `<option${existing?.conversionStatus === o ? ' selected' : ''}>${escapeHTML(o)}</option>`).join('')}</select></label>
        <label>Approved Institutional Use<input name="spec_approvedUse" value="${escapeHTML(specs.approvedUse || '')}" placeholder="e.g. School / Hospital"></label>
        <label>Accessibility<input name="spec_accessibility" value="${escapeHTML(specs.accessibility || '')}" placeholder="e.g. 60 ft road"></label>
        <label>Development Restrictions<input name="spec_restrictions" value="${escapeHTML(specs.restrictions || '')}"></label>
      `,
    };

    customBox.innerHTML = `<h3>Category-Specific Fields (${escapeHTML(cat)})</h3>` + (landFieldSets[cat] || `
      <label>Conversion Status<select name="spec_conversion">${LAND_CONVERSION_OPTIONS.map(o => `<option${existing?.conversionStatus === o ? ' selected' : ''}>${escapeHTML(o)}</option>`).join('')}</select></label>
      <label>Zoning / Statutory Classification<input name="spec_zoning" value="${escapeHTML(specs.zoning || '')}" placeholder="e.g. Protected / Green Zone"></label>
      <label class="wide">Legal Restrictions &amp; Verification Warning<input name="spec_restrictions" value="${escapeHTML(specs.restrictions || specs.transferRestrictions || '')}" placeholder="Clearly specify restrictions"></label>
    `);
  }

  function renderInventoryList() {
    const items = getLandPlotInventory();
    listEl.innerHTML = items.map(item => `
      <div class="cms-item">
        <div>
          <h4>${escapeHTML(item.title)}</h4>
          <p>${item.kind.toUpperCase()} · ${escapeHTML(item.category)} · ${escapeHTML(item.city)}, ${escapeHTML(item.state)} · <b>${escapeHTML(item.availability)}</b></p>
        </div>
        <div class="cms-item-actions">
          <button class="btn outline" style="color:var(--navy);border-color:var(--navy)" type="button" data-toggle="${escapeHTML(item.id)}">Toggle Status</button>
          <button class="btn dark" type="button" data-edit="${escapeHTML(item.id)}">Edit</button>
          <button class="btn outline" style="color:#991b1b;border-color:#991b1b" type="button" data-del="${escapeHTML(item.id)}">Delete</button>
        </div>
      </div>
    `).join('');

    listEl.querySelectorAll('[data-toggle]').forEach(btn => {
      btn.onclick = () => {
        const itemsNow = getLandPlotInventory();
        const target = itemsNow.find(i => i.id === btn.dataset.toggle);
        if (!target) return;
        const cycle = ['Available', 'Under Offer', 'Sold', 'Restricted / Non-Saleable'];
        const nextIdx = (cycle.indexOf(target.availability) + 1) % cycle.length;
        target.availability = cycle[nextIdx];
        saveLandPlotInventory(itemsNow);
        renderInventoryList();
      };
    });

    listEl.querySelectorAll('[data-edit]').forEach(btn => {
      btn.onclick = () => {
        const target = getLandPlotInventory().find(i => i.id === btn.dataset.edit);
        if (!target) return;
        editingId = target.id;
        switchKind(target.kind, target);
        cmsForm.title.value = target.title;
        cmsForm.category.value = target.category;
        renderCategorySpecificFields(target);
        cmsForm.state.value = target.state;
        cmsForm.city.value = target.city;
        cmsForm.locality.value = target.locality;
        cmsForm.areaName.value = target.areaName;
        cmsForm.areaValue.value = target.areaValue;
        cmsForm.areaUnit.value = target.areaUnit;
        cmsForm.priceTotal.value = target.priceTotal || '';
        cmsForm.pricePerUnit.value = target.pricePerUnit || '';
        cmsForm.landUse.value = target.landUse;
        cmsForm.approvalStatus.value = target.approvalStatus;
        cmsForm.authority.value = target.authority || '';
        cmsForm.availability.value = target.availability || 'Available';
        cmsForm.image.value = target.image || '';
        cmsForm.videoUrl.value = target.videoUrl || '';
        cmsForm.documents.value = (target.documents || []).join(', ');
        cmsForm.shortDesc.value = target.shortDesc || '';
        cancelEditBtn.hidden = false;
        statusEl.textContent = `Editing: ${target.title}`;
        cmsForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    });

    listEl.querySelectorAll('[data-del]').forEach(btn => {
      btn.onclick = () => {
        const remaining = getLandPlotInventory().filter(i => i.id !== btn.dataset.del);
        saveLandPlotInventory(remaining);
        renderInventoryList();
        statusEl.textContent = 'Listing deleted from local browser storage.';
      };
    });
  }

  function switchKind(kind, existing) {
    activeKind = kind;
    tabLand.setAttribute('aria-pressed', String(kind === 'land'));
    tabPlot.setAttribute('aria-pressed', String(kind === 'plot'));
    tabLand.className = kind === 'land' ? 'btn dark' : 'btn outline';
    tabPlot.className = kind === 'plot' ? 'btn dark' : 'btn outline';
    if (kind !== 'land') tabLand.style.cssText = 'color:var(--navy);border-color:var(--navy)';
    else tabLand.style.cssText = '';
    if (kind !== 'plot') tabPlot.style.cssText = 'color:var(--navy);border-color:var(--navy)';
    else tabPlot.style.cssText = '';
    renderCategoryOptions();
    renderCategorySpecificFields(existing);
  }

  tabLand.onclick = () => { editingId = null; cancelEditBtn.hidden = true; cmsForm.reset(); switchKind('land'); };
  tabPlot.onclick = () => { editingId = null; cancelEditBtn.hidden = true; cmsForm.reset(); switchKind('plot'); };
  cmsForm.category.onchange = () => renderCategorySpecificFields();

  cancelEditBtn.onclick = () => {
    editingId = null;
    cancelEditBtn.hidden = true;
    cmsForm.reset();
    switchKind(activeKind);
    statusEl.textContent = '';
  };

  cmsForm.onsubmit = event => {
    event.preventDefault();
    const fd = new FormData(cmsForm);
    const items = getLandPlotInventory();
    const priceTotal = Number(fd.get('priceTotal')) || 0;

    const specs = {};
    for (const [k, v] of fd.entries()) {
      if (k.startsWith('spec_') && v) specs[k.slice(5)] = v;
    }

    const item = {
      id: editingId || `${activeKind}-${Date.now()}`,
      kind: activeKind,
      title: fd.get('title'),
      category: fd.get('category'),
      state: fd.get('state'),
      city: fd.get('city'),
      locality: fd.get('locality'),
      areaName: fd.get('areaName'),
      areaValue: Number(fd.get('areaValue')) || 0,
      areaUnit: fd.get('areaUnit'),
      priceTotal,
      priceDisplay: formatINR(priceTotal),
      pricePerUnit: fd.get('pricePerUnit') || '',
      landUse: fd.get('landUse'),
      conversionStatus: fd.get('spec_conversion') || 'Conversion Status Unverified',
      approvalStatus: fd.get('approvalStatus'),
      authority: fd.get('authority') || '',
      availability: fd.get('availability') || 'Available',
      addedAt: new Date().toISOString().slice(0, 10),
      image: fd.get('image') || 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&h=675&q=80',
      videoUrl: fd.get('videoUrl') || '',
      shortDesc: fd.get('shortDesc') || '',
      documents: String(fd.get('documents') || '').split(',').map(s => s.trim()).filter(Boolean),
      specs,
    };

    if (activeKind === 'plot') {
      item.dimensions = fd.get('spec_dimensions') || '';
      item.roadWidthFt = Number(fd.get('spec_roadWidthFt')) || 0;
      item.roadAccess = fd.get('spec_roadAccess') || 'Access Unverified';
      item.pricePerSqYd = fd.get('spec_pricePerSqYd') || '';
      item.pricePerSqFt = fd.get('spec_pricePerSqFt') || '';
      const special = fd.get('tag_special');
      const note = fd.get('tag_note') || '';
      item.verificationTags = {};
      if (special === 'approvedLayout') {
        item.verificationTags.approvedLayout = {
          active: true,
          authority: item.authority || 'Competent Authority',
          referenceNo: fd.get('tag_ref') || 'On record',
          approvalDate: fd.get('tag_date') || '',
        };
      } else if (special) {
        item.verificationTags[special] = { active: true, note: note || 'Verify statutory classification before proceeding.' };
      }
    }

    const idx = items.findIndex(i => i.id === item.id);
    if (idx >= 0) items[idx] = item;
    else items.unshift(item);

    saveLandPlotInventory(items);
    editingId = null;
    cancelEditBtn.hidden = true;
    cmsForm.reset();
    switchKind(activeKind);
    renderInventoryList();
    statusEl.textContent = `Saved "${item.title}"! It is now live on Explore ${activeKind === 'land' ? 'Land' : 'Plots'}.`;
  };

  if (exportBtn) {
    exportBtn.onclick = () => {
      const blob = new Blob([JSON.stringify(getLandPlotInventory(), null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'sampatti-mantra-land-plots.json';
      a.click();
    };
  }

  if (resetBtn) {
    resetBtn.onclick = () => {
      resetLandPlotInventory();
      renderInventoryList();
      statusEl.textContent = 'Inventory reset to default verified sample listings.';
    };
  }

  switchKind('land');
  renderInventoryList();
})();
