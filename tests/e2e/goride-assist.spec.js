import { expect, test } from '@playwright/test';

test.describe('GoRide Assist — Alur Lengkap 6 Halaman (Simulasi Akademik)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
    await page.reload();
  });

  test('Alur penuh: Tidak cocok memblokir, Titik Penjemputan wajib, Pembayaran Tunai/Digital/Kombinasi, Konfirmasi, Refresh, dan Reset', async ({
    page
  }) => {
    // 1. Beranda
    await expect(page.locator('#page-heading')).toHaveText('Beranda');
    await expect(page.locator('#main-content')).toContainText('Rp18.000');
    await page.getByRole('button', { name: /Mulai Simulasi/i }).click();

    // 2. Pengemudi & Kendaraan — uji Tidak cocok memblokir penyelesaian
    await expect(page.locator('#page-heading')).toHaveText('Pengemudi & Kendaraan');
    await page.getByRole('button', { name: /^Tidak cocok$/i }).click();
    await expect(page.getByTestId('vehicle-match-badge')).toHaveText('Kendaraan tidak cocok');
    await expect(page.locator('[role="alert"]')).toContainText('Peringatan Keselamatan');

    // Lanjut ke Titik Penjemputan -> uji input kosong ditolak lalu isi lokasi valid
    await page.getByRole('button', { name: /Lanjut ke Titik Jemput/i }).click();
    await expect(page.locator('#page-heading')).toHaveText('Titik Penjemputan');
    await expect(page.locator('#pickup-location-input')).toHaveValue('');

    await page.getByRole('button', { name: /Lanjut ke Perjalanan/i }).click();
    await expect(page.locator('#pickup-location-error')).toContainText('wajib diisi');

    await page.locator('#pickup-location-input').fill('Gerbang Utama UI');
    await page.locator('#pickup-hint-input').fill('Dekat pos satpam');
    await page.locator('#save-pickup-btn').click();
    await page.getByRole('button', { name: /Lanjut ke Perjalanan/i }).click();

    // 4. Informasi Perjalanan
    await expect(page.locator('#page-heading')).toHaveText('Informasi Perjalanan');
    await expect(page.locator('#main-content')).toContainText('Gerbang Utama UI');
    await expect(page.locator('#main-content')).toContainText('Kendaraan tidak cocok');

    // 5. Pembayaran — uji Tunai, Digital simulasi, dan Kombinasi (negatif, teks, kurang, lebih, tepat)
    await page.getByRole('button', { name: /Lanjut ke Pembayaran/i }).click();
    await expect(page.locator('#page-heading')).toHaveText('Pembayaran');
    await expect(page.locator('#payment-next-btn')).toBeDisabled();

    // Tunai
    await page.locator('[data-payment-method="cash"]').click();
    await expect(page.locator('#payment-breakdown')).toContainText('Rp18.000');
    await expect(page.locator('#payment-next-btn')).toBeEnabled();

    // Digital simulasi
    await page.locator('[data-payment-method="digital"]').click();
    await expect(page.locator('#payment-breakdown')).toContainText('Digital simulasi');
    await expect(page.locator('#payment-next-btn')).toBeEnabled();

    // Kombinasi
    await page.locator('[data-payment-method="combination"]').click();
    await expect(page.locator('#payment-next-btn')).toBeDisabled();

    // Input negatif & non-numerik ditolak
    await page.locator('#cash-amount-input').fill('-5000');
    await expect(page.locator('#cash-amount-error')).toContainText('negatif');
    await expect(page.locator('#payment-next-btn')).toBeDisabled();

    await page.locator('#digital-amount-input').fill('abc');
    await expect(page.locator('#digital-amount-error')).toContainText('angka Rupiah bulat');
    await expect(page.locator('#payment-next-btn')).toBeDisabled();

    // Kurang: 10000 + 5000 = 15000 (kekurangan 3000)
    await page.locator('#cash-amount-input').fill('10000');
    await page.locator('#digital-amount-input').fill('5000');
    await expect(page.locator('#payment-validation-feedback')).toContainText('kurang Rp3.000');
    await expect(page.locator('#payment-next-btn')).toBeDisabled();

    // Lebih: 10000 + 10000 = 20000 (kelebihan 2000)
    await page.locator('#digital-amount-input').fill('10000');
    await expect(page.locator('#payment-validation-feedback')).toContainText('melebihi total biaya sebesar Rp2.000');
    await expect(page.locator('#payment-next-btn')).toBeDisabled();

    // Tepat: 10000 + 8000 = 18000
    await page.locator('#digital-amount-input').fill('8000');
    await expect(page.locator('#payment-validation-feedback')).toContainText('tepat Rp18.000');
    await expect(page.locator('#payment-next-btn')).toBeEnabled();
    await page.locator('#payment-next-btn').click();

    // 6. Ringkasan Akhir — konfirmasi masih diblokir karena kendaraan Tidak cocok
    await expect(page.locator('#page-heading')).toHaveText('Ringkasan Akhir');
    await expect(page.locator('#confirm-simulation-btn')).toBeDisabled();
    await expect(page.locator('#confirm-blockers')).toContainText('Tidak cocok');

    // Klik shortcut perbaikan kendaraan ke Halaman 2 -> ubah ke Cocok -> kembali ke Ringkasan Akhir
    await page.locator('[data-fix-page="driver-vehicle"]').click();
    await expect(page.locator('#page-heading')).toHaveText('Pengemudi & Kendaraan');
    await page.getByRole('button', { name: /^Cocok$/i }).click();
    await page.locator('[data-page-id="summary"]').click();

    // Konfirmasi Simulasi kini aktif dan menyelesaikan simulasi
    await expect(page.locator('#confirm-simulation-btn')).toBeEnabled();
    await page.locator('#confirm-simulation-btn').click();
    await expect(page.getByTestId('simulation-status-badge')).toHaveText('Simulasi selesai');
    await expect(page.getByTestId('simulation-completed-banner')).toContainText(
      'Tidak ada uang sungguhan yang dipindahkan'
    );

    // Refresh halaman -> status Simulasi selesai tetap bertahan
    await page.reload();
    await expect(page.locator('#page-heading')).toHaveText('Ringkasan Akhir');
    await expect(page.getByTestId('simulation-status-badge')).toHaveText('Simulasi selesai');

    // Uji Ulangi Simulasi (Reset)
    await page.locator('#reset-simulation-btn').click();
    await expect(page.locator('#reset-confirm-dialog')).toBeVisible();
    await page.locator('#confirm-reset-btn').click();

    // Kembali ke Beranda dan seluruh state kembali awal
    await expect(page.locator('#page-heading')).toHaveText('Beranda');
    await expect(page.locator('#main-content')).toContainText('Belum dikonfirmasi');
    await expect(page.locator('#main-content')).toContainText('Belum diperiksa');
    await expect(page.locator('#main-content')).toContainText('Belum diisi');
  });

  test('Responsivitas viewport smartphone dan navigasi keyboard', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    const overflowHome = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflowHome).toBe(false);

    // Navigasi keyboard dari tombol Mulai Simulasi dengan Enter
    await page.getByRole('button', { name: /Mulai Simulasi/i }).focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#page-heading')).toHaveText('Pengemudi & Kendaraan');

    const overflowDriver = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflowDriver).toBe(false);
  });
});
