const controls = document.querySelector('.work-controls');
const companyFilter = document.getElementById('company-filter');
const filters = document.querySelector('.filters');
const projects = [...document.querySelectorAll('.project')];
const buttons = [...filters.querySelectorAll('button[data-filter]')];
const grid = document.querySelector('.project-grid');
const index = document.querySelector('.project-index');
const emptySelection = document.querySelector('.empty-selection');
const status = document.getElementById('filter-status');
const url = new URL(window.location.href);

let topic = url.searchParams.get('topic');
if (!buttons.some(button => button.dataset.filter === topic)) topic = 'all';
const company = url.searchParams.get('company');
if ([...companyFilter.options].some(option => option.value === company)) companyFilter.value = company;

function applyFilters() {
  const selectedCompany = companyFilter.value;
  let count = 0;
  let companyCount = 0;
  for (const project of projects) {
    const matchesCompany = selectedCompany === 'all' || project.dataset.company === selectedCompany;
    if (matchesCompany) companyCount++;
    project.hidden = !matchesCompany || (topic !== 'all' && !project.dataset.category.split(' ').includes(topic));
    if (!project.hidden) count++;
  }

  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === topic));
  filters.querySelector('[data-filter="all"] span').textContent = String(companyCount);
  grid.hidden = !grid.querySelector('.project:not([hidden])');
  index.hidden = !index.querySelector('.project:not([hidden])');
  emptySelection.hidden = count !== 0;
  status.textContent = count === 1 ? 'Showing 1 project.' : 'Showing ' + count + ' projects.';
}

function updateSelection() {
  applyFilters();
  if (location.protocol !== 'https:' && location.protocol !== 'http:') return;
  const current = new URL(location.href);
  for (const [key, value] of [['company', companyFilter.value], ['topic', topic]]) {
    if (value === 'all') current.searchParams.delete(key);
    else current.searchParams.set(key, value);
  }
  history.replaceState(history.state, '', current);
}

controls.hidden = false;
applyFilters();
filters.addEventListener('click', event => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;
  topic = selected.dataset.filter;
  updateSelection();
});
companyFilter.addEventListener('change', updateSelection);
document.getElementById('clear-filters').addEventListener('click', () => {
  companyFilter.value = 'all';
  topic = 'all';
  updateSelection();
  buttons[0].focus();
});
