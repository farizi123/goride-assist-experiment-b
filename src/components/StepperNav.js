import { PAGES } from '../state/simulationData.js';
import { escapeHtml } from '../utils/formatters.js';

/**
 * Merender navigasi 6 halaman utama dengan status aktif (aria-current="step").
 * @param {string} currentPageId
 */
export function renderStepperNav(currentPageId) {
  const items = PAGES.map((page) => {
    const isActive = page.id === currentPageId;
    return `
      <li>
        <button
          type="button"
          class="stepper-btn ${isActive ? 'stepper-btn--active' : ''}"
          data-page-id="${escapeHtml(page.id)}"
          ${isActive ? 'aria-current="step"' : ''}
        >
          <span class="stepper-btn__num" aria-hidden="true">${page.step}</span>
          <span class="stepper-btn__label">${escapeHtml(page.shortTitle)}</span>
        </button>
      </li>
    `;
  }).join('');

  return `
    <nav class="stepper-nav" aria-label="Navigasi 6 halaman utama simulasi">
      <div class="container">
        <ol class="stepper-list">
          ${items}
        </ol>
      </div>
    </nav>
  `;
}
