import { renderPageShell } from '../components/PageShell.js';
import { SIMULATION_STATUS } from '../state/simulationData.js';
import { escapeHtml } from '../utils/formatters.js';

/**
 * Halaman 3: Titik Penjemputan — UX-04 (input wajib lokasi, petunjuk opsional, validasi & persistensi).
 */
export function renderPickupPage(state, uiState = {}) {
  const isCompleted = state.completionStatus === SIMULATION_STATUS.COMPLETED;
  const locationValue =
    uiState.pickupDraftLocation !== null && uiState.pickupDraftLocation !== undefined
      ? uiState.pickupDraftLocation
      : state.trip.pickupLocation;

  const hintValue =
    uiState.pickupDraftHint !== null && uiState.pickupDraftHint !== undefined
      ? uiState.pickupDraftHint
      : state.trip.pickupHint;

  const hasError = Boolean(uiState.pickupError);
  const savedPickup = state.trip.pickupLocation.trim()
    ? escapeHtml(state.trip.pickupLocation)
    : 'Belum diisi oleh pengguna';
  const savedHint = state.trip.pickupHint.trim()
    ? escapeHtml(state.trip.pickupHint)
    : 'Tidak ada petunjuk tambahan';

  const errorBlock = hasError
    ? `<p id="pickup-location-error" class="form-error" role="alert">${escapeHtml(uiState.pickupError)}</p>`
    : '';

  const savedNotice = uiState.pickupSavedNotice
    ? `
      <div class="alert alert--success" role="status" aria-live="polite">
        <p class="alert__title">Lokasi penjemputan berhasil disimpan</p>
        <p class="alert__body">
          Titik penjemputan telah diperbarui pada ringkasan perjalanan dan tersimpan di LocalStorage.
        </p>
      </div>
    `
    : '';

  const contentHtml = `
    <div class="card-grid card-grid--two">
      <article class="card">
        <div class="card__header">
          <h2 class="card__title">Form Titik Penjemputan</h2>
          <span class="badge badge--neutral">Input Teks Simulasi</span>
        </div>

        <form id="pickup-location-form" class="form-stack" novalidate>
          <div class="form-field">
            <label class="form-label" for="pickup-location-input">
              Lokasi Penjemputan <span class="form-required" aria-hidden="true">*</span>
            </label>
            <input
              id="pickup-location-input"
              name="pickupLocation"
              type="text"
              class="form-input ${hasError ? 'form-input--error' : ''}"
              placeholder="Contoh: Gerbang Utama Kampus UI atau Halte Fakultas Teknik"
              value="${escapeHtml(locationValue)}"
              autocomplete="off"
              aria-required="true"
              aria-invalid="${hasError ? 'true' : 'false'}"
              aria-describedby="pickup-location-help${hasError ? ' pickup-location-error' : ''}"
              ${isCompleted ? 'disabled' : ''}
            />
            <p id="pickup-location-help" class="form-help">
              Wajib diisi. Input teks simulasi tanpa GPS, peta, atau pelacakan real-time.
            </p>
            ${errorBlock}
          </div>

          <div class="form-field">
            <label class="form-label" for="pickup-hint-input">
              Petunjuk Lokasi (Opsional)
            </label>
            <input
              id="pickup-hint-input"
              name="pickupHint"
              type="text"
              class="form-input"
              placeholder="Contoh: Dekat gerbang utama, lobi gedung, atau depan minimarket"
              value="${escapeHtml(hintValue)}"
              autocomplete="off"
              aria-describedby="pickup-hint-help"
              ${isCompleted ? 'disabled' : ''}
            />
            <p id="pickup-hint-help" class="form-help">
              Boleh dikosongkan. Gunakan patokan fisik agar titik temu mudah dipahami.
            </p>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn--primary" id="save-pickup-btn" ${isCompleted ? 'disabled' : ''}>
              Simpan Lokasi
            </button>
          </div>
        </form>

        ${savedNotice}
      </article>

      <article class="card">
        <div class="card__header">
          <h2 class="card__title">Ringkasan Titik Penjemputan Tersimpan</h2>
          <span class="badge ${state.trip.pickupLocation.trim() ? 'badge--success' : 'badge--warning'}">
            ${state.trip.pickupLocation.trim() ? 'Tersimpan' : 'Belum diisi'}
          </span>
        </div>
        <dl class="info-list">
          <div class="info-list__row">
            <dt>Lokasi Penjemputan</dt>
            <dd>${savedPickup}</dd>
          </div>
          <div class="info-list__row">
            <dt>Petunjuk Lokasi</dt>
            <dd>${savedHint}</dd>
          </div>
        </dl>
        <div class="scaffold-box">
          <p class="scaffold-box__title">Aturan Validasi &amp; Simulasi</p>
          <p class="scaffold-box__text">
            Lokasi penjemputan awal sengaja kosong dan tidak diisi otomatis. Anda perlu menyimpan lokasi
            penjemputan yang valid sebelum melanjutkan ke halaman Informasi Perjalanan.
          </p>
        </div>
      </article>
    </div>
  `;

  return renderPageShell({
    pageId: 'pickup',
    description:
      'Masukkan titik penjemputan secara jelas melalui input teks simulasi agar Anda dan pengemudi memahami lokasi temu yang sama.',
    contentHtml
  });
}
