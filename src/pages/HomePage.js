import { renderPageShell } from '../components/PageShell.js';
import {
  PAYMENT_METHOD_LABELS,
  SIMULATION_STATUS_META,
  VEHICLE_MATCH_META
} from '../state/simulationData.js';
import { escapeHtml, formatRupiah } from '../utils/formatters.js';

/**
 * Halaman 1: Beranda — identitas aplikasi, ringkasan simulasi terkini, dan CTA memulai simulasi.
 */
export function renderHomePage(state) {
  const pickupDisplay = state.trip.pickupLocation.trim()
    ? escapeHtml(state.trip.pickupLocation)
    : 'Belum diisi (diisi pada halaman Titik Penjemputan)';

  const hintDisplay = state.trip.pickupHint.trim()
    ? escapeHtml(state.trip.pickupHint)
    : 'Tidak ada';

  const matchMeta = VEHICLE_MATCH_META[state.vehicleMatch] || VEHICLE_MATCH_META.unselected;
  const statusMeta =
    SIMULATION_STATUS_META[state.completionStatus] || SIMULATION_STATUS_META.pending;
  const paymentDisplay = state.payment.method
    ? `${PAYMENT_METHOD_LABELS[state.payment.method]} (${formatRupiah(state.payment.allocatedTotal)})`
    : 'Belum dipilih';

  const contentHtml = `
    <div class="card-grid card-grid--two">
      <article class="card">
        <div class="card__header">
          <h2 class="card__title">Tentang GoRide Assist</h2>
          <span class="badge badge--accent">Eksperimen B</span>
        </div>
        <p>
          GoRide Assist adalah prototipe web pendamping untuk mempelajari bagaimana kejelasan informasi
          pengemudi dan kendaraan, titik penjemputan, serta simulasi metode pembayaran membantu perjalanan
          berlangsung lebih jelas.
        </p>
        <div class="scaffold-box">
          <p class="scaffold-box__title">Batas Simulasi Akademik</p>
          <p class="scaffold-box__text">
            Bukan aplikasi resmi Gojek. Tidak terhubung ke API, GPS real-time, maupun transaksi pembayaran nyata.
          </p>
        </div>
      </article>

      <article class="card">
        <div class="card__header">
          <h2 class="card__title">Ringkasan Perjalanan Simulasi</h2>
          <span class="badge ${statusMeta.badgeClass}">${escapeHtml(statusMeta.label)}</span>
        </div>
        <dl class="info-list">
          <div class="info-list__row">
            <dt>ID Trip</dt>
            <dd>${escapeHtml(state.trip.id)}</dd>
          </div>
          <div class="info-list__row">
            <dt>Layanan</dt>
            <dd>${escapeHtml(state.trip.serviceLabel)}</dd>
          </div>
          <div class="info-list__row">
            <dt>Status Pencocokan Kendaraan</dt>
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
            <dt>Pembayaran Simulasi</dt>
            <dd>${escapeHtml(paymentDisplay)}</dd>
          </div>
          <div class="info-list__row">
            <dt>Total Biaya Simulasi</dt>
            <dd>${formatRupiah(state.trip.fare)}</dd>
          </div>
        </dl>
      </article>
    </div>
  `;

  return renderPageShell({
    pageId: 'home',
    description:
      'Ringkasan awal perjalanan simulasi sebelum memeriksa detail pengemudi, titik penjemputan, dan pembayaran.',
    contentHtml,
    primaryCtaLabel: 'Mulai Simulasi →'
  });
}
