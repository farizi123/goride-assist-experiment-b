import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';

import { renderAppHeader } from './components/AppHeader.js';
import { renderStepperNav } from './components/StepperNav.js';
import { renderHomePage } from './pages/HomePage.js';
import { renderDriverVehiclePage } from './pages/DriverVehiclePage.js';
import { renderPickupPage } from './pages/PickupPage.js';
import { renderTripInfoPage } from './pages/TripInfoPage.js';
import {
  renderPaymentBreakdownHtml,
  renderPaymentPage,
  renderPaymentValidationHtml
} from './pages/PaymentPage.js';
import { renderSummaryPage } from './pages/SummaryPage.js';
import { PAGES } from './state/simulationData.js';
import {
  confirmSimulation,
  getState,
  goNextPage,
  goPrevPage,
  resetSimulationState,
  savePickupLocation,
  selectPaymentMethod,
  setCurrentPage,
  setVehicleMatch,
  subscribe,
  updateCombinationField,
  validatePayment
} from './state/store.js';

const PAGE_RENDERERS = {
  home: renderHomePage,
  'driver-vehicle': renderDriverVehiclePage,
  pickup: renderPickupPage,
  'trip-info': renderTripInfoPage,
  payment: renderPaymentPage,
  summary: renderSummaryPage
};

const appRoot = document.getElementById('app');

let lastRenderedPageId = getState().currentPageId;

const uiState = {
  pickupError: null,
  pickupSavedNotice: false,
  pickupDraftLocation: null,
  pickupDraftHint: null,
  showResetConfirm: false
};

function clearTransientUi() {
  uiState.pickupError = null;
  uiState.pickupSavedNotice = false;
  uiState.pickupDraftLocation = null;
  uiState.pickupDraftHint = null;
  uiState.showResetConfirm = false;
}

/**
 * Merender shell aplikasi beserta halaman aktif dan mengelola fokus secara kontekstual.
 * @param {{ focusTargetId?: string }} options
 */
function renderApp(options = {}) {
  const state = getState();
  const renderPage = PAGE_RENDERERS[state.currentPageId] || renderHomePage;

  appRoot.innerHTML = `
    <div class="app-shell">
      ${renderAppHeader()}
      ${renderStepperNav(state.currentPageId)}
      <main id="main-content" class="app-main">
        <div class="container">
          ${renderPage(state, uiState)}
        </div>
      </main>
      <footer class="app-footer">
        <div class="container">
          <p class="app-footer__text">
            GoRide Assist — Prototipe Akademik Eksperimen B (Tahap 3: Pembayaran Simulasi, Konfirmasi Akhir, &amp; Reset).
            Semua data pengemudi, kendaraan, perjalanan, dan pembayaran adalah simulasi.
          </p>
        </div>
      </footer>
    </div>
  `;

  if (options.focusTargetId) {
    const target = document.getElementById(options.focusTargetId);
    target?.focus();
  }
}

/**
 * Memperbarui area rincian, validasi live, status field, dan tombol lanjut pada Halaman Pembayaran
 * tanpa merender ulang input yang sedang diketik pengguna.
 */
function syncPaymentUiInPlace() {
  const state = getState();
  const breakdownEl = document.getElementById('payment-breakdown');
  const feedbackEl = document.getElementById('payment-validation-feedback');
  const nextBtn = document.getElementById('payment-next-btn');

  if (breakdownEl) {
    breakdownEl.innerHTML = renderPaymentBreakdownHtml(state);
  }
  if (feedbackEl) {
    feedbackEl.innerHTML = renderPaymentValidationHtml(state);
  }
  if (nextBtn) {
    nextBtn.disabled = !validatePayment(state).canConfirm;
  }

  const fieldPairs = [
    {
      inputId: 'cash-amount-input',
      errorId: 'cash-amount-error',
      helpId: 'cash-amount-help',
      error: state.payment.cashError
    },
    {
      inputId: 'digital-amount-input',
      errorId: 'digital-amount-error',
      helpId: 'digital-amount-help',
      error: state.payment.digitalError
    }
  ];

  for (const item of fieldPairs) {
    const input = document.getElementById(item.inputId);
    const errEl = document.getElementById(item.errorId);
    if (input) {
      input.classList.toggle('form-input--error', Boolean(item.error));
      input.setAttribute('aria-invalid', item.error ? 'true' : 'false');
      input.setAttribute('aria-describedby', item.error ? `${item.helpId} ${item.errorId}` : item.helpId);
    }
    if (errEl) {
      errEl.textContent = item.error || '';
    }
  }
}

/**
 * Memvalidasi dan menyimpan input titik penjemputan saat pengguna menyimpan atau hendak melangkah maju.
 */
