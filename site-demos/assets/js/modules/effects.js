// Effects module: interactive effects like typewriter and toast

/**
 * Typewriter effect writes text content character by character.
 */
export function typewriterEffect(targetElement, text, { speed = 50 } = {}) {
  if (!targetElement) return;
  targetElement.textContent = '';
  let index = 0;
  const timer = setInterval(() => {
    targetElement.textContent += text.charAt(index);
    index += 1;
    if (index >= text.length) clearInterval(timer);
  }, speed);
}

/**
 * Simple toast system. Creates a container if needed.
 */
export function showToast(message, { variant = 'default', timeoutMs = 2200 } = {}) {
  const id = 'toast-container';
  let container = document.getElementById(id);
  if (!container) {
    container = document.createElement('div');
    container.id = id;
    container.style.position = 'fixed';
    container.style.right = '16px';
    container.style.bottom = '16px';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.gap = '8px';
    container.style.zIndex = '9999';
    document.body.appendChild(container);
  }
  const node = document.createElement('div');
  node.textContent = message;
  node.style.padding = '10px 14px';
  node.style.borderRadius = '10px';
  node.style.boxShadow = '0 10px 30px rgba(17,24,39,.15)';
  node.style.color = '#111827';
  node.style.background = variant === 'success' ? '#dcfce7' : variant === 'error' ? '#fee2e2' : '#f3f4f6';
  node.style.border = '1px solid #e5e7eb';
  node.style.transform = 'translateY(6px)';
  node.style.opacity = '0';
  node.style.transition = 'transform .2s ease, opacity .2s ease';
  container.appendChild(node);
  requestAnimationFrame(() => {
    node.style.transform = 'translateY(0)';
    node.style.opacity = '1';
  });
  setTimeout(() => {
    node.style.transform = 'translateY(6px)';
    node.style.opacity = '0';
    setTimeout(() => node.remove(), 200);
  }, timeoutMs);
}
