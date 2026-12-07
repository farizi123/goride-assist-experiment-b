import {
  PAGES,
  PAYMENT_METHOD,
  SIMULATION_STATUS,
  SIMULATION_STATUS_META,
  VEHICLE_MATCH_STATUS,
  createInitialSimulationState
} from './simulationData.js';
import { formatRupiah } from '../utils/formatters.js';

export const STORAGE_KEY = 'goride_assist_experiment_b_state_v1';

const VALID_MATCH_VALUES = new Set(Object.values(VEHICLE_MATCH_STATUS));
const VALID_PAYMENT_METHODS = new Set([
  PAYMENT_METHOD.UNSELECTED,
  PAYMENT_METHOD.CASH,
  PAYMENT_METHOD.DIGITAL,
  PAYMENT_METHOD.COMBINATION
]);

function getStorage(customStorage) {
  if (customStorage) return customStorage;
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  if (typeof globalThis !== 'undefined' && globalThis.localStorage) {
    return globalThis.localStorage;
  }
  return null;
}

/**
 * Memvalidasi input teks lokasi penjemputan wajib (tidak boleh kosong atau spasi saja).
 * @param {string} rawLocation
 * @returns {{ valid: boolean, normalizedLocation: string, error: string | null }}
 */
export function validatePickupLocation(rawLocation) {
  const normalizedLocation = typeof rawLocation === 'string' ? rawLocation.trim() : '';
  if (!normalizedLocation) {
    return {
      valid: false,
      normalizedLocation: '',
      error: 'Lokasi penjemputan wajib diisi dan tidak boleh hanya berupa spasi.'
    };
  }
  return {
    valid: true,
    normalizedLocation,
    error: null
  };
}

/**
 * Memparsing nominal Rupiah sebagai integer non-negatif tanpa floating point.
 * Menolak kosong, spasi saja, negatif, desimal, atau karakter non-numerik.
 * @param {string | number} rawValue
 * @returns {{ valid: boolean, value: number | null, error: string | null }}
 */
export function parseIntegerRupiah(rawValue) {
  if (typeof rawValue === 'number') {
    if (!Number.isInteger(rawValue)) {
      return {
        valid: false,
        value: null,
        error: 'Nominal harus berupa bilangan bulat Rupiah (tanpa desimal).'
      };
    }
    if (rawValue < 0) {
      return {
        valid: false,
        value: null,
        error: 'Nominal tidak boleh bernilai negatif.'
      };
    }
    return { valid: true, value: rawValue, error: null };
  }

  if (typeof rawValue !== 'string') {
    return {
      valid: false,
      value: null,
      error: 'Nominal harus berupa angka Rupiah bulat yang valid.'
    };
  }

  const trimmed = rawValue.trim();
  if (!trimmed) {
    return {
      valid: false,
      value: null,
      error: 'Nominal wajib diisi dengan angka Rupiah bulat.'
    };
  }

  if (trimmed.startsWith('-')) {
    return {
      valid: false,
      value: null,
      error: 'Nominal tidak boleh bernilai negatif.'
    };
  }

  if (!/^\d+$/.test(trimmed)) {
    return {
      valid: false,
      value: null,
      error: 'Nominal harus berupa angka Rupiah bulat yang valid (tanpa huruf, spasi, atau desimal).'
    };
  }

  const parsed = Number.parseInt(trimmed, 10);
  if (!Number.isSafeInteger(parsed)) {
    return {
      valid: false,
      value: null,
      error: 'Nominal melebihi batas angka yang dapat diproses.'
    };
  }

  return { valid: true, value: parsed, error: null };
}

/**
 * Mengevaluasi validitas alokasi pembayaran berdasarkan metode, nominal integer, dan total biaya.
 */
