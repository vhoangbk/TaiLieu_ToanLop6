# Luyện Toán lớp 6 — UI Design System

Người dùng: học sinh lớp 6, trên điện thoại và máy tính.
Nguồn chân lý: [`web/css/tokens.css`](../../web/css/tokens.css) và [`web/css/components.css`](../../web/css/components.css).
Xem trực quan: mở [`preview.html`](preview.html) trong trình duyệt.

## 🎨 Nền tảng

### Màu

Component chỉ dùng **token vai trò** (`--color-surface`, `--color-text`...), không dùng thang gốc và không viết mã hex.

| Nhóm | Token | Sáng | Tối |
|---|---|---|---|
| Chính | `--color-primary` / `--color-on-primary` | `#5b5bf0` / `#ffffff` | `#a5a5ff` / `#14142b` |
| Chính, dạng chữ và nền nhạt | `--color-primary-text` / `--color-primary-bg` | `#4545d6` / `#eeeefe` | `#b4b4ff` / `#2a2b55` |
| Phụ (nhấn, "làm một phần") | `--color-accent` | `#c26a00` | `#ffad42` |
| Phụ (ô chương) | `--color-tile-1…4` | cam, lục, lam, hồng nhạt | cùng sắc, tối |
| Nền | `--color-bg` / `--color-surface` / `--color-surface-muted` | `#f4f5ff` / `#ffffff` / `#eaebfa` | `#12131f` / `#1c1d2e` / `#262840` |
| Chữ | `--color-text` / `--color-text-muted` | `#1a1b2e` / `#55576f` | `#ececf8` / `#b0b2d0` |
| Viền | `--color-border` (trang trí) / `--color-border-strong` (ô nhập, đáp án) | `#dcdcf3` / `#7a7ca3` | `#34365a` / `#7578a8` |

Trạng thái (`success`, `error`, `warning`, `info`) đều có bốn token: `--color-X` (nền đặc, viền, thanh tiến độ), `--color-on-X`, `--color-X-bg`, `--color-X-text`.

**Chế độ tối** tự theo máy (`prefers-color-scheme`). Có thể ép bằng `<html data-theme="dark">` hoặc `"light"`.

### Đối chiếu WCAG AA

| Cặp | Sáng | Tối | Cần |
|---|---|---|---|
| text / bg | 15,60 | 15,74 | 4,5 |
| text-muted / surface | 7,05 | 8,01 | 4,5 |
| text-muted / surface-muted | 5,96 | 6,94 | 4,5 |
| on-primary / primary | 5,00 | 8,09 | 4,5 |
| primary-text / primary-bg | 5,95 | 6,93 | 4,5 |
| on-success / success | 5,87 | 9,06 | 4,5 |
| on-error / error | 5,51 | 8,30 | 4,5 |
| success-text / success-bg | 6,96 | 9,09 | 4,5 |
| error-text / error-bg | 6,55 | 8,80 | 4,5 |
| border-strong / surface | 4,01 | 3,96 | 3 |

Danh sách đầy đủ nằm trong `tests/contrast.test.js`. Đổi màu xong chạy `node --test tests/`.

Ba màu trong bản phác thảo không đạt với chữ trắng (`#22b573` 2,65; `#f0625f` 3,17; `#ff9f1c` 2,05) nên đã được thay bằng sắc đậm hơn.

Ngoại lệ: `--color-border` chỉ để trang trí; nút và ô bị khóa (`disabled`) được WCAG miễn yêu cầu tương phản.

### Chữ

Font chính `--font-sans` (font hệ thống, đủ dấu tiếng Việt, không tải thêm). Font phụ `--font-mono` cho đồng hồ.

| Vai trò | Token | px | Weight | Line height |
|---|---|---|---|---|
| Điểm số lớn | `4xl` | 36 | 700 | tight 1,25 |
| Tiêu đề trang (h1) | `2xl` | 24 | 700 | tight |
| Tiêu đề mục (h2) | `xl` | 20 | 700 | tight |
| Đề bài | `xl` | 20 | 400 | normal 1,5 |
| Nội dung | `lg` | 18 | 400 | relaxed 1,6 |
| Phụ | `sm` | 14 | 400 | normal |
| Chú thích | `xs` | 12 | 500 | normal |

Thang: 12, 14, 16, 18, 20, 24, 30, 36 (rem, theo cỡ chữ trình duyệt). Weight: 400, 500, 600, 700. Nội dung giữ 18px như trang hiện tại.

