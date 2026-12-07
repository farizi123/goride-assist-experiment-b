import { renderPageShell } from '../components/PageShell.js';
import {
  PAYMENT_METHOD,
  PAYMENT_METHOD_LABELS,
  SIMULATION_STATUS
} from '../state/simulationData.js';
import { validatePayment } from '../state/store.js';
import { escapeHtml, formatRupiah } from '../utils/formatters.js';

/**
 * Merender rincian biaya dan selisih pembayaran secara langsung (UX-05, UX-07).
 */
export function renderPaymentBreakdownHtml(state) {
  const validation = validatePayment(state);
  const fare = state.trip.fare;
  const { method, cashAmount, digitalAmount } = state.payment;
  const { allocatedTotal, difference } = validation;

  let diffLabel = 'Selisih';
  let diffValue = formatRupiah(0);
  let diffRowClass = '';

  if (!method) {
    diffLabel = 'Kekurangan';
    diffValue = formatRupiah(fare);
    diffRowClass = 'diff-row--short';
  } else if (difference > 0) {
    diffLabel = 'Kekurangan';
    diffValue = formatRupiah(difference);
    diffRowClass = 'diff-row--short';
  } else if (difference < 0) {
    diffLabel = 'Kelebihan';
    diffValue = formatRupiah(Math.abs(difference));
    diffRowClass = 'diff-row--over';
  } else if (validation.canConfirm) {
    diffLabel = 'Selisih';
    diffValue = `${formatRupiah(0)} (Tepat)`;
    diffRowClass = 'diff-row--exact';
  }

  return `
    <dl class="info-list">
      <div class="info-list__row">
        <dt>Biaya Perjalanan</dt>
        <dd>${formatRupiah(fare)}</dd>
      </div>
      <div class="info-list__row">
        <dt>Metode Terpilih</dt>
        <dd>${method ? escapeHtml(PAYMENT_METHOD_LABELS[method]) : 'Belum dipilih'}</dd>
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
        <dt>Total Alokasi</dt>
        <dd>${formatRupiah(allocatedTotal)}</dd>
      </div>
      <div class="info-list__row ${diffRowClass}">
        <dt>${diffLabel}</dt>
        <dd>${diffValue}</dd>
      </div>
    </dl>
  `;
}

/**
 * Merender pesan validasi pembayaran pada live region (aria-live="polite").
 */
export function renderPaymentValidationHtml(state) {
  const validation = validatePayment(state);
  const alertClass =
    validation.statusType === 'success'
      ? 'alert--success'
      : validation.statusType === 'danger'
        ? 'alert--danger'
        : 'alert--warning';

  const title = validation.canConfirm
    ? 'Alokasi pembayaran valid'
    : 'Status Validasi Pembayaran';

  return `
    <div id="payment-confirm-reason" class="alert ${alertClass}" role="status" aria-live="polite" aria-atomic="true">
      <p class="alert__title">${title}</p>
      <p class="alert__body">${escapeHtml(validation.message)}</p>
    </div>
  `;
}

/**
 * Halaman 5: Pembayaran — UX-05 (biaya), UX-06 (metode), UX-07 (validasi integer & selisih).
 */
