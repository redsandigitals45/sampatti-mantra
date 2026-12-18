// Dynamic Detail Page Renderer for Land & Plots (?id=...)
(() => {
  const root = $('#lp-detail-root');
  if (!root) return;

  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const items = getLandPlotInventory();
  const item = items.find(i => i.id === id) || items[0];
  if (!item) return;

  const isLand = item.kind === 'land';
  const backUrl = isLand ? 'explore-land.html' : 'explore-plots.html';
  const backLabel = isLand ? 'Explore Land' : 'Explore Plots';

  document.title = `${item.title} | Sampatti Mantra`;
  $('#detail-crumb').innerHTML = `<a href="properties.html">Properties</a> / <a href="${backUrl}">${backLabel}</a>`;
  $('#detail-title').textContent = item.title;
  $('#detail-img').src = item.image;
  $('#detail-img').alt = item.title;
  $('#detail-desc').textContent = item.shortDesc;

  const enquiryForm = $('[data-enquiry]');
  if (enquiryForm) enquiryForm.dataset.enquiry = item.title;

  const facts = [
    ['Listing Category', isLand ? 'Land' : 'Plot'],
    ['Classification', item.category],
    ['State', item.state],
    ['City', item.city],
    ['Locality / Area', [item.locality, item.areaName].filter(Boolean).join(' – ')],
    ['Total Area', `${item.areaValue} ${item.areaUnit}`],
    ['Asking Price', item.priceDisplay || formatINR(item.priceTotal)],
    ['Price Per Unit', item.pricePerUnit || 'On enquiry'],
  ];

  if (!isLand) {
    if (item.pricePerSqYd) facts.push(['Price / Sq. Yard', item.pricePerSqYd]);
    if (item.pricePerSqFt) facts.push(['Price / Sq. Foot', item.pricePerSqFt]);
    if (item.dimensions) facts.push(['Dimensions', item.dimensions]);
    facts.push(['Road Connectivity', `${item.roadAccess || 'Verify'}${item.roadWidthFt ? ` (${item.roadWidthFt} ft)` : ''}`]);
  } else {
    facts.push(['Conversion Status', item.conversionStatus || 'Unverified']);
  }

  facts.push(
    ['Verified Land Use', item.landUse],
    ['Approval Status', item.approvalStatus],
    ['Approving Authority', item.authority || 'Verify competent authority locally'],
    ['Availability', item.availability || 'Available']
  );

  // Append category-specific specs dynamically
  const specLabels = {
    irrigation: 'Irrigation Availability',
    waterResources: 'Water Resources',
    roadAccess: 'Road Accessibility',
    existingUse: 'Existing Agricultural Use',
    section143Note: 'Section 143 / Conversion Note',
    permittedUse: 'Permitted Use',
    developmentPotential: 'Development Potential',
    roadWidth: 'Road Width',
    applicableFar: 'Applicable FAR',
    regulations: 'Building Regulations',
    approvedUse: 'Approved Land Use',
    roadFrontage: 'Road Frontage',
    accessibility: 'Accessibility',
    permittedConstruction: 'Permitted Construction',
    industrialZoning: 'Industrial Zoning',
    electricity: 'Electricity Availability',
    waterAvailability: 'Water Availability',
    connectivity: 'Road & Transport Connectivity',
    environmentalPermissions: 'Environmental Permissions',
    restrictions: 'Development Restrictions',
    permissions: 'Applicable Permissions',
    zoning: 'Master Plan Zoning',
    permittedUses: 'Permitted Uses',
    revenueStatus: 'Revenue Record Status',
    transferRestrictions: 'Transfer Restrictions',
    verificationWarning: 'Legal Verification Warning',
  };

  Object.entries(item.specs || {}).forEach(([key, val]) => {
    if (val) facts.push([specLabels[key] || key, val]);
  });

  $('#detail-facts').innerHTML = facts.map(([label, val]) => `
    <div>
      <dt>${escapeHTML(label)}</dt>
      <dd>${escapeHTML(val)}</dd>
    </div>
  `).join('');

  // Section 7 Verification & Classification Tags (and restricted land notices)
  const verifyBlocks = [];
  const tags = item.verificationTags || {};

  if (item.category === 'Green Belt / Open Space' || item.category === 'Forest / Government / Gram Sabha') {
    const catMeta = LAND_CATEGORIES.find(c => c.id === item.category);
    verifyBlocks.push({
      tone: 'danger',
      title: `${item.category} — Restricted / Non-Saleable Notice`,
      body: (catMeta && catMeta.warning) || 'Restricted land category. Not available for ordinary private sale.',
    });
  }

  if (item.category === 'Commercial Plot') {
    verifyBlocks.push({
      tone: 'warn',
      title: 'Commercial Land-Use Verification Rule',
      body: 'A plot beside a main road or highway is not automatically commercial. Confirm approved commercial land use and authority CLU records before proceeding.',
    });
  }

  if (tags.approvedLayout && tags.approvedLayout.active) {
    verifyBlocks.push({
      tone: 'ok',
      title: 'A. Approved Layout Verified',
      body: `Authority: ${tags.approvedLayout.authority} · Reference No: ${tags.approvedLayout.referenceNo || 'On record'}${tags.approvedLayout.approvalDate ? ` · Approval Date: ${tags.approvedLayout.approvalDate}` : ''}`,
    });
  }

  if (tags.unapprovedPlotting && tags.unapprovedPlotting.active) {
    verifyBlocks.push({
      tone: 'danger',
      title: 'B. Unapproved / Illegal Plotting Warning',
      body: tags.unapprovedPlotting.note || 'Caution: Plotting or subdivision lacks verified statutory layout approval. Not marketed as a legally approved plot.',
    });
  }

  if (tags.ancestralSubdivision && tags.ancestralSubdivision.active) {
    verifyBlocks.push({
      tone: 'warn',
      title: 'C. Ancestral Land Subdivision Verification',
      body: [
        tags.ancestralSubdivision.titleDocs && `Ownership/Title: ${tags.ancestralSubdivision.titleDocs}`,
        tags.ancestralSubdivision.partitionDocs && `Partition Docs: ${tags.ancestralSubdivision.partitionDocs}`,
        tags.ancestralSubdivision.mutationRecords && `Mutation: ${tags.ancestralSubdivision.mutationRecords}`,
        tags.ancestralSubdivision.coOwnerConsent && `Co-Owner Consent: ${tags.ancestralSubdivision.coOwnerConsent}`,
        tags.ancestralSubdivision.subdivisionApproval && `Subdivision Approval: ${tags.ancestralSubdivision.subdivisionApproval}`,
      ].filter(Boolean).join(' · '),
    });
  }

  if (tags.nearPark && tags.nearPark.active) {
    verifyBlocks.push({
      tone: tags.nearPark.status === 'adjacent' ? 'ok' : 'danger',
      title: 'D. Plot Near Park / Open Space',
      body: tags.nearPark.note || 'Confirm that the plot is adjacent to an approved park and not part of reserved public open space.',
    });
  }

  if (tags.residentialAtCommercialRate && tags.residentialAtCommercialRate.active) {
    verifyBlocks.push({
      tone: 'warn',
      title: 'E. Residential Plot Sold at Commercial Rates',
      body: tags.residentialAtCommercialRate.note,
    });
  }

  if (item.documents && item.documents.length) {
    verifyBlocks.push({
      tone: 'ok',
      title: 'Recorded Documentation Items (Subject to Independent Verification)',
      body: item.documents.join(' · '),
    });
  }

  const verifyContainer = $('#verify-container');
  verifyContainer.innerHTML = verifyBlocks.map(b => `
    <div class="verify-item ${b.tone}">
      <h3>${escapeHTML(b.title)}</h3>
      <p>${escapeHTML(b.body)}</p>
    </div>
  `).join('');

  if (item.availability === 'Restricted / Non-Saleable') {
    const aside = $('#detail-enquiry-box');
    if (aside) {
      aside.innerHTML = `
        <h2>Verification Information Only</h2>
        <p style="color:var(--muted)">This listing illustrates a restricted or non-saleable land classification for buyer awareness and legal due diligence. It is not promoted for private purchase.</p>
        <a class="btn dark" href="contact.html">Ask Our Legal / Verification Desk</a>
      `;
    }
  }
})();
