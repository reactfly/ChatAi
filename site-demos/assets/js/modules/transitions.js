// Transitions module: helpers that add/remove classes to trigger CSS transitions

/**
 * Toggle a class with optional auto-remove after a duration.
 */
export function toggleTransitionClass(element, className, options = {}) {
  const { durationMs } = options;
  if (!element) return;
  element.classList.add(className);
  if (typeof durationMs === 'number') {
    setTimeout(() => element.classList.remove(className), durationMs);
  }
}

/**
 * Animate height for an element (expand/collapse) with inline style transition.
 */
export function animateHeight(element, expand) {
  if (!element) return;
  const startHeight = element.getBoundingClientRect().height;
  element.style.overflow = 'hidden';
  element.style.transition = 'height .3s ease';
  element.style.height = `${startHeight}px`;
  requestAnimationFrame(() => {
    element.style.height = expand ? `${element.scrollHeight}px` : '0px';
  });
  const clear = () => {
    element.style.removeProperty('height');
    element.style.removeProperty('overflow');
    element.style.removeProperty('transition');
    element.removeEventListener('transitionend', clear);
  };
  element.addEventListener('transitionend', clear);
}
