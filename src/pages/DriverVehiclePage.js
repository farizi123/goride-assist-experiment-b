import { renderPageShell } from '../components/PageShell.js';
import {
  SIMULATION_STATUS,
  VEHICLE_MATCH_META,
  VEHICLE_MATCH_STATUS
} from '../state/simulationData.js';
import { escapeHtml } from '../utils/formatters.js';

/**
 * Merender pesan feedback keselamatan & status pencocokan kendaraan (UX-03).
 */
function renderMatchFeedback(vehicleMatch) {
  if (vehicleMatch === VEHICLE_MATCH_STATUS.MATCHED) {
    return `
      <div class="alert alert--success" role="status" aria-live="polite">
        <p class="alert__title">Kendaraan cocok</p>
        <p class="alert__body">
          Anda menyatakan bahwa kendaraan yang datang sesuai dengan data simulasi.
          Status ini ditandai oleh pengguna, bukan verifikasi otomatis sistem.
        </p>
      </div>
    `;
  }

  if (vehicleMatch === VEHICLE_MATCH_STATUS.MISMATCH) {
    return `
      <div class="alert alert--danger" role="alert">
        <p class="alert__title">Peringatan Keselamatan: Kendaraan tidak cocok</p>
        <p class="alert__body">
          Jangan melanjutkan perjalanan atau mengasumsikan kendaraan tersebut benar sebelum memastikan
          identitas pengemudi dan nomor polisi sesuai. Selama status masih Tidak cocok, simulasi tidak
          boleh ditandai selesai pada tahap akhir.
        </p>
        <div class="alert__actions">
          <button type="button" class="btn btn--secondary" data-action="recheck-vehicle">
            Periksa Kembali Informasi Kendaraan
          </button>
        </div>
      </div>
    `;
  }

  return `
    <div class="alert alert--warning" role="status">
      <p class="alert__title">Status: Belum diperiksa</p>
      <p class="alert__body">
        Bandingkan informasi pengemudi dan kendaraan di atas dengan kendaraan yang datang, lalu pilih
        <strong>Cocok</strong> atau <strong>Tidak cocok</strong>. Sistem tidak melakukan verifikasi otomatis.
      </p>
    </div>
  `;
}

/**
 * Halaman 2: Pengemudi & Kendaraan — UX-01 (identitas pengemudi), UX-02 (kendaraan), UX-03 (pencocokan).
 */
export function renderDriverVehiclePage(state) {
  const isCompleted = state.completionStatus === SIMULATION_STATUS.COMPLETED;
  const matchMeta = VEHICLE_MATCH_META[state.vehicleMatch] || VEHICLE_MATCH_META.unselected;
  const isMatched = state.vehicleMatch === VEHICLE_MATCH_STATUS.MATCHED;
  const isMismatch = state.vehicleMatch === VEHICLE_MATCH_STATUS.MISMATCH;

  const contentHtml = `
    <div id="driver-vehicle-info" class="card-grid card-grid--two card-highlight-target" tabindex="-1">
      <article class="card">
        <div class="card__header">
          <h2 class="card__title">Informasi Pengemudi</h2>
          <span class="badge badge--neutral">Data Simulasi</span>
        </div>
        <dl class="info-list">
          <div class="info-list__row">
            <dt>ID Pengemudi</dt>
            <dd>${escapeHtml(state.driver.id)}</dd>
          </div>
          <div class="info-list__row">
            <dt>Nama Pengemudi</dt>
            <dd>${escapeHtml(state.driver.displayName)}</dd>
          </div>
        </dl>
      </article>

      <article class="card">
        <div class="card__header">
          <h2 class="card__title">Informasi Kendaraan</h2>
          <span class="badge badge--neutral">Data Simulasi</span>
        </div>
        <dl class="info-list">
          <div class="info-list__row">
            <dt>Jenis / Model Kendaraan</dt>
            <dd>${escapeHtml(state.vehicle.model)}</dd>
          </div>
          <div class="info-list__row">
            <dt>Warna Kendaraan</dt>
            <dd>${escapeHtml(state.vehicle.color)}</dd>
          </div>
          <div class="info-list__row">
            <dt>Nomor Polisi Contoh</dt>
            <dd>${escapeHtml(state.vehicle.plateNumber)}</dd>
          </div>
        </dl>
      </article>
    </div>

    <article class="card" style="margin-top: var(--space-4);">
      <div class="card__header">
        <h2 class="card__title">Area Pencocokan Kendaraan</h2>
        <span class="badge ${matchMeta.badgeClass}" data-testid="vehicle-match-badge">
          ${escapeHtml(matchMeta.label)}
        </span>
      </div>

      <fieldset class="match-fieldset">
        <legend class="match-legend">
          Cocokkan data simulasi di atas dengan kendaraan yang datang:
        </legend>
        <div class="match-options">
          <button
            type="button"
            class="match-btn ${isMatched ? 'match-btn--matched' : ''}"
            data-match-choice="${VEHICLE_MATCH_STATUS.MATCHED}"
            aria-pressed="${isMatched ? 'true' : 'false'}"
            ${isCompleted ? 'disabled' : ''}
          >
            <span aria-hidden="true">✓</span>
            <span>Cocok</span>
          </button>
          <button
            type="button"
            class="match-btn ${isMismatch ? 'match-btn--mismatch' : ''}"
            data-match-choice="${VEHICLE_MATCH_STATUS.MISMATCH}"
            aria-pressed="${isMismatch ? 'true' : 'false'}"
            ${isCompleted ? 'disabled' : ''}
          >
            <span aria-hidden="true">✕</span>
            <span>Tidak cocok</span>
          </button>
        </div>
      </fieldset>

      ${renderMatchFeedback(state.vehicleMatch)}
    </article>
  `;

  return renderPageShell({
    pageId: 'driver-vehicle',
    description:
      'Periksa identitas pengemudi dan kendaraan simulasi, lalu tandai apakah kendaraan yang datang cocok atau tidak cocok.',
    contentHtml
  });
}