export function validatePayment(targetState) {
  const fare = targetState.trip.fare;
  const payment = targetState.payment;
  const method = payment.method;

  if (!method) {
    return {
      canConfirm: false,
      statusType: 'warning',
      message: 'Pilih salah satu metode pembayaran simulasi terlebih dahulu.',
      allocatedTotal: 0,
      difference: fare
    };
  }

  const allocatedTotal = payment.cashAmount + payment.digitalAmount;
  const difference = fare - allocatedTotal;

  if (method === PAYMENT_METHOD.CASH) {
    const validCash = payment.cashAmount === fare && payment.digitalAmount === 0;
    return {
      canConfirm: validCash,
      statusType: validCash ? 'success' : 'danger',
      message: validCash
        ? `Metode Tunai dipilih dengan alokasi otomatis ${formatRupiah(fare)}.`
        : 'Alokasi Tunai harus sama dengan total biaya.',
      allocatedTotal,
      difference
    };
  }

  if (method === PAYMENT_METHOD.DIGITAL) {
    const validDigital = payment.digitalAmount === fare && payment.cashAmount === 0;
    return {
      canConfirm: validDigital,
      statusType: validDigital ? 'success' : 'danger',
      message: validDigital
        ? `Metode Digital simulasi dipilih dengan alokasi otomatis ${formatRupiah(fare)}.`
        : 'Alokasi Digital simulasi harus sama dengan total biaya.',
      allocatedTotal,
      difference
    };
  }


// Metode Kombinasi
if (
  payment.cashError?.includes('lebih dari Rp0') ||
  payment.digitalError?.includes('lebih dari Rp0') ||
  payment.cashAmount <= 0 ||
  payment.digitalAmount <= 0
) {
  return {
    canConfirm: false,
    statusType: 'danger',
    message:
      'Pada pembayaran kombinasi, nominal Tunai dan Digital simulasi masing-masing wajib lebih dari Rp0.',
    allocatedTotal,
    difference
  };
}

if (payment.cashError || payment.digitalError) {
  return {
    canConfirm: false,
    statusType: 'danger',
    message: 'Perbaiki input nominal kombinasi agar berupa bilangan bulat non-negatif yang valid.',
    allocatedTotal,
    difference
  };
}

  if (payment.cashAmount <= 0 || payment.digitalAmount <= 0) {
    return {
      canConfirm: false,
      statusType: 'danger',
      message:
        'Pada pembayaran kombinasi, nominal Tunai dan Digital simulasi masing-masing wajib lebih dari Rp0.',
      allocatedTotal,
      difference
    };
  }

  if (difference > 0) {
    return {
      canConfirm: false,
      statusType: 'warning',
      message: `Alokasi masih kurang ${formatRupiah(difference)} dari total biaya ${formatRupiah(fare)}.`,
      allocatedTotal,
      difference
    };
  }

  if (difference < 0) {
    return {
      canConfirm: false,
      statusType: 'danger',
      message: `Alokasi melebihi total biaya sebesar ${formatRupiah(Math.abs(difference))}.`,
      allocatedTotal,
      difference
    };
  }

  return {
    canConfirm: true,
    statusType: 'success',
    message: `Total alokasi kombinasi tepat ${formatRupiah(fare)}. Siap ditinjau untuk konfirmasi simulasi.`,
    allocatedTotal,
    difference: 0
  };
}

/**
 * Memeriksa seluruh 6 syarat agar tombol Konfirmasi Simulasi pada Ringkasan Akhir dapat aktif.
 */
