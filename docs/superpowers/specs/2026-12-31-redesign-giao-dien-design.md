# Thiết kế: làm lại giao diện web Luyện Toán lớp 6

Ngày: 2026-12-31. Trạng thái: **đã duyệt, đã thực hiện**.

## Mục đích

Giao diện thu hút hơn, trải nghiệm tốt hơn, dễ tương tác hơn.
Giả định: người dùng chính là học sinh lớp 6, dùng cả điện thoại và máy tính.

## Mục tiêu, ngoài phạm vi, điều phải tránh

**Mục tiêu**
- Vào trang là thấy ngay việc nên làm tiếp.
- Khi luyện tập, thấy rõ mình đang ở đâu, đúng hay sai.
- Khi thi, biết còn câu nào chưa làm và nhảy tới được.

**Ngoài phạm vi:** sao, chuỗi ngày học, bản đồ chặng, pháo giấy; framework hoặc bước build; sửa nội dung câu hỏi, cách chấm bài.

**Phải tránh:** mất tiến độ đã lưu; hỏng công thức KaTeX hoặc hình vẽ; hỏng chế độ tối.

## Ràng buộc

- JavaScript thuần, nạp bằng thẻ `<script>`, deploy thư mục `web/` qua Vercel.
- Giữ nguyên khóa `toan6.progress.v1` và cấu trúc dữ liệu bên trong.
- Không đọc, không sửa `web/js/exam-history.js`. Chỉ dùng các hàm `exam.js` đang gọi: `summary`, `runs`, `add`, `update`, `clear`.
- 47 test hiện có phải tiếp tục pass.

## Các hướng đã cân nhắc

| Hướng | Được | Mất |
|---|---|---|
| A. Chỉ đổi CSS | Nhanh, ít rủi ro | Cách dùng gần như cũ |
| **B. Làm lại màn hình (đã chọn)** | Đáp ứng cả ba mục tiêu | Phải sửa hàm dựng màn hình và thêm ít dữ liệu |
| C. B + trò chơi hóa | Cuốn hút nhất | Nhiều việc, nhiều thứ phải lưu |

Người dùng chọn B sau khi xem bản phác thảo trên trình duyệt.

## Phong cách chung

Token và component lấy từ [design system](../../design-system/README.md) (`web/css/tokens.css`, `web/css/components.css`). Nếu mã màu dưới đây khác thì theo design system. `style.css` chỉ còn phần bố cục màn hình.

- Màu chính `#5b5bf0`, nền `#f4f5ff`, đúng `#22b573`, sai `#f0625f`, nhấn `#ff9f1c`. Chế độ tối có bộ màu tương ứng. Chữ trên nền màu phải đạt tương phản 4,5:1, nếu màu trên không đạt thì dùng sắc đậm hơn cho chữ.
- Thẻ bo góc 16px, bóng nhẹ; nút có "đáy dày" và lún xuống khi bấm.
- Font hệ thống (không tải thêm font).
- Vùng bấm tối thiểu 48px (ô số câu tối thiểu 40px), có viền focus khi dùng bàn phím, tắt chuyển động khi máy bật "giảm chuyển động".
- Rộng tối đa 760px; điện thoại từ 320px không cuộn ngang toàn trang.

## Từng màn hình

### Trang chủ
1. Thẻ lớn đầu trang:
   - Đã học và dạng gần nhất còn câu chưa làm: "Học tiếp · Chương X · tên dạng".
   - Dạng gần nhất đã làm hết: "Học tiếp" trỏ tới dạng đầu tiên còn câu chưa làm, tính từ dạng đó trở đi, hết thì vòng lại đầu.
   - Chưa học gì: "Bắt đầu học" trỏ tới dạng 1 chương 1.
   - Có tiến độ từ bản cũ nhưng chưa có "dạng gần nhất": "Học tiếp" trỏ tới dạng đầu tiên còn câu chưa làm.
   - "Dạng gần nhất" được lưu khi bấm bắt đầu, tiếp tục hoặc làm lại một dạng.
   - Đã làm hết mọi câu: thẻ chúc mừng, trỏ sang đề thi.
2. Thẻ "Đề kiểm tra học kì" (giữ dòng tóm tắt hiện có).
3. Lưới ô chương: 2 cột trên điện thoại, 3 cột trên màn rộng. Mỗi ô có biểu tượng, "Chương n", tên đầy đủ (được xuống dòng), % câu đúng hoặc "Chưa học". Màu luân phiên theo chương. Chương chưa có dữ liệu hiện mờ, "Sắp có".

