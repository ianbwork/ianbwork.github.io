(() => {
  const key = 'ian-brown-portfolio-theme';
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const isLocal = location.protocol === 'file:';
  const isTheme = value => value === 'light' || value === 'dark';
  const readSaved = () => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const save = value => {
    try { localStorage.setItem(key, value); } catch { /* Navigation still carries the local preference. */ }
  };
  const incoming = isLocal && new URL(location.href).searchParams.get('theme');
  let preference = isTheme(incoming) ? incoming : readSaved();
  if (isTheme(incoming)) save(incoming);
  let button;
  function render() {
    const dark = isTheme(preference) ? preference === 'dark' : system.matches;
    root.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]').content = dark ? '#19171b' : '#f8f6ef';
    if (!button) return;
    button.setAttribute('aria-pressed', String(dark));
    button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    // Some browsers give each local HTML file its own storage.
    if (isLocal && isTheme(preference)) {
      for (const link of document.querySelectorAll('a[href]')) {
        if (link.getAttribute('href').startsWith('#')) continue;
        const url = new URL(link.href);
        if (url.protocol !== 'file:' || !url.pathname.endsWith('.html')) continue;
        url.searchParams.set('theme', preference);
        link.href = url.href;
      }
    }
  }
  render();
  system.addEventListener('change', render);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) { preference = readSaved(); render(); }
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) { preference = readSaved() || preference; render(); }
  });
  document.addEventListener('DOMContentLoaded', () => {
    button = document.querySelector('.theme-toggle');
    button.hidden = false;
    render();
    button.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      save(preference);
      render();
      const url = new URL(location.href);
      if (isLocal && url.searchParams.has('theme')) {
        url.searchParams.set('theme', preference);
        try { history.replaceState(history.state, '', url); }
        catch { location.replace(url.href); }
      }
    });
  });
})();