### Khoảng cách

Đơn vị gốc 4px: `--space-1, 2, 3, 4, 6, 8, 12, 16` = 4, 8, 12, 16, 24, 32, 48, 64px.

| Dùng cho | Token |
|---|---|
| Biểu tượng với chữ | `space-2` |
| Giữa các đáp án, thẻ trong danh sách | `space-3` |
| Trong thẻ, lề trang điện thoại | `space-4` |
| Giữa các khối | `space-6` |
| Giữa các phần lớn | `space-8` trở lên |

Bo góc `sm 8 / md 12 / lg 16 / full`. Bóng `sm` (thẻ tĩnh), `md` (hover), `lg` (thanh dính). Chuyển động `fast 150ms`, `normal 300ms`.

## 🧱 Component

### Button

```html
<button class="btn btn--primary">Kiểm tra</button>
<button class="btn btn--secondary btn--sm">Làm lại</button>
<button class="btn btn--tertiary">Chọn dạng khác</button>
<button class="btn btn--choice is-selected" aria-pressed="true"><span class="btn__key">A</span>{0}</button>
```

| Biến thể | Khi dùng |
|---|---|
| `--primary` | Hành động chính, mỗi màn hình một nút |
| `--secondary` | Hành động phụ |
| `--tertiary` | Hành động ít quan trọng, điều hướng |
| `--choice` | Đáp án trắc nghiệm; `.is-selected`, `.is-correct`, `.is-wrong` |

Cỡ: `--sm` 44px, mặc định 48px, `--lg` 56px; `--block` chiếm hết chiều ngang.
Trạng thái: default, hover, active (lún xuống), focus-visible (viền 3px), disabled.
Đúng/sai phải kèm ✓/✗ trong `.btn__key`, không chỉ dựa vào màu.

### Input

```html
<div class="field">
  <label class="field__label" for="ans">Đáp án</label>
  <input class="input" id="ans" aria-describedby="ans-hint" aria-invalid="false">
  <span class="field__hint" id="ans-hint">Ví dụ: 3/4</span>
</div>
```

Trạng thái: default, hover, focus, `readonly` (sau khi chấm), `disabled`, `aria-invalid="true"` (kèm `.field__error` và `role="alert"`), `.is-correct`.
Placeholder không thay cho nhãn.

### Card

```html
<div class="card"><h3 class="card__title">Phương pháp</h3>…</div>
<a class="card card--interactive" href="#/c/1">
  <h3 class="card__title">Chương 1. Số tự nhiên</h3>
  <span class="card__meta">10 dạng · 32 câu đúng</span>
</a>
<a class="card card--interactive card--tile card--tile-1" href="#/c/1">…</a>
```

Chỉ thẻ bấm được mới có hiệu ứng hover, và phải là `<a>` hoặc `<button>`.

### Trạng thái chung

- **Loading:** không cần, trang tĩnh, dữ liệu nạp cùng trang.
- **Lỗi:** `.field__error` cho ô nhập.
- **Rỗng:** thẻ `.card` với một câu hướng dẫn và một nút.

Chưa làm (ngoài phạm vi lần này): select, checkbox, radio, breadcrumb, toast, modal, tooltip, table, badge.

## 📱 Responsive

Thiết kế cho điện thoại trước.

| Bề rộng | Bố cục |
|---|---|
| 320–639px | 1 cột; ô chương 2 cột |
| 640–1023px | ô chương 3 cột |
| 1024px trở lên | như trên, khung giữa rộng tối đa `--size-container` (760px) |

Không dùng lưới 12 cột hay khung 1280px: đây là trang đọc đề một cột.
CSS không cho dùng biến trong `@media`, nên breakpoint viết số trực tiếp.

## ♿ Tiếp cận

- Tương phản: chữ 4,5:1, viền và đồ họa mang nghĩa 3:1.
- Vùng bấm tối thiểu 44px. Ngoại lệ: ô số câu trong bảng thi là 40px (vẫn trên mức 24px của WCAG 2.2 AA) để bảng không chiếm quá nhiều màn hình.
- Dùng được hoàn toàn bằng bàn phím, focus luôn nhìn thấy.
- Tôn trọng `prefers-reduced-motion`.
- Cỡ chữ dùng rem, phóng 200% vẫn đọc được.

---
**Ngày:** 2026-12-31 · **Tình trạng:** đã gắn vào trang. Phần bố cục màn hình nằm ở `web/css/style.css`.
