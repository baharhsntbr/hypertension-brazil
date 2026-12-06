const diagram = document.getElementById('diagram');
const choices = document.getElementById('choices');
const systemChoices = document.getElementById('systems');
const current = document.getElementById('current');
const viewport = document.querySelector('.viewport');
let zoom = 1;
let selected = 'all';
let round = true;
const layout = document.getElementById('layout');

function showDiagram() {
  const isLoop = loops.some(([id]) => id === selected);
  const view = isLoop && round ? selected + '-round' : selected;
  diagram.data = `${view}.svg`;
  layout.hidden = !isLoop;
  layout.textContent = round ? 'Original layout' : 'Round layout';
}
layout.onclick = () => {
  round = !round;
  showDiagram();
  setZoom(1);
  viewport.scrollTo(0, 0);
};

function setZoom(next) {
  zoom = Math.min(7, Math.max(1, next));
  diagram.style.width = `${zoom * 100}%`;
  diagram.style.height = `${zoom * 100}%`;
  document.getElementById('minus').disabled = zoom === 1;
  document.getElementById('plus').disabled = zoom === 7;
}

function addChoice(container, id, name, isLoop = false) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.view = id;
  button.setAttribute('aria-pressed', String(id === 'all'));
  if (isLoop) {
    const badge = document.createElement('b');
    badge.textContent = id;
    button.append(badge);
  }
  const label = document.createElement('span');
  label.textContent = name;
  button.append(label);
  button.onclick = () => {
    for (const other of document.querySelectorAll('button[data-view]')) {
      other.setAttribute('aria-pressed', String(other.dataset.view === id));
    }
    const title = isLoop ? `${id} · ${name}` : name;
    selected = id;
    round = true;
    showDiagram();
    diagram.setAttribute('aria-label', title);
    current.textContent = title;
    setZoom(1);
    viewport.scrollTo(0, 0);
  };
  container.append(button);
}

addChoice(systemChoices, 'all', 'Complete diagram');
for (const [id, name] of systems) addChoice(systemChoices, id, name);
addChoice(choices, 'all', 'Complete diagram');
for (const [id, name] of loops) addChoice(choices, id, name, true);

document.getElementById('minus').onclick = () => setZoom(zoom / 1.4);
document.getElementById('plus').onclick = () => setZoom(zoom * 1.4);
document.getElementById('fit').onclick = () => {
  setZoom(1);
  viewport.scrollTo(0, 0);
};
setZoom(1);

function showPage() {
  const page = { '#leverage-points': 'leverage', '#interventions': 'interventions', '#archetypes': 'archetypes', '#pharmaceutical-interventions': 'pharmaceutical', '#pharmaceutical-discussion': 'pharmaceutical', '#pharma-profit': 'profit', '#pharma-profit-causal-loop': 'profit-diagram', '#programs': 'programs', '#references': 'references' }[location.hash] ?? 'diagram';
  for (const id of ['diagram', 'leverage', 'interventions', 'archetypes', 'pharmaceutical', 'profit', 'programs', 'profit-diagram', 'references']) {
    document.getElementById(id + '-page').hidden = id !== page;
    const tab = document.getElementById(id + '-tab');
    if (id === page) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }
  if (location.hash === '#pharmaceutical-discussion') document.getElementById('discussion-title').focus();
}

window.addEventListener('hashchange', showPage);
showPage();
