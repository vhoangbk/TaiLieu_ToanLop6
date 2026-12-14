# Giai đoạn 3 – Chương 2: Các dạng bài tập về tính chia hết

## Dạng 1. Tìm ước, tìm bội – *Nhận biết*
- **Dấu hiệu:** "tìm tập hợp Ư$(a)$, B$(a)$", "các bội của $a$ nhỏ hơn $n$".
- **Phương pháp:** ước: chia $a$ cho $1,2,3,\dots$ cho tới khi thương nhỏ hơn số chia, ghi cặp ước; bội: nhân $a$ lần lượt với $0,1,2,\dots$ đến khi vượt giới hạn.
- **Ví dụ:** Tìm Ư$(12)$ và các bội của $7$ nhỏ hơn $30$.
  - $12=1\cdot12=2\cdot6=3\cdot4$ → $\text{Ư}(12)=\{1;2;3;4;6;12\}$.
  - Bội của 7: $0,7,14,21,28$ → $\{0;7;14;21;28\}$.
- **Lỗi thường gặp:** quên số $0$ khi tìm bội; quên ước $1$ và chính số đó.
- **Mẹo:** ước đi theo cặp, chỉ cần thử đến $\sqrt a$.

## Dạng 2. Chia hết của tổng, hiệu; tìm $n$ để biểu thức chia hết – *Thông hiểu / Vận dụng*
- **Dấu hiệu:** "không tính, hãy xét xem tổng có chia hết...", "tìm $n$ để $(n+k)\,\vdots\,n$".
- **Phương pháp:** nếu $n\,\vdots\,n$ thì $(n+k)\,\vdots\,n\iff k\,\vdots\,n$, tức $n\in\text{Ư}(k)$.
- **Ví dụ 1:** Không tính, chứng tỏ $24+36+60$ chia hết cho 12. Cả ba số hạng đều chia hết cho 12 nên tổng chia hết cho 12.
- **Ví dụ 2:** Tìm $n\in\mathbb{N}$ để $(n+6)\,\vdots\,n$.
  - $n\,\vdots\,n$ nên cần $6\,\vdots\,n$, $n\in\text{Ư}(6)=\{1;2;3;6\}$ (n khác 0). Vậy $n\in\{1;2;3;6\}$.
- **Lỗi thường gặp:** quên loại $n=0$; chỉ ghi kết quả mà không nêu lý do.
- **Mẹo:** với $\dfrac{a n+b}{n+c}$, viết lại thành $a+\dfrac{b-ac}{n+c}$ để quy về tìm ước.

## Dạng 3. Dấu hiệu chia hết, tìm chữ số chưa biết – *Thông hiểu / Vận dụng*
- **Dấu hiệu:** "thay dấu $*$ bởi chữ số để số chia hết cho...", "số $\overline{a5b}$".
- **Phương pháp:** (1) dùng dấu hiệu 2/5 cho chữ số tận cùng; (2) dùng dấu hiệu 3/9 cho tổng chữ số; (3) giới hạn tổng chữ số bằng khoảng giá trị rồi chọn.
- **Ví dụ:** Tìm chữ số $a,b$ để $\overline{5a2b}$ chia hết cho cả 2, 5 và 9.
  - Chia hết cho 2 và 5 → $b=0$.
  - Chia hết cho 9: $5+a+2+0=7+a\,\vdots\,9$ với $0\le a\le9$ → $a=2$.
  - Số cần tìm: $5220$ (thử: $5220:9=580$ ✓).
- **Lỗi thường gặp:** quên rằng chữ số đầu khác 0; bỏ sót nghiệm (ví dụ nhiều giá trị $a$ cùng thỏa).
- **Mẹo:** liệt kê tổng chữ số nằm trong khoảng $[\min,\max]$ rồi tìm bội của 3 hoặc 9 trong đó.

