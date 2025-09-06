// Elements module: small helpers to wire UI element behaviors

/**
 * Initialize modal open/close for a <dialog> element.
 */
export function initModal(openButtonSelector, dialogSelector) {
  const openButton = document.querySelector(openButtonSelector);
  const dialogElement = document.querySelector(dialogSelector);
  if (!openButton || !dialogElement || typeof dialogElement.showModal !== 'function') return;

  openButton.addEventListener('click', () => dialogElement.showModal());
  dialogElement.addEventListener('click', event => {
    const rect = dialogElement.getBoundingClientRect();
    const clickedOutside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
    if (clickedOutside) dialogElement.close('dismiss');
  });
}

/**
 * Attach a generic ripple effect to a button element (minimal JS, CSS-free).
 */
export function attachButtonRipple(button) {
  if (!button) return;
  button.style.position = 'relative';
  button.style.overflow = 'hidden';
  button.addEventListener('click', (event) => {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    ripple.style.position = 'absolute';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255,255,255,0.6)';
    ripple.style.transform = 'scale(0)';
    ripple.style.transition = 'transform .45s ease, opacity .6s ease';
    ripple.style.pointerEvents = 'none';
    button.appendChild(ripple);
    requestAnimationFrame(() => {
      ripple.style.transform = 'scale(2)';
      ripple.style.opacity = '0';
    });
    setTimeout(() => ripple.remove(), 600);
  });
}
