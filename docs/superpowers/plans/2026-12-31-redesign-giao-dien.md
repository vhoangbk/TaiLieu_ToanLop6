# Làm lại giao diện — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Gắn design system vào trang và làm lại các màn hình theo hướng B.

**Architecture:** Giữ JavaScript thuần, ghép chuỗi HTML như hiện tại. Logic mới đặt trong hàm thuần để test được (`store.js`, hai hàm trạng thái trong `exam.js`). `style.css` chỉ còn bố cục, màu lấy từ `tokens.css`.

**Tech Stack:** HTML, CSS, JavaScript, `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-31-redesign-giao-dien-design.md`

## Global Constraints

- Không build, không thêm thư viện hay font.
- Giữ khóa `toan6.progress.v1` và cấu trúc dữ liệu; dạng gần nhất ở khóa `toan6.last.v1`.
- Không đọc, không sửa `web/js/exam-history.js`. Không sửa `web/data/`, `checker.js`, `exam-score.js`.
- Giữ các chuỗi: `<h2>Tự luận (10 điểm)</h2>`, `Tự luận: <b>0/10</b>`, `TL 0/10`.
- Chữ trên giao diện xưng "em" như hiện tại.
- Không commit (người dùng chưa yêu cầu).

## Review Focus

- Tiến độ lưu từ bản cũ, chưa có `toan6.last.v1`: phải hiện "Học tiếp" đúng dạng (Task 1).
- `toan6.last.v1` chứa mã dạng không còn tồn tại: rơi về dạng đầu tiên còn câu chưa làm (Task 1).
- `localStorage` ném lỗi (chế độ riêng tư): trang vẫn chạy (Task 1).
- Bấm ô số câu khi đang thi: không đổi `location.hash`, đồng hồ không dừng (Task 4).
- Bấm Enter để kiểm tra không được nhảy luôn sang câu sau (Task 3, kiểm trên trình duyệt).

---

### Task 1: Dữ liệu cho "Học tiếp" và thanh tiến độ

**Files:** Modify `web/js/store.js`; Test `tests/store.test.js`

**Interfaces — Produces:**
- `store.results(topicId) -> {[questionId]: boolean}` (bản sao)
- `store.setLast(topicId)`, `store.getLast() -> string|null`
- `pickNext(chapters, store) -> {ch, t, label: 'Học tiếp'|'Bắt đầu học'} | null` (export cạnh `createStore`). Tìm từ dạng gần nhất (không có thì từ đầu), vòng lại, dạng đầu tiên còn câu chưa làm; `null` khi hết.

- [ ] Viết test cho `results`, `setLast/getLast` (kể cả storage ném lỗi), và `pickNext`: chưa học; tiến độ cũ không có last; last còn câu; last đã hết thì sang dạng sau; vòng lại đầu; last không tồn tại; làm hết trả `null`.
- [ ] Chạy `node --test tests/store.test.js`, thấy FAIL.
- [ ] Cài đặt.
- [ ] Chạy lại, PASS.

### Task 2: Khung trang và CSS

**Files:** Modify `web/index.html`, `web/css/style.css`

**Interfaces — Produces (lớp bố cục):** `.list .grid .hero .tile-icon .bar .badge .crumb .row .qtop .segs>.seg(.ok|.bad|.cur) .actionbar .res(.ok|.bad|.warn) .exambar(.low) .qnav .qn(.full|.part|.self|.ok|.bad) .bigscore .q-prompt .choices`

- [ ] `index.html`: nạp `tokens.css`, `components.css`, rồi `style.css`; thêm `theme-color` sáng/tối.
- [ ] Viết lại `style.css` theo lớp trên; bỏ kiểu chung cho `button`, `input`, `.card`; không có mã hex mới.

### Task 3: Màn hình luyện tập

**Files:** Modify `web/js/app.js`; Create `tests/app-ui.test.js`

**Interfaces — Consumes:** Task 1, lớp ở Task 2.

- [ ] Viết test (DOM giả như `exam-ui.test.js`): trang chủ mới có "Bắt đầu học", thẻ đề thi, 10 ô chương; có tiến độ cũ thì "Học tiếp"; trang dạng có nút `id="go"` đứng trước "Phương pháp"; làm đúng câu nhập số thì đoạn tiến độ có lớp `ok` và có nút `id="next"`; nút `id="quit"` đưa về trang dạng; tổng kết có "Dạng tiếp theo" trừ dạng cuối chương.
- [ ] Chạy, thấy FAIL.
- [ ] Dựng lại `home`, `chapterView`, `topicView`, `question`, `submit`, `summary` theo spec mục "Từng màn hình". `sess.results` = `{}` khi làm lại, ngược lại `store.results(tid)`. Thẻ "Học tiếp" vào thẳng câu hỏi. Enter gọi `preventDefault()`.
- [ ] Chạy lại, PASS.

### Task 4: Màn hình thi

**Files:** Modify `web/js/exam.js`, `tests/exam-ui.test.js`

**Interfaces — Produces:**
- `ExamUI.itemState(item, answers) -> 'full'|'part'|'none'|'self'`
- `ExamUI.resultState(scoredItem) -> 'ok'|'part'|'bad'` (`scoredItem` là phần tử của `scoreExam().items`; còn `pending` là `part`; mọi ý đủ điểm là `ok`; 0 điểm là `bad`)

- [ ] Thêm test cho hai hàm; đề 1 có ô `data-go="tn1"` và nhãn "Đã làm 0/y"; đề 10 không có nhóm trắc nghiệm; bảng số câu không dùng `href="#q-`. Bổ sung `setAttribute` cho DOM giả.
- [ ] Chạy, thấy FAIL.
- [ ] Đổi markup sang `.btn`, `.input`, `.card`; thêm thanh dính và bảng số câu ở màn thi, bảng màu ở màn kết quả.
- [ ] Chạy `node --test tests/`, PASS.

### Task 5: Kiểm trên trình duyệt và cập nhật tài liệu

**Files:** Modify `docs/design-system/README.md`, spec (trạng thái)

- [ ] Chạy trang qua server cục bộ, điều khiển Chrome ẩn: trang chủ, luyện nhập số, luyện trắc nghiệm, Enter, thi có hình, bấm ô số, kết quả, lịch sử; rộng 320px và 1024px; sáng và tối; không có lỗi console, không cuộn ngang.
- [ ] Sửa dòng "chưa gắn vào trang" trong README; spec ghi "đã duyệt".