export function canCompleteSimulation(targetState) {
  const blockers = [];

  if (targetState.completionStatus === SIMULATION_STATUS.COMPLETED) {
    blockers.push({
      code: 'already-completed',
      message: 'Simulasi sudah dikonfirmasi selesai sebelumnya.',
      targetPageId: 'summary',
      targetLabel: 'Ringkasan Akhir'
    });
  }

  if (targetState.vehicleMatch !== VEHICLE_MATCH_STATUS.MATCHED) {
    const msg =
      targetState.vehicleMatch === VEHICLE_MATCH_STATUS.MISMATCH
        ? 'Kendaraan berstatus Tidak cocok. Periksa kembali dan pastikan kendaraan cocok sebelum menyelesaikan simulasi.'
        : 'Status pencocokan kendaraan belum diperiksa (pilih Cocok pada halaman Pengemudi & Kendaraan).';
    blockers.push({
      code: 'vehicle-not-matched',
      message: msg,
      targetPageId: 'driver-vehicle',
      targetLabel: 'Periksa Pengemudi & Kendaraan'
    });
  }

  if (!validatePickupLocation(targetState.trip.pickupLocation).valid) {
    blockers.push({
      code: 'pickup-missing',
      message: 'Lokasi penjemputan belum diisi atau belum valid.',
      targetPageId: 'pickup',
      targetLabel: 'Isi Titik Penjemputan'
    });
  }

  const paymentValidation = validatePayment(targetState);
  if (!targetState.payment.method) {
    blockers.push({
      code: 'payment-method-missing',
      message: 'Metode pembayaran simulasi belum dipilih.',
      targetPageId: 'payment',
      targetLabel: 'Pilih Metode Pembayaran'
    });
  } else if (!paymentValidation.canConfirm) {
    blockers.push({
      code: 'payment-invalid',
      message: paymentValidation.message,
      targetPageId: 'payment',
      targetLabel: 'Perbaiki Pembayaran'
    });
  }

  return {
    canComplete: blockers.length === 0,
    blockers
  };
}

function hydratePaymentFromParsed(rawPayment, fare) {
  const defaultPayment = createInitialSimulationState().payment;
  if (!rawPayment || !VALID_PAYMENT_METHODS.has(rawPayment.method) || !rawPayment.method) {
    return defaultPayment;
  }

  if (rawPayment.method === PAYMENT_METHOD.CASH) {
    return {
      method: PAYMENT_METHOD.CASH,
      cashAmount: fare,
      digitalAmount: 0,
      cashInput: String(fare),
      digitalInput: '0',
      cashError: null,
      digitalError: null,
      allocatedTotal: fare,
      difference: 0
    };
  }

  if (rawPayment.method === PAYMENT_METHOD.DIGITAL) {
    return {
      method: PAYMENT_METHOD.DIGITAL,
      cashAmount: 0,
      digitalAmount: fare,
      cashInput: '0',
      digitalInput: String(fare),
      cashError: null,
      digitalError: null,
      allocatedTotal: fare,
      difference: 0
    };
  }

  // Combination
  const cashParsed = parseIntegerRupiah(rawPayment.cashAmount);
  const digitalParsed = parseIntegerRupiah(rawPayment.digitalAmount);
  const cashAmount = cashParsed.valid ? cashParsed.value : 0;
  const digitalAmount = digitalParsed.valid ? digitalParsed.value : 0;
  const allocatedTotal = cashAmount + digitalAmount;

  return {
    method: PAYMENT_METHOD.COMBINATION,
    cashAmount,
    digitalAmount,
    cashInput: typeof rawPayment.cashInput === 'string' ? rawPayment.cashInput : String(cashAmount),
    digitalInput:
      typeof rawPayment.digitalInput === 'string' ? rawPayment.digitalInput : String(digitalAmount),
    cashError: cashParsed.valid ? null : cashParsed.error,
    digitalError: digitalParsed.valid ? null : digitalParsed.error,
    allocatedTotal,
    difference: fare - allocatedTotal
  };
}

/**
 * Memuat state simulasi dari LocalStorage dengan validasi ketat agar data korup tidak membuat error.
 */
