import { transitionEnter, transitionExit } from '../utils/transitions.js';

export function createModal(element) {
  const root = typeof element === 'string' ? document.querySelector(element) : element;
  if (!root) throw new Error('Modal root not found');
  const overlay = root.querySelector('.modal__overlay');
  const closeButtons = root.querySelectorAll('[data-modal-close]');

  function open() {
    root.classList.add('is-open');
    transitionEnter(root.querySelector('.modal__content'), 't-scale-in');
    document.body.style.overflow = 'hidden';
  }

  async function close() {
    await transitionExit(root.querySelector('.modal__content'), 't-scale-out');
    root.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  overlay?.addEventListener('click', close);
  closeButtons.forEach((btn) => btn.addEventListener('click', close));

  return { open, close, root };
}