function commitPickupFormFromDom() {
  const locationInput = document.getElementById('pickup-location-input');
  const hintInput = document.getElementById('pickup-hint-input');
  const rawLocation = locationInput ? locationInput.value : getState().trip.pickupLocation;
  const rawHint = hintInput ? hintInput.value : getState().trip.pickupHint;

  const result = savePickupLocation(rawLocation, rawHint);
  if (!result.ok) {
    uiState.pickupError = result.error;
    uiState.pickupSavedNotice = false;
    uiState.pickupDraftLocation = rawLocation;
    uiState.pickupDraftHint = rawHint;
    renderApp({ focusTargetId: 'pickup-location-input' });
    return false;
  }

  clearTransientUi();
  return true;
}

appRoot.addEventListener('input', (event) => {
  if (event.target.id === 'cash-amount-input') {
    updateCombinationField('cash', event.target.value);
    syncPaymentUiInPlace();
    return;
  }

  if (event.target.id === 'digital-amount-input') {
    updateCombinationField('digital', event.target.value);
    syncPaymentUiInPlace();
  }
});

appRoot.addEventListener('submit', (event) => {
  if (event.target.id !== 'pickup-location-form') return;
  event.preventDefault();

  const saved = commitPickupFormFromDom();
  if (saved) {
    uiState.pickupSavedNotice = true;
    renderApp({ focusTargetId: 'save-pickup-btn' });
  }
});

appRoot.addEventListener('click', (event) => {
  const matchButton = event.target.closest('[data-match-choice]');
  if (matchButton) {
    const choice = matchButton.dataset.matchChoice;
    setVehicleMatch(choice);
    const updatedButton = appRoot.querySelector(`[data-match-choice="${choice}"]`);
    updatedButton?.focus();
    return;
  }

  const recheckButton = event.target.closest('[data-action="recheck-vehicle"]');
  if (recheckButton) {
    const infoTarget = document.getElementById('driver-vehicle-info');
    infoTarget?.scrollIntoView({ behavior: 'auto', block: 'start' });
    infoTarget?.focus();
    return;
  }

  const paymentMethodButton = event.target.closest('[data-payment-method]');
  if (paymentMethodButton) {
    const method = paymentMethodButton.dataset.paymentMethod;
    selectPaymentMethod(method);
    const updatedMethodBtn = appRoot.querySelector(`[data-payment-method="${method}"]`);
    updatedMethodBtn?.focus();
    return;
  }

  const fixPageButton = event.target.closest('[data-fix-page]');
  if (fixPageButton) {
    clearTransientUi();
    setCurrentPage(fixPageButton.dataset.fixPage);
    return;
  }

  if (event.target.closest('#confirm-simulation-btn')) {
    const res = confirmSimulation();
    if (res.ok) {
      document.getElementById('page-heading')?.focus();
    }
    return;
  }

  if (event.target.closest('#reset-simulation-btn')) {
    uiState.showResetConfirm = true;
    renderApp({ focusTargetId: 'confirm-reset-btn' });
    return;
  }

  if (event.target.closest('#cancel-reset-btn')) {
    uiState.showResetConfirm = false;
    renderApp({ focusTargetId: 'reset-simulation-btn' });
    return;
  }

  if (event.target.closest('#confirm-reset-btn')) {
    clearTransientUi();
    resetSimulationState();
    return;
  }

  const stepButton = event.target.closest('[data-page-id]');
  if (stepButton) {
    const targetId = stepButton.dataset.pageId;
    const currentState = getState();
    const targetStep = PAGES.find((p) => p.id === targetId)?.step ?? 1;

    if (currentState.currentPageId === 'pickup' && targetStep > 3) {
      if (!commitPickupFormFromDom()) return;
    }

    clearTransientUi();
    setCurrentPage(targetId);
    return;
  }

  const navButton = event.target.closest('[data-nav-action]');
  if (navButton) {
    const action = navButton.dataset.navAction;
    if (action === 'next') {
      if (getState().currentPageId === 'pickup' && !commitPickupFormFromDom()) {
        return;
      }
      if (getState().currentPageId === 'payment' && !validatePayment(getState()).canConfirm) {
        syncPaymentUiInPlace();
        return;
      }
      clearTransientUi();
      goNextPage();
    } else if (action === 'prev') {
      clearTransientUi();
      goPrevPage();
    }
  }
});

subscribe((nextState) => {
  const pageChanged = nextState.currentPageId !== lastRenderedPageId;
  lastRenderedPageId = nextState.currentPageId;
  renderApp(pageChanged ? { focusTargetId: 'page-heading' } : {});
});

renderApp();
