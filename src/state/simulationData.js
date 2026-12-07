/**
 * Daftar 6 halaman utama sesuai UI-SPEC.md yang mendukung 8 aktivitas interaksi INTERACTION.md.
 */
export const PAGES = [
  { id: 'home', step: 1, title: 'Beranda', shortTitle: 'Beranda' },
  {
    id: 'driver-vehicle',
    step: 2,
    title: 'Pengemudi & Kendaraan',
    shortTitle: 'Pengemudi'
  },
  { id: 'pickup', step: 3, title: 'Titik Penjemputan', shortTitle: 'Titik Jemput' },
  {
    id: 'trip-info',
    step: 4,
    title: 'Informasi Perjalanan',
    shortTitle: 'Perjalanan'
  },
  { id: 'payment', step: 5, title: 'Pembayaran', shortTitle: 'Pembayaran' },
  { id: 'summary', step: 6, title: 'Ringkasan Akhir', shortTitle: 'Ringkasan' }
];

export const VEHICLE_MATCH_STATUS = {
  UNSELECTED: 'unselected',
  MATCHED: 'matched',
  MISMATCH: 'mismatch'
};

export const VEHICLE_MATCH_META = {
  [VEHICLE_MATCH_STATUS.UNSELECTED]: {
    label: 'Belum diperiksa',
    badgeClass: 'badge--warning'
  },
  [VEHICLE_MATCH_STATUS.MATCHED]: {
    label: 'Kendaraan cocok',
    badgeClass: 'badge--success'
  },
  [VEHICLE_MATCH_STATUS.MISMATCH]: {
    label: 'Kendaraan tidak cocok',
    badgeClass: 'badge--danger'
  }
};

export const PAYMENT_METHOD = {
  UNSELECTED: null,
  CASH: 'cash',
  DIGITAL: 'digital',
  COMBINATION: 'combination'
};

export const PAYMENT_METHOD_LABELS = {
  [PAYMENT_METHOD.CASH]: 'Tunai',
  [PAYMENT_METHOD.DIGITAL]: 'Digital simulasi',
  [PAYMENT_METHOD.COMBINATION]: 'Kombinasi (Tunai + Digital simulasi)'
};

export const SIMULATION_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed'
};

export const SIMULATION_STATUS_META = {
  [SIMULATION_STATUS.PENDING]: {
    label: 'Belum dikonfirmasi',
    badgeClass: 'badge--warning'
  },
  [SIMULATION_STATUS.COMPLETED]: {
    label: 'Simulasi selesai',
    badgeClass: 'badge--success'
  }
};

/**
 * Fixture data simulasi awal sesuai PRD dan keputusan desain.
 * Semua entitas adalah data fiktif untuk studi akademik; lokasi penjemputan awal sengaja kosong.
 */
export function createInitialSimulationState() {
  const initialFare = 18000;
  return {
    currentPageId: 'home',
    trip: {
      id: 'TRIP-SIM-2026-01',
      serviceLabel: 'GoRide Hemat (Simulasi)',
      pickupLocation: '',
      pickupHint: '',
      destination: 'Stasiun Universitas Indonesia — Pintu Timur (Simulasi)',
      fare: initialFare,
      status: SIMULATION_STATUS_META[SIMULATION_STATUS.PENDING].label
    },
    driver: {
      id: 'DRV-SIM-014',
      displayName: 'Budi Santoso (Simulasi)'
    },
    vehicle: {
      model: 'Honda Beat — Skutik (Simulasi)',
      color: 'Hitam-Perak',
      plateNumber: 'B 4012 SIM (Contoh)'
    },
    vehicleMatch: VEHICLE_MATCH_STATUS.UNSELECTED,
    payment: {
      method: PAYMENT_METHOD.UNSELECTED,
      cashAmount: 0,
      digitalAmount: 0,
      cashInput: '0',
      digitalInput: '0',
      cashError: null,
      digitalError: null,
      allocatedTotal: 0,
      difference: initialFare
    },
    completionStatus: SIMULATION_STATUS.PENDING
  };
}
