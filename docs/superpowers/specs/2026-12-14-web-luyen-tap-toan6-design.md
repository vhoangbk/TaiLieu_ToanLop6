# Thiết kế: Website luyện tập Toán lớp 6

## Mục đích
Một em học sinh lớp 6 tự luyện ở nhà theo từng dạng bài trong `04_TongHop/` (10 chương, 91 dạng). Người yêu cầu là anh/chị của em. Thành công: em mở lên là làm được, được chấm ngay, hiểu vì sao sai, và quay lại luyện tiếp.

## Mục tiêu
- Chọn chương → dạng → làm từng câu, nhập đáp án, chấm ngay, xem lời giải từng bước.
- Mỗi dạng có thẻ "Phương pháp" (dấu hiệu, cách làm, mẹo) lấy từ file dạng bài.
- Khi sai, hiện "Lỗi thường gặp" của dạng đó cùng lời giải.
- Lưu tiến độ (câu đúng/sai theo dạng) trên máy em.
- Công thức hiển thị đẹp (KaTeX).

## Không làm (non-goals)
- Không đăng nhập, không máy chủ, không phụ huynh/giáo viên dashboard.
- Không sinh đề ngẫu nhiên (đã chọn: soạn tay).
- Không dùng nguồn SGK/SBT (các thư mục đang trống).

## Điều phải tránh (anti-goals)
- Đáp án hoặc lời giải sai: với một em tự học, đây là lỗi nặng nhất.
- Giao diện rối, nhiều chữ, khiến em nản.

## Các hướng đã cân nhắc (ngân hàng đề)
1. **Soạn sẵn ~8–10 câu/dạng** (được chọn): kiểm soát chất lượng, hết bài sau vài lượt.
2. Sinh ngẫu nhiên: vô hạn nhưng không hợp dạng hình học/thống kê.
3. Kết hợp: phức tạp hơn mức cần thiết cho giai đoạn này.

## Các quyết định (do tôi chọn, bạn có thể đổi)
- **Công nghệ:** website tĩnh (HTML/CSS/JS thuần + KaTeX từ CDN), mở được bằng file hoặc đưa lên hosting tĩnh miễn phí. Không framework, không bước build.
- **Dữ liệu:** mỗi chương một file JSON (`data/chuong01.json`...), gồm các dạng và câu hỏi. Mỗi câu có: đề, kiểu đáp án, đáp án đúng, lời giải từng bước, mức độ.
- **Kiểu đáp án:** chủ yếu nhập số/biểu thức ngắn hoặc chọn 1 trong 4. Câu cần nhiều đáp án (liệt kê tập hợp) dùng trắc nghiệm hoặc nhập chuỗi chuẩn hóa. Hình học dùng hình SVG vẽ sẵn khi cần.
- **Quy mô nội dung:** 91 dạng × ~8 câu ≈ 700–800 câu, độ khó tăng dần trong mỗi dạng, bám mức độ ghi trong file dạng bài.
- **Tiến độ:** lưu bằng `localStorage`.
- **Giao diện:** tiếng Việt, đọc tốt trên điện thoại/máy tính bảng, chữ lớn.

## Kiểm soát chất lượng đề
Soạn theo từng chương. Mỗi câu phải có đáp án đã được kiểm tra lại bằng chương trình (tính toán lại) khi là dạng tính được. Với dạng khác, rà soát lại lời giải một lần nữa trước khi đưa vào.

## Để người xây quyết
Bố cục chi tiết, màu sắc, cách tính điểm/huy hiệu (nếu có), thứ tự soạn các chương (đề xuất: Chương 1 làm trước để duyệt mẫu rồi mới soạn tiếp).
