# Giai đoạn 3 – Chương 1: Các dạng bài tập về số tự nhiên

## Dạng 1. Viết tập hợp, xác định phần tử – *Nhận biết*
- **Dấu hiệu:** "viết tập hợp", "liệt kê", "$x\in\mathbb{N}$ thỏa mãn", "số phần tử".
- **Phương pháp:** (1) xác định miền của $x$ ($\mathbb{N}$ hay $\mathbb{N}^*$); (2) giải bất đẳng thức, liệt kê; (3) đếm.
- **Ví dụ:** Viết tập $A=\{x\in\mathbb{N}\mid 5\le x<10\}$ bằng cách liệt kê và cho biết số phần tử.
  - $x$ nhận các số tự nhiên từ 5 đến 9 (9 là lớn nhất vì $x<10$): $A=\{5;6;7;8;9\}$. Có **5** phần tử.
- **Lỗi thường gặp:** quên dấu "=" ở $\le$ (lấy thiếu đầu mút); nhầm $\mathbb{N}$ với $\mathbb{N}^*$ (số 0).
- **Mẹo:** số phần tử từ $m$ đến $n$ (đều gồm) là $n-m+1$.

## Dạng 2. Cách ghi số, cấu tạo số, số La Mã – *Nhận biết / Thông hiểu*
- **Dấu hiệu:** "viết số", "số có ba chữ số", "$\overline{ab}$", "chữ số La Mã".
- **Phương pháp:** dùng $\overline{abc}=100a+10b+c$; chữ số hàng cao nhất khác 0; số La Mã: lặp ≤3 lần, nhỏ trước lớn thì trừ.
- **Ví dụ:** Viết tập hợp các số tự nhiên có hai chữ số mà tổng hai chữ số bằng 3.
  - $\overline{ab}$ với $a\ne0$, $a+b=3$: $a=1,b=2$; $a=2,b=1$; $a=3,b=0$ → $\{12;21;30\}$. Cũng chú ý $a=0$ không hợp lệ.
  - Đổi sang La Mã: $24=$ XX + IV $=$ **XXIV**.
- **Lỗi thường gặp:** viết IIII thay vì IV; chọn $a=0$ làm số hai chữ số.
- **Mẹo:** liệt kê có hệ thống theo chữ số hàng chục tăng dần để không sót.

## Dạng 3. So sánh, sắp xếp, lập số theo điều kiện – *Thông hiểu*
- **Dấu hiệu:** "lớn nhất", "nhỏ nhất", "các chữ số khác nhau", "số liền trước/liền sau".
- **Phương pháp:** số lớn nhất: chữ số lớn đặt ở hàng cao nhất, giảm dần; số nhỏ nhất: chữ số khác 0 bé nhất ở hàng đầu, rồi các chữ số bé nhất còn lại.
- **Ví dụ:** Từ các chữ số $0;3;5;7$, lập số có 4 chữ số khác nhau lớn nhất và nhỏ nhất.
  - Lớn nhất: xếp giảm dần → **7530**.
  - Nhỏ nhất: hàng nghìn không thể là 0, chọn 3; còn $0;5;7$ xếp tăng dần → **3057**.
- **Lỗi thường gặp:** đặt 0 ở hàng đầu (cho ra 0357, không phải số 4 chữ số).
- **Mẹo:** số lớn nhất có $n$ chữ số là $10^n-1$; nhỏ nhất là $10^{n-1}$.

## Dạng 4. Tính nhanh bằng tính chất giao hoán, kết hợp, phân phối – *Thông hiểu / Vận dụng*
- **Dấu hiệu:** "tính nhanh", "tính hợp lý", các số tròn chục, tròn trăm, các thừa số chung.
- **Phương pháp:** (1) tìm cặp số có tổng/tích tròn; (2) nhóm lại bằng giao hoán, kết hợp; (3) đặt thừa số chung (phân phối ngược).
- **Ví dụ:** Tính nhanh a) $25\cdot37\cdot4$; b) $87\cdot36+87\cdot64$.
  - a) $=(25\cdot4)\cdot37=100\cdot37=\mathbf{3700}$.
  - b) $=87\cdot(36+64)=87\cdot100=\mathbf{8700}$.
- **Lỗi thường gặp:** áp dụng sai phân phối khi có phép trừ mà $b<c$; bỏ sót thừa số khi đặt chung.
- **Mẹo:** nhớ các cặp "vàng" $25\cdot4$, $125\cdot8$, $50\cdot2$.

## Dạng 5. Tìm $x$ trong đẳng thức – *Thông hiểu / Vận dụng*
- **Dấu hiệu:** "tìm số tự nhiên $x$", "$x$ biết".
- **Phương pháp:** đưa về phép tính ngược: số hạng = tổng − số hạng kia; số bị trừ = hiệu + số trừ; số trừ = số bị trừ − hiệu; thừa số = tích : thừa số; số bị chia = thương × số chia; số chia = số bị chia : thương. Làm từ ngoài vào trong.
- **Ví dụ:** Tìm $x$: $3(x-5)+7=25$.
  - $3(x-5)=25-7=18$ → $x-5=18:3=6$ → $x=6+5=\mathbf{11}$. Thử lại: $3\cdot6+7=25$ ✓.
