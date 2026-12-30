(function () {
  var q = Author.q, T = Author.topic, V = Author.v, C = 3;
  var mk = function (s) { return { mistake: s }; };
  // Câu nhập số, câu nhập tập hợp: expr là biểu thức tự giải lại đề
  function n(level, prompt, ans, steps, expr, extra) { return q(level, prompt, 'number', ans, steps, V(expr), extra); }
  function set(level, prompt, ans, steps, expr, extra) { return q(level, prompt, 'set', ans, steps, V(expr), extra); }
  function c(level, prompt, ans, list, steps, expr) { return q(level, prompt, 'choice', ans, steps, expr ? V(expr) : null, { choices: list }); }
  // Các số nguyên x trong [-200; 200] thỏa điều kiện
  function Z(cond) { return 'R(-200,200).filter(x=>' + cond + ')'; }
  function sumZ(a, b) { return 'R(' + a + ',' + b + ').reduce((t,x)=>t+x,0)'; }
  function minOf(f) { return 'Math.min(...R(-200,200).map(x=>' + f + '))'; }
  function maxOf(f) { return 'Math.max(...R(-200,200).map(x=>' + f + '))'; }

  window.CHAPTERS.push({ id: 3, title: 'Số nguyên', topics: [

    T(C, 1, 'Số đối, giá trị tuyệt đối, so sánh', 'Nhận biết',
      '"số đối", "giá trị tuyệt đối", "sắp xếp tăng dần".',
      'Số âm $\\lt 0 \\lt$ số dương; hai số âm: số có giá trị tuyệt đối lớn hơn thì nhỏ hơn.',
      'Giá trị tuyệt đối không bao giờ âm.',
      'Cho rằng $-12\\gt-5$ vì $12\\gt5$; viết $|-5|=-5$.', [
        n('NB', 'Số đối của $-12$ là số nào?', '12', ['Số đối của $a$ là $-a$.'], '-(-12)'),
        n('NB', 'Số đối của $7$ là số nào?', '-7', ['Số đối của $7$ là $-7$.'], '-7'),
        n('NB', 'Tính $|-5|$.', '5', ['Khoảng cách từ $-5$ đến $0$ là $5$.'], 'Math.abs(-5)'),
        n('NB', 'Tính $|0|$.', '0', ['$|0|=0$.'], 'Math.abs(0)'),
        n('NB', 'Số liền sau của $-10$ là số nào?', '-9', ['$-10+1=-9$.'], '-10+1', mk('Trả lời $-11$.')),
        n('NB', 'Số liền trước của $-99$ là số nào?', '-100', ['$-99-1=-100$.'], '-99-1'),
        c('NB', 'Số nào lớn nhất trong các số $-9;\\ -2;\\ -15;\\ -7$?', '2', ['$-9$', '$-2$', '$-15$', '$-7$'], ['Số âm có giá trị tuyệt đối nhỏ nhất là lớn nhất.'], '[-9,-2,-15,-7].indexOf(Math.max(-9,-2,-15,-7))+1'),
        c('TH', 'Dãy nào sắp xếp các số $-5; 3; 0; -12; 7$ theo thứ tự tăng dần?', '3', ['$0; 3; -5; 7; -12$', '$-5; -12; 0; 3; 7$', '$-12; -5; 0; 3; 7$', '$7; 3; 0; -5; -12$'], ['$-12\\lt-5\\lt0\\lt3\\lt7$.']),
        set('TH', 'Tìm số nguyên $x$ biết $|x|=4$. Nhập dạng tập hợp.', '{-4; 4}', ['$x=4$ hoặc $x=-4$.'], Z('Math.abs(x)===4'), mk('Chỉ lấy $x=4$.')),
        set('TH', 'Tìm các số nguyên $x$ thỏa mãn $-3\\lt x\\le 2$.', '{-2; -1; 0; 1; 2}', ['Không lấy $-3$, có lấy $2$.'], Z('x>-3&&x<=2')),
        n('TH', 'Tính $|-15|-|6|$.', '9', ['$15-6=9$.'], 'Math.abs(-15)-Math.abs(6)')
      ]),

    T(C, 2, 'Cộng, trừ số nguyên', 'Nhận biết / Thông hiểu',
      'Biểu thức chỉ có cộng, trừ các số nguyên.',
      'Đổi phép trừ thành cộng số đối; cùng dấu thì cộng phần số, khác dấu thì trừ phần số, lấy dấu của số có giá trị tuyệt đối lớn hơn.',
      'Trừ một số âm là cộng một số dương.',
      'Quên đổi dấu khi trừ số âm; lấy sai dấu khi cộng hai số khác dấu.', [
        n('NB', 'Tính $(-15)+(-27)$.', '-42', ['Hai số cùng âm: $-(15+27)=-42$.'], '(-15)+(-27)'),
        n('NB', 'Tính $23+(-48)$.', '-25', ['$-(48-23)=-25$.'], '23+(-48)'),
        n('NB', 'Tính $(-25)+40$.', '15', ['$40-25=15$.'], '(-25)+40'),
        n('NB', 'Tính $(-8)+8$.', '0', ['Hai số đối nhau có tổng bằng $0$.'], '(-8)+8'),
        n('TH', 'Tính $(-17)-(-9)$.', '-8', ['$(-17)+9=-8$.'], '(-17)-(-9)', mk('Ra $-26$ vì quên đổi dấu.')),
        n('NB', 'Tính $12-30$.', '-18', ['$-(30-12)=-18$.'], '12-30'),
        n('TH', 'Tính $(-36)-14$.', '-50', ['$(-36)+(-14)=-50$.'], '(-36)-14'),
        n('TH', 'Tính $0-(-7)$.', '7', ['$0+7=7$.'], '0-(-7)'),
        n('TH', 'Tính $45-(-55)$.', '100', ['$45+55=100$.'], '45-(-55)'),
        n('TH', 'Tính $(-13)+(-7)+25$.', '5', ['$(-20)+25=5$.'], '(-13)+(-7)+25'),
        n('TH', 'Tính $18-25-(-10)$.', '3', ['$18-25=-7$.', '$-7+10=3$.'], '18-25-(-10)')
      ]),

    T(C, 3, 'Nhân, chia số nguyên', 'Thông hiểu',
      'Có tích hoặc thương của các số nguyên.',
      'Xét dấu trước, rồi nhân hoặc chia phần số.',
      'Số thừa số âm chẵn thì tích dương, lẻ thì tích âm.',
      'Viết $(-2)\\cdot(-3)=-6$; sai dấu của thương.', [
        n('NB', 'Tính $(-6)\\cdot(-7)$.', '42', ['Hai số cùng âm, tích dương.'], '(-6)*(-7)'),
        n('NB', 'Tính $(-48):6$.', '-8', ['Khác dấu, thương âm.'], '(-48)/6'),
        n('NB', 'Tính $25\\cdot(-4)$.', '-100', ['Khác dấu, tích âm.'], '25*(-4)'),
        n('NB', 'Tính $(-72):(-9)$.', '8', ['Cùng dấu, thương dương.'], '(-72)/(-9)'),
        n('NB', 'Tính $144:(-12)$.', '-12', ['$-(144:12)=-12$.'], '144/(-12)'),
        n('TH', 'Tính $(-2)\\cdot(-3)\\cdot(-5)$.', '-30', ['Ba thừa số âm nên tích âm.'], '(-2)*(-3)*(-5)'),
        n('TH', 'Tính $(-3)^3$.', '-27', ['$(-3)\\cdot(-3)\\cdot(-3)=-27$.'], '(-3)**3'),
        n('TH', 'Tính $(-5)^2$.', '25', ['$(-5)\\cdot(-5)=25$.'], '(-5)**2'),
        n('TH', 'Tính $(-2)^4$.', '16', ['Số mũ chẵn nên kết quả dương.'], '(-2)**4'),
        n('TH', 'Tính $(-125)\\cdot8$.', '-1000', ['$125\\cdot8=1000$, khác dấu.'], '(-125)*8'),
        c('VD', 'Tích của $9$ số nguyên âm là:', '2', ['Số dương', 'Số âm', 'Bằng $0$'], ['Số thừa số âm lẻ nên tích âm.'], '(-1)**9<0?2:1')
      ]),

    T(C, 4, 'Tính nhanh, phá ngoặc', 'Thông hiểu / Vận dụng',
      '"tính hợp lý", nhiều ngoặc, có số đối nhau, có thừa số chung.',
      'Phá ngoặc (dấu trừ trước ngoặc thì đổi dấu mọi số hạng), nhóm số đối nhau, đặt thừa số chung.',
      'Viết từng bước, không phá ngoặc tắt.',
      'Phá ngoặc có dấu trừ mà không đổi dấu mọi số hạng.', [
        n('TH', 'Tính hợp lý: $(-37)+14+26+37$.', '40', ['$[(-37)+37]+(14+26)=40$.'], '(-37)+14+26+37'),
        n('TH', 'Tính hợp lý: $(-43)+(-26)+43+(-74)$.', '-100', ['$(-43)+43=0$.', '$(-26)+(-74)=-100$.'], '(-43)+(-26)+43+(-74)'),
        n('VD', 'Tính $(56-27)-(11+56-27)$.', '-11', ['$56-27-11-56+27=-11$.'], '(56-27)-(11+56-27)'),
        n('VD', 'Tính $(2023-45)-(2023-145)$.', '100', ['$2023-45-2023+145=100$.'], '(2023-45)-(2023-145)'),
        n('TH', 'Tính hợp lý: $(-25)\\cdot17\\cdot4$.', '-1700', ['$[(-25)\\cdot4]\\cdot17=-1700$.'], '(-25)*17*4'),
        n('TH', 'Tính hợp lý: $(-125)\\cdot13\\cdot8$.', '-13000', ['$(-125)\\cdot8=-1000$.'], '(-125)*13*8'),
        n('VD', 'Tính hợp lý: $32\\cdot(-64)+32\\cdot(-36)$.', '-3200', ['$32\\cdot[(-64)+(-36)]=32\\cdot(-100)$.'], '32*(-64)+32*(-36)'),
        n('VD', 'Tính hợp lý: $47\\cdot69-31\\cdot(-47)$.', '4700', ['$47\\cdot69+47\\cdot31=47\\cdot100$.'], '47*69-31*(-47)'),
        n('VD', 'Tính hợp lý: $65\\cdot(-19)+19\\cdot(-35)$.', '-1900', ['$-19\\cdot(65+35)=-1900$.'], '65*(-19)+19*(-35)'),
        n('VD', 'Tính $(-98)\\cdot(1-246)-246\\cdot98$.', '-98', ['$-98+98\\cdot246-246\\cdot98=-98$.'], '(-98)*(1-246)-246*98'),
        n('VD', 'Tính $1-2+3-4+\\dots+99-100$.', '-50', ['Có $50$ cặp, mỗi cặp bằng $-1$.'], 'R(1,100).reduce((t,x)=>t+(x%2?x:-x),0)')
      ]),

    T(C, 5, 'Tìm $x$', 'Thông hiểu / Vận dụng',
      '"tìm số nguyên $x$", có thể chứa $|x|$.',
      'Chuyển vế đổi dấu. Với $|A|=k$ ($k\\gt0$) thì $A=k$ hoặc $A=-k$.',
      'Thử lại nghiệm vào đề bài.',
      'Chỉ lấy một nghiệm của phương trình có giá trị tuyệt đối; không đổi dấu khi chuyển vế.', [
        n('NB', 'Tìm $x$ biết $x+7=3$.', '-4', ['$x=3-7=-4$.'], 'R(-200,200).find(x=>x+7===3)'),
        n('NB', 'Tìm $x$ biết $x-15=-20$.', '-5', ['$x=-20+15=-5$.'], 'R(-200,200).find(x=>x-15===-20)'),
        n('TH', 'Tìm $x$ biết $-4x=28$.', '-7', ['$x=28:(-4)=-7$.'], 'R(-200,200).find(x=>-4*x===28)'),
        n('TH', 'Tìm $x$ biết $3x-12=-6$.', '2', ['$3x=6$ nên $x=2$.'], 'R(-200,200).find(x=>3*x-12===-6)'),
        n('TH', 'Tìm $x$ biết $2x+9=-1$.', '-5', ['$2x=-10$ nên $x=-5$.'], 'R(-200,200).find(x=>2*x+9===-1)'),
        n('TH', 'Tìm $x$ biết $10-x=18$.', '-8', ['$x=10-18=-8$.'], 'R(-200,200).find(x=>10-x===18)'),
        n('VD', 'Tìm $x$ biết $5(x-2)=-20$.', '-2', ['$x-2=-4$ nên $x=-2$.'], 'R(-200,200).find(x=>5*(x-2)===-20)'),
        set('TH', 'Tìm $x$ biết $|x|=9$.', '{-9; 9}', ['$x=\\pm9$.'], Z('Math.abs(x)===9')),
        set('VD', 'Tìm $x$ biết $|x-3|=5$.', '{-2; 8}', ['$x-3=5$ hoặc $x-3=-5$.'], Z('Math.abs(x-3)===5'), mk('Chỉ lấy $x=8$.')),
        n('TH', 'Tìm $x$ biết $|x+2|=0$.', '-2', ['$x+2=0$.'], 'R(-200,200).find(x=>Math.abs(x+2)===0)'),
        c('TH', 'Có bao nhiêu số nguyên $x$ thỏa mãn $|x|=-3$?', '1', ['Không có số nào', 'Một số', 'Hai số'], ['Giá trị tuyệt đối không âm.'], Z('Math.abs(x)===-3') + '.length+1'),
        set('VD', 'Tìm $x$ biết $(x-1)(x+4)=0$.', '{-4; 1}', ['$x-1=0$ hoặc $x+4=0$.'], Z('(x-1)*(x+4)===0'))
      ]),

    T(C, 6, 'Ước, bội trong $\\mathbb{Z}$; tìm $n$ để chia hết', 'Vận dụng',
      '"tìm số nguyên $n$ để $(n+a)\\,\\vdots\\,(n+b)$".',
      'Tách phần chứa $n$, quy về $(n+b)$ là ước của một hằng số, lấy cả ước âm.',
      'Số nguyên khác $0$ luôn có số ước là số chẵn.',
      'Quên các ước âm.', [
        set('TH', 'Viết tập hợp các ước nguyên của $6$.', '{-6; -3; -2; -1; 1; 2; 3; 6}', ['Ước đi theo cặp đối nhau.'], Z('x!==0&&6%x===0'), mk('Chỉ liệt kê ước dương.')),
        set('TH', 'Viết tập hợp các ước nguyên của $-9$.', '{-9; -3; -1; 1; 3; 9}', ['Ước của $-9$ cũng là ước của $9$.'], Z('x!==0&&(-9)%x===0')),
        n('TH', 'Số $10$ có bao nhiêu ước nguyên?', '8', ['$\\pm1; \\pm2; \\pm5; \\pm10$.'], Z('x!==0&&10%x===0') + '.length'),
        set('TH', 'Tìm các bội $x$ của $5$ thỏa mãn $-12\\lt x\\lt 12$.', '{-10; -5; 0; 5; 10}', ['Bội gồm cả số âm và số $0$.'], Z('x>-12&&x<12&&x%5===0')),
        set('VD', 'Tìm các ước $x$ của $18$ thỏa mãn $x\\lt-2$.', '{-18; -9; -6; -3}', ['Ước âm của $18$: $-1;-2;-3;-6;-9;-18$.'], Z('x<-2&&18%x===0')),
        n('VD', 'Tính tổng tất cả các ước nguyên của $12$.', '0', ['Các ước đối nhau từng cặp.'], Z('x!==0&&12%x===0') + '.reduce((t,x)=>t+x,0)'),
        set('VD', 'Tìm số nguyên $n$ để $7\\,\\vdots\\,(n+2)$.', '{-9; -3; -1; 5}', ['$n+2\\in\\{\\pm1;\\pm7\\}$.'], Z('x!==-2&&7%(x+2)===0')),
        set('VD', 'Tìm số nguyên $n$ để $(n+3)\\,\\vdots\\,(n-1)$.', '{-3; -1; 0; 2; 3; 5}', ['$n+3=(n-1)+4$.', '$n-1\\in\\{\\pm1;\\pm2;\\pm4\\}$.'], Z('x!==1&&(x+3)%(x-1)===0')),
        set('VD', 'Tìm số nguyên $n$ để $(n+5)\\,\\vdots\\,(n+1)$.', '{-5; -3; -2; 0; 1; 3}', ['$n+1$ là ước của $4$.'], Z('x!==-1&&(x+5)%(x+1)===0')),
        set('VD', 'Tìm số nguyên $n$ để $(2n+7)\\,\\vdots\\,(n+2)$.', '{-5; -3; -1; 1}', ['$2n+7=2(n+2)+3$.', '$n+2\\in\\{\\pm1;\\pm3\\}$.'], Z('x!==-2&&(2*x+7)%(x+2)===0')),
        n('VD', 'Có bao nhiêu cặp số nguyên $(x;y)$ thỏa mãn $(x-2)(y+1)=3$?', '4', ['$x-2$ là ước của $3$: $\\pm1; \\pm3$.', 'Mỗi giá trị cho một cặp.'], 'R(-20,20).reduce((t,x)=>t+R(-20,20).filter(y=>(x-2)*(y+1)===3).length,0)')
      ]),

    T(C, 7, 'Tổng các số nguyên trong khoảng', 'Vận dụng',
      '"tính tổng các số nguyên $x$ thỏa mãn ...".',
      'Liệt kê, ghép các cặp số đối nhau, rồi cộng phần còn lại.',
      'Khoảng đối xứng quanh $0$ có tổng bằng $0$.',
      'Lấy nhầm đầu mút khi dấu là $\\lt$.', [
        n('TH', 'Tính tổng các số nguyên $x$ thỏa mãn $-4\\lt x\\lt 5$.', '4', ['Từ $-3$ đến $4$; các cặp đối nhau triệt tiêu, còn $4$.'], sumZ(-3, 4)),
        n('TH', 'Tính tổng các số nguyên $x$ thỏa mãn $-5\\le x\\le 5$.', '0', ['Các cặp đối nhau triệt tiêu.'], sumZ(-5, 5)),
        n('VD', 'Tính tổng các số nguyên $x$ thỏa mãn $-10\\lt x\\le 8$.', '-9', ['Từ $-9$ đến $8$, còn lại $-9$.'], sumZ(-9, 8)),
        n('VD', 'Tính tổng các số nguyên $x$ thỏa mãn $-7\\lt x\\lt 4$.', '-15', ['Từ $-6$ đến $3$; còn $-6, -5, -4$.'], sumZ(-6, 3)),
        n('VD', 'Tính tổng các số nguyên $x$ thỏa mãn $-3\\lt x\\le 7$.', '25', ['Từ $-2$ đến $7$; còn $3+4+5+6+7=25$.'], sumZ(-2, 7)),
        n('VD', 'Tính tổng các số nguyên $x$ thỏa mãn $|x|\\lt 6$.', '0', ['$x$ từ $-5$ đến $5$.'], Z('Math.abs(x)<6') + '.reduce((t,x)=>t+x,0)'),
        n('TH', 'Có bao nhiêu số nguyên $x$ thỏa mãn $|x|\\le 3$?', '7', ['Từ $-3$ đến $3$.'], Z('Math.abs(x)<=3') + '.length'),
        n('VD', 'Tính tổng các số nguyên $x$ thỏa mãn $-20\\le x\\le 18$.', '-39', ['Còn lại $-20$ và $-19$.'], sumZ(-20, 18)),
        n('VD', 'Tính tổng các số nguyên $x$ thỏa mãn $-99\\le x\\lt 101$.', '100', ['Từ $-99$ đến $100$, còn $100$.'], sumZ(-99, 100)),
        n('VD', 'Tính tổng các số nguyên $x$ thỏa mãn $-50\\le x\\le 47$.', '-147', ['Còn lại $-50, -49, -48$.'], sumZ(-50, 47)),
        n('VD', 'Tính tổng các số nguyên $x$ thỏa mãn $-2024\\le x\\lt 2024$.', '-2024', ['Từ $-2024$ đến $2023$, còn $-2024$.'], sumZ(-2024, 2023))
      ]),

    T(C, 8, 'Giá trị nhỏ nhất, lớn nhất có giá trị tuyệt đối', 'Vận dụng cao (HSG)',
      '"tìm giá trị nhỏ nhất, lớn nhất" của biểu thức có $|\\ |$.',
      'Dùng $|a|\\ge0$. Với hai giá trị tuyệt đối, dùng $|a|+|b|\\ge|a+b|$.',
      'Luôn chỉ ra khi nào dấu "=" xảy ra.',
      'Không kiểm tra điều kiện xảy ra dấu "=".', [
        n('VD', 'Tìm giá trị nhỏ nhất của $A=|x-2|+5$.', '5', ['$|x-2|\\ge0$ nên $A\\ge5$.'], minOf('Math.abs(x-2)+5')),
        n('VD', 'Biểu thức $A=|x-2|+5$ đạt giá trị nhỏ nhất khi $x$ bằng bao nhiêu?', '2', ['Khi $x-2=0$.'], 'R(-200,200).find(x=>Math.abs(x-2)+5===5)', mk('Trả lời giá trị của $A$ thay vì $x$.')),
        n('VD', 'Tìm giá trị nhỏ nhất của $B=|x+4|-7$.', '-7', ['$B\\ge-7$.'], minOf('Math.abs(x+4)-7')),
        n('VD', 'Tìm giá trị lớn nhất của $C=10-|x|$.', '10', ['$|x|\\ge0$ nên $C\\le10$.'], maxOf('10-Math.abs(x)')),
        n('VD', 'Tìm giá trị lớn nhất của $D=4-|x+1|$.', '4', ['$D\\le4$, dấu "=" khi $x=-1$.'], maxOf('4-Math.abs(x+1)')),
        n('VD', 'Tìm giá trị nhỏ nhất của $E=2|x-6|-3$.', '-3', ['$2|x-6|\\ge0$.'], minOf('2*Math.abs(x-6)-3')),
        n('VD', 'Tìm giá trị nhỏ nhất của $F=|x-1|+|x-3|$.', '2', ['$|x-1|+|3-x|\\ge2$.'], minOf('Math.abs(x-1)+Math.abs(x-3)')),
        n('VD', 'Có bao nhiêu số nguyên $x$ để $F=|x-1|+|x-3|$ đạt giá trị nhỏ nhất?', '3', ['$1\\le x\\le3$ nên $x\\in\\{1;2;3\\}$.'], Z('Math.abs(x-1)+Math.abs(x-3)===2') + '.length'),
        n('VD', 'Tìm giá trị nhỏ nhất của $G=|x+2|+|x-5|$.', '7', ['$|x+2|+|5-x|\\ge7$.'], minOf('Math.abs(x+2)+Math.abs(x-5)')),
        n('VD', 'Có bao nhiêu số nguyên $x$ để $H=|x|+|x-10|$ đạt giá trị nhỏ nhất?', '11', ['$0\\le x\\le10$.'], Z('Math.abs(x)+Math.abs(x-10)===10') + '.length'),
        n('VD', 'Tìm giá trị nhỏ nhất của $K=|x-1|+|x-2|+|x-3|$.', '2', ['$|x-1|+|x-3|\\ge2$ và $|x-2|\\ge0$, cùng bằng khi $x=2$.'], minOf('Math.abs(x-1)+Math.abs(x-2)+Math.abs(x-3)'))
      ]),

    T(C, 9, 'Bài toán thực tế với số nguyên', 'Vận dụng',
      'Nhiệt độ, độ cao, lãi lỗ, điểm cộng trừ.',
      'Tăng, lãi, lên là số dương; giảm, lỗ, xuống là số âm; lập biểu thức rồi tính.',
      'Hình dung trục số thẳng đứng như nhiệt kế.',
      'Nhầm chiều tăng giảm.', [
        n('TH', 'Sáng nhiệt độ $-3^\\circ$C, trưa tăng $8^\\circ$C, chiều giảm $5^\\circ$C. Nhiệt độ buổi chiều là bao nhiêu độ C?', '0', ['$-3+8-5=0$.'], '-3+8-5'),
        n('NB', 'Thang máy đang ở tầng $5$, đi xuống $7$ tầng (tầng hầm ghi số âm, có tầng $0$). Thang máy đến tầng số mấy?', '-2', ['$5-7=-2$.'], '5-7'),
        n('NB', 'Thợ lặn ở độ cao $-12$ m rồi nổi lên $5$ m. Độ cao mới là bao nhiêu mét?', '-7', ['$-12+5=-7$.'], '-12+5'),
        n('TH', 'Nhiệt độ ở Sa Pa là $-2^\\circ$C, ở Hà Nội là $15^\\circ$C. Hà Nội cao hơn Sa Pa bao nhiêu độ?', '17', ['$15-(-2)=17$.'], '15-(-2)', mk('Lấy $15-2=13$.')),
        n('TH', 'Nhiệt độ đang là $-4^\\circ$C, mỗi giờ giảm $2^\\circ$C. Sau $3$ giờ là bao nhiêu độ C?', '-10', ['$-4+3\\cdot(-2)=-10$.'], '-4+3*(-2)'),
        n('NB', 'Tàu ngầm ở độ sâu $-40$ m, lặn thêm $25$ m. Độ cao mới là bao nhiêu mét?', '-65', ['$-40-25=-65$.'], '-40-25'),
        n('TH', 'Đỉnh núi cao $1500$ m, đáy vực biển có độ cao $-200$ m. Chênh lệch độ cao là bao nhiêu mét?', '1700', ['$1500-(-200)=1700$.'], '1500-(-200)'),
        n('TH', 'Cửa hàng lỗ $3$ tháng liền, mỗi tháng $5$ triệu đồng. Ghi lợi nhuận cả $3$ tháng (triệu đồng) dưới dạng số nguyên.', '-15', ['$3\\cdot(-5)=-15$.'], '3*(-5)'),
        n('VD', '$4$ tháng đầu mỗi tháng lợi nhuận $-2$ triệu, $8$ tháng sau mỗi tháng $3$ triệu. Lợi nhuận cả năm là bao nhiêu triệu đồng?', '16', ['$4\\cdot(-2)+8\\cdot3=16$.'], '4*(-2)+8*3'),
        n('VD', 'Mỗi câu đúng được $5$ điểm, mỗi câu sai được $-2$ điểm. Bạn An đúng $14$ câu, sai $6$ câu. An được bao nhiêu điểm?', '58', ['$14\\cdot5+6\\cdot(-2)=58$.'], '14*5+6*(-2)'),
        n('VD', 'Ác-si-mét sinh năm $-287$ và mất năm $-212$. Ông thọ bao nhiêu tuổi?', '75', ['$-212-(-287)=75$.'], '-212-(-287)')
      ]),

    T(C, 10, 'Luyện tập tổng hợp', 'Nhận biết → Vận dụng',
      'Bài trộn cả 9 dạng của chương số nguyên.',
      'Xét dấu trước, sau đó mới tính phần số.',
      'Tìm $x$ xong thì thử lại.',
      'Sai dấu khi trừ số âm; quên nghiệm âm.', [
        n('NB', 'Số đối của $25$ là số nào?', '-25', ['Số đối của $a$ là $-a$.'], '-25'),
        n('NB', 'Tính $(-7)+(-13)$.', '-20', ['$-(7+13)$.'], '(-7)+(-13)'),
        n('NB', 'Tính $6-11$.', '-5', ['$-(11-6)$.'], '6-11'),
        n('NB', 'Tính $(-9)\\cdot5$.', '-45', ['Khác dấu, tích âm.'], '(-9)*5'),
        n('NB', 'Tính $(-56):(-7)$.', '8', ['Cùng dấu, thương dương.'], '(-56)/(-7)'),
        c('NB', 'Số nào nhỏ nhất trong các số $-1;\\ -100;\\ 0;\\ 5$?', '2', ['$-1$', '$-100$', '$0$', '$5$'], ['$-100$ nằm bên trái nhất trên trục số.'], '[-1,-100,0,5].indexOf(Math.min(-1,-100,0,5))+1'),
        n('TH', 'Tính $(-4)\\cdot(-5)+(-30):6$.', '15', ['$20+(-5)=15$.'], '(-4)*(-5)+(-30)/6'),
        n('TH', 'Tính $|-8|+|-2|-|3|$.', '7', ['$8+2-3=7$.'], 'Math.abs(-8)+Math.abs(-2)-Math.abs(3)'),
        n('TH', 'Tìm $x$ biết $7-2x=19$.', '-6', ['$2x=7-19=-12$.'], 'R(-200,200).find(x=>7-2*x===19)'),
        set('TH', 'Viết tập hợp các ước nguyên của $4$.', '{-4; -2; -1; 1; 2; 4}', ['Gồm cả ước âm.'], Z('x!==0&&4%x===0')),
        n('VD', 'Tính hợp lý: $(-19)\\cdot23+23\\cdot(-81)$.', '-2300', ['$23\\cdot(-100)$.'], '(-19)*23+23*(-81)'),
        set('VD', 'Tìm $x$ biết $|2x-1|=7$.', '{-3; 4}', ['$2x-1=7$ hoặc $2x-1=-7$.'], Z('Math.abs(2*x-1)===7')),
        set('VD', 'Tìm số nguyên $n$ để $(n+4)\\,\\vdots\\,(n+1)$.', '{-4; -2; 0; 2}', ['$n+1$ là ước của $3$.'], Z('x!==-1&&(x+4)%(x+1)===0')),
        n('VD', 'Tính tổng các số nguyên $x$ thỏa mãn $-8\\lt x\\le 6$.', '-7', ['Từ $-7$ đến $6$, còn $-7$.'], sumZ(-7, 6)),
        n('VD', 'Tìm giá trị nhỏ nhất của $M=|x+3|+2$.', '2', ['$|x+3|\\ge0$.'], minOf('Math.abs(x+3)+2')),
        n('VD', 'Một người có $50$ nghìn đồng, nợ thêm $80$ nghìn đồng. Số tiền thực có (nghìn đồng) viết bằng số nguyên là?', '-30', ['$50-80=-30$.'], '50-80')
      ])
  ] });
})();
