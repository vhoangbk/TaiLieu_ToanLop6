# Giai đoạn 3 – Chương 10: Các dạng bài tập về xác suất thực nghiệm

## Dạng 1. Liệt kê các kết quả có thể xảy ra – *Nhận biết*
- **Dấu hiệu:** "tung đồng xu", "gieo xúc xắc", "rút thẻ", "quay vòng quay".
- **Phương pháp:** liệt kê đầy đủ, không trùng, mọi kết quả của một lần thực hiện.
- **Ví dụ:** Rút một thẻ từ hộp có các thẻ đánh số $1,2,3,4,5$. Liệt kê các kết quả; sự kiện "thẻ chẵn" gồm kết quả nào?
  - Kết quả: $\{1;2;3;4;5\}$ ($5$ kết quả). Thẻ chẵn: $\{2;4\}$.
- **Lỗi thường gặp:** liệt kê thiếu hoặc thêm kết quả không thể xảy ra.
- **Mẹo:** ghi rõ thí nghiệm một lần thực hiện hay nhiều lần.

## Dạng 2. Phân loại sự kiện: chắc chắn, không thể, có thể – *Nhận biết*
- **Dấu hiệu:** "chắc chắn", "không thể", "có thể".
- **Phương pháp:** đối chiếu với danh sách kết quả có thể xảy ra.
- **Ví dụ:** Gieo một xúc xắc. Phân loại: a) mặt xuất hiện nhỏ hơn $7$; b) mặt $7$; c) mặt $4$.
  - a) **Chắc chắn.** b) **Không thể.** c) **Có thể.**
- **Lỗi thường gặp:** coi sự kiện có xác suất nhỏ là "không thể".
- **Mẹo:** "không thể" nghĩa là không có kết quả nào thuận lợi.

## Dạng 3. So sánh khả năng xảy ra – *Thông hiểu*
- **Dấu hiệu:** "khả năng nào cao hơn", hộp chứa bi hoặc thẻ nhiều loại.
- **Phương pháp:** so số kết quả thuận lợi của hai sự kiện (khi các kết quả đồng khả năng).
- **Ví dụ:** Hộp có $5$ bi đỏ, $3$ bi xanh, $2$ bi vàng; lấy ngẫu nhiên một bi. Màu nào có khả năng lấy được cao nhất? thấp nhất?
  - Cao nhất: **đỏ** ($5$ bi). Thấp nhất: **vàng** ($2$ bi).
- **Lỗi thường gặp:** kết luận khi các kết quả không đồng khả năng (ví dụ vòng quay chia các phần không đều).
- **Mẹo:** kiểm tra các phần có kích thước như nhau trước khi so sánh.

## Dạng 4. Tính xác suất thực nghiệm từ số liệu – *Thông hiểu*
- **Dấu hiệu:** "tung ... lần, được ... lần".
- **Phương pháp:** $P=\dfrac kn$; rút gọn phân số hoặc đổi sang số thập phân, phần trăm.
- **Ví dụ:** Tung đồng xu $50$ lần, được mặt sấp $28$ lần. Tính xác suất thực nghiệm của "mặt sấp".
  - $P=\dfrac{28}{50}=\dfrac{14}{25}=\mathbf{0{,}56}=\mathbf{56\%}$.
- **Lỗi thường gặp:** lấy $\dfrac nk$ thay vì $\dfrac kn$; không rút gọn.
- **Mẹo:** kết quả luôn nằm giữa $0$ và $1$; nếu lớn hơn $1$ là sai.

## Dạng 5. Bảng kiểm đếm xúc xắc, nhiều sự kiện – *Thông hiểu / Vận dụng*
- **Dấu hiệu:** bảng tần số, nhiều sự kiện cần tính.
- **Phương pháp:** cộng tần số của các kết quả thuận lợi rồi chia cho tổng số lần.
- **Ví dụ:** Gieo xúc xắc $60$ lần: mặt $1$: $8$; $2$: $11$; $3$: $9$; $4$: $12$; $5$: $10$; $6$: $10$ (tổng $60$ ✓). Tính xác suất thực nghiệm của: a) mặt $6$; b) mặt chẵn; c) mặt không nhỏ hơn $5$.
  - a) $\dfrac{10}{60}=\mathbf{\dfrac16}$.
  - b) $\dfrac{11+12+10}{60}=\dfrac{33}{60}=\mathbf{\dfrac{11}{20}}=0{,}55$.
  - c) mặt $5$ hoặc $6$: $\dfrac{10+10}{60}=\mathbf{\dfrac13}$.
