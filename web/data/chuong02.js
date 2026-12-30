(function () {
  var q = Author.q, T = Author.topic, V = Author.v, C = 2;
  var ch = function (list, mistake) { var o = { choices: list }; if (mistake) o.mistake = mistake; return o; };
  var mk = function (s) { return { mistake: s }; };
  var YN = ['Có', 'Không'];
  var PR = ['Số nguyên tố', 'Hợp số'];
  // Câu nhập số, câu nhập tập hợp: expr là biểu thức tự giải lại đề
  function n(level, prompt, ans, steps, expr, extra) { return q(level, prompt, 'number', ans, steps, V(expr), extra); }
  function set(level, prompt, ans, steps, expr, extra) { return q(level, prompt, 'set', ans, steps, V(expr), extra); }
  function c(level, prompt, ans, list, steps, expr, mistake) { return q(level, prompt, 'choice', ans, steps, expr ? V(expr) : null, ch(list, mistake)); }

  window.CHAPTERS.push({ id: 2, title: 'Tính chia hết', topics: [

    T(C, 1, 'Tìm ước, tìm bội', 'Nhận biết',
      '"tập hợp Ư$(a)$, B$(a)$", "các bội của $a$ nhỏ hơn $n$".',
      'Tìm ước: chia $a$ cho $1, 2, 3, \\dots$ và ghi theo cặp. Tìm bội: nhân $a$ lần lượt với $0, 1, 2, \\dots$',
      'Ước đi theo cặp, chỉ cần thử đến khi bình phương số chia vượt quá $a$.',
      'Quên số $0$ khi tìm bội; quên ước $1$ và chính số đó.', [
        set('NB', 'Viết tập hợp Ư$(12)$.', '{1; 2; 3; 4; 6; 12}', ['$12=1\\cdot12=2\\cdot6=3\\cdot4$.'], 'D(12)'),
        set('NB', 'Viết tập hợp Ư$(18)$.', '{1; 2; 3; 6; 9; 18}', ['$18=1\\cdot18=2\\cdot9=3\\cdot6$.'], 'D(18)'),
        set('NB', 'Viết tập hợp Ư$(15)$.', '{1; 3; 5; 15}', ['$15=1\\cdot15=3\\cdot5$.'], 'D(15)'),
        set('NB', 'Viết tập hợp các bội của $7$ nhỏ hơn $30$.', '{0; 7; 14; 21; 28}', ['Nhân $7$ với $0, 1, 2, 3, 4$.'], 'R(0,29).filter(x=>x%7===0)', mk('Quên số $0$.')),
        set('NB', 'Viết tập hợp các bội của $6$ nhỏ hơn $25$.', '{0; 6; 12; 18; 24}', ['Nhân $6$ với $0, 1, 2, 3, 4$.'], 'R(0,24).filter(x=>x%6===0)'),
        c('NB', 'Số nào là bội của mọi số tự nhiên khác $0$?', '1', ['$0$', '$1$', '$2$', '$10$'], ['$0$ chia hết cho mọi số khác $0$.']),
        c('NB', 'Số nào là ước của mọi số tự nhiên?', '2', ['$0$', '$1$', '$2$', '$10$'], ['Số nào cũng chia hết cho $1$.']),
        n('TH', 'Số $24$ có bao nhiêu ước?', '8', ['Ư$(24)=\\{1;2;3;4;6;8;12;24\\}$.'], 'D(24).length'),
        set('TH', 'Tìm các số $x$ là bội của $8$ thỏa mãn $20\\lt x\\lt 50$.', '{24; 32; 40; 48}', ['Bội của $8$: $0;8;16;24;32;40;48;56;\\dots$'], 'R(21,49).filter(x=>x%8===0)'),
        set('TH', 'Tìm các số $x$ là ước của $36$ và lớn hơn $6$.', '{9; 12; 18; 36}', ['Ư$(36)=\\{1;2;3;4;6;9;12;18;36\\}$.'], 'D(36).filter(x=>x>6)'),
        n('TH', 'Có bao nhiêu bội của $9$ nhỏ hơn $100$ (tính cả số $0$)?', '12', ['$0, 9, 18, \\dots, 99$.', 'Có $99:9+1=12$ số.'], 'R(0,99).filter(x=>x%9===0).length')
      ]),

    T(C, 2, 'Chia hết của tổng, hiệu; tìm $n$ để chia hết', 'Thông hiểu / Vận dụng',
      '"không tính, xét xem tổng có chia hết cho ...", "tìm $n$ để $(n+k)\\,\\vdots\\,n$".',
      'Mọi số hạng chia hết cho $m$ thì tổng chia hết cho $m$. Để tìm $n$: tách phần chia hết, quy về $n$ (hoặc $n+c$) là ước của một số.',
      'Viết $2n+9=2(n+1)+7$ để tách phần chia hết.',
      'Quên loại $n=0$ khi $n$ là số chia; bỏ sót ước.', [
        c('NB', 'Không thực hiện phép cộng, tổng nào chia hết cho $6$?', '1', ['$36+48$', '$24+15$', '$18+20$', '$30+45$'], ['$36$ và $48$ đều chia hết cho $6$.'], '[36+48,24+15,18+20,30+45].findIndex(x=>x%6===0)+1'),
        c('NB', 'Tổng $35+49+210$ có chia hết cho $7$ không?', '1', YN, ['Cả ba số hạng đều chia hết cho $7$.'], '(35+49+210)%7===0?1:2'),
        c('TH', 'Tổng $80+16+27$ có chia hết cho $8$ không?', '2', YN, ['$80$, $16$ chia hết cho $8$, còn $27$ thì không.'], '(80+16+27)%8===0?1:2'),
        c('TH', 'Hiệu $120-48$ có chia hết cho $12$ không?', '1', YN, ['$120$ và $48$ đều chia hết cho $12$.'], '(120-48)%12===0?1:2'),
        set('TH', 'Tìm $n\\in\\mathbb{N}$ để $(n+6)\\,\\vdots\\,n$.', '{1; 2; 3; 6}', ['Vì $n\\,\\vdots\\,n$ nên cần $6\\,\\vdots\\,n$.', '$n\\in$ Ư$(6)$.'], 'R(1,100).filter(n=>(n+6)%n===0)'),
        set('TH', 'Tìm $n\\in\\mathbb{N}$ để $(n+10)\\,\\vdots\\,n$.', '{1; 2; 5; 10}', ['Cần $10\\,\\vdots\\,n$.'], 'R(1,100).filter(n=>(n+10)%n===0)'),
        set('VD', 'Tìm $n\\in\\mathbb{N}$ để $8\\,\\vdots\\,(n+1)$.', '{0; 1; 3; 7}', ['$n+1\\in\\{1;2;4;8\\}$.'], 'R(0,100).filter(n=>8%(n+1)===0)', mk('Quên $n=0$, ứng với ước $1$.')),
        set('VD', 'Tìm $n\\in\\mathbb{N}$ để $(n+7)\\,\\vdots\\,(n+1)$.', '{0; 1; 2; 5}', ['$n+7=(n+1)+6$ nên cần $6\\,\\vdots\\,(n+1)$.', '$n+1\\in\\{1;2;3;6\\}$.'], 'R(0,100).filter(n=>(n+7)%(n+1)===0)'),
        set('VD', 'Tìm $n\\in\\mathbb{N}$ để $(2n+9)\\,\\vdots\\,(n+1)$.', '{0; 6}', ['$2n+9=2(n+1)+7$ nên cần $7\\,\\vdots\\,(n+1)$.', '$n+1\\in\\{1;7\\}$.'], 'R(0,100).filter(n=>(2*n+9)%(n+1)===0)'),
        set('VD', 'Tìm $n\\in\\mathbb{N}$ để $15\\,\\vdots\\,(2n+1)$.', '{0; 1; 2; 7}', ['$2n+1\\in\\{1;3;5;15\\}$.'], 'R(0,100).filter(n=>15%(2*n+1)===0)'),
        set('VD', 'Cho $A=12+15+x$ với $x$ là số tự nhiên nhỏ hơn $10$. Tìm $x$ để $A\\,\\vdots\\,3$.', '{0; 3; 6; 9}', ['$12$ và $15$ chia hết cho $3$ nên cần $x\\,\\vdots\\,3$.'], 'R(0,9).filter(x=>(12+15+x)%3===0)')
      ]),

    T(C, 3, 'Dấu hiệu chia hết, tìm chữ số chưa biết', 'Thông hiểu / Vận dụng',
      '"chia hết cho $2, 3, 5, 9$", "thay dấu $*$ bởi chữ số".',
      'Dấu hiệu $2$, $5$ xét chữ số tận cùng; dấu hiệu $3$, $9$ xét tổng các chữ số.',
      'Xét chữ số tận cùng trước, rồi mới xét tổng chữ số.',
      'Chỉ lấy một giá trị của chữ số trong khi còn nhiều giá trị thỏa mãn; chữ số đầu phải khác $0$.', [
        c('NB', 'Số nào chia hết cho cả $2$ và $5$?', '2', ['$125$', '$230$', '$552$', '$1005$'], ['Tận cùng là $0$.'], '[125,230,552,1005].findIndex(x=>x%10===0)+1'),
        c('NB', 'Số nào chia hết cho $9$?', '3', ['$123$', '$2024$', '$738$', '$500$'], ['$7+3+8=18\\,\\vdots\\,9$.'], '[123,2024,738,500].findIndex(x=>x%9===0)+1'),
        c('TH', 'Số nào chia hết cho $3$ nhưng không chia hết cho $9$?', '2', ['$81$', '$123$', '$729$', '$100$'], ['$1+2+3=6$ chia hết cho $3$, không chia hết cho $9$.'], '[81,123,729,100].findIndex(x=>x%3===0&&x%9!==0)+1'),
        set('NB', 'Tìm chữ số $*$ để $\\overline{45*}$ chia hết cho $2$.', '{0; 2; 4; 6; 8}', ['Chữ số tận cùng phải chẵn.'], 'R(0,9).filter(x=>(450+x)%2===0)'),
        set('NB', 'Tìm chữ số $*$ để $\\overline{37*}$ chia hết cho $5$.', '{0; 5}', ['Chữ số tận cùng là $0$ hoặc $5$.'], 'R(0,9).filter(x=>(370+x)%5===0)'),
        set('TH', 'Tìm chữ số $*$ để $\\overline{5*2}$ chia hết cho $3$.', '{2; 5; 8}', ['$5+*+2=7+*$ chia hết cho $3$.'], 'R(0,9).filter(x=>(502+10*x)%3===0)'),
        set('TH', 'Tìm chữ số $*$ để $\\overline{4*5}$ chia hết cho $9$.', '{0; 9}', ['$4+*+5=9+*$ chia hết cho $9$.'], 'R(0,9).filter(x=>(405+10*x)%9===0)', mk('Quên một trong hai giá trị $0$ và $9$.')),
        n('VD', 'Tìm chữ số $a$ sao cho $\\overline{5a2b}$ chia hết cho cả $2$, $5$ và $9$.', '2', ['Chia hết cho $2$ và $5$ nên $b=0$.', '$5+a+2\\,\\vdots\\,9$ nên $a=2$.'], 'R(0,9).find(a=>(5020+100*a)%9===0)'),
        n('VD', 'Số có dạng $\\overline{a45b}$ chia hết cho $2$, $5$ và $9$. Số đó là số nào?', '9450', ['$b=0$.', '$a+4+5\\,\\vdots\\,9$ và $a\\neq0$ nên $a=9$.'], 'R(1000,9999).find(x=>Math.floor(x/10)%100===45&&x%90===0)', mk('Lấy $a=0$, khi đó không còn là số có bốn chữ số.')),
        n('VD', 'Tìm số lớn nhất có ba chữ số khác nhau chia hết cho $5$.', '985', ['Chữ số hàng trăm lớn nhất là $9$, hàng chục là $8$, hàng đơn vị là $5$.'], 'R(100,999).filter(x=>x%5===0&&new Set(String(x)).size===3).pop()'),
        n('VD', 'Tìm số nhỏ nhất có bốn chữ số chia hết cho $9$.', '1008', ['$1000$ chia $9$ dư $1$ nên số cần tìm là $1000+8$.'], 'R(1000,1100).find(x=>x%9===0)'),
        n('VD', 'Từ $1$ đến $100$ có bao nhiêu số chia hết cho $2$ nhưng không chia hết cho $5$?', '40', ['Chia hết cho $2$: $50$ số.', 'Trong đó chia hết cho $10$: $10$ số. Còn $40$ số.'], 'R(1,100).filter(x=>x%2===0&&x%5!==0).length')
      ]),

    T(C, 4, 'Số nguyên tố, hợp số', 'Thông hiểu / Vận dụng',
      '"nguyên tố hay hợp số", "chứng tỏ là hợp số".',
      'Tìm một ước khác $1$ và chính nó. Nếu không có ước nguyên tố nào $p$ với $p^2\\le n$ thì $n$ là số nguyên tố.',
      'Nhớ các hợp số dễ nhầm: $49, 51, 57, 77, 91$.',
      'Coi $1$ là số nguyên tố; coi mọi số lẻ là số nguyên tố.', [
        c('NB', 'Số nào là số nguyên tố?', '3', ['$9$', '$15$', '$17$', '$21$'], ['$17$ chỉ có hai ước là $1$ và $17$.'], '[9,15,17,21].findIndex(isP)+1'),
        c('NB', 'Số $1$ là:', '3', ['Số nguyên tố', 'Hợp số', 'Không là số nguyên tố, cũng không là hợp số'], ['Số nguyên tố và hợp số đều phải lớn hơn $1$.']),
        n('NB', 'Số nguyên tố chẵn duy nhất là số nào?', '2', ['Số chẵn lớn hơn $2$ đều có ước $2$.'], 'R(1,100).find(x=>isP(x)&&x%2===0)'),
        set('NB', 'Viết tập hợp các số nguyên tố nhỏ hơn $20$.', '{2; 3; 5; 7; 11; 13; 17; 19}', ['Loại $0$, $1$ và các hợp số.'], 'R(0,19).filter(isP)'),
        c('TH', 'Số $91$ là số nguyên tố hay hợp số?', '2', PR, ['$91=7\\cdot13$.'], 'isP(91)?1:2'),
        c('TH', 'Trong các số sau, số nào là hợp số?', '3', ['$31$', '$41$', '$51$', '$61$'], ['$51=3\\cdot17$.'], '[31,41,51,61].findIndex(x=>!isP(x))+1'),
        n('TH', 'Có bao nhiêu số nguyên tố lớn hơn $20$ và nhỏ hơn $40$?', '4', ['Đó là $23, 29, 31, 37$.'], 'R(21,39).filter(isP).length'),
        set('TH', 'Tìm chữ số $*$ để $\\overline{1*}$ là số nguyên tố.', '{1; 3; 7; 9}', ['Các số $11, 13, 17, 19$ là số nguyên tố.'], 'R(0,9).filter(x=>isP(10+x))'),
        c('VD', 'Tổng $5\\cdot7\\cdot11+13\\cdot17$ là số nguyên tố hay hợp số?', '2', PR, ['Hai tích đều lẻ nên tổng chẵn và lớn hơn $2$.'], 'isP(5*7*11+13*17)?1:2'),
        c('VD', 'Tổng $3\\cdot4\\cdot5+6\\cdot7$ là số nguyên tố hay hợp số?', '2', PR, ['Cả hai số hạng đều chia hết cho $3$ và tổng lớn hơn $3$.'], 'isP(3*4*5+6*7)?1:2'),
        c('VD', 'Tích của hai số nguyên tố là:', '2', PR, ['Tích $p\\cdot q$ có các ước $1$, $p$, $q$, $pq$, nhiều hơn hai ước.'])
      ]),

    T(C, 5, 'Tìm số nguyên tố thỏa điều kiện', 'Vận dụng cao (HSG)',
      '"tìm số nguyên tố $p$ sao cho $p+a$, $p+b$ cũng là số nguyên tố".',
      'Thử $p=2$, $p=3$ trước; với $p\\gt3$, xét số dư khi chia cho $2$ hoặc $3$ để chỉ ra hợp số.',
      'Tổng của một số lẻ với một số lẻ là số chẵn.',
      'Quên xét riêng $p=2$, $p=3$.', [
        n('VD', 'Tìm số nguyên tố $p$ sao cho $p+2$ và $p+4$ đều là số nguyên tố.', '3', ['$p=3$ cho $3, 5, 7$.', 'Nếu $p\\gt3$ thì một trong $p+2$, $p+4$ chia hết cho $3$.'], 'R(1,1000).find(x=>isP(x)&&isP(x+2)&&isP(x+4))'),
        n('VD', 'Tìm số nguyên tố $p$ sao cho $p+1$ cũng là số nguyên tố.', '2', ['Hai số liên tiếp có một số chẵn, số nguyên tố chẵn chỉ có $2$.'], 'R(1,1000).find(x=>isP(x)&&isP(x+1))'),
        n('VD', 'Tìm số nguyên tố $p$ sao cho $p+10$ và $p+14$ đều là số nguyên tố.', '3', ['$p=3$ cho $13$ và $17$.', '$p\\gt3$ thì một trong hai số chia hết cho $3$.'], 'R(1,1000).find(x=>isP(x)&&isP(x+10)&&isP(x+14))'),
        n('VD', 'Tìm số nguyên tố $p$ sao cho $p+4$ và $p+8$ đều là số nguyên tố.', '3', ['$p=3$ cho $7$ và $11$.'], 'R(1,1000).find(x=>isP(x)&&isP(x+4)&&isP(x+8))'),
        n('VD', 'Tìm số nguyên tố $p$ sao cho $5p+3$ cũng là số nguyên tố.', '2', ['$p$ lẻ thì $5p+3$ chẵn, lớn hơn $2$.', 'Vậy $p=2$, khi đó $5p+3=13$.'], 'R(1,1000).find(x=>isP(x)&&isP(5*x+3))'),
        n('VD', 'Tìm số nguyên tố $p$ sao cho $3p+7$ cũng là số nguyên tố.', '2', ['$p$ lẻ thì $3p+7$ chẵn.', '$p=2$ cho $13$.'], 'R(1,1000).find(x=>isP(x)&&isP(3*x+7))'),
        n('VD', 'Tổng của hai số nguyên tố bằng $39$. Tính tích của hai số đó.', '74', ['Tổng lẻ nên một số là $2$, số kia là $37$.', '$2\\cdot37=74$.'], 'R(1,19).filter(a=>isP(a)&&isP(39-a)).map(a=>a*(39-a))[0]'),
        n('VD', 'Hai số nguyên tố có tích bằng $35$. Tính tổng của chúng.', '12', ['$35=5\\cdot7$.'], 'R(2,5).filter(a=>35%a===0).map(a=>a+35/a)[0]'),
        n('TH', 'Tìm số tự nhiên $k$ để $7k$ là số nguyên tố.', '1', ['$k\\gt1$ thì $7k$ là hợp số; $k=0$ cho $0$.'], 'R(0,100).find(k=>isP(7*k))'),
        set('VD', 'Tìm các số nguyên tố $p$ nhỏ hơn $20$ sao cho $p+2$ cũng là số nguyên tố.', '{3; 5; 11; 17}', ['Các cặp: $(3;5)$, $(5;7)$, $(11;13)$, $(17;19)$.'], 'R(1,19).filter(x=>isP(x)&&isP(x+2))'),
        c('VD', 'Số nguyên tố $p$ lớn hơn $3$. Khi đó $p^2-1$:', '1', ['Chia hết cho $3$', 'Chia $3$ dư $1$', 'Chia $3$ dư $2$'], ['$p$ chia $3$ dư $1$ hoặc $2$, nên $p^2$ chia $3$ dư $1$.'], 'R(4,200).filter(isP).every(x=>(x*x-1)%3===0)?1:0')
      ]),

    T(C, 6, 'Phân tích ra thừa số nguyên tố', 'Thông hiểu',
      '"phân tích ra thừa số nguyên tố", "viết dưới dạng tích các lũy thừa".',
      'Chia lần lượt cho số nguyên tố nhỏ nhất có thể, rồi gộp thành lũy thừa.',
      'Nhân ngược lại để kiểm tra.',
      'Dừng khi còn thừa số là hợp số.', [
        c('NB', 'Phân tích $60$ ra thừa số nguyên tố được:', '1', ['$2^2\\cdot3\\cdot5$', '$4\\cdot3\\cdot5$', '$2\\cdot30$', '$2^2\\cdot15$'], ['Các thừa số đều phải là số nguyên tố.']),
        c('NB', 'Phân tích $84$ ra thừa số nguyên tố được:', '2', ['$4\\cdot21$', '$2^2\\cdot3\\cdot7$', '$2\\cdot6\\cdot7$', '$2^2\\cdot21$'], ['$84=2\\cdot42=2^2\\cdot21=2^2\\cdot3\\cdot7$.']),
        c('TH', 'Phân tích $360$ ra thừa số nguyên tố được:', '1', ['$2^3\\cdot3^2\\cdot5$', '$2^2\\cdot3^2\\cdot10$', '$8\\cdot9\\cdot5$', '$2^3\\cdot45$'], ['$360=2^3\\cdot45=2^3\\cdot3^2\\cdot5$.']),
        n('TH', 'Trong phân tích $96$ ra thừa số nguyên tố, số mũ của $2$ là bao nhiêu?', '5', ['$96=2^5\\cdot3$.'], 'R(1,10).filter(k=>96%2**k===0).length'),
        n('TH', 'Trong phân tích $162$ ra thừa số nguyên tố, số mũ của $3$ là bao nhiêu?', '4', ['$162=2\\cdot3^4$.'], 'R(1,10).filter(k=>162%3**k===0).length'),
        set('TH', 'Tìm tập hợp các ước nguyên tố của $90$.', '{2; 3; 5}', ['$90=2\\cdot3^2\\cdot5$.'], 'D(90).filter(isP)'),
        n('NB', 'Số có phân tích $2^3\\cdot3\\cdot5$ là số nào?', '120', ['$8\\cdot3\\cdot5=120$.'], '2**3*3*5'),
        n('TH', 'Biết $225=3^a\\cdot5^b$. Tính $a+b$.', '4', ['$225=3^2\\cdot5^2$.'], 'R(1,6).filter(k=>225%3**k===0).length+R(1,6).filter(k=>225%5**k===0).length'),
        n('VD', 'Số $360$ có bao nhiêu ước?', '24', ['$360=2^3\\cdot3^2\\cdot5$.', 'Số ước: $(3+1)(2+1)(1+1)=24$.'], 'D(360).length'),
        n('VD', 'Số $72$ có bao nhiêu ước?', '12', ['$72=2^3\\cdot3^2$.', '$(3+1)(2+1)=12$.'], 'D(72).length'),
        n('VD', 'Tích của hai số tự nhiên liên tiếp bằng $210$. Tìm số lớn hơn.', '15', ['$210=2\\cdot3\\cdot5\\cdot7=14\\cdot15$.'], 'R(1,100).find(x=>(x-1)*x===210)'),
        n('VD', 'Tích của ba số tự nhiên liên tiếp bằng $336$. Tìm số nhỏ nhất.', '6', ['$336=2^4\\cdot3\\cdot7=6\\cdot7\\cdot8$.'], 'R(1,100).find(x=>x*(x+1)*(x+2)===336)')
      ]),

    T(C, 7, 'Tìm ƯCLN, ước chung', 'Thông hiểu / Vận dụng',
      '"tìm ƯCLN", "tìm ước chung", "rút gọn phân số".',
      'Phân tích ra thừa số nguyên tố, chọn thừa số chung với số mũ nhỏ nhất; ƯC là các ước của ƯCLN.',
      'Nếu $a\\,\\vdots\\,b$ thì ƯCLN$(a,b)=b$.',
      'Lấy cả thừa số riêng, hoặc lấy số mũ lớn nhất (nhầm với BCNN).', [
        n('NB', 'Tìm ƯCLN$(48, 72)$.', '24', ['$48=2^4\\cdot3$, $72=2^3\\cdot3^2$.', 'ƯCLN $=2^3\\cdot3=24$.'], 'g(48,72)'),
        n('NB', 'Tìm ƯCLN$(36, 60)$.', '12', ['$36=2^2\\cdot3^2$, $60=2^2\\cdot3\\cdot5$.'], 'g(36,60)'),
        n('NB', 'Tìm ƯCLN$(15, 28)$.', '1', ['Hai số không có thừa số nguyên tố chung.'], 'g(15,28)'),
        n('NB', 'Tìm ƯCLN$(18, 54)$.', '18', ['$54\\,\\vdots\\,18$.'], 'g(18,54)'),
        n('TH', 'Tìm ƯCLN$(24, 36, 60)$.', '12', ['$24=2^3\\cdot3$, $36=2^2\\cdot3^2$, $60=2^2\\cdot3\\cdot5$.'], 'g(g(24,36),60)'),
        n('TH', 'Cho $a=2^3\\cdot3\\cdot5$ và $b=2^2\\cdot3^2\\cdot7$. Tìm ƯCLN$(a,b)$.', '12', ['Thừa số chung: $2^2$ và $3$.'], 'g(2**3*3*5,2**2*3**2*7)'),
        set('TH', 'Tìm tập hợp ƯC$(24, 36)$.', '{1; 2; 3; 4; 6; 12}', ['ƯCLN$=12$, ƯC là Ư$(12)$.'], 'D(g(24,36))'),
        set('TH', 'Tìm tập hợp ƯC$(30, 45)$.', '{1; 3; 5; 15}', ['ƯCLN$=15$.'], 'D(g(30,45))'),
        c('TH', 'Cặp số nào nguyên tố cùng nhau?', '1', ['$8$ và $15$', '$12$ và $18$', '$14$ và $21$', '$10$ và $25$'], ['ƯCLN$(8,15)=1$.'], '[[8,15],[12,18],[14,21],[10,25]].findIndex(x=>g(x[0],x[1])===1)+1'),
        n('VD', 'Tìm số tự nhiên $x$ lớn nhất sao cho $90\\,\\vdots\\,x$ và $126\\,\\vdots\\,x$.', '18', ['$x=$ ƯCLN$(90,126)=18$.'], 'g(90,126)'),
        set('VD', 'Tìm các ước chung của $60$ và $84$ lớn hơn $3$.', '{4; 6; 12}', ['ƯCLN$=12$; các ước lớn hơn $3$ là $4, 6, 12$.'], 'D(g(60,84)).filter(x=>x>3)')
      ]),

    T(C, 8, 'Tìm BCNN, bội chung', 'Thông hiểu / Vận dụng',
      '"tìm BCNN", "bội chung nhỏ hơn ...".',
      'Phân tích ra thừa số nguyên tố, chọn mọi thừa số chung và riêng với số mũ lớn nhất; BC là các bội của BCNN.',
      'Với hai số: ƯCLN nhân BCNN bằng tích hai số.',
      'Nhầm BCNN với ƯCLN; quên thừa số riêng.', [
        n('NB', 'Tìm BCNN$(12, 18)$.', '36', ['$12=2^2\\cdot3$, $18=2\\cdot3^2$.', 'BCNN $=2^2\\cdot3^2=36$.'], 'l(12,18)'),
        n('NB', 'Tìm BCNN$(6, 8)$.', '24', ['$2^3\\cdot3=24$.'], 'l(6,8)'),
        n('NB', 'Tìm BCNN$(15, 20)$.', '60', ['$2^2\\cdot3\\cdot5=60$.'], 'l(15,20)'),
        n('NB', 'Tìm BCNN$(7, 9)$.', '63', ['Hai số nguyên tố cùng nhau nên BCNN bằng tích.'], 'l(7,9)'),
        n('NB', 'Tìm BCNN$(12, 36)$.', '36', ['$36\\,\\vdots\\,12$.'], 'l(12,36)'),
        n('TH', 'Tìm BCNN$(4, 6, 10)$.', '60', ['$2^2\\cdot3\\cdot5=60$.'], 'l(l(4,6),10)'),
        set('TH', 'Tìm các bội chung của $4$ và $6$ nhỏ hơn $40$.', '{0; 12; 24; 36}', ['BCNN$=12$, lấy các bội của $12$.'], 'R(0,39).filter(x=>x%4===0&&x%6===0)', mk('Quên số $0$.')),
        n('TH', 'Cho $a=2^2\\cdot3$ và $b=2\\cdot3^2\\cdot5$. Tìm BCNN$(a,b)$.', '180', ['$2^2\\cdot3^2\\cdot5=180$.'], 'l(2**2*3,2*3**2*5)'),
        n('VD', 'Tìm số tự nhiên $x$ nhỏ nhất khác $0$ chia hết cho $12$, $15$ và $20$.', '60', ['$x=$ BCNN$(12,15,20)=60$.'], 'l(l(12,15),20)'),
        set('VD', 'Tìm các bội chung $x$ của $12$ và $18$ thỏa mãn $100\\lt x\\lt 200$.', '{108; 144; 180}', ['BCNN$=36$, các bội trong khoảng là $108, 144, 180$.'], 'R(101,199).filter(x=>x%12===0&&x%18===0)'),
        n('VD', 'Hai số có ƯCLN bằng $6$ và BCNN bằng $72$. Một số là $18$. Tìm số kia.', '24', ['Tích hai số bằng $6\\cdot72=432$.', '$432:18=24$.'], '6*72/18')
      ]),

    T(C, 9, 'Bài toán thực tế dùng ƯCLN', 'Vận dụng',
      '"chia đều thành nhiều nhóm nhất", "cắt đoạn dài nhất", "lớn nhất".',
      'Số cần tìm là ước chung; do "lớn nhất, nhiều nhất" nên lấy ƯCLN, rồi tính các đại lượng còn lại.',
      '"Chia đều, nhiều nhất" thì nghĩ đến ƯCLN.',
      'Dùng BCNN thay cho ƯCLN; trả lời số nhóm khi đề hỏi số người mỗi nhóm.', [
        n('VD', 'Lớp có $48$ nam và $36$ nữ, chia thành các tổ sao cho số nam và số nữ ở mỗi tổ bằng nhau. Chia được nhiều nhất bao nhiêu tổ?', '12', ['Số tổ là ƯCLN$(48,36)=12$.'], 'g(48,36)'),
        n('VD', 'Lớp có $48$ nam và $36$ nữ, chia thành nhiều tổ nhất sao cho số nam, số nữ mỗi tổ bằng nhau. Mỗi tổ có bao nhiêu nam?', '4', ['Có $12$ tổ.', '$48:12=4$ nam.'], '48/g(48,36)'),
        n('VD', 'Có $60$ bút và $84$ quyển vở chia đều vào các phần quà. Chia được nhiều nhất bao nhiêu phần quà?', '12', ['ƯCLN$(60,84)=12$.'], 'g(60,84)'),
        n('VD', 'Có $60$ bút và $84$ quyển vở chia đều vào nhiều phần quà nhất. Mỗi phần có bao nhiêu quyển vở?', '7', ['$84:12=7$.'], '84/g(60,84)'),
        n('VD', 'Cắt tấm bìa $75$ cm $\\times$ $105$ cm thành các hình vuông bằng nhau, không thừa. Cạnh hình vuông lớn nhất là bao nhiêu cm?', '15', ['ƯCLN$(75,105)=15$.'], 'g(75,105)'),
        n('VD', 'Cắt tấm bìa $75$ cm $\\times$ $105$ cm thành các hình vuông lớn nhất, không thừa. Được bao nhiêu hình vuông?', '35', ['Cạnh $15$ cm.', '$(75:15)\\cdot(105:15)=5\\cdot7=35$.'], '(75/g(75,105))*(105/g(75,105))'),
        n('VD', 'Ba đoạn dây dài $24$ m, $32$ m, $40$ m được cắt thành các đoạn bằng nhau, không thừa. Mỗi đoạn dài nhất bao nhiêu mét?', '8', ['ƯCLN$(24,32,40)=8$.'], 'g(g(24,32),40)'),
        n('VD', 'Ba đoạn dây dài $24$ m, $32$ m, $40$ m được cắt thành các đoạn bằng nhau dài nhất. Được tất cả bao nhiêu đoạn?', '12', ['$3+4+5=12$ đoạn.'], '(24+32+40)/g(g(24,32),40)'),
        n('VD', 'Vườn hình chữ nhật $60$ m $\\times$ $36$ m được trồng cây quanh vườn, mỗi góc có một cây, khoảng cách giữa các cây bằng nhau. Khoảng cách lớn nhất là bao nhiêu mét?', '12', ['ƯCLN$(60,36)=12$.'], 'g(60,36)'),
        n('VD', 'Vườn hình chữ nhật $60$ m $\\times$ $36$ m trồng cây quanh vườn, mỗi góc một cây, khoảng cách đều và lớn nhất. Cần bao nhiêu cây?', '16', ['Chu vi: $192$ m.', '$192:12=16$ cây.'], '2*(60+36)/g(60,36)'),
        n('VD', 'Chia $100$ quyển vở và $90$ bút đều cho một số học sinh thì còn thừa $4$ quyển vở và $18$ bút. Số học sinh nhiều nhất là bao nhiêu?', '24', ['Đã chia $96$ vở và $72$ bút.', 'ƯCLN$(96,72)=24$, lớn hơn số bút thừa $18$.'], 'g(100-4,90-18)', mk('Lấy ƯCLN$(100,90)$ mà không trừ phần thừa.'))
      ]),

    T(C, 10, 'Bài toán thực tế dùng BCNN', 'Vận dụng',
      '"sau ít nhất bao lâu lại cùng ...", "xếp hàng vừa đủ", "nhỏ nhất".',
      'Số cần tìm là bội chung; lấy BCNN, rồi chọn bội phù hợp với khoảng đề cho.',
      '"Cùng lúc, lần sau gặp lại" thì nghĩ đến BCNN.',
      'Dùng ƯCLN thay cho BCNN.', [
        n('VD', 'An trực nhật $6$ ngày một lần, Bình $8$ ngày một lần. Hôm nay cả hai cùng trực. Sau ít nhất bao nhiêu ngày hai bạn lại cùng trực?', '24', ['BCNN$(6,8)=24$.'], 'l(6,8)'),
        n('VD', 'Xe A $15$ phút rời bến một chuyến, xe B $20$ phút một chuyến. Hai xe cùng rời bến lúc $6$ giờ. Sau ít nhất bao nhiêu phút chúng lại cùng rời bến?', '60', ['BCNN$(15,20)=60$.'], 'l(15,20)'),
        n('VD', 'Ba tàu cập bến theo chu kì $10$, $12$ và $15$ ngày. Hôm nay cả ba cùng cập bến. Sau ít nhất bao nhiêu ngày điều đó lặp lại?', '60', ['BCNN$(10,12,15)=60$.'], 'l(l(10,12),15)'),
        n('VD', 'Ba đèn nháy sáng sau mỗi $4$, $6$, $10$ giây và vừa cùng sáng. Sau ít nhất bao nhiêu giây chúng lại cùng sáng?', '60', ['BCNN$(4,6,10)=60$.'], 'l(l(4,6),10)'),
        n('VD', 'Số học sinh xếp hàng $4$, $5$, $6$ đều vừa đủ và trong khoảng từ $100$ đến $150$. Tính số học sinh.', '120', ['BCNN$(4,5,6)=60$; bội trong khoảng là $120$.'], 'R(100,150).find(x=>x%4===0&&x%5===0&&x%6===0)'),
        n('VD', 'Một số sách lớn hơn $200$ và nhỏ hơn $300$ quyển, bó $10$, $12$, $15$ quyển đều vừa đủ. Tính số sách.', '240', ['BCNN$=60$; bội lớn hơn $200$ và nhỏ hơn $300$ là $240$.'], 'R(201,299).find(x=>x%10===0&&x%12===0&&x%15===0)'),
        n('VD', 'Khối $6$ có từ $300$ đến $400$ học sinh, xếp hàng $12$, $15$, $18$ đều vừa đủ. Tính số học sinh.', '360', ['BCNN$(12,15,18)=180$; bội trong khoảng là $360$.'], 'R(300,400).find(x=>x%12===0&&x%15===0&&x%18===0)'),
        n('VD', 'Xếp một đội hàng $2$, $3$, $4$, $5$ đều thiếu $1$ người. Biết số người từ $50$ đến $100$. Tính số người.', '59', ['Số người cộng $1$ là bội của $60$.', '$60-1=59$.'], 'R(50,100).find(x=>[2,3,4,5].every(k=>(x+1)%k===0))'),
        n('VD', 'Hai bánh răng khớp nhau có $18$ và $24$ răng. Bánh nhỏ phải quay ít nhất bao nhiêu vòng để hai răng ban đầu khớp lại?', '4', ['BCNN$(18,24)=72$ răng.', '$72:18=4$ vòng.'], 'l(18,24)/18'),
        n('VD', 'Ghép các viên gạch $20$ cm $\\times$ $30$ cm thành một hình vuông. Cạnh hình vuông nhỏ nhất là bao nhiêu cm?', '60', ['BCNN$(20,30)=60$.'], 'l(20,30)'),
        n('VD', 'Ghép các viên gạch $20$ cm $\\times$ $30$ cm thành hình vuông nhỏ nhất. Cần bao nhiêu viên?', '6', ['Cạnh $60$ cm.', '$3\\cdot2=6$ viên.'], '(l(20,30)/20)*(l(20,30)/30)')
      ]),

    T(C, 11, 'Tìm số biết số dư', 'Vận dụng cao (HSG)',
      '"chia cho $m$ dư $r$, chia cho $n$ dư $s$".',
      'Nếu cùng thiếu $k$ ($m-r=n-s=k$) thì $a+k$ là bội chung. Nếu cùng dư $r$ thì $a-r$ là bội chung.',
      'So sánh số chia với số dư để tìm phần thiếu hoặc phần thừa chung.',
      'Lấy đáp số là BCNN mà quên trừ hoặc cộng phần chênh.', [
        n('VD', 'Tìm số tự nhiên nhỏ nhất chia $8$ dư $6$ và chia $10$ dư $8$.', '38', ['$a+2$ là bội chung của $8$ và $10$.', '$a=40-2=38$.'], 'R(1,1000).find(a=>a%8===6&&a%10===8)'),
        n('VD', 'Tìm số tự nhiên lớn hơn $1$, nhỏ nhất, chia cho $4$, $5$, $6$ đều dư $1$.', '61', ['$a-1$ là bội của $60$.'], 'R(2,1000).find(a=>a%4===1&&a%5===1&&a%6===1)'),
        n('VD', 'Tìm số tự nhiên lớn hơn $3$, nhỏ nhất, chia cho $5$ và $7$ đều dư $3$.', '38', ['$a-3$ là bội của $35$.'], 'R(4,1000).find(a=>a%5===3&&a%7===3)'),
        n('VD', 'Tìm số tự nhiên nhỏ nhất chia $12$ dư $11$ và chia $15$ dư $14$.', '59', ['$a+1$ là bội của $60$.'], 'R(1,1000).find(a=>a%12===11&&a%15===14)'),
        n('VD', 'Tìm số tự nhiên nhỏ nhất chia $3$ dư $1$, chia $5$ dư $3$, chia $7$ dư $5$.', '103', ['$a+2$ là bội của $105$.'], 'R(1,1000).find(a=>a%3===1&&a%5===3&&a%7===5)'),
        n('VD', 'Tìm số tự nhiên nhỏ nhất chia $6$ dư $2$ và chia $9$ dư $5$.', '14', ['$a+4$ là bội của $18$.'], 'R(1,1000).find(a=>a%6===2&&a%9===5)'),
        n('TH', 'Số $a$ chia $24$ dư $10$. Hỏi $a$ chia $8$ dư bao nhiêu?', '2', ['$a=24k+10=8(3k+1)+2$.'], '(24*7+10)%8'),
        n('VD', 'Tìm số nhỏ nhất chia cho $2$, $3$, $4$, $5$, $6$ đều dư $1$ và chia hết cho $7$.', '301', ['$a-1$ là bội của $60$: $61, 121, 181, 241, 301$.', 'Số đầu tiên chia hết cho $7$ là $301$.'], 'R(1,1000).find(a=>[2,3,4,5,6].every(k=>a%k===1)&&a%7===0)'),
        n('VD', 'Chia $125$ và $85$ cho số tự nhiên $a$ đều được dư $5$. Tìm $a$ lớn nhất.', '40', ['$a$ là ước chung của $120$ và $80$, $a\\gt5$.', 'ƯCLN$=40$.'], 'R(6,85).filter(a=>125%a===5&&85%a===5).pop()'),
        n('VD', 'Chia $70$ cho $a$ dư $4$, chia $94$ cho $a$ dư $6$. Tìm $a$ lớn nhất.', '22', ['$a$ là ước chung của $66$ và $88$, $a\\gt6$.', 'ƯCLN$=22$.'], 'R(7,70).filter(a=>70%a===4&&94%a===6).pop()'),
        c('VD', 'Số $a$ chia $15$ dư $9$. Khi đó $a$ có chia hết cho $3$ không?', '1', YN, ['$a=15k+9=3(5k+3)$.'], 'R(0,50).every(k=>(15*k+9)%3===0)?1:2')
      ]),

    T(C, 12, 'Luyện tập tổng hợp', 'Nhận biết → Vận dụng',
      'Bài trộn các dạng của chương: ước, bội, dấu hiệu chia hết, số nguyên tố, ƯCLN, BCNN.',
      'Đọc kĩ để nhận ra dạng bài trước khi tính.',
      'Bài thực tế: xác định "lớn nhất" (ƯCLN) hay "nhỏ nhất" (BCNN).',
      'Nhầm ƯCLN với BCNN; bỏ sót nghiệm.', [
        set('NB', 'Viết tập hợp Ư$(20)$.', '{1; 2; 4; 5; 10; 20}', ['$20=1\\cdot20=2\\cdot10=4\\cdot5$.'], 'D(20)'),
        set('NB', 'Viết tập hợp các bội của $11$ nhỏ hơn $40$.', '{0; 11; 22; 33}', ['Nhân $11$ với $0, 1, 2, 3$.'], 'R(0,39).filter(x=>x%11===0)'),
        c('NB', 'Số nào chia hết cho $3$?', '3', ['$124$', '$205$', '$312$', '$401$'], ['$3+1+2=6\\,\\vdots\\,3$.'], '[124,205,312,401].findIndex(x=>x%3===0)+1'),
        c('NB', 'Số nào là số nguyên tố?', '2', ['$27$', '$29$', '$33$', '$39$'], ['$29$ không có ước nào khác $1$ và $29$.'], '[27,29,33,39].findIndex(isP)+1'),
        n('NB', 'Tìm ƯCLN$(42, 70)$.', '14', ['$42=2\\cdot3\\cdot7$, $70=2\\cdot5\\cdot7$.'], 'g(42,70)'),
        n('NB', 'Tìm BCNN$(9, 12)$.', '36', ['$3^2\\cdot2^2=36$.'], 'l(9,12)'),
        n('TH', 'Số $100$ có bao nhiêu ước?', '9', ['$100=2^2\\cdot5^2$.', '$3\\cdot3=9$.'], 'D(100).length'),
        set('TH', 'Tìm chữ số $*$ để $\\overline{23*}$ chia hết cho cả $2$ và $3$.', '{4}', ['$*$ chẵn và $5+*$ chia hết cho $3$: $*=4$.'], 'R(0,9).filter(x=>(230+x)%6===0)'),
        set('TH', 'Tìm $n\\in\\mathbb{N}$ để $(n+4)\\,\\vdots\\,n$.', '{1; 2; 4}', ['$n\\in$ Ư$(4)$.'], 'R(1,100).filter(n=>(n+4)%n===0)'),
        n('TH', 'Số mũ của $5$ khi phân tích $500$ ra thừa số nguyên tố là bao nhiêu?', '3', ['$500=2^2\\cdot5^3$.'], 'R(1,8).filter(k=>500%5**k===0).length'),
        n('VD', 'Có $54$ bông hồng và $72$ bông cúc bó đều thành nhiều bó nhất. Được bao nhiêu bó?', '18', ['ƯCLN$(54,72)=18$.'], 'g(54,72)'),
        n('VD', 'Bạn A đến thư viện $4$ ngày một lần, bạn B $10$ ngày một lần. Hôm nay cùng đến. Sau ít nhất bao nhiêu ngày lại cùng đến?', '20', ['BCNN$(4,10)=20$.'], 'l(4,10)'),
        set('VD', 'Tìm $n\\in\\mathbb{N}$ để $(n+8)\\,\\vdots\\,(n+2)$.', '{0; 1; 4}', ['$n+8=(n+2)+6$ nên $n+2\\in$ Ư$(6)$, $n+2\\ge2$.'], 'R(0,100).filter(n=>(n+8)%(n+2)===0)'),
        n('VD', 'Số học sinh xếp hàng $6$, $8$ đều thừa $2$ và trong khoảng từ $40$ đến $60$. Tính số học sinh.', '50', ['Số học sinh trừ $2$ là bội của $24$: $48$.'], 'R(40,60).find(x=>x%6===2&&x%8===2)'),
        n('VD', 'Tìm số nguyên tố $p$ sao cho $p+6$ và $p+8$ đều là số nguyên tố, $p\\lt10$.', '5', ['$p=5$ cho $11$ và $13$.'], 'R(1,9).find(x=>isP(x)&&isP(x+6)&&isP(x+8))')
      ])
  ] });
})();
