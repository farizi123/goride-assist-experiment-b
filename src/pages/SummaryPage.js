import { renderPageShell } from '../components/PageShell.js';
import {
  PAYMENT_METHOD_LABELS,
  SIMULATION_STATUS,
  SIMULATION_STATUS_META,
  VEHICLE_MATCH_META,
  VEHICLE_MATCH_STATUS
} from '../state/simulationData.js';
import { canCompleteSimulation } from '../state/store.js';
import { escapeHtml, formatRupiah } from '../utils/formatters.js';

/**
 * Halaman 6: Ringkasan Akhir — UX-08 (konfirmasi simulasi & pemblokiran syarat) dan UX-10 (reset simulasi).
 */
export function renderSummaryPage(state, uiState = {}) {
  const pickupDisplay = state.trip.pickupLocation.trim()
    ? escapeHtml(state.trip.pickupLocation)
    : 'Belum diisi';
  const hintDisplay = state.trip.pickupHint.trim()
    ? escapeHtml(state.trip.pickupHint)
    : 'Tidak ada petunjuk tambahan';

  const matchMeta = VEHICLE_MATCH_META[state.vehicleMatch] || VEHICLE_MATCH_META.unselected;
  const statusMeta =
    SIMULATION_STATUS_META[state.completionStatus] || SIMULATION_STATUS_META.pending;
  const isCompleted = state.completionStatus === SIMULATION_STATUS.COMPLETED;

  const { method, cashAmount, digitalAmount, allocatedTotal } = state.payment;
  const paymentMethodDisplay = method ? PAYMENT_METHOD_LABELS[method] : 'Belum dipilih';

  const completionCheck = canCompleteSimulation(state);

  let statusSectionHtml = '';

  if (isCompleted) {
    statusSectionHtml = `
      <div class="alert alert--success" role="status" aria-live="polite" data-testid="simulation-completed-banner">
        <p class="alert__title">Simulasi selesai</p>
        <p class="alert__body">
          Seluruh tahapan simulasi (identitas kendaraan cocok, titik penjemputan, dan alokasi pembayaran
          ${formatRupiah(state.trip.fare)}) telah dikonfirmasi. Tidak ada uang sungguhan yang dipindahkan
          dan tidak ada transaksi resmi dengan Gojek.
        </p>
      </div>
    `;
  } else if (!completionCheck.canComplete) {
    const isMismatch = state.vehicleMatch === VEHICLE_MATCH_STATUS.MISMATCH;
    const blockerItems = completionCheck.blockers
      .map(
        (item) => `
          <li class="blocker-item">
            <span>${escapeHtml(item.message)}</span>
            <button
              type="button"
              class="btn btn--secondary btn--small"
              data-fix-page="${escapeHtml(item.targetPageId)}"
            >
              ${escapeHtml(item.targetLabel)}
            </button>
          </li>
        `
      )
      .join('');

    statusSectionHtml = `
      <div
        id="confirm-blockers"
        class="alert ${isMismatch ? 'alert--danger' : 'alert--warning'}"
        role="${isMismatch ? 'alert' : 'status'}"
        aria-live="polite"
      >
        <p class="alert__title">
          ${isMismatch ? 'Simulasi Diblokir: Kendaraan Tidak Cocok' : 'Syarat Konfirmasi Belum Terpenuhi'}
        </p>
        <p class="alert__body">
          Perbaiki poin berikut sebelum tombol <strong>Konfirmasi Simulasi</strong> dapat diaktifkan:
        </p>
        <ul class="blocker-list">
          ${blockerItems}
        </ul>
      </div>
    `;
  } else {
    statusSectionHtml = `
      <div id="confirm-ready-note" class="alert alert--success" role="status" aria-live="polite">
        <p class="alert__title">Siap Dikonfirmasi sebagai Simulasi</p>
        <p class="alert__body">
          Seluruh syarat terpenuhi (kendaraan Cocok, titik penjemputan terisi, dan alokasi pembayaran tepat
          ${formatRupiah(state.trip.fare)}). Tidak ada uang sungguhan yang dipindahkan.
        </p>
      </div>
    `;
  }

  const resetConfirmDialog = uiState.showResetConfirm
    ? `
      <div
        id="reset-confirm-dialog"
        class="confirm-dialog-box"
        role="dialog"
        aria-labelledby="reset-confirm-title"
        aria-modal="false"
      >
        <p id="reset-confirm-title" class="confirm-dialog-box__title">Konfirmasi Ulangi Simulasi</p>
        <p class="alert__body">
          Tindakan ini akan menghapus seluruh data simulasi saat ini (status kendaraan, titik penjemputan,
          alokasi pembayaran, dan status penyelesaian) dari LocalStorage dan mengarahkan Anda ke Beranda.
        </p>
        <div class="confirm-dialog-box__actions">
          <button type="button" id="confirm-reset-btn" class="btn btn--danger">
            Ya, Reset Simulasi
          </button>
          <button type="button" id="cancel-reset-btn" class="btn btn--secondary">
            Batal
          </button>
        </div>
      </div>
    `
    : '';

  const confirmButtonHtml = !isCompleted
    ? `
      <button
        type="button"
        id="confirm-simulation-btn"
        class="btn btn--primary"
        ${completionCheck.canComplete ? '' : 'disabled'}
        aria-describedby="${completionCheck.canComplete ? 'confirm-ready-note' : 'confirm-blockers'}"
      >
        Konfirmasi Simulasi
      </button>
    `
    : '';

  const contentHtml = `
    <div class="card-grid card-grid--two">
      <article class="card">
        <div class="card__header">
          <h2 class="card__title">Ringkasan Lengkap Perjalanan</h2>
          <span class="badge badge--neutral">Data Simulasi</span>
        </div>
        <dl class="info-list">
          <div class="info-list__row">
            <dt>Pengemudi &amp; Kendaraan</dt>
            <dd>${escapeHtml(state.driver.displayName)} — ${escapeHtml(state.vehicle.plateNumber)}</dd>
          </div>
          <div class="info-list__row">
            <dt>Status Pencocokan</dt>
            <dd><span class="badge ${matchMeta.badgeClass}">${escapeHtml(matchMeta.label)}</span></dd>
          </div>
          <div class="info-list__row">
            <dt>Titik Penjemputan</dt>
            <dd>${pickupDisplay}</dd>
          </div>
          <div class="info-list__row">
            <dt>Petunjuk Lokasi</dt>
            <dd>${hintDisplay}</dd>
          </div>
          <div class="info-list__row">
            <dt>Tujuan</dt>
            <dd>${escapeHtml(state.trip.destination)}</dd>
          </div>
          <div class="info-list__row">
            <dt>Metode Pembayaran</dt>
            <dd>${escapeHtml(paymentMethodDisplay)}</dd>
          </div>
          <div class="info-list__row">
            <dt>Alokasi Tunai</dt>
            <dd>${formatRupiah(cashAmount)}</dd>
          </div>
          <div class="info-list__row">
            <dt>Alokasi Digital Simulasi</dt>
            <dd>${formatRupiah(digitalAmount)}</dd>
          </div>
          <div class="info-list__row">
            <dt>Total Alokasi / Biaya</dt>
            <dd>${formatRupiah(allocatedTotal)} / ${formatRupiah(state.trip.fare)}</dd>
          </div>
        </dl>
      </article>

      <article class="card">
        <div class="card__header">
          <h2 class="card__title">Status Penyelesaian Simulasi</h2>
          <span class="badge ${statusMeta.badgeClass}" data-testid="simulation-status-badge">
            ${escapeHtml(statusMeta.label)}
          </span>
        </div>

        <p>
          Prototipe ini tidak memproses transaksi nyata maupun memindahkan uang sungguhan.
          Konfirmasi hanya mengubah status simulasi akademik di perangkat Anda.
        </p>

        ${statusSectionHtml}

        <div class="summary-actions">
          ${confirmButtonHtml}
          <button type="button" id="reset-simulation-btn" class="btn btn--danger-outline">
            Ulangi Simulasi
          </button>
        </div>

        ${resetConfirmDialog}
      </article>
    </div>
  `;

  return renderPageShell({
    pageId: 'summary',
    description:
      'Tinjau ringkasan akhir perjalanan, konfirmasi penyelesaian simulasi, atau ulangi simulasi dari awal.',
    contentHtml
  });
}
