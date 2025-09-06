let tooltipEl;

export function attachTooltip(selector) {
  const targets = typeof selector === 'string' ? document.querySelectorAll(selector) : selector;
  if (!tooltipEl) {
    tooltipEl = document.createElement('div');
    tooltipEl.className = 'tooltip-bubble';
    tooltipEl.style.display = 'none';
    document.body.appendChild(tooltipEl);
  }

  const show = (el) => {
    const text = el.getAttribute('data-tooltip');
    if (!text) return;
    tooltipEl.textContent = text;
    tooltipEl.style.display = 'block';
    const rect = el.getBoundingClientRect();
    const ttRect = tooltipEl.getBoundingClientRect();
    const x = rect.left + rect.width / 2 - ttRect.width / 2;
    const y = rect.top - ttRect.height - 8;
    tooltipEl.style.left = `${Math.max(8, Math.min(window.innerWidth - ttRect.width - 8, x))}px`;
    tooltipEl.style.top = `${Math.max(8, y)}px`;
  };

  const hide = () => {
    tooltipEl.style.display = 'none';
  };

  targets.forEach((el) => {
    el.addEventListener('mouseenter', () => show(el));
    el.addEventListener('mouseleave', hide);
    el.addEventListener('focus', () => show(el));
    el.addEventListener('blur', hide);
  });

  return { destroy() { tooltipEl?.remove(); tooltipEl = null; } };
}
