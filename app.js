const BALLOON_TYPES = [
  { id: 'ar', label: 'Ar' },
  { id: 'gas', label: 'Gás' }
];

const BALLOON_COLORS = [
  ['Amarelo', '#f5c842'],
  ['Amarelo Gema', '#f0b000'],
  ['Azul Ártico', '#bfe6ff'],
  ['Azul Celeste', '#72c9ff'],
  ['Azul Claro', '#4fa3ff'],
  ['Azul Escuro', '#1e3a8a'],
  ['Azul Tiffany', '#59d5d8'],
  ['Azul Turquesa', '#13b8c7'],
  ['Bege', '#dcc5a1'],
  ['Branco', '#f8fafc'],
  ['Champagne', '#e8d8b8'],
  ['Cinza', '#94a3b8'],
  ['Cítrus', '#c6e200'],
  ['Cristal', '#dbeafe'],
  ['Fucsia', '#d946ef'],
  ['Lilás', '#b794f4'],
  ['Marrom', '#7c4a2d'],
  ['Ouro', '#d4af37'],
  ['Pink', '#ec4899'],
  ['Preto', '#111827'],
  ['Rosa', '#f472b6'],
  ['Rosa Ternura', '#f9a8d4'],
  ['Uva', '#6d28d9'],
  ['Verde Água', '#7dd3c7'],
  ['Verde Bandeira', '#15803d'],
  ['Verde Escuro', '#14532d'],
  ['Verde Limão', '#84cc16'],
  ['Vermelho', '#dc2626'],
  ['Vermelho Paixão', '#a91d3a'],
  ['Violeta', '#7c3aed'],
  ['Laranja', '#f97316']
].map(([label, hex]) => ({ label, hex }));

const STAMP_COLORS = [
  ['Amarelo', '#f5c842'],
  ['Amarelo Gema', '#f0b000'],
  ['Azul Claro', '#4fa3ff'],
  ['Azul Escuro', '#1e3a8a'],
  ['Branco', '#f8fafc'],
  ['Laranja', '#f97316'],
  ['Lilás', '#b794f4'],
  ['Marrom', '#7c4a2d'],
  ['Ouro', '#d4af37'],
  ['Pink', '#ec4899'],
  ['Prata', '#c0c7d1'],
  ['Preto', '#111827'],
  ['Rosa', '#f472b6'],
  ['Verde Bandeira', '#15803d'],
  ['Verde Escuro', '#14532d'],
  ['Vermelho', '#dc2626'],
  ['Violeta', '#7c3aed']
].map(([label, hex]) => ({ label, hex }));

const state = {
  type: 'Ar',
  balloonColor: 'Amarelo',
  stampColor: 'Amarelo'
};

const refs = {
  typeButtons: document.querySelector('#typeButtons'),
  balloonColorGrid: document.querySelector('#balloonColorGrid'),
  stampColorGrid: document.querySelector('#stampColorGrid'),
  gradStop1: document.querySelector('#gradStop1'),
  gradStop2: document.querySelector('#gradStop2'),
  gradStop3: document.querySelector('#gradStop3'),
  balloonKnot: document.querySelector('#balloonKnot'),
  balloonString: document.querySelector('#balloonString'),
  balloonStick: document.querySelector('#balloonStick'),
  stickBase: document.querySelector('#stickBase'),
  stampLine1: document.querySelector('#stampLine1'),
  stampLine2: document.querySelector('#stampLine2'),
  previewTypeBadge: document.querySelector('#previewTypeBadge'),
  previewBalloonBadge: document.querySelector('#previewBalloonBadge'),
  previewStampBadge: document.querySelector('#previewStampBadge'),
  summaryType: document.querySelector('#summaryType'),
  summaryBalloon: document.querySelector('#summaryBalloon'),
  summaryStamp: document.querySelector('#summaryStamp'),
  fieldTipoBalao: document.querySelector('#fieldTipoBalao'),
  fieldCorBalao: document.querySelector('#fieldCorBalao'),
  fieldCorCarimbo: document.querySelector('#fieldCorCarimbo'),
  fakeSubmitButton: document.querySelector('#fakeSubmitButton'),
  toast: document.querySelector('#toast'),
  resetButton: document.querySelector('#resetButton')
};

function hexToRgb(hex) {
  const cleaned = hex.replace('#', '');
  const normalized = cleaned.length === 3
    ? cleaned.split('').map((c) => c + c).join('')
    : cleaned;
  const bigint = Number.parseInt(normalized, 16);
  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255
  };
}

