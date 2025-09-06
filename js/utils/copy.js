export async function copyCode(button) {
  const code = button.closest('.code-block')?.querySelector('pre code');
  if (!code) return;
  const text = code.innerText;
  try {
    await navigator.clipboard.writeText(text);
    const original = button.textContent;
    button.textContent = 'Copiado!';
    button.disabled = true;
    setTimeout(() => { button.textContent = original; button.disabled = false; }, 1200);
  } catch (err) {
    console.error('Copy failed', err);
    alert('Falha ao copiar. Tente selecionar manualmente.');
  }
}
