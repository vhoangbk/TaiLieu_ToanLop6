# Giai đoạn 2 – Chương 1: Tập hợp các số tự nhiên $\mathbb{N}$

## 1. Tập hợp
- **Khái niệm:** tập hợp là một nhóm đối tượng xác định; mỗi đối tượng là một **phần tử**.
- **Ký hiệu:** $a\in A$ (a thuộc A), $a\notin A$ (a không thuộc A); $A=\{1;2;3\}$.
- **Hai cách mô tả:** liệt kê phần tử, hoặc nêu tính chất đặc trưng: $A=\{x\in\mathbb{N}\mid x<5\}$.
- **Tập hợp số tự nhiên:** $\mathbb{N}=\{0;1;2;3;\dots\}$; $\mathbb{N}^*=\{1;2;3;\dots\}$.
- **Số phần tử của tập hợp:** tập có thể có một, nhiều, vô số phần tử, hoặc không có phần tử nào (tập rỗng, ký hiệu $\varnothing$).
- **Tập con:** $A\subset B$ nếu mọi phần tử của $A$ đều thuộc $B$. (Mức độ giới thiệu nhẹ trong lớp 6.)

## 2. Cách ghi số tự nhiên
- Hệ thập phân dùng 10 chữ số $0,1,\dots,9$; giá trị của chữ số phụ thuộc **vị trí**.
$$\overline{abc}=100a+10b+c,\qquad \overline{abcd}=1000a+100b+10c+d \quad(a\ne0)$$
- **Số La Mã:** I=1, V=5, X=10, L=50, C=100, D=500, M=1000.
  - Ghi lặp (tối đa 3 lần liền): III=3, XXX=30.
  - Chữ nhỏ **bên trái** chữ lớn thì **trừ**: IV=4, IX=9, XL=40, XC=90.
  - Chữ nhỏ **bên phải** thì **cộng**: VI=6, XII=12.
  - Chương trình chỉ yêu cầu đọc/viết số La Mã đến 30 (khi đối chiếu SGK, kiểm tra lại giới hạn từng bộ).

## 3. Thứ tự trong $\mathbb{N}$
- Mọi cặp $a,b\in\mathbb{N}$ so sánh được: $a<b$, $a=b$ hoặc $a>b$.
- Nếu $a<b$ và $b<c$ thì $a<c$ (bắc cầu).
- Mỗi số tự nhiên có **một** số liền sau; mỗi số tự nhiên **khác 0** có **một** số liền trước. Hai số liên tiếp hơn kém nhau 1 đơn vị.
- Số $0$ là số nhỏ nhất; **không có** số tự nhiên lớn nhất.
- Trên tia số, số bé nằm bên trái số lớn.

## 4. Phép cộng, trừ, nhân, chia
| Tính chất | Cộng | Nhân |
|---|---|---|
| Giao hoán | $a+b=b+a$ | $a\cdot b=b\cdot a$ |
| Kết hợp | $(a+b)+c=a+(b+c)$ | $(a\cdot b)\cdot c=a\cdot(b\cdot c)$ |
| Phần tử trung hòa | $a+0=a$ | $a\cdot1=a$ |
| Phân phối nhân với cộng | $a(b+c)=ab+ac$ | |
| Phân phối nhân với trừ | $a(b-c)=ab-ac$ (với $b\ge c$) | |

- $a\cdot0=0$.
- **Phép trừ** $a-b$ thực hiện được trong $\mathbb{N}$ **chỉ khi** $a\ge b$.
- **Phép chia hết:** $a:b=q$ khi $a=b\cdot q$ ($b\ne0$).
- **Phép chia có dư:** $a=b\cdot q+r$, $0\le r<b$ ($b\ne0$). Dư $r=0$ là chia hết.
- Không chia được cho $0$.

## 5. Lũy thừa với số mũ tự nhiên
$$a^n=\underbrace{a\cdot a\cdots a}_{n\text{ thừa số}}\ (n\ge1),\qquad a^1=a,\qquad a^0=1\ (a\ne0)$$
- Gọi $a$ là **cơ số**, $n$ là **số mũ**. $a^2$: bình phương; $a^3$: lập phương.
- Nhân hai lũy thừa cùng cơ số: $a^m\cdot a^n=a^{m+n}$.
- Chia hai lũy thừa cùng cơ số: $a^m:a^n=a^{m-n}$ ($a\ne0$, $m\ge n$).
- Quy ước thường dùng: $10^n$ là số gồm chữ số 1 và $n$ chữ số 0.

## 6. Thứ tự thực hiện phép tính
1. Biểu thức **không có ngoặc:** lũy thừa → nhân, chia → cộng, trừ. Cùng cấp thì từ trái sang phải.
2. Biểu thức **có ngoặc:** $(\ )\to[\ ]\to\{\ \}$ (trong ra ngoài), trong mỗi ngoặc theo quy tắc ở mục 1.

## 7. Bảng đối chiếu 3 bộ sách (cần xác nhận lại với mục lục thực tế)
| Nội dung | Kết nối tri thức | Chân trời sáng tạo | Cánh diều |
|---|---|---|---|
| Vị trí | Chương đầu Tập 1 | Chương đầu Tập 1 | Chương đầu Tập 1 |
| Tách chương | "Chia hết trong $\mathbb{N}$" là chương riêng | Gộp một phần chia hết vào chương số tự nhiên | Chia hết là chương riêng (cần kiểm tra) |
| Ký hiệu tập hợp | dấu `;` ngăn phần tử | dấu `;` | dấu `;` |
| Số La Mã | có (đến 30) | có (đến 30) | có (đến 30) |

> Lưu ý: đây là ghi chú của tôi từ kiến thức nhớ về cấu trúc 3 bộ sách, **chưa đối chiếu với file thật** (chưa tải được SGK). Hãy kiểm tra cột thứ tự chương trước khi dùng chính thức.
