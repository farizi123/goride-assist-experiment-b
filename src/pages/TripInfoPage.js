import { renderPageShell } from '../components/PageShell.js';
import {
  SIMULATION_STATUS_META,
  VEHICLE_MATCH_META,
  VEHICLE_MATCH_STATUS
} from '../state/simulationData.js';
import { escapeHtml, formatRupiah } from '../utils/formatters.js';

/**
 * Halaman 4: Informasi Perjalanan — UX-09 (detail perjalanan dinamis dari state & panduan keselamatan).
 */
export function renderTripInfoPage(state) {
  const pickupDisplay = state.trip.pickupLocation.trim()
    ? escapeHtml(state.trip.pickupLocation)
    : 'Belum diisi';
  const hintDisplay = state.trip.pickupHint.trim()
    ? escapeHtml(state.trip.pickupHint)
    : 'Tidak ada petunjuk tambahan';

  const matchMeta = VEHICLE_MATCH_META[state.vehicleMatch] || VEHICLE_MATCH_META.unselected;
  const statusMeta =
    SIMULATION_STATUS_META[state.completionStatus] || SIMULATION_STATUS_META.pending;

  const mismatchWarning =
    state.vehicleMatch === VEHICLE_MATCH_STATUS.MISMATCH
      ? `
        <div class="alert alert--danger" role="alert">
          <p class="alert__title">Perhatian: Kendaraan ditandai tidak cocok</p>
          <p class="alert__body">
            Jangan mengasumsikan kendaraan tersebut benar. Kembali ke halaman Pengemudi &amp; Kendaraan
            untuk memeriksa ulang identitas sebelum melanjutkan simulasi.
          </p>
        </div>
      `
      : '';

  const contentHtml = `
    <div class="card-grid card-grid--two">
      <article class="card">
        <div class="card__header">
          <h2 class="card__title">Detail Perjalanan Simulasi</h2>
          <span class="badge ${statusMeta.badgeClass}">${escapeHtml(statusMeta.label)}</span>
        </div>
        <dl class="info-list">
          <div class="info-list__row">
            <dt>Titik Penjemputan</dt>
            <dd>${pickupDisplay}</dd>
          </div>
          <div class="info-list__row">
            <dt>Petunjuk Lokasi</dt>
            <dd>${hintDisplay}</dd>
          </div>
          <div class="info-list__row">
            <dt>Tujuan Simulasi</dt>
            <dd>${escapeHtml(state.trip.destination)}</dd>
          </div>
          <div class="info-list__row">
            <dt>Nama Pengemudi</dt>
            <dd>${escapeHtml(state.driver.displayName)}</dd>
          </div>
          <div class="info-list__row">
            <dt>Jenis Kendaraan</dt>
            <dd>${escapeHtml(state.vehicle.model)}</dd>
          </div>
          <div class="info-list__row">
            <dt>Total Biaya Simulasi</dt>
            <dd>${formatRupiah(state.trip.fare)}</dd>
          </div>
          <div class="info-list__row">
            <dt>Status Pencocokan Kendaraan</dt>
            <dd>
              <span class="badge ${matchMeta.badgeClass}">${escapeHtml(matchMeta.label)}</span>
            </dd>
          </div>
        </dl>
        ${mismatchWarning}
      </article>

      <article class="card">
        <div class="card__header">
          <h2 class="card__title">Informasi Keselamatan Perjalanan</h2>
          <span class="badge badge--warning">Panduan Pengguna</span>
        </div>
        <ul class="safety-list">
          <li>Selalu cocokkan identitas pengemudi (ID dan nama tampilan simulasi) sebelum memulai perjalanan.</li>
          <li>Pastikan jenis, warna, dan nomor polisi kendaraan yang datang sesuai dengan informasi pada aplikasi.</li>
          <li>Jika kendaraan tidak sesuai, jangan mengasumsikan kendaraan tersebut benar dan tunda keberangkatan.</li>
          <li>Sistem ini tidak melakukan pelacakan GPS atau navigasi real-time; seluruh data bersifat simulasi tekstual.</li>
        </ul>
      </article>
    </div>
  `;

  return renderPageShell({
    pageId: 'trip-info',
    description:
      'Tinjau informasi perjalanan terkini dan panduan keselamatan sebelum melangkah ke tahap pembayaran simulasi.',
    contentHtml
  });
}
