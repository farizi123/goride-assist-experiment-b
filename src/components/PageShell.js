import { PAGES } from '../state/simulationData.js';
import { escapeHtml } from '../utils/formatters.js';

/**
 * Pembungkus standar untuk tiap halaman dengan judul, deskripsi, konten, dan tombol navigasi bertahap.
 */
export function renderPageShell({
  pageId,
  description,
  contentHtml,
  primaryCtaLabel = null,
  nextDisabled = false,
  nextId = '',
  nextDescribedBy = ''
}) {
  const index = PAGES.findIndex((page) => page.id === pageId);
  const current = PAGES[index] || PAGES[0];
  const prev = index > 0 ? PAGES[index - 1] : null;
  const next = index >= 0 && index < PAGES.length - 1 ? PAGES[index + 1] : null;

  const prevButton = prev
    ? `<button type="button" class="btn btn--secondary" data-nav-action="prev">← Kembali ke ${escapeHtml(prev.shortTitle)}</button>`
    : '<span class="page-actions__spacer" aria-hidden="true"></span>';

  const nextLabel = primaryCtaLabel || (next ? `Lanjut ke ${next.shortTitle} →` : '');
  const nextIdAttr = nextId ? `id="${escapeHtml(nextId)}"` : '';
  const nextDescAttr = nextDescribedBy ? `aria-describedby="${escapeHtml(nextDescribedBy)}"` : '';
  const nextDisabledAttr = nextDisabled ? 'disabled' : '';

  const nextButton = next
    ? `<button type="button" ${nextIdAttr} class="btn btn--primary" data-nav-action="next" ${nextDisabledAttr} ${nextDescAttr}>${escapeHtml(nextLabel)}</button>`
    : '';

  return `
    <section aria-labelledby="page-heading">
      <div class="page-header">
        <span class="page-header__step">Langkah ${current.step} dari ${PAGES.length}</span>
        <h1 id="page-heading" tabindex="-1">${escapeHtml(current.title)}</h1>
        <p class="page-header__desc">${escapeHtml(description)}</p>
      </div>
      ${contentHtml}
      <div class="page-actions">
        ${prevButton}
        ${nextButton}
      </div>
    </section>
  `;
}