export function loadPersistedState(customStorage = null) {
  const fallback = createInitialSimulationState();
  const storage = getStorage(customStorage);
  if (!storage) return fallback;

  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);

    const validPage = PAGES.some((page) => page.id === parsed?.currentPageId);
    const validMatch = VALID_MATCH_VALUES.has(parsed?.vehicleMatch)
      ? parsed.vehicleMatch
      : fallback.vehicleMatch;

    const pickupCheck = validatePickupLocation(parsed?.trip?.pickupLocation);
    const pickupHint =
      typeof parsed?.trip?.pickupHint === 'string' ? parsed.trip.pickupHint.trim() : '';

    const payment = hydratePaymentFromParsed(parsed?.payment, fallback.trip.fare);

    const draftState = {
      ...fallback,
      currentPageId: validPage ? parsed.currentPageId : fallback.currentPageId,
      vehicleMatch: validMatch,
      trip: {
        ...fallback.trip,
        pickupLocation: pickupCheck.valid ? pickupCheck.normalizedLocation : '',
        pickupHint: pickupCheck.valid ? pickupHint : ''
      },
      payment,
      completionStatus: SIMULATION_STATUS.PENDING
    };

    const wantsCompleted = parsed?.completionStatus === SIMULATION_STATUS.COMPLETED;
    const canBeCompleted = wantsCompleted && canCompleteSimulation(draftState).canComplete;
    const finalStatus = canBeCompleted ? SIMULATION_STATUS.COMPLETED : SIMULATION_STATUS.PENDING;

    return {
      ...draftState,
      completionStatus: finalStatus,
      trip: {
        ...draftState.trip,
        status: SIMULATION_STATUS_META[finalStatus].label
      }
    };
  } catch {
    return fallback;
  }
}

let state = loadPersistedState();
const listeners = new Set();

function persistState(customStorage = null) {
  const storage = getStorage(customStorage);
  if (!storage) return;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Abaikan kegagalan storage pada mode privat/terbatas.
  }
}

function notify() {
  for (const listener of listeners) {
    listener(state);
  }
}

/** Mengembalikan state simulasi saat ini. */
export function getState() {
  return state;
}

/** Memulihkan ulang state in-memory dari LocalStorage. */
export function reloadFromStorage(customStorage = null) {
  state = loadPersistedState(customStorage);
  notify();
  return state;
}

/**
 * Mengatur ulang seluruh state ke kondisi awal dan menghapus data simulasi lama dari LocalStorage.
 */
export function resetSimulationState(customStorage = null) {
  const storage = getStorage(customStorage);
  if (storage) {
    try {
      storage.removeItem(STORAGE_KEY);
    } catch {
      // Abaikan error storage terbatas.
    }
  }
  state = createInitialSimulationState();
  notify();
  return state;
}

/** Mengubah halaman aktif jika ID halaman valid. */
export function setCurrentPage(pageId, customStorage = null) {
  if (!PAGES.some((page) => page.id === pageId)) return;
  if (state.currentPageId === pageId) return;
  state = { ...state, currentPageId: pageId };
  persistState(customStorage);
  notify();
}

/** Berpindah ke halaman berikutnya dalam urutan 6 halaman. */
export function goNextPage(customStorage = null) {
  const index = PAGES.findIndex((page) => page.id === state.currentPageId);
  if (index >= 0 && index < PAGES.length - 1) {
    setCurrentPage(PAGES[index + 1].id, customStorage);
  }
}

/** Berpindah ke halaman sebelumnya dalam urutan 6 halaman. */
export function goPrevPage(customStorage = null) {
  const index = PAGES.findIndex((page) => page.id === state.currentPageId);
  if (index > 0) {
    setCurrentPage(PAGES[index - 1].id, customStorage);
  }
}

/**
 * Menyimpan pilihan status pencocokan kendaraan pengguna ('matched' | 'mismatch' | 'unselected').
 */
export function setVehicleMatch(nextMatch, customStorage = null) {
  if (state.completionStatus === SIMULATION_STATUS.COMPLETED) {
    return { ok: false, error: 'Simulasi sudah selesai. Ulangi simulasi untuk mengubah data.' };
  }
  if (!VALID_MATCH_VALUES.has(nextMatch)) {
    return { ok: false, error: 'Status pencocokan kendaraan tidak valid.' };
  }
  state = {
    ...state,
    vehicleMatch: nextMatch
  };
  persistState(customStorage);
  notify();
  return { ok: true, vehicleMatch: state.vehicleMatch };
}

