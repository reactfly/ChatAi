export function createTabs(rootSelector) {
  const root = typeof rootSelector === 'string' ? document.querySelector(rootSelector) : rootSelector;
  if (!root) throw new Error('Tabs root not found');
  const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
  const panels = Array.from(root.querySelectorAll('[role="tabpanel"]'));

  function activate(id) {
    tabs.forEach((tab) => {
      const selected = tab.getAttribute('data-tab') === id;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    panels.forEach((panel) => {
      const active = panel.id === id;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => activate(tab.getAttribute('data-tab')));
    tab.addEventListener('keydown', (e) => {
      const index = tabs.indexOf(tab);
      if (e.key === 'ArrowRight') {
        const next = tabs[(index + 1) % tabs.length];
        next.focus();
        activate(next.getAttribute('data-tab'));
      } else if (e.key === 'ArrowLeft') {
        const prev = tabs[(index - 1 + tabs.length) % tabs.length];
        prev.focus();
        activate(prev.getAttribute('data-tab'));
      }
    });
  });

  const defaultId = tabs[0]?.getAttribute('data-tab');
  if (defaultId) activate(defaultId);

  return { activate, root };
}