- **Lỗi thường gặp:** quên cộng tất cả kết quả thuận lợi; chia cho số mặt ($6$) thay vì số lần ($60$).
- **Mẹo:** kiểm tra tổng các tần số có bằng tổng số lần không.

## Dạng 6. Số lần thực hiện và độ tin cậy – *Vận dụng*
- **Dấu hiệu:** "bạn nào kết quả đáng tin hơn", "số lần khác nhau".
- **Phương pháp:** so sánh số lần thực hiện; số lần càng nhiều thì xác suất thực nghiệm càng ổn định.
- **Ví dụ:** An tung đồng xu $10$ lần được $7$ lần ngửa; Bình tung $1000$ lần được $508$ lần ngửa. Kết quả của bạn nào đáng tin hơn?
  - An: $\dfrac7{10}=0{,}7$. Bình: $\dfrac{508}{1000}=0{,}508$. Số lần của Bình lớn hơn nhiều, kết quả của **Bình** đáng tin hơn và gần $0{,}5$ hơn.
- **Lỗi thường gặp:** kết luận đồng xu "không cân đối" chỉ từ vài lần tung.
- **Mẹo:** ít lần thì dao động mạnh.

## Dạng 7. Tìm số lần khi biết xác suất thực nghiệm – *Vận dụng*
- **Dấu hiệu:** "xác suất thực nghiệm là $0{,}4$, thực hiện $50$ lần".
- **Phương pháp:** $k=P\cdot n$ hoặc $n=k:P$.
- **Ví dụ:** a) $P=0{,}4$, $n=50$. Sự kiện xảy ra mấy lần? b) Sự kiện xảy ra $15$ lần, $P=0{,}25$. Thực hiện bao nhiêu lần?
  - a) $k=0{,}4\cdot50=\mathbf{20}$ lần.
  - b) $n=15:0{,}25=\mathbf{60}$ lần.
- **Lỗi thường gặp:** nhầm công thức $k=Pn$ với $n=Pk$.
- **Mẹo:** liên hệ với hai bài toán phần trăm ở Chương 5.

## Dạng 8. Bài toán thực tế: kiểm tra sản phẩm, dự đoán – *Vận dụng*
- **Dấu hiệu:** "kiểm tra ... sản phẩm", "ước lượng cho cả lô".
- **Phương pháp:** tính xác suất thực nghiệm của mẫu rồi nhân với tổng số để ước lượng (kết quả chỉ gần đúng).
- **Ví dụ:** Kiểm tra $200$ sản phẩm thấy $6$ sản phẩm lỗi. Ước lượng số sản phẩm lỗi trong lô $5000$ sản phẩm.
  - $P=\dfrac6{200}=0{,}03$. Ước lượng: $5000\cdot0{,}03\approx\mathbf{150}$ sản phẩm lỗi.
- **Lỗi thường gặp:** coi kết quả ước lượng là chính xác; quên ký hiệu $\approx$.
- **Mẹo:** mẫu càng lớn, ước lượng càng tốt.

## Dạng 9. Ước lượng số phần tử trong hộp (vận dụng cao) – *Vận dụng cao (HSG)*
- **Dấu hiệu:** "lấy ra ... lần, trả lại", "ước lượng số bi mỗi màu".
- **Phương pháp:** tính xác suất thực nghiệm từng màu, nhân với tổng số bi trong hộp.
- **Ví dụ:** Hộp có $20$ bi đỏ hoặc xanh. Lấy ra rồi trả lại $100$ lần: $38$ lần đỏ, $62$ lần xanh. Ước lượng số bi đỏ.
  - $P(\text{đỏ})=0{,}38$ → $20\cdot0{,}38=7{,}6\approx\mathbf8$ bi đỏ và khoảng $12$ bi xanh.
- **Lỗi thường gặp:** không làm tròn kết quả về số tự nhiên khi đếm bi; quên rằng đây chỉ là ước lượng.
- **Mẹo:** tổng các xác suất thực nghiệm của mọi kết quả luôn bằng $1$ ($0{,}38+0{,}62=1$).

---
### Tổng kết mức độ
| Dạng | Mức độ |
|---|---|
| 1, 2 | Nhận biết |
| 3, 4, 5 | Thông hiểu – Vận dụng |
| 6, 7, 8 | Vận dụng |
| 9 | Vận dụng cao (HSG) |