### Danh sách dạng của chương
Thẻ có số dạng, tên, mức độ, thanh tiến độ, dấu ✓ khi đúng hết.

### Trang một dạng
Số câu và kết quả, nút "Bắt đầu / Tiếp tục luyện" (và "Làm lại từ đầu") **đặt trên**, thẻ "Phương pháp" đặt dưới, mở sẵn.

### Luyện tập
- Thanh đầu: nút ✕ về trang dạng, "Câu n/N".
- Thanh tiến độ chia đoạn (tối đa hiện có 22 đoạn): xanh = đúng, đỏ = sai, tím = đang làm, xám = chưa. Chỉ để xem, không bấm.
- Chế độ "Làm lại từ đầu": thanh chỉ tô theo lượt làm này; tiến độ đã lưu không bị xóa.
- Trắc nghiệm: ô đáp án lớn có chữ cái. Sau khi kiểm tra, đáp án đúng tô xanh, đáp án chọn sai tô đỏ (kèm ✓/✗, không chỉ dựa vào màu).
- Nút chính "Kiểm tra" rồi đổi thành "Câu tiếp", dính đáy màn hình. Enter vẫn dùng được như cũ.
- Phản hồi đúng/sai hiện ngay dưới câu hỏi, kèm lời giải và lỗi thường gặp như hiện nay.

### Tổng kết dạng
Điểm số lớn; nút "Dạng tiếp theo" (ẩn ở dạng cuối chương), "Làm lại", "Chọn dạng khác".

### Đề thi: danh sách, giới thiệu, lịch sử
Giữ nội dung và luồng, chỉ đổi giao diện.

### Đang thi
- Vẫn là **một trang cuộn** chứa toàn bộ đề, như đề giấy.
- Thanh dính trên đầu: đồng hồ, "Đã làm x/y", bảng số câu, nút "Nộp bài".
- Mỗi ô số ứng với một câu hoặc bài; bấm thì cuộn tới, không đổi `location.hash` (đổi hash sẽ làm dừng đồng hồ).
- Trạng thái ô: đặc = đã trả lời hết các ý; viền cam = mới trả lời một phần; trống = chưa. Câu chỉ có ý tự chứng minh hiện viền đứt và không tính vào x/y.
- Đề tự luận đánh số theo "Bài", đề có hai phần thì tách nhóm trắc nghiệm và tự luận.
- Hộp xác nhận khi còn ý bỏ trống giữ nguyên.

### Kết quả
Điểm lớn và thanh điểm; bảng số câu tô xanh (đủ điểm), cam (một phần hoặc chờ tự đối chiếu), đỏ (0 điểm), bấm để cuộn tới. Phần chi tiết giữ như hiện nay.

## Phần kỹ thuật

| File | Việc |
|---|---|
| `web/css/style.css` | Viết lại theo biến màu |
| `web/js/app.js` | Dựng lại trang chủ, chương, dạng, luyện tập, tổng kết |
| `web/js/exam.js` | Thêm bảng số câu, đổi markup; không đổi cách chấm và lưu |
| `web/js/store.js` | Thêm `results(topicId)`, `setLast(topicId)`, `getLast()`. Dạng gần nhất lưu ở khóa riêng `toan6.last.v1` |
| `web/index.html` | Header, `theme-color` |
| `tests/store.test.js` | Test cho ba hàm mới |

Không đụng: `web/data/`, `checker.js`, `exam-score.js`, `exam-history.js`.

## Kiểm tra

- `node --test tests/` pass. `tests/exam-ui.test.js` chạy trên DOM giả tối giản và so khớp chuỗi HTML (`<h2>Tự luận (10 điểm)</h2>`, `Tự luận: <b>0/10</b>`, `TL 0/10`): giữ nguyên các chuỗi này; nếu `exam.js` gọi thêm hàm DOM thì bổ sung vào DOM giả, không nới lỏng khẳng định.
- Xem trên trình duyệt ở bề rộng điện thoại và máy tính, cả sáng và tối: trang chủ, một lượt luyện (nhập và trắc nghiệm), một lượt thi có hình vẽ, kết quả, lịch sử.
- Tiến độ lưu từ bản cũ vẫn hiển thị đúng.

## Để người làm tự quyết

Biểu tượng từng chương, sắc độ cụ thể, khoảng cách, thời lượng hiệu ứng.
