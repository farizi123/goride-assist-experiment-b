/**
 * Memformat bilangan bulat Rupiah menjadi string tampilan Indonesia (mis. 18000 -> "Rp18.000").
 * @param {number} amount - Nominal integer dalam satuan Rupiah.
 * @returns {string}
 */
export function formatRupiah(amount) {
  const safeInteger = Number.isInteger(amount) ? amount : Math.trunc(Number(amount) || 0);
  const formatted = new Intl.NumberFormat('id-ID').format(Math.abs(safeInteger));
  return safeInteger < 0 ? `-Rp${formatted}` : `Rp${formatted}`;
}

/**
 * Mengamankan teks dinamis sebelum disisipkan ke template HTML.
 * @param {string} value
 * @returns {string}
 */
export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