export function renderPaymentPage(state) {
  const isCompleted = state.completionStatus === SIMULATION_STATUS.COMPLETED;
  const { method, cashInput, digitalInput, cashError, digitalError } = state.payment;
  const validation = validatePayment(state);

  const completedBanner = isCompleted
    ? `
      <div class="alert alert--success" role="status" style="margin-bottom: var(--space-4);">
        <p class="alert__title">Simulasi sudah selesai dikonfirmasi</p>
        <p class="alert__body">
          Data pembayaran dikunci untuk menjaga konsistensi ringkasan akhir. Gunakan tombol
          <strong>Ulangi Simulasi</strong> pada halaman Ringkasan Akhir untuk memulai ulang.
        </p>
      </div>
    `
    : '';

  const methodOptions = [
    {
      id: PAYMENT_METHOD.CASH,
      title: 'Tunai',
      desc: `Otomatis mengisi ${formatRupiah(state.trip.fare)} ke Tunai (Digital simulasi Rp0).`
    },
    {
      id: PAYMENT_METHOD.DIGITAL,
      title: 'Digital simulasi',
      desc: `Otomatis mengisi ${formatRupiah(state.trip.fare)} ke Digital simulasi (Tunai Rp0).`
    },
    {
      id: PAYMENT_METHOD.COMBINATION,
      title: 'Kombinasi (Tunai + Digital simulasi)',
      desc: `Isi nominal Tunai dan Digital simulasi masing-masing > Rp0 hingga tepat ${formatRupiah(state.trip.fare)}.`
    }
  ];

  const methodButtonsHtml = methodOptions
    .map((option) => {
      const selected = method === option.id;
      return `
        <button
          type="button"
          class="method-option ${selected ? 'method-option--selected' : ''}"
          data-payment-method="${option.id}"
          aria-pressed="${selected ? 'true' : 'false'}"
          ${isCompleted ? 'disabled' : ''}
        >
          <span class="method-option__title">${selected ? '● ' : '○ '}${escapeHtml(option.title)}</span>
          <span class="method-option__desc">${escapeHtml(option.desc)}</span>
        </button>
      `;
    })
    .join('');

  const isCombination = method === PAYMENT_METHOD.COMBINATION;
  const combinationInputsHtml = isCombination
    ? `
      <div class="allocation-grid">
        <div class="form-field">
          <label class="form-label" for="cash-amount-input">
            Nominal Tunai (Rupiah) <span class="form-required" aria-hidden="true">*</span>
          </label>
          <input
            id="cash-amount-input"
            name="cashAmount"
            type="text"
            inputmode="numeric"
            autocomplete="off"
            class="form-input ${cashError ? 'form-input--error' : ''}"
            placeholder="Contoh: 10000"
            value="${escapeHtml(cashInput)}"
            aria-required="true"
            aria-invalid="${cashError ? 'true' : 'false'}"
            aria-describedby="cash-amount-help${cashError ? ' cash-amount-error' : ''}"
            ${isCompleted ? 'disabled' : ''}
          />
          <p id="cash-amount-help" class="form-help">Integer Rupiah &gt; 0 (tanpa titik/desimal/huruf).</p>
          <p id="cash-amount-error" class="form-error" role="alert">${cashError ? escapeHtml(cashError) : ''}</p>
        </div>

        <div class="form-field">
          <label class="form-label" for="digital-amount-input">
            Nominal Digital Simulasi (Rupiah) <span class="form-required" aria-hidden="true">*</span>
          </label>
          <input
            id="digital-amount-input"
            name="digitalAmount"
            type="text"
            inputmode="numeric"
            autocomplete="off"
            class="form-input ${digitalError ? 'form-input--error' : ''}"
            placeholder="Contoh: 8000"
            value="${escapeHtml(digitalInput)}"
            aria-required="true"
            aria-invalid="${digitalError ? 'true' : 'false'}"
            aria-describedby="digital-amount-help${digitalError ? ' digital-amount-error' : ''}"
            ${isCompleted ? 'disabled' : ''}
          />
          <p id="digital-amount-help" class="form-help">Integer Rupiah &gt; 0 (tanpa titik/desimal/huruf).</p>
          <p id="digital-amount-error" class="form-error" role="alert">${digitalError ? escapeHtml(digitalError) : ''}</p>
        </div>
      </div>
    `
    : `
      <div class="scaffold-box">
        <p class="scaffold-box__title">Aturan Pengisian Otomatis &amp; Reset Metode</p>
        <p class="scaffold-box__text">
          Memilih Tunai atau Digital simulasi otomatis mengisi total biaya (${formatRupiah(state.trip.fare)})
          dan mengatur metode yang tidak digunakan ke Rp0. Pilih Kombinasi bila ingin membagi nominal secara manual.
        </p>
      </div>
    `;

  const contentHtml = `
    ${completedBanner}
    <div class="card-grid card-grid--two">
      <article class="card">
        <div class="card__header">
          <h2 class="card__title">Pilih Metode Pembayaran Simulasi</h2>
          <span class="badge badge--neutral">Tanpa Transaksi Nyata</span>
        </div>

        <fieldset class="match-fieldset">
          <legend class="match-legend">Pilih satu metode pembayaran simulasi:</legend>
          <div class="payment-methods">
            ${methodButtonsHtml}
          </div>
        </fieldset>

        ${combinationInputsHtml}

        <div class="scaffold-box">
          <p class="scaffold-box__title">Perlindungan Data Sensitif</p>
          <p class="scaffold-box__text">
            Prototipe ini tidak pernah meminta PIN, OTP, kata sandi, nomor kartu/rekening, ataupun menampilkan QR transaksi nyata.
          </p>
        </div>
      </article>

      <article class="card">
        <div class="card__header">
          <h2 class="card__title">Rincian Biaya &amp; Alokasi</h2>
          <span class="badge badge--accent">Integer Rupiah</span>
        </div>

        <div id="payment-breakdown">
          ${renderPaymentBreakdownHtml(state)}
        </div>

        <div id="payment-validation-feedback">
          ${renderPaymentValidationHtml(state)}
        </div>
      </article>
    </div>
  `;

  return renderPageShell({
    pageId: 'payment',
    description:
      'Tinjau biaya perjalanan Rp18.000, pilih metode pembayaran simulasi, dan pastikan alokasi tepat sebelum konfirmasi.',
    contentHtml,
    primaryCtaLabel: 'Konfirmasi Pembayaran & Lanjut ke Ringkasan →',
    nextId: 'payment-next-btn',
    nextDisabled: !validation.canConfirm,
    nextDescribedBy: 'payment-confirm-reason'
  });
}
