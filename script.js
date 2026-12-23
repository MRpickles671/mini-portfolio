document.getElementById('theme').addEventListener('click', () => {
  document.body.classList.toggle('alt');
});

const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(b => b.setAttribute('aria-pressed', b === button));
  document.querySelectorAll('article').forEach(card => {
    card.hidden = button.dataset.filter !== 'all' && card.dataset.type !== button.dataset.filter;
  });
}));

document.getElementById('year').textContent = new Date().getFullYear();

const replies = {
  help: 'Commands: about, hobbies, projects, contact, clear',
  about: 'Don Gabriel Balagbis, 19, BSIT 2B DAY at CTU Danao Campus.',
  hobbies: 'Playing games, editing and listening to music.',
  projects: 'Campus Navigation and Room Finder, CarePoint, Mini Portfolio.',
  contact: 'gubbyrizud@gmail.com | 09915350018'
};
const log = document.getElementById('log');
document.getElementById('cmd').addEventListener('keydown', event => {
  if (event.key !== 'Enter') return;
  const text = event.target.value.trim().toLowerCase();
  event.target.value = '';
  if (text === 'clear') { log.textContent = ''; return; }
  const answer = Object.hasOwn(replies, text) ? replies[text] : 'Unknown command. Type help.';
  log.textContent += `\n> ${text}\n${answer}`;
  log.scrollTop = log.scrollHeight;
});

const views = {
  home: '.hello, .hero, .console',
  about: '#about',
  projects: '#projects',
  contact: '#contact'
};
function showTab() {
  const name = location.hash.slice(1);
  const tab = Object.hasOwn(views, name) ? name : 'home';
  Object.entries(views).forEach(([key, selector]) => {
    document.querySelectorAll(selector).forEach(el => { el.hidden = key !== tab; });
  });
  document.querySelectorAll('nav a').forEach(a => {
    a.classList.toggle('active', a.hash === '#' + tab);
  });
  window.scrollTo({ top: 0, behavior: 'instant' });
}
window.addEventListener('hashchange', showTab);
showTab();
