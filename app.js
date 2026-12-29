(() => {
  const all = (selector) => document.querySelectorAll(selector);
  const APK_NAME = 'lupanet.apk';

  function showVersion(version) {
    if (version) all('[data-version]').forEach((n) => (n.textContent = version));
  }

  function newsItem([title, text]) {
    const item = document.createElement('li');
    item.appendChild(document.createElement('h3')).textContent = title;
    if (text) item.appendChild(document.createElement('p')).textContent = text;
    return item;
  }

  function showNews(news) {
    document.querySelector('.news ul').replaceChildren(...news.map(newsItem));
    all('[data-news]').forEach((n) => (n.hidden = !news.length));
  }

  function notesFrom(body) {
    return (body || '')
      .split('\n')
      .map((line) => line.match(/^\s*[-*]\s+(.+)/))
      .filter(Boolean)
      .map((match) => match[1].replace(/\*\*|__|`/g, '').trim())
      .map((line) => {
        const [title, ...rest] = line.split(': ');
        return [title, rest.join(': ')];
      });
  }

  function showDownloads(releases) {
    const total = releases
      .flatMap((release) => release.assets)
      .filter((asset) => asset.name === APK_NAME)
      .reduce((sum, asset) => sum + asset.download_count, 0);
    if (!total) return;
    all('[data-downloads]').forEach((n) => {
      n.textContent = ` · ${total.toLocaleString('pt-BR')} ${total === 1 ? 'download' : 'downloads'}`;
      n.hidden = false;
    });
  }

  function showRelease(releases) {
    const latest = releases.find((release) => !release.draft && !release.prerelease);
    if (!latest) return;
    const version = latest.tag_name.replace(/^v/i, '');
    const notes = notesFrom(latest.body);
    showVersion(version);
    if (notes.length || version !== window.LUPANET_VERSION) showNews(notes);
    showDownloads(releases);
  }

  function watchDock() {
    const dock = document.querySelector('.dock');
    const seen = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      dock.hidden = seen.size > 0;
    });
    all('.hero .cta, .final').forEach((n) => observer.observe(n));
  }

  if (window.LUPANET_APK) all('[data-apk]').forEach((a) => (a.href = window.LUPANET_APK));
  showVersion(window.LUPANET_VERSION);
  showNews(window.LUPANET_NOVIDADES || []);
  watchDock();

  if (window.LUPANET_RELEASES) {
    fetch(window.LUPANET_RELEASES)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(showRelease)
      .catch(() => {});
  }
})();