## Dạng 4. Nhận biết số nguyên tố, hợp số; chứng minh hợp số – *Thông hiểu / Vận dụng*
- **Dấu hiệu:** "số sau là nguyên tố hay hợp số", "chứng tỏ là hợp số".
- **Phương pháp:** tìm ước khác 1 và chính nó (dùng dấu hiệu chia hết, hoặc kiểm tra các nguyên tố $p$ với $p^2\le n$); chứng minh hợp số bằng cách chỉ ra thừa số nhỏ hơn.
- **Ví dụ:** Số $91$ là nguyên tố hay hợp số?
  - Thử $2,3,5$: không chia hết. Thử $7$: $91=7\cdot13$. Có ước $7$ nên 91 là **hợp số**.
- **Lỗi thường gặp:** coi 1 là số nguyên tố; coi mọi số lẻ là nguyên tố (ví dụ 9, 15, 91).
- **Mẹo:** nhớ các hợp số dễ nhầm: $49,77,91,119$.

## Dạng 5. Tìm số nguyên tố thỏa điều kiện – *Vận dụng cao (HSG)*
- **Dấu hiệu:** "tìm số nguyên tố $p$ sao cho $p+2$, $p+4$ cũng là số nguyên tố".
- **Phương pháp:** xét theo số dư khi chia cho 2 hoặc 3, loại các trường hợp tạo hợp số.
- **Ví dụ:** Tìm số nguyên tố $p$ sao cho $p+2$ và $p+4$ đều là số nguyên tố.
  - $p=3$: $3,5,7$ đều nguyên tố → thỏa mãn.
  - $p>3$: $p$ không chia hết cho 3. Nếu $p=3k+1$ thì $p+2=3k+3\,\vdots\,3$ và $p+2>3$ nên là hợp số. Nếu $p=3k+2$ thì $p+4=3k+6\,\vdots\,3$ và $p+4>3$, hợp số. Vậy chỉ có $p=3$.
- **Lỗi thường gặp:** quên xét $p=2,3$ riêng; không nêu điều kiện tổng lớn hơn 3.
- **Mẹo:** các bài này thường xét số dư khi chia cho 2 hoặc 3.

## Dạng 6. Phân tích ra thừa số nguyên tố – *Thông hiểu*
- **Dấu hiệu:** "phân tích ... ra thừa số nguyên tố", "viết dưới dạng tích các lũy thừa".
- **Phương pháp:** chia lần lượt cho số nguyên tố nhỏ nhất có thể, ghi dạng lũy thừa.
- **Ví dụ:** Phân tích $360$. $360=2\cdot180=2^2\cdot90=2^3\cdot45=2^3\cdot3^2\cdot5$.
  - Mở rộng (HSG): số ước của $360$ là $(3+1)(2+1)(1+1)=24$.
- **Lỗi thường gặp:** dừng khi còn thừa số là hợp số; không gộp thành lũy thừa.
- **Mẹo:** kiểm tra lại bằng cách nhân ngược.

## Dạng 7. Tìm ƯCLN, tìm ước chung – *Thông hiểu / Vận dụng*
- **Dấu hiệu:** "tìm ƯCLN", "tìm ước chung", "rút gọn phân số".
- **Phương pháp:** phân tích thừa số nguyên tố, chọn thừa số chung với số mũ nhỏ nhất; ƯC = Ư(ƯCLN).
- **Ví dụ:** Tìm ƯCLN$(48,72)$ và ƯC$(48,72)$.
  - $48=2^4\cdot3$; $72=2^3\cdot3^2$. Chung: $2$ (mũ nhỏ nhất 3), $3$ (mũ nhỏ nhất 1) → $\text{ƯCLN}=2^3\cdot3=24$.
  - $\text{ƯC}(48,72)=\text{Ư}(24)=\{1;2;3;4;6;8;12;24\}$.
- **Lỗi thường gặp:** lấy thừa số riêng; lấy số mũ lớn nhất (nhầm với BCNN).
- **Mẹo:** nếu $a\,\vdots\,b$ thì $\text{ƯCLN}(a,b)=b$; nếu hai số nguyên tố cùng nhau thì ƯCLN $=1$.

