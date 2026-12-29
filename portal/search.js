const input = document.querySelector('#query');
const cards = [...document.querySelectorAll('article')];
const status = document.querySelector('#result-count');
function filter() {
  const terms = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let count = 0;
  for (const card of cards) {
    const hit = terms.every(term => card.textContent.toLowerCase().includes(term));
    card.hidden = !hit;
    count += Number(hit);
  }
  status.textContent = count + ' of ' + cards.length + ' guide sections shown';
}
input.addEventListener('input', filter);
document.querySelector('#clear').addEventListener('click', () => {
  input.value = '';
  filter();
  input.focus();
});
for (const link of document.querySelectorAll('nav a[href^="#"]')) {
  link.addEventListener('click', () => { input.value = ''; filter(); });
}
filter();