/**
 * Memvalidasi dan menyimpan titik penjemputan wajib serta petunjuk lokasi opsional.
 */
export function savePickupLocation(rawLocation, rawHint = '', customStorage = null) {
  if (state.completionStatus === SIMULATION_STATUS.COMPLETED) {
    return { ok: false, error: 'Simulasi sudah selesai. Ulangi simulasi untuk mengubah data.' };
  }
  const check = validatePickupLocation(rawLocation);
  if (!check.valid) {
    return { ok: false, error: check.error };
  }

  const normalizedHint = typeof rawHint === 'string' ? rawHint.trim() : '';
  state = {
    ...state,
    trip: {
      ...state.trip,
      pickupLocation: check.normalizedLocation,
      pickupHint: normalizedHint
    }
  };
  persistState(customStorage);
  notify();
  return {
    ok: true,
    pickupLocation: state.trip.pickupLocation,
    pickupHint: state.trip.pickupHint
  };
}

/**
 * Memilih metode pembayaran simulasi dan mereset alokasi metode yang tidak digunakan menjadi Rp0.
 */
export function selectPaymentMethod(method, customStorage = null) {
  if (state.completionStatus === SIMULATION_STATUS.COMPLETED) {
    return { ok: false, error: 'Simulasi sudah selesai. Ulangi simulasi untuk mengubah pembayaran.' };
  }
  if (!VALID_PAYMENT_METHODS.has(method) || !method) {
    return { ok: false, error: 'Metode pembayaran tidak valid.' };
  }

  const fare = state.trip.fare;
  let nextPayment;

  if (method === PAYMENT_METHOD.CASH) {
    nextPayment = {
      method: PAYMENT_METHOD.CASH,
      cashAmount: fare,
      digitalAmount: 0,
      cashInput: String(fare),
      digitalInput: '0',
      cashError: null,
      digitalError: null,
      allocatedTotal: fare,
      difference: 0
    };
  } else if (method === PAYMENT_METHOD.DIGITAL) {
    nextPayment = {
      method: PAYMENT_METHOD.DIGITAL,
      cashAmount: 0,
      digitalAmount: fare,
      cashInput: '0',
      digitalInput: String(fare),
      cashError: null,
      digitalError: null,
      allocatedTotal: fare,
      difference: 0
    };
  } else {
    // Saat berpindah ke Kombinasi, reset nilai lama agar tidak ada sisa nominal metode sebelumnya.
    nextPayment = {
      method: PAYMENT_METHOD.COMBINATION,
      cashAmount: 0,
      digitalAmount: 0,
      cashInput: '',
      digitalInput: '',
      cashError: null,
      digitalError: null,
      allocatedTotal: 0,
      difference: fare
    };
  }

  state = {
    ...state,
    payment: nextPayment
  };
  persistState(customStorage);
  notify();
  return { ok: true, payment: state.payment };
}

/**
 * Memperbarui salah satu field nominal pada mode Kombinasi (digunakan saat mengetik langsung di UI).
 */
