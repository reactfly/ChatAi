/**
 * Transitions helpers: enter/exit with CSS animation classes
 * Usage:
 *   transitionEnter(el, 't-fade-in')
 *   await transitionExit(el, 't-fade-out')
 */

export function transitionEnter(element, enterClass) {
  if (!element) return;
  element.classList.remove('is-hidden');
  element.classList.add(enterClass);
  element.addEventListener('animationend', function handler() {
    element.classList.remove(enterClass);
    element.removeEventListener('animationend', handler);
  });
}

export function transitionExit(element, exitClass) {
  if (!element) return Promise.resolve();
  return new Promise((resolve) => {
    element.classList.add(exitClass);
    element.addEventListener('animationend', function handler() {
      element.classList.remove(exitClass);
      element.classList.add('is-hidden');
      element.removeEventListener('animationend', handler);
      resolve();
    });
  });
}

export function toggleTransition(element, inClass, outClass) {
  if (element.classList.contains('is-hidden')) {
    transitionEnter(element, inClass);
  } else {
    transitionExit(element, outClass);
  }
}