## Dạng 8. Tìm BCNN, tìm bội chung – *Thông hiểu / Vận dụng*
- **Dấu hiệu:** "tìm BCNN", "bội chung nhỏ hơn...", "quy đồng mẫu số".
- **Phương pháp:** phân tích thừa số nguyên tố, chọn **mọi** thừa số (chung và riêng) với số mũ lớn nhất; BC = B(BCNN).
- **Ví dụ:** Tìm BCNN$(12,18)$.
  - $12=2^2\cdot3$; $18=2\cdot3^2$ → $\text{BCNN}=2^2\cdot3^2=36$.
  - Kiểm tra: $12\cdot18=216=\text{ƯCLN}\cdot\text{BCNN}=6\cdot36$ ✓.
- **Lỗi thường gặp:** nhầm BCNN với ƯCLN; quên một thừa số riêng.
- **Mẹo:** dùng công thức $\text{BCNN}=\dfrac{a\cdot b}{\text{ƯCLN}}$ để kiểm tra nhanh.

## Dạng 9. Bài toán thực tế dùng ƯCLN (chia đều, cắt ghép) – *Vận dụng*
- **Dấu hiệu:** "chia thành nhiều nhóm nhất mà mỗi nhóm có số ... như nhau", "lớn nhất".
- **Phương pháp:** (1) gọi số nhóm/độ dài là $x$; (2) chỉ ra $x$ là ước chung; (3) do "lớn nhất/nhiều nhất" lấy $x=\text{ƯCLN}$; (4) tính các đại lượng còn lại.
- **Ví dụ:** Lớp có 48 nam và 36 nữ, chia thành nhiều tổ nhất sao cho số nam và số nữ mỗi tổ bằng nhau. Chia được bao nhiêu tổ?
  - Số tổ là $\text{ƯC}(48,36)$; nhiều nhất → $\text{ƯCLN}(48,36)=12$.
  - Mỗi tổ có $48:12=4$ nam và $36:12=3$ nữ.
- **Lỗi thường gặp:** dùng BCNN thay ƯCLN; quên kiểm tra yêu cầu "mỗi tổ".
- **Mẹo:** "chia đều, lớn nhất, nhiều nhất" → ƯCLN; "cùng lúc, lần sau gặp lại, nhỏ nhất" → BCNN.

## Dạng 10. Bài toán thực tế dùng BCNN – *Vận dụng*
- **Dấu hiệu:** "bao lâu sau lại cùng...", "nhỏ nhất".
- **Phương pháp:** gọi thời điểm cần tìm là bội chung; lấy BCNN.
- **Ví dụ:** An trực nhật mỗi 6 ngày, Bình mỗi 8 ngày; hôm nay cả hai cùng trực. Sau ít nhất bao nhiêu ngày thì cùng trực lại?
  - $\text{BCNN}(6,8)$: $6=2\cdot3$; $8=2^3$ → $2^3\cdot3=24$. Sau **24** ngày.

## Dạng 11. Tìm số biết số dư – *Vận dụng cao (HSG)*
- **Dấu hiệu:** "chia cho $m$ dư $r$, chia cho $n$ dư $s$".
- **Phương pháp:** nếu $m-r=n-s=k$ thì $a+k$ chia hết cho cả $m$ và $n$, nên $a+k\in\text{BC}(m,n)$.
- **Ví dụ:** Tìm số tự nhiên nhỏ nhất chia 8 dư 6 và chia 10 dư 8.
  - $a+2$ chia hết cho 8 và 10 → $a+2\in\text{BC}(8,10)$, $\text{BCNN}=40$.
  - Nhỏ nhất: $a+2=40\Rightarrow a=38$. Thử: $38=8\cdot4+6$ ✓; $38=10\cdot3+8$ ✓.
- **Lỗi thường gặp:** lấy $a=\text{BCNN}$ mà không trừ phần thiếu.
- **Mẹo:** khi các số dư cùng "thiếu" một đại lượng $k$ thì cộng $k$ để đưa về bội chung.

---
### Tổng kết mức độ
| Dạng | Mức độ |
|---|---|
| 1 | Nhận biết |
| 2, 3, 4, 6, 7, 8 | Thông hiểu – Vận dụng |
| 9, 10 | Vận dụng |
| 5, 11 | Vận dụng cao (HSG) |
