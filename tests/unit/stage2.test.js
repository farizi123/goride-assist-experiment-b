import { beforeEach, describe, expect, it } from 'vitest';
import { VEHICLE_MATCH_STATUS } from '../../src/state/simulationData.js';
import {
  STORAGE_KEY,
  getState,
  reloadFromStorage,
  resetSimulationState,
  savePickupLocation,
  setCurrentPage,
  setVehicleMatch,
  validatePickupLocation
} from '../../src/state/store.js';
import { renderHomePage } from '../../src/pages/HomePage.js';
import { renderPickupPage } from '../../src/pages/PickupPage.js';
import { renderSummaryPage } from '../../src/pages/SummaryPage.js';
import { renderTripInfoPage } from '../../src/pages/TripInfoPage.js';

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

describe('Tahap 2 — Pencocokan Kendaraan, Titik Penjemputan, dan Informasi Perjalanan', () => {
  let storage;

  beforeEach(() => {
    storage = createMemoryStorage();
    globalThis.localStorage = storage;
    resetSimulationState(storage);
  });

  it('1. Status pencocokan kendaraan awal adalah belum diperiksa (unselected)', () => {
    const current = getState();
    expect(current.vehicleMatch).toBe(VEHICLE_MATCH_STATUS.UNSELECTED);
    expect(current.trip.pickupLocation).toBe('');
  });

  it('2. Pengguna dapat memilih status Cocok (matched)', () => {
    const result = setVehicleMatch(VEHICLE_MATCH_STATUS.MATCHED, storage);
    expect(result.ok).toBe(true);
    expect(getState().vehicleMatch).toBe('matched');
  });

  it('3. Pengguna dapat memilih status Tidak cocok (mismatch)', () => {
    const result = setVehicleMatch(VEHICLE_MATCH_STATUS.MISMATCH, storage);
    expect(result.ok).toBe(true);
    expect(getState().vehicleMatch).toBe('mismatch');
  });

  it('4. Status pencocokan tersimpan ke LocalStorage', () => {
    setVehicleMatch(VEHICLE_MATCH_STATUS.MISMATCH, storage);
    const persisted = JSON.parse(storage.getItem(STORAGE_KEY));
    expect(persisted.vehicleMatch).toBe('mismatch');
  });

  it('5. Lokasi penjemputan kosong ditolak oleh validasi dan penyimpanan', () => {
    expect(validatePickupLocation('').valid).toBe(false);
    const res = savePickupLocation('', 'Dekat gerbang', storage);
    expect(res.ok).toBe(false);
    expect(res.error).toMatch(/wajib diisi/i);
    expect(getState().trip.pickupLocation).toBe('');
  });

  it('6. Input lokasi yang hanya berisi spasi ditolak', () => {
    expect(validatePickupLocation('     ').valid).toBe(false);
    const res = savePickupLocation('   \t  ', '', storage);
    expect(res.ok).toBe(false);
    expect(getState().trip.pickupLocation).toBe('');
  });

  it('7. Lokasi valid berhasil disimpan dan dirapikan spasinya', () => {
    const res = savePickupLocation('  Gerbang Utama Kampus  ', '', storage);
    expect(res.ok).toBe(true);
    expect(getState().trip.pickupLocation).toBe('Gerbang Utama Kampus');
  });

  it('8. Petunjuk lokasi bersifat opsional (boleh kosong maupun diisi)', () => {
    const withoutHint = savePickupLocation('Halte Fakultas Teknik', '', storage);
    expect(withoutHint.ok).toBe(true);
    expect(getState().trip.pickupHint).toBe('');

    const withHint = savePickupLocation('Halte Fakultas Teknik', '  Depan pos satpam  ', storage);
    expect(withHint.ok).toBe(true);
    expect(getState().trip.pickupHint).toBe('Depan pos satpam');
  });

  it('9. Data lokasi dan status pencocokan tetap tersedia setelah state dipulihkan dari LocalStorage', () => {
    setCurrentPage('trip-info', storage);
    setVehicleMatch(VEHICLE_MATCH_STATUS.MATCHED, storage);
    savePickupLocation('Stasiun Pondok Cina', 'Pintu barat dekat tangga', storage);

    // Simulasikan reset in-memory lalu pemulihan ulang dari storage seperti saat refresh halaman
    const rawSnapshot = storage.getItem(STORAGE_KEY);
    resetSimulationState(createMemoryStorage());
    storage.setItem(STORAGE_KEY, rawSnapshot);

    const restored = reloadFromStorage(storage);
    expect(restored.currentPageId).toBe('trip-info');
    expect(restored.vehicleMatch).toBe('matched');
    expect(restored.trip.pickupLocation).toBe('Stasiun Pondok Cina');
    expect(restored.trip.pickupHint).toBe('Pintu barat dekat tangga');

    const pickupHtml = renderPickupPage(restored);
    expect(pickupHtml).toContain('Stasiun Pondok Cina');
    expect(pickupHtml).toContain('Pintu barat dekat tangga');
  });

  it('10. Perubahan state memperbarui Informasi Perjalanan dan halaman terkait secara konsisten', () => {
    setVehicleMatch(VEHICLE_MATCH_STATUS.MISMATCH, storage);
    savePickupLocation('Lobi Gedung B', 'Sebelah ATM', storage);

    const updated = getState();
    const tripHtml = renderTripInfoPage(updated);
    const homeHtml = renderHomePage(updated);
    const summaryHtml = renderSummaryPage(updated);

    expect(tripHtml).toContain('Lobi Gedung B');
    expect(tripHtml).toContain('Sebelah ATM');
    expect(tripHtml).toContain('Budi Santoso (Simulasi)');
    expect(tripHtml).toContain('Honda Beat');
    expect(tripHtml).toContain('Rp18.000');
    expect(tripHtml).toContain('Kendaraan tidak cocok');
    expect(tripHtml).toContain('Jangan mengasumsikan kendaraan tersebut benar');

    expect(homeHtml).toContain('Lobi Gedung B');
    expect(homeHtml).toContain('Kendaraan tidak cocok');
    expect(summaryHtml).toContain('Lobi Gedung B');
    expect(summaryHtml).toContain('Kendaraan tidak cocok');
  });
});
