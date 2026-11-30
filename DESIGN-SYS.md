# Design System — GoRide Assist

## 1. Arah Visual
Prototipe mobilitas yang jelas, praktis, tepercaya, dan mudah dipindai. Identitas visual harus orisinal; jangan meniru logo/aset/tampilan resmi Gojek secara membingungkan.

## 2. Prinsip
Clarity first; transparansi data; konsistensi; aksesibilitas; mobile-first.

## 3. Token Awal
| Token | Nilai | Penggunaan |
|---|---|---|
| `--color-primary` | `#176B5B` | CTA utama |
| `--color-primary-hover` | `#115447` | Hover/focus |
| `--color-accent` | `#D9F2EA` | Highlight |
| `--color-text` | `#17231F` | Teks utama |
| `--color-muted` | `#64736D` | Teks sekunder |
| `--color-surface` | `#FFFFFF` | Kartu |
| `--color-background` | `#F5F8F6` | Latar |
| `--color-border` | `#DCE5E0` | Border |
| `--color-success` | `#18794E` | Berhasil |
| `--color-warning` | `#9A6700` | Peringatan |
| `--color-danger` | `#B42318` | Error/tidak cocok |
| `--color-on-primary` | `#FFFFFF` | Teks di atas tombol/latar primary |
| `--color-focus` | `#0E4D41` | Outline/focus ring keyboard (tebal minimal 2–3 px) |
| `--color-success-bg` | `#E8F6EE` | Latar badge/alert sukses |
| `--color-warning-bg` | `#FEF6E6` | Latar badge/alert peringatan |
| `--color-danger-bg` | `#FDECEB` | Latar badge/alert error/tidak cocok |

Status harus disertai teks/icon, bukan warna saja. Seluruh pasangan teks dan latar belakang wajib memenuhi rasio kontras minimum WCAG AA (≥ 4.5:1 untuk teks normal, ≥ 3:1 untuk komponen UI/fokus).

## 4. Tipografi dan Spacing
Font system UI sans-serif. H1 28–32 px desktop/24–28 px mobile; H2 20–24 px; H3 16–18 px; body 16 px; line-height sekitar 1.5. Skala spacing 4, 8, 12, 16, 24, 32, 40, 48 px.

## 5. Komponen dan State
- Button: primary, secondary, destructive sesuai konteks; disabled tetap terbaca.
- Card: kelompokkan informasi pengemudi, kendaraan, trip, pembayaran.
- Form: label terlihat, placeholder bukan label, error dekat field.
- Status: success, warning, error, informational; selalu sertakan teks.
- Seluruh komponen interaktif wajib mendefinisikan state (`default`, `hover`, `focus`, `selected`, `disabled`, `empty`, `error`, `success`) sesuai matriks pada `.agents/skills/goride-assist-ux/references/component-states.md`.

## 6. Iconografi dan Layout
Ikon sederhana dan konsisten; ikon tidak menggantikan label. Mobile-first (`< 768 px` satu kolom, area sentuh minimal 44×44 px); desktop (`≥ 768 px`) lebar konten maksimal 1100–1200 px dengan grid fleksibel; tidak ada scroll horizontal. Hindari avatar/foto yang mengesankan identitas nyata.

## 7. Motion
Animasi singkat dan fungsional; jangan menghambat tugas; hormati reduced motion.

## 8. Checklist
- [ ] Kontras memadai.
- [ ] Status tidak hanya warna.
- [ ] Input berlabel.
- [ ] Fokus keyboard terlihat.
- [ ] State default/hover/focus/disabled/error tersedia sesuai kebutuhan.
- [ ] Layout diuji mobile dan desktop.
- [ ] Label simulasi terlihat.
