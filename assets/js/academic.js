(() => {
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let preference;
  try { preference = localStorage.getItem('theme'); } catch { /* Storage disabled. */ }

  function applyTheme() {
    root.dataset.theme = preference || (system.matches ? 'dark' : 'light');
    document.querySelector('.theme-toggle')?.setAttribute('aria-pressed', root.dataset.theme === 'dark');
  }
  applyTheme();
  system.addEventListener('change', applyTheme);

  document.addEventListener('DOMContentLoaded', () => {
    root.classList.replace('no-js', 'js');
    applyTheme();
    document.querySelector('.theme-toggle').addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      try { localStorage.setItem('theme', preference); } catch { /* Session only. */ }
    });

    const menu = document.querySelector('.menu-toggle');
    const header = document.querySelector('.mast');
    const close = () => menu.setAttribute('aria-expanded', 'false');
    menu.addEventListener('click', () => {
      menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('click', e => {
      if (!menu.contains(e.target)) close();
    });
    header.addEventListener('focusout', e => {
      if (!header.contains(e.relatedTarget)) close();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        close();
        menu.focus();
      }
    });

    const links = [...document.querySelectorAll('#sections a')]
      .filter(link => link.pathname === location.pathname && link.hash)
      .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
      .filter(item => item.section);
    if (!links.length) return;

    function updateSection() {
      const top = header.offsetHeight + 40;
      const end = window.scrollY + innerHeight >= root.scrollHeight - 2;
      const visible = links.filter(item => item.section.getBoundingClientRect().top <= top);
      // Near the bottom several anchors can resolve to the same scroll position.
      const target = links.find(item => item.link.hash === location.hash &&
        item.section.getBoundingClientRect().top >= top - 20);
      const active = end ? target || links[links.length - 1] : visible[visible.length - 1] || links[0];
      for (const item of links) {
        if (item === active) item.link.setAttribute('aria-current', 'location');
        else item.link.removeAttribute('aria-current');
      }
    }
    window.addEventListener('scroll', updateSection, { passive: true });
    window.addEventListener('resize', updateSection);
    window.addEventListener('hashchange', updateSection);
    updateSection();
  });
})();
