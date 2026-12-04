'use strict';

const filters = document.getElementById('filters');
const search = document.getElementById('search');
const line = document.getElementById('line');
const cards = Array.from(document.querySelectorAll('.card'));
const normalize = (value) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('pt-BR').trim();
function updateCatalog() {
  const terms = normalize(search.value).split(/\s+/).filter(Boolean);
  let shown = 0;
  for (const card of cards) {
    const title = normalize(card.dataset.name + ' ' + card.dataset.line);
    const matches = (!line.value || line.value === card.dataset.line) && terms.every((term) => title.includes(term));
    card.hidden = !matches;
    if (matches) shown++;
  }
  document.getElementById('count').textContent = shown === 1 ? '1 tecido' : shown + ' tecidos';
  document.getElementById('empty').hidden = shown > 0;
}
filters.addEventListener('submit', (event) => event.preventDefault());
filters.addEventListener('input', updateCatalog);
filters.addEventListener('change', updateCatalog);
filters.addEventListener('reset', (event) => {
  event.preventDefault();
  search.value = search.defaultValue;
  line.selectedIndex = 0;
  updateCatalog();
});
filters.hidden = false;
updateCatalog();
