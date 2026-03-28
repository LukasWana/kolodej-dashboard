const owner = 'LukasWana';
const repo = 'openclaw-Kolodej-backup';
const repoCard = document.getElementById('repo-card');
const skillsCard = document.getElementById('skills-card');
const activityCard = document.getElementById('activity-card');
const readmeCard = document.getElementById('readme-card');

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