function rgbToHex({ r, g, b }) {
  return `#${[r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('')}`;
}

function mix(hex, target, weight) {
  const a = hexToRgb(hex);
  const b = hexToRgb(target);
  return rgbToHex({
    r: a.r + (b.r - a.r) * weight,
    g: a.g + (b.g - a.g) * weight,
    b: a.b + (b.b - a.b) * weight
  });
}

function getColorByLabel(list, label) {
  return list.find((item) => item.label === label);
}

function createSwatchButton({ label, hex, selectedLabel, onClick }) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'swatch-button';
  if (label === selectedLabel) button.classList.add('is-selected');
  button.setAttribute('aria-pressed', String(label === selectedLabel));
  button.innerHTML = `
    <span class="swatch-chip" style="background:${hex}"></span>
    <span class="swatch-label">${label}</span>
  `;
  button.addEventListener('click', onClick);
  return button;
}

function renderTypeButtons() {
  refs.typeButtons.innerHTML = '';
  BALLOON_TYPES.forEach((item) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = item.label;
    if (item.label === state.type) button.classList.add('is-active');
    button.addEventListener('click', () => {
      state.type = item.label;
      renderAll();
    });
    refs.typeButtons.appendChild(button);
  });
}

function renderBalloonColors() {
  refs.balloonColorGrid.innerHTML = '';
  BALLOON_COLORS.forEach((item) => {
    refs.balloonColorGrid.appendChild(createSwatchButton({
      ...item,
      selectedLabel: state.balloonColor,
      onClick: () => {
        state.balloonColor = item.label;
        renderAll();
      }
    }));
  });
}

function renderStampColors() {
  refs.stampColorGrid.innerHTML = '';
  STAMP_COLORS.forEach((item) => {
    refs.stampColorGrid.appendChild(createSwatchButton({
      ...item,
      selectedLabel: state.stampColor,
      onClick: () => {
        state.stampColor = item.label;
        renderAll();
      }
    }));
  });
}

function renderPreview() {
  const balloon = getColorByLabel(BALLOON_COLORS, state.balloonColor);
  const stamp = getColorByLabel(STAMP_COLORS, state.stampColor);

  const base = balloon?.hex || '#f5c842';
  const highlight = mix(base, '#ffffff', 0.45);
  const shade = mix(base, '#111827', 0.22);
  const knot = mix(base, '#6b4f00', 0.28);

  refs.gradStop1.setAttribute('stop-color', highlight);
  refs.gradStop2.setAttribute('stop-color', base);
  refs.gradStop3.setAttribute('stop-color', shade);
  refs.balloonKnot.setAttribute('fill', knot);
  refs.stampLine1.setAttribute('fill', stamp?.hex || '#f5c842');
  refs.stampLine2.setAttribute('fill', stamp?.hex || '#f5c842');

  const isGas = state.type === 'Gás';
  refs.balloonString.setAttribute('opacity', isGas ? '1' : '0');
  refs.balloonStick.setAttribute('opacity', isGas ? '0' : '1');
  refs.stickBase.setAttribute('opacity', isGas ? '0' : '1');

  refs.previewTypeBadge.textContent = state.type;
  refs.previewBalloonBadge.textContent = state.balloonColor;
  refs.previewStampBadge.textContent = state.stampColor;
  refs.summaryType.textContent = state.type;
  refs.summaryBalloon.textContent = state.balloonColor;
  refs.summaryStamp.textContent = state.stampColor;

  refs.fieldTipoBalao.value = state.type;
  refs.fieldCorBalao.value = state.balloonColor;
  refs.fieldCorCarimbo.value = state.stampColor;
}

function renderAll() {
  renderTypeButtons();
  renderBalloonColors();
  renderStampColors();
  renderPreview();
}

function showToast() {
  refs.toast.classList.add('is-visible');
  window.clearTimeout(showToast._timer);
  showToast._timer = window.setTimeout(() => {
    refs.toast.classList.remove('is-visible');
  }, 2200);
}

refs.fakeSubmitButton.addEventListener('click', showToast);
refs.resetButton.addEventListener('click', () => {
  state.type = 'Ar';
  state.balloonColor = 'Amarelo';
  state.stampColor = 'Amarelo';
  renderAll();
});

renderAll();
