import { initModal, attachButtonRipple } from './modules/elements.js';
import { toggleTransitionClass, animateHeight } from './modules/transitions.js';
import { typewriterEffect, showToast } from './modules/effects.js';

function setupCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach((button) => {
    button.addEventListener('click', async () => {
      const targetId = button.getAttribute('data-target');
      const code = document.getElementById(targetId);
      if (!code) return;
      const text = code.textContent || '';
      try {
        await navigator.clipboard.writeText(text);
        showToast('Código copiado!', { variant: 'success' });
      } catch {
        showToast('Falha ao copiar', { variant: 'error' });
      }
    });
  });
}

function setupDemos() {
  // Elements
  initModal('#open-modal', '#demo-modal');
  attachButtonRipple(document.getElementById('btn-live'));

  // Transitions demo programmatic (optional)
  const accordion = document.querySelector('details.accordion');
  if (accordion) {
    const content = accordion.querySelector('.accordion-content');
    accordion.addEventListener('toggle', () => {
      animateHeight(content, accordion.open);
    });
  }

  // Effects
  const typeEl = document.getElementById('typewriter');
  if (typeEl) {
    const text = typeEl.getAttribute('data-text') || '';
    typewriterEffect(typeEl, text, { speed: 40 });
  }
  const toastButton = document.getElementById('show-toast');
  if (toastButton) {
    toastButton.addEventListener('click', () => {
      showToast('Ação realizada com sucesso!', { variant: 'success' });
    });
  }

  // Transition class example (hover) - programmatic trigger
  document.querySelectorAll('.btn.glow').forEach((el) => {
    el.addEventListener('focus', () => toggleTransitionClass(el, 'focus-glow', { durationMs: 300 }));
  });
}

window.addEventListener('DOMContentLoaded', () => {
  setupCopyButtons();
  setupDemos();
});
