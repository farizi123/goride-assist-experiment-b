/**
 * Merender header aplikasi beserta penanda eksplisit bahwa seluruh data bersifat simulasi.
 */
export function renderAppHeader() {
  return `
    <a class="skip-link" href="#main-content">Lewati ke konten utama</a>
    <header class="app-header">
      <div class="container app-header__row">
        <div class="brand">
          <div class="brand__mark" aria-hidden="true">GA</div>
          <div>
            <p class="brand__title">GoRide Assist</p>
            <p class="brand__subtitle">Prototipe Akademik Eksperimen B — Bukan aplikasi resmi Gojek</p>
          </div>
        </div>
        <div class="simulation-notice" role="note">
          <span aria-hidden="true">ⓘ</span>
          <span>Prototipe — seluruh data adalah simulasi</span>
        </div>
      </div>
    </header>
  `;
}
