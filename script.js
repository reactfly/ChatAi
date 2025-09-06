document.addEventListener('DOMContentLoaded', () => {
  /* Modal */
  const openModalBtn = document.getElementById('openModalBtn');
  const modalOverlay = document.getElementById('modalOverlay');
  const closeModalBtn = document.getElementById('closeModalBtn');

  openModalBtn?.addEventListener('click', () => modalOverlay.classList.add('active'));
  closeModalBtn?.addEventListener('click', () => modalOverlay.classList.remove('active'));
  modalOverlay?.addEventListener('click', e => {
    if (e.target === modalOverlay) modalOverlay.classList.remove('active');
  });

  /* Accordion */
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      item.classList.toggle('active');
      const content = header.nextElementSibling;
      if (item.classList.contains('active')) {
        content.style.maxHeight = content.scrollHeight + 'px';
      } else {
        content.style.maxHeight = 0;
      }
    });
  });

  /* Copy to clipboard */
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.parentElement.querySelector('pre').innerText;
      navigator.clipboard.writeText(code).then(() => {
        btn.classList.add('copied');
        btn.innerText = 'Copiado!';
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerText = 'Copiar';
        }, 1500);
      });
    });
  });
});