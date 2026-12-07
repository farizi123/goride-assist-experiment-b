import { beforeEach, describe, expect, it } from 'vitest';
import {
  PAYMENT_METHOD,
  SIMULATION_STATUS,
  VEHICLE_MATCH_STATUS
} from '../../src/state/simulationData.js';
import {
  STORAGE_KEY,
  canCompleteSimulation,
  confirmSimulation,
  getState,
  parseIntegerRupiah,
  reloadFromStorage,
  resetSimulationState,
  savePickupLocation,
  selectPaymentMethod,
  setCombinationAmounts,
  setCurrentPage,
  setVehicleMatch,
  updateCombinationField,
  validatePayment
} from '../../src/state/store.js';
import { renderPaymentPage } from '../../src/pages/PaymentPage.js';
import { renderSummaryPage } from '../../src/pages/SummaryPage.js';

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem(key) {
      return map.has(key) ? map.get(key) : null;
    },
    setItem(key, value) {
      map.set(key, String(value));
    },
    removeItem(key) {
      map.delete(key);
    },
    clear() {
      map.clear();
    }
  };
}

describe('Tahap 3 — Pembayaran Simulasi, Konfirmasi Akhir, dan Reset', () => {
  let storage;

  beforeEach(() => {
    storage = createMemoryStorage();
    globalThis.localStorage = storage;
    resetSimulationState(storage);
  });

  it('1. Metode pembayaran awal belum dipilih (null) dengan alokasi Rp0', () => {
    const current = getState();
    expect(current.payment.method).toBeNull();
    expect(current.payment.cashAmount).toBe(0);
    expect(current.payment.digitalAmount).toBe(0);
    expect(current.trip.fare).toBe(18000);
    expect(validatePayment(current).canConfirm).toBe(false);
  });

  it('2. Memilih metode Tunai otomatis mengisi Rp18.000 dan Digital simulasi menjadi Rp0', () => {
    const res = selectPaymentMethod(PAYMENT_METHOD.CASH, storage);
    expect(res.ok).toBe(true);
    const current = getState();
    expect(current.payment.method).toBe('cash');
    expect(current.payment.cashAmount).toBe(18000);
    expect(current.payment.digitalAmount).toBe(0);
    expect(current.payment.allocatedTotal).toBe(18000);
    expect(current.payment.difference).toBe(0);
    expect(validatePayment(current).canConfirm).toBe(true);
  });

  it('3. Memilih metode Digital simulasi otomatis mengisi Rp18.000 dan Tunai menjadi Rp0', () => {
    const res = selectPaymentMethod(PAYMENT_METHOD.DIGITAL, storage);
    expect(res.ok).toBe(true);
    const current = getState();
    expect(current.payment.method).toBe('digital');
    expect(current.payment.digitalAmount).toBe(18000);
    expect(current.payment.cashAmount).toBe(0);
    expect(current.payment.allocatedTotal).toBe(18000);
    expect(current.payment.difference).toBe(0);
    expect(validatePayment(current).canConfirm).toBe(true);
  });

  it('4. Berpindah metode mereset alokasi metode yang tidak digunakan menjadi Rp0', () => {
    selectPaymentMethod(PAYMENT_METHOD.CASH, storage);
    expect(getState().payment.cashAmount).toBe(18000);

    selectPaymentMethod(PAYMENT_METHOD.DIGITAL, storage);
    expect(getState().payment.cashAmount).toBe(0);
    expect(getState().payment.digitalAmount).toBe(18000);

    selectPaymentMethod(PAYMENT_METHOD.COMBINATION, storage);
    expect(getState().payment.cashAmount).toBe(0);
    expect(getState().payment.digitalAmount).toBe(0);

    setCombinationAmounts(10000, 8000, storage);
    selectPaymentMethod(PAYMENT_METHOD.CASH, storage);
    expect(getState().payment.cashAmount).toBe(18000);
    expect(getState().payment.digitalAmount).toBe(0);
  });

  it('5. Kombinasi mewajibkan kedua alokasi lebih dari nol (> Rp0)', () => {
    selectPaymentMethod(PAYMENT_METHOD.COMBINATION, storage);
    const resZero = setCombinationAmounts(18000, 0, storage);
    expect(resZero.ok).toBe(true);
    expect(resZero.validation.canConfirm).toBe(false);
    expect(resZero.validation.message).toMatch(/lebih dari Rp0/i);
  });

  it('6. Kombinasi dengan nominal kurang dari Rp18.000 menghitung kekurangan dan memblokir konfirmasi', () => {
    selectPaymentMethod(PAYMENT_METHOD.COMBINATION, storage);
    const res = setCombinationAmounts(10000, 5000, storage);
    expect(res.ok).toBe(true);
    expect(getState().payment.allocatedTotal).toBe(15000);
    expect(getState().payment.difference).toBe(3000);
    expect(res.validation.canConfirm).toBe(false);
    expect(res.validation.message).toContain('kurang Rp3.000');

    const html = renderPaymentPage(getState());
    expect(html).toContain('Kekurangan');
    expect(html).toContain('Rp3.000');
  });

  it('7. Kombinasi dengan nominal lebih dari Rp18.000 menghitung kelebihan dan memblokir konfirmasi', () => {
    selectPaymentMethod(PAYMENT_METHOD.COMBINATION, storage);
    const res = setCombinationAmounts(10000, 10000, storage);
    expect(res.ok).toBe(true);
    expect(getState().payment.allocatedTotal).toBe(20000);
    expect(getState().payment.difference).toBe(-2000);
    expect(res.validation.canConfirm).toBe(false);
    expect(res.validation.message).toContain('melebihi total biaya sebesar Rp2.000');

    const html = renderPaymentPage(getState());
    expect(html).toContain('Kelebihan');
    expect(html).toContain('Rp2.000');
  });

  it('8. Menolak nominal negatif', () => {
    expect(parseIntegerRupiah(-5000).valid).toBe(false);
    expect(parseIntegerRupiah('-5000').valid).toBe(false);

    selectPaymentMethod(PAYMENT_METHOD.COMBINATION, storage);
    const res = setCombinationAmounts(-1000, 19000, storage);
    expect(res.ok).toBe(false);

    const liveRes = updateCombinationField('cash', '-5000', storage);
    expect(liveRes.ok).toBe(false);
    expect(liveRes.validation.canConfirm).toBe(false);
    expect(getState().payment.cashAmount).toBe(0);
  });

  it('9. Menolak input non-numerik, desimal, dan kosong', () => {
    expect(parseIntegerRupiah('abc').valid).toBe(false);
    expect(parseIntegerRupiah('10.5').valid).toBe(false);
    expect(parseIntegerRupiah('10,5').valid).toBe(false);
    expect(parseIntegerRupiah('').valid).toBe(false);
    expect(parseIntegerRupiah('   ').valid).toBe(false);

    selectPaymentMethod(PAYMENT_METHOD.COMBINATION, storage);
    const res = setCombinationAmounts('sepuluh ribu', 8000, storage);
    expect(res.ok).toBe(false);

    const liveRes = updateCombinationField('digital', 'abc', storage);
    expect(liveRes.ok).toBe(false);
    expect(liveRes.validation.canConfirm).toBe(false);
  });

  it('10. Konfirmasi pembayaran kombinasi diizinkan ketika kedua > 0 dan total tepat Rp18.000', () => {
    selectPaymentMethod(PAYMENT_METHOD.COMBINATION, storage);
    const res = setCombinationAmounts(10000, 8000, storage);
    expect(res.ok).toBe(true);
    expect(getState().payment.allocatedTotal).toBe(18000);
    expect(getState().payment.difference).toBe(0);
    expect(res.validation.canConfirm).toBe(true);
  });

  it('11. Konfirmasi simulasi diblokir ketika kendaraan belum cocok atau Tidak cocok', () => {
    savePickupLocation('Gerbang Utama UI', '', storage);
    selectPaymentMethod(PAYMENT_METHOD.CASH, storage);

    // Status unselected
    let check = canCompleteSimulation(getState());
    expect(check.canComplete).toBe(false);
    expect(confirmSimulation(storage).ok).toBe(false);

    // Status mismatch
    setVehicleMatch(VEHICLE_MATCH_STATUS.MISMATCH, storage);
    check = canCompleteSimulation(getState());
    expect(check.canComplete).toBe(false);
    expect(check.blockers.some((b) => b.code === 'vehicle-not-matched')).toBe(true);
    expect(confirmSimulation(storage).ok).toBe(false);
    expect(getState().completionStatus).toBe(SIMULATION_STATUS.PENDING);
  });

  it('12. Konfirmasi simulasi diblokir ketika lokasi penjemputan kosong', () => {
    setVehicleMatch(VEHICLE_MATCH_STATUS.MATCHED, storage);
    selectPaymentMethod(PAYMENT_METHOD.CASH, storage);

    const check = canCompleteSimulation(getState());
    expect(check.canComplete).toBe(false);
    expect(check.blockers.some((b) => b.code === 'pickup-missing')).toBe(true);
    expect(confirmSimulation(storage).ok).toBe(false);
  });

  it('13. Konfirmasi simulasi diblokir ketika pembayaran belum dipilih atau belum tepat Rp18.000', () => {
    setVehicleMatch(VEHICLE_MATCH_STATUS.MATCHED, storage);
    savePickupLocation('Gerbang Utama UI', '', storage);

    expect(confirmSimulation(storage).ok).toBe(false);

    selectPaymentMethod(PAYMENT_METHOD.COMBINATION, storage);
    setCombinationAmounts(10000, 5000, storage);
    const check = canCompleteSimulation(getState());
    expect(check.canComplete).toBe(false);
    expect(check.blockers.some((b) => b.code === 'payment-invalid')).toBe(true);
    expect(confirmSimulation(storage).ok).toBe(false);
  });

  it('14. Konfirmasi simulasi berhasil ketika semua persyaratan terpenuhi', () => {
    setVehicleMatch(VEHICLE_MATCH_STATUS.MATCHED, storage);
    savePickupLocation('Gerbang Utama UI', 'Dekat pos satpam', storage);
    selectPaymentMethod(PAYMENT_METHOD.COMBINATION, storage);
    setCombinationAmounts(10000, 8000, storage);

    const res = confirmSimulation(storage);
    expect(res.ok).toBe(true);
    expect(getState().completionStatus).toBe(SIMULATION_STATUS.COMPLETED);
    expect(getState().trip.status).toBe('Simulasi selesai');

    const summaryHtml = renderSummaryPage(getState());
    expect(summaryHtml).toContain('Simulasi selesai');
    expect(summaryHtml).toContain('Tidak ada uang sungguhan yang dipindahkan');
  });

  it('15. Status completed dan rincian pembayaran tersimpan setelah refresh (reloadFromStorage)', () => {
    setCurrentPage('summary', storage);
    setVehicleMatch(VEHICLE_MATCH_STATUS.MATCHED, storage);
    savePickupLocation('Halte Fakultas Teknik', '', storage);
    selectPaymentMethod(PAYMENT_METHOD.DIGITAL, storage);
    confirmSimulation(storage);

    const snapshot = storage.getItem(STORAGE_KEY);
    resetSimulationState(createMemoryStorage());
    storage.setItem(STORAGE_KEY, snapshot);

    const restored = reloadFromStorage(storage);
    expect(restored.currentPageId).toBe('summary');
    expect(restored.completionStatus).toBe(SIMULATION_STATUS.COMPLETED);
    expect(restored.trip.status).toBe('Simulasi selesai');
    expect(restored.payment.method).toBe(PAYMENT_METHOD.DIGITAL);
    expect(restored.payment.digitalAmount).toBe(18000);
  });

  it('16. Reset simulasi menghapus seluruh state dan data lama di LocalStorage', () => {
    setCurrentPage('summary', storage);
    setVehicleMatch(VEHICLE_MATCH_STATUS.MATCHED, storage);
    savePickupLocation('Halte Fakultas Teknik', 'Sebelah kanopi', storage);
    selectPaymentMethod(PAYMENT_METHOD.COMBINATION, storage);
    setCombinationAmounts(10000, 8000, storage);
    confirmSimulation(storage);

    expect(storage.getItem(STORAGE_KEY)).not.toBeNull();

    const resetState = resetSimulationState(storage);
    expect(storage.getItem(STORAGE_KEY)).toBeNull();
    expect(resetState.vehicleMatch).toBe(VEHICLE_MATCH_STATUS.UNSELECTED);
    expect(resetState.trip.pickupLocation).toBe('');
    expect(resetState.trip.pickupHint).toBe('');
    expect(resetState.payment.method).toBeNull();
    expect(resetState.payment.cashAmount).toBe(0);
    expect(resetState.payment.digitalAmount).toBe(0);
    expect(resetState.completionStatus).toBe(SIMULATION_STATUS.PENDING);
    expect(resetState.trip.status).toBe('Belum dikonfirmasi');
  });

  it('17. Reset mengarahkan pengguna kembali ke Beranda', () => {
    setCurrentPage('summary', storage);
    expect(getState().currentPageId).toBe('summary');

    const resetState = resetSimulationState(storage);
    expect(resetState.currentPageId).toBe('home');
    expect(getState().currentPageId).toBe('home');
  });
});