- **Lỗi thường gặp:** chuyển vế sai phép tính; không thử lại; quên điều kiện $x\in\mathbb{N}$.
- **Mẹo:** luôn thử lại; nếu kết quả không phải số tự nhiên thì "không có $x$ thỏa mãn".

## Dạng 6. Lũy thừa: tính, so sánh, rút gọn – *Thông hiểu / Vận dụng cao*
- **Dấu hiệu:** "viết gọn dưới dạng lũy thừa", "so sánh $2^{100}$ và...", "$a^m\cdot a^n$".
- **Phương pháp:** đưa về cùng cơ số hoặc cùng số mũ rồi so sánh; dùng $a^m\cdot a^n=a^{m+n}$, $a^m:a^n=a^{m-n}$.
- **Ví dụ 1 (cơ bản):** $3^4\cdot3^5:3^7=3^{9}:3^7=3^2=\mathbf{9}$.
- **Ví dụ 2 (HSG):** So sánh $2^{100}$ và $10^{30}$.
  - $2^{10}=1024>1000=10^3$. Nâng lên mũ 10: $2^{100}=(2^{10})^{10}>(10^3)^{10}=10^{30}$.
  - Kết luận: $2^{100}>10^{30}$.
- **Lỗi thường gặp:** $2^3=2\cdot3=6$ (sai, đúng là 8); $a^m\cdot a^n=a^{mn}$ (sai); nhầm $(a^m)^n=a^{mn}$ với $a^m\cdot a^n=a^{m+n}$.
- **Mẹo:** $2^{10}\approx10^3$ là cầu nối hay dùng trong so sánh.

## Dạng 7. Thứ tự thực hiện phép tính – *Thông hiểu*
- **Dấu hiệu:** biểu thức có nhiều dấu ngoặc và lũy thừa.
- **Phương pháp:** làm ngoặc trong cùng trước; lũy thừa → nhân/chia → cộng/trừ.
- **Ví dụ:** Tính $80-[130-(12-4)^2]$.
  - $(12-4)^2=8^2=64$ → $130-64=66$ → $80-66=\mathbf{14}$.
- **Lỗi thường gặp:** bình phương sau khi trừ ngoài ngoặc; làm cộng trước nhân; đổi thứ tự khi cùng cấp (phải từ trái sang phải).
- **Mẹo:** viết lại biểu thức sau mỗi bước, mỗi dòng chỉ làm một phép tính.

## Dạng 8. Tổng dãy số cách đều, đếm số hạng – *Vận dụng / Vận dụng cao*
- **Dấu hiệu:** "$1+2+3+\dots+n$", dãy có khoảng cách đều giữa hai số liền nhau.
- **Phương pháp:**
$$\text{Số số hạng}=\frac{\text{số cuối}-\text{số đầu}}{\text{khoảng cách}}+1,\qquad \text{Tổng}=\frac{(\text{số đầu}+\text{số cuối})\cdot\text{số số hạng}}{2}$$
- **Ví dụ:** Tính $S=5+8+11+\dots+203$.
  - Khoảng cách 3. Số số hạng: $(203-5):3+1=67$.
  - $S=(5+203)\cdot67:2=208\cdot67:2=104\cdot67=\mathbf{6968}$.
- **Lỗi thường gặp:** quên "+1" khi đếm; quên chia 2; khoảng cách không đều mà vẫn dùng công thức.
- **Mẹo:** kiểm tra bằng dãy nhỏ, ví dụ $5+8+11$ có $(11-5):3+1=3$ số hạng, tổng $=(5+11)\cdot3:2=24$ ✓.

## Dạng 9. Chữ số tận cùng của lũy thừa – *Vận dụng cao (HSG)*
- **Dấu hiệu:** "tìm chữ số tận cùng của $a^n$" với $n$ lớn.
- **Phương pháp:** chữ số tận cùng của lũy thừa lặp theo chu kỳ. Chữ số tận cùng của $7^n$ lặp theo chu kỳ 4: $7,9,3,1$. Chia $n$ cho chu kỳ, xét số dư.
- **Ví dụ:** Tìm chữ số tận cùng của $7^{2025}$.
  - $2025=4\cdot506+1$; $7^{4k}$ tận cùng 1 nên $7^{2025}=7^{4\cdot506}\cdot7$ tận cùng $1\cdot7=\mathbf{7}$.
- **Lỗi thường gặp:** quên số dư $0$ tương ứng với phần tử cuối chu kỳ; dùng chu kỳ sai cho cơ số khác.
- **Mẹo:** số tận cùng 0, 1, 5, 6 thì mọi lũy thừa (mũ ≥1) giữ nguyên chữ số tận cùng đó.

---
### Bảng tổng kết mức độ
| Dạng | Mức độ |
|---|---|
| 1, 2 | Nhận biết |
| 3, 4, 5, 7 | Thông hiểu – Vận dụng |
| 6, 8, 9 | Vận dụng – Vận dụng cao (HSG) |
