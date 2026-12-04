// Properties page filters
const browse = $('#browse');
const query = new URLSearchParams(location.search);
const allTypes = [...browse.ptype.options].slice(1).map(option => option.value);

// Lists only the types that belong to the chosen category
function fillTypes() {
  const current = browse.ptype.value;
  const list = propertyTypes[browse.kind.value] || allTypes;
  browse.ptype.innerHTML = '<option value="">All types</option>' + list.map(type => `<option>${type}</option>`).join('');
  browse.ptype.value = list.includes(current) ? current : '';
}

function showResults() {
  const matches = (choice, value) => !choice || choice === value;
  let count = 0;
  $$('.browse .card').forEach(card => {
    const show = matches(browse.kind.value, card.dataset.category) &&
      matches(browse.area.value, card.dataset.area) &&
      matches(browse.ptype.value, card.dataset.type);
    card.hidden = !show;
    if (show) count++;
  });
  $('#count').textContent = count + (count === 1 ? ' property' : ' properties');
  $('#empty').hidden = count > 0;
}

// Choices passed from the homepage search
['kind', 'area', 'ptype'].forEach(key => {
  const value = query.get(key);
  if (value && [...browse[key].options].some(option => option.value === value)) browse[key].value = value;
  if (key === 'kind') fillTypes();
});

browse.onsubmit = event => event.preventDefault();
browse.oninput = event => { if (event.target.name === 'kind') fillTypes(); showResults(); };
browse.onreset = () => setTimeout(() => { fillTypes(); showResults(); });

showResults();
