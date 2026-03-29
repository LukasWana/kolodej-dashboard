const owner = 'LukasWana';
const repo = 'openclaw-Kolodej-backup';
const repoCard = document.getElementById('repo-card');
const skillsCard = document.getElementById('skills-card');
const activityCard = document.getElementById('activity-card');
const modelsCard = document.getElementById('models-card');
const clawbotCard = document.getElementById('clawbot-card');
const readmeCard = document.getElementById('readme-card');

const modelGroups = [
  {
    title: 'MiniMax',
    items: ['MiniMax M2.7', 'MiniMax M2.7 Highspeed']
  },
  {
    title: 'Groq',
    items: ['Llama 3.3 70B', 'Llama 3.1 8B Instant', 'Qwen QwQ 32B']
  },
  {
    title: 'Z.ai (Coding)',
    items: ['GLM-5', 'GLM-5.1', 'GLM-4.7', 'GLM-4.7 Flash']
  },
  {
    title: 'OpenRouter',
    items: ['NVIDIA Nemotron 3 Super', 'GPT-4o', 'Claude 3.5 Sonnet', 'Llama 3.3 70B']
  }
];

const clawbotGroups = [
  {
    title: 'Core skills',
    items: [
      'design-bot – typography, UI/UX, barvy, marketing, reklama (nový!)',
      'color-expert – color theory, palety, barevné prostory',
      'marketing-psychology – 70+ mentálních modelů pro marketing',
      'pricing-strategy – pricing, freemium, monetizace',
      'bible-qa – bible otázky a kontext',
      'weather – počasí (wttr.in / Open-Meteo)',
      'sonoscli – ovládání Sonos reproduktorů',
      'healthcheck – bezpečnostní audit, hardening',
      'node-connect – diagnostika připojení (Android/iOS)',
      'skill-vetter – bezpečnostní kontrola nových skills',
      'self-improvement – learnings, chyby, opravy'
    ]
  },
  {
    title: 'Informace & vyhledávání',
    items: [
      'Vyhledavani na webu (aktuality, produkty, srovnani)',
      'Finance (akcie, zpravy, predikce, sentiment)',
      'Pocasi',
      'Shruti URL, PDF, videi, dokumentu',
      'Bible proroctvi, duchovni temata'
    ]
  },
  {
    title: 'Pravidelné služby',
    items: [
      'Kontrola e-mailu (pani ucetni)',
      'Kontrola kalendare',
      'Sledovani pocasi'
    ]
  },
  {
    title: 'Kontakt s druhými',
    items: ['Telegram (Martinka)', 'Co potrebujes preposlat nebo zprostredkovat']
  },
  {
    title: 'Copywriting & texty',
    items: [
      'Marketingove texty, reklamy',
      'Psychologie v marketingu',
      'Cenove strategie',
      'Psani a uprava textu'
    ]
  },
  {
    title: 'Tvoření & design',
    items: [
      'UI/UX design navrhy',
      'Barvy a barevna schemata',
      'Prezentace (PPT)',
      'Prace s obrazky (generovani, upravy)'
    ]
  },
  {
    title: 'Programování & technické',
    items: [
      'Psani a uprava kodu',
      'Automatizace ukolu',
      'Sprava souboru a dat'
    ]
  },
  {
    title: 'Hudba',
    items: [
      'Spotify ovladani',
      'Sonos reproduktory',
      'Analyza audio souboru (spektrogramy)',
      'Video frame extraction'
    ]
  },
  {
    title: 'Specialni',
    items: [
      'Deep research (hloubkovy vyzkum)',
      'Overovani faktu a zdroju',
      'Mentalni modely pro rozhodovani'
    ]
  }
];

const createElement = (tag, props = {}, ...children) => {
  const el = document.createElement(tag);
  Object.entries(props).forEach(([key, value]) => {
    if (key === 'className') el.className = value;
    else if (key === 'innerHTML') el.innerHTML = value;
    else el.setAttribute(key, value);
  });
  children.flat().forEach(child => {
    if (typeof child === 'string') el.appendChild(document.createTextNode(child));
    else if (child) el.appendChild(child);
  });
  return el;
};

const fetchJson = async (url) => {
  const response = await fetch(url, {
    headers: { Accept: 'application/vnd.github.v3+json' }
  });
  if (!response.ok) throw new Error(`Chyba při načítání: ${response.status}`);
  return response.json();
};

const renderError = (container, message) => {
  container.innerHTML = '';
  container.appendChild(createElement('p', { className: 'loading' }, message));
};

const formatDate = (iso) => new Date(iso).toLocaleString('cs-CZ', {
  dateStyle: 'medium', timeStyle: 'short'
});

