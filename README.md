# UI Demo — Elementos, Módulos, Transições e Efeitos

Projeto estático com exemplos de UI e código-fonte para cópia.

## Como usar

- Abra o arquivo `index.html` no navegador (duplo clique ou via servidor estático).
- O CSS está em `styles.css`.
- Os módulos JS ficam em `js/modules`, utilitários em `js/utils` e efeitos em `js/effects`.

## Estrutura

```
/workspace
├─ index.html
├─ styles.css
└─ js/
   ├─ modules/
   │  ├─ modal.js
   │  ├─ tabs.js
   │  └─ tooltip.js
   ├─ utils/
   │  ├─ transitions.js
   │  └─ copy.js
   └─ effects/
      ├─ ripple.js
      └─ revealOnScroll.js
```

## Exemplos rápidos

- Modal:

```html
<button id="openModal" class="btn btn--primary">Abrir Modal</button>
<div class="modal" id="demoModal" aria-hidden="true">
  <div class="modal__overlay" data-modal-close></div>
  <div class="modal__content">...</div>
</div>
```

```js
import { createModal } from './js/modules/modal.js';
const modal = createModal('#demoModal');
document.getElementById('openModal').addEventListener('click', modal.open);
```

- Tabs:

```html
<div class="tabs" id="demoTabs">
  <div class="tabs__nav" role="tablist">
    <button role="tab" data-tab="tab-a">Aba A</button>
    <button role="tab" data-tab="tab-b">Aba B</button>
  </div>
  <div class="tabs__panels">
    <div role="tabpanel" id="tab-a" class="tabs__panel">Conteúdo A</div>
    <div role="tabpanel" id="tab-b" class="tabs__panel">Conteúdo B</div>
  </div>
</div>
```

```js
import { createTabs } from './js/modules/tabs.js';
createTabs('#demoTabs');
```

- Tooltip:

```html
<button class="btn" data-tooltip="Olá!">Passe o mouse</button>
```

```js
import { attachTooltip } from './js/modules/tooltip.js';
attachTooltip('[data-tooltip]');
```

- Transições:

```js
import { toggleTransition } from './js/utils/transitions.js';
const el = document.getElementById('box');
document.getElementById('toggleBox').addEventListener('click', () => {
  toggleTransition(el, 't-slide-up-in', 't-slide-up-out');
});
```

- Efeitos:

```js
import { attachRippleEffect } from './js/effects/ripple.js';
attachRippleEffect('.btn');
```

```js
import { createRevealOnScroll } from './js/effects/revealOnScroll.js';
createRevealOnScroll('.reveal');
```

## Licença

MIT