export function updateCombinationField(field, rawValue, customStorage = null) {
  if (state.completionStatus === SIMULATION_STATUS.COMPLETED) {
    return { ok: false, error: 'Simulasi sudah selesai.' };
  }
  if (state.payment.method !== PAYMENT_METHOD.COMBINATION) {
    return { ok: false, error: 'Input manual hanya tersedia pada metode Kombinasi.' };
  }
  if (field !== 'cash' && field !== 'digital') {
    return { ok: false, error: 'Field alokasi tidak dikenal.' };
  }

  const parsed = parseIntegerRupiah(rawValue);
  const fare = state.trip.fare;
  const rawStr = typeof rawValue === 'string' ? rawValue : String(rawValue ?? '');

  const nextPayment = {
    ...state.payment,
    cashInput: field === 'cash' ? rawStr : state.payment.cashInput,
    digitalInput: field === 'digital' ? rawStr : state.payment.digitalInput,
    cashAmount: field === 'cash' ? (parsed.valid ? parsed.value : 0) : state.payment.cashAmount,
    digitalAmount:
      field === 'digital' ? (parsed.valid ? parsed.value : 0) : state.payment.digitalAmount,
    cashError: field === 'cash' ? (parsed.valid ? null : parsed.error) : state.payment.cashError,
    digitalError:
      field === 'digital' ? (parsed.valid ? null : parsed.error) : state.payment.digitalError
  };

  if (parsed.valid && parsed.value === 0) {
    const zeroError = 'Nominal pada pembayaran kombinasi harus lebih dari Rp0.';
    if (field === 'cash') nextPayment.cashError = zeroError;
    if (field === 'digital') nextPayment.digitalError = zeroError;
  }

  nextPayment.allocatedTotal = nextPayment.cashAmount + nextPayment.digitalAmount;
  nextPayment.difference = fare - nextPayment.allocatedTotal;

  state = {
    ...state,
    payment: nextPayment
  };
  persistState(customStorage);
  return {
    ok: parsed.valid,
    payment: state.payment,
    validation: validatePayment(state)
  };
}

/**
 * Menetapkan nominal Kombinasi secara menyeluruh (menolak angka negatif atau non-numerik).
 */
export function setCombinationAmounts(rawCash, rawDigital, customStorage = null) {
  if (state.completionStatus === SIMULATION_STATUS.COMPLETED) {
    return { ok: false, error: 'Simulasi sudah selesai.' };
  }
  if (state.payment.method !== PAYMENT_METHOD.COMBINATION) {
    return { ok: false, error: 'Pilih metode Kombinasi terlebih dahulu.' };
  }

  const cashCheck = parseIntegerRupiah(rawCash);
  const digitalCheck = parseIntegerRupiah(rawDigital);

  if (!cashCheck.valid || !digitalCheck.valid) {
    return {
      ok: false,
      error: cashCheck.error || digitalCheck.error,
      cashError: cashCheck.error,
      digitalError: digitalCheck.error
    };
  }

  const fare = state.trip.fare;
  const allocatedTotal = cashCheck.value + digitalCheck.value;

  state = {
    ...state,
    payment: {
      method: PAYMENT_METHOD.COMBINATION,
      cashAmount: cashCheck.value,
      digitalAmount: digitalCheck.value,
      cashInput: String(cashCheck.value),
      digitalInput: String(digitalCheck.value),
      cashError: cashCheck.value <= 0 ? 'Nominal tunai kombinasi harus lebih dari Rp0.' : null,
      digitalError:
        digitalCheck.value <= 0 ? 'Nominal digital kombinasi harus lebih dari Rp0.' : null,
      allocatedTotal,
      difference: fare - allocatedTotal
    }
  };
  persistState(customStorage);
  notify();

  return {
    ok: true,
    payment: state.payment,
    validation: validatePayment(state)
  };
}

/**
 * Mengonfirmasi penyelesaian simulasi jika dan hanya jika seluruh 6 syarat terpenuhi.
 */
export function confirmSimulation(customStorage = null) {
  const check = canCompleteSimulation(state);
  if (!check.canComplete) {
    return { ok: false, blockers: check.blockers };
  }

  state = {
    ...state,
    completionStatus: SIMULATION_STATUS.COMPLETED,
    trip: {
      ...state.trip,
      status: SIMULATION_STATUS_META[SIMULATION_STATUS.COMPLETED].label
    }
  };
  persistState(customStorage);
  notify();
  return { ok: true, completionStatus: state.completionStatus };
}

/** Mendaftarkan listener perubahan state dan mengembalikan fungsi unsubscribe. */
export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