const renderRepoInfo = (repoData) => {
  repoCard.innerHTML = '';
  const meta = createElement('div', { className: 'repo-meta' },
    createElement('p', {}, createElement('strong', {}, 'Název: '), repoData.full_name),
    createElement('p', {}, createElement('strong', {}, 'Popis: '), repoData.description || 'Žádný popis'),
    createElement('p', {}, createElement('strong', {}, 'Primární jazyk: '), repoData.language || 'nedefinováno'),
    createElement('p', {}, createElement('strong', {}, 'Hvězdy: '), String(repoData.stargazers_count)),
    createElement('p', {}, createElement('strong', {}, 'Forky: '), String(repoData.forks_count)),
    createElement('p', {}, createElement('strong', {}, 'Aktualizováno: '), formatDate(repoData.updated_at))
  );
  repoCard.appendChild(meta);
};

const renderSkills = (languages, topics) => {
  skillsCard.innerHTML = '';
  const skillList = Object.keys(languages || {});
  const tags = [];
  if (skillList.length) {
    tags.push(...skillList.map(lang => createElement('li', {}, lang)));
  }
  if (topics && topics.length) {
    tags.push(...topics.map(topic => createElement('li', {}, topic)));
  }
  if (tags.length === 0) {
    skillsCard.appendChild(createElement('p', { className: 'loading' }, 'Veřejná metadata neobsahují konkrétní technologie nebo topicy.'));
    return;
  }
  skillsCard.appendChild(createElement('ul', { className: 'tag-list' }, tags));
};

const renderActivity = (commits) => {
  activityCard.innerHTML = '';
  if (!commits || commits.length === 0) {
    activityCard.appendChild(createElement('p', { className: 'loading' }, 'Nelze zobrazit poslední aktivitu.'));
    return;
  }
  const items = commits.slice(0, 5).map(commit => createElement('li', {},
    `${formatDate(commit.commit.author.date)} — ${commit.commit.message}`
  ));
  const list = createElement('ul', { className: 'activity-list' }, items);
  activityCard.appendChild(createElement('p', {}, 'Poslední commity a možné nové dovednosti:'), list);
};

const renderReadme = (readmeHtml) => {
  readmeCard.innerHTML = '';
  if (!readmeHtml) {
    readmeCard.appendChild(createElement('p', { className: 'loading' }, 'README nebyl dostupný.'));
    return;
  }
  const wrapper = createElement('div', { className: 'readme-content', innerHTML: readmeHtml });
  readmeCard.appendChild(wrapper);
};

const renderModels = () => {
  modelsCard.innerHTML = '';
  const total = modelGroups.reduce((count, group) => count + group.items.length, 0);
  const header = createElement('p', {}, `Celkem: ${total} modelů 📊`);
  const groups = modelGroups.map(group => createElement(
    'div', { className: 'model-group' },
    createElement('h3', {}, group.title),
    createElement('ul', { className: 'model-list' }, group.items.map(item => createElement('li', {}, item)))
  ));
  modelsCard.appendChild(header);
  groups.forEach(group => modelsCard.appendChild(group));
};

const renderClawbot = () => {
  clawbotCard.innerHTML = '';
  const total = clawbotGroups.reduce((count, group) => count + group.items.length, 0);
  const header = createElement('p', {}, `Clawbot celkem: ${total} položek`);
  const groups = clawbotGroups.map(group => createElement(
    'div', { className: 'model-group' },
    createElement('h3', {}, group.title),
    createElement('ul', { className: 'model-list' }, group.items.map(item => createElement('li', {}, item)))
  ));
  clawbotCard.appendChild(header);
  groups.forEach(group => clawbotCard.appendChild(group));
};

const loadDashboard = async () => {
  try {
    const repoData = await fetchJson(`https://api.github.com/repos/${owner}/${repo}`);
    renderRepoInfo(repoData);

    const [languages, topicsData, commitsData] = await Promise.all([
      fetchJson(`https://api.github.com/repos/${owner}/${repo}/languages`).catch(() => ({})),
      fetchJson(`https://api.github.com/repos/${owner}/${repo}/topics`).catch(() => ({ names: [] })),
      fetchJson(`https://api.github.com/repos/${owner}/${repo}/commits`).catch(() => [])
    ]);

    renderSkills(languages, topicsData.names);
    renderActivity(commitsData);
    renderModels();
    renderClawbot();

    const readmeData = await fetchJson(`https://api.github.com/repos/${owner}/${repo}/readme`);
    const decoded = atob(readmeData.content.replace(/\s/g, ''));
    const markdownHtml = decoded
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\n/g, '<br>');
    renderReadme(markdownHtml);
  } catch (error) {
    renderError(repoCard, 'Nepodařilo se načíst data z GitHubu. Zkontrolujte připojení nebo omezení API.');
    renderError(skillsCard, 'Nepodařilo se načíst skills.');
    renderError(activityCard, 'Nepodařilo se načíst aktivitu.');
    renderError(readmeCard, 'Nepodařilo se načíst README.');
    console.error(error);
  }
};

window.addEventListener('DOMContentLoaded', loadDashboard);
