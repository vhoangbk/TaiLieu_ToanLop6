# Giai đoạn 2 – Chương 2: Tính chia hết trong tập hợp số tự nhiên

## 1. Quan hệ chia hết, ước và bội
- Với $a,b\in\mathbb{N}$, $b\ne0$: $a$ **chia hết** cho $b$ (ký hiệu $a\,\vdots\,b$) nếu có $q\in\mathbb{N}$ sao cho $a=b\cdot q$. Khi đó $b$ là **ước** của $a$, $a$ là **bội** của $b$.
- $\text{Ư}(a)$: tập các ước của $a$. $\text{B}(a)$: tập các bội của $a$, $\text{B}(a)=\{0;a;2a;3a;\dots\}$.
- Số $0$ là bội của mọi số khác 0; số $1$ là ước của mọi số tự nhiên; $\text{Ư}(1)=\{1\}$.
- Cách tìm ước của $a$: lần lượt chia $a$ cho các số từ 1 đến $\sqrt a$, mỗi phép chia hết cho một cặp ước.

## 2. Tính chất chia hết của một tổng, một hiệu
- Nếu $a\,\vdots\,m$ và $b\,\vdots\,m$ thì $(a+b)\,\vdots\,m$ và $(a-b)\,\vdots\,m$ (với $a\ge b$).
- Nếu $a\,\vdots\,m$ và $b\not\vdots\,m$ thì $(a+b)\not\vdots\,m$ và $(a-b)\not\vdots\,m$.
- Mở rộng: tổng nhiều số hạng đều chia hết cho $m$ thì tổng chia hết cho $m$. Nếu **đúng một** số hạng không chia hết cho $m$, còn các số hạng khác chia hết, thì tổng không chia hết cho $m$.

## 3. Dấu hiệu chia hết
| Cho | Dấu hiệu |
|---|---|
| 2 | Chữ số tận cùng là $0,2,4,6,8$ |
| 5 | Chữ số tận cùng là $0$ hoặc $5$ |
| 3 | Tổng các chữ số chia hết cho 3 |
| 9 | Tổng các chữ số chia hết cho 9 |

- Số chia hết cho 9 thì chia hết cho 3 (ngược lại không đúng).
- Chia hết cho cả 2 và 5 ⇔ tận cùng là $0$.
- Dấu hiệu chia hết cho 4, 8, 11 là **mở rộng**, không nằm trong yêu cầu cần đạt chung của chương trình.

## 4. Số nguyên tố, hợp số
- **Số nguyên tố:** lớn hơn 1, chỉ có hai ước là 1 và chính nó.
- **Hợp số:** lớn hơn 1, có nhiều hơn hai ước.
- Số $0$ và $1$ không là số nguyên tố cũng không là hợp số.
- Số $2$ là số nguyên tố chẵn duy nhất.
- Các số nguyên tố nhỏ hơn 30: $2,3,5,7,11,13,17,19,23,29$.
- Kiểm tra số $n$ nguyên tố: chia cho các số nguyên tố $p$ với $p^2\le n$.

## 5. Phân tích một số ra thừa số nguyên tố
- Mọi số tự nhiên lớn hơn 1 phân tích được thành tích các thừa số nguyên tố, và cách phân tích là **duy nhất** (không kể thứ tự).
- Cách làm: chia dần cho các số nguyên tố nhỏ (theo dấu hiệu 2, 3, 5, ...) hoặc dùng sơ đồ cây. Viết dạng lũy thừa: $360=2^3\cdot3^2\cdot5$.

## 6. Ước chung và ƯCLN
- **Ước chung** của $a,b$: số vừa là ước của $a$ vừa là ước của $b$. $\text{ƯC}(a,b)=\text{Ư}(a)\cap\text{Ư}(b)$.
- **ƯCLN**$(a,b)$: số lớn nhất trong $\text{ƯC}(a,b)$.
- **Cách tìm ƯCLN:** (1) phân tích ra thừa số nguyên tố; (2) chọn các thừa số nguyên tố **chung**; (3) lấy mỗi thừa số với số mũ **nhỏ nhất**; (4) nhân lại.
- Mọi ước chung đều là ước của ƯCLN: $\text{ƯC}(a,b)=\text{Ư}(\text{ƯCLN}(a,b))$.
- Hai số **nguyên tố cùng nhau** khi $\text{ƯCLN}=1$. Phân số $\dfrac ab$ **tối giản** khi $\text{ƯCLN}(a,b)=1$.
- Rút gọn phân số: chia tử và mẫu cho ƯCLN của chúng.

## 7. Bội chung và BCNN
- **Bội chung** của $a,b$: số vừa là bội của $a$ vừa là bội của $b$. $\text{BC}(a,b)=\text{B}(a)\cap\text{B}(b)$.
- **BCNN**$(a,b)$: số **khác 0** nhỏ nhất trong $\text{BC}(a,b)$.
- **Cách tìm BCNN:** (1) phân tích ra thừa số nguyên tố; (2) chọn các thừa số nguyên tố **chung và riêng**; (3) lấy mỗi thừa số với số mũ **lớn nhất**; (4) nhân lại.
- Mọi bội chung đều là bội của BCNN.
- Với hai số: $\text{ƯCLN}(a,b)\cdot\text{BCNN}(a,b)=a\cdot b$.
- Quy đồng mẫu số các phân số: mẫu chung thường chọn là BCNN các mẫu.

## 8. Bảng đối chiếu 3 bộ sách (cần xác nhận với SGK thật)
| Nội dung | Kết nối tri thức | Chân trời sáng tạo | Cánh diều |
|---|---|---|---|
| Vị trí | Chương riêng sau chương số tự nhiên | Nằm trong cùng chương số tự nhiên | Chương riêng |
| Ký hiệu chia hết | $a\,\vdots\,b$ | $a\,\vdots\,b$ | $a\,\vdots\,b$ |
| ƯCLN, BCNN | Bài riêng cho mỗi khái niệm | Gộp trong mục số tự nhiên | Bài riêng |
| Ký hiệu ƯCLN | ƯCLN$(a,b)$ | ƯCLN$(a,b)$ | ƯCLN$(a,b)$ |

> Ghi chú: bảng dựa trên trí nhớ về cấu trúc sách, **chưa so với file thật**. Mức yêu cầu về số La Mã/dấu hiệu 4, 8, 11 cũng cần kiểm tra lại.
