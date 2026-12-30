(function () {
  var q = Author.q, T = Author.topic, V = Author.v, C = 4;
  var mk = function (s) { return { mistake: s }; };
  // n: nhập số; fr: nhập phân số; rg: phải đúng dạng tối giản; set: tập hợp. expr tự giải lại đề
  function n(level, prompt, ans, steps, expr, extra) { return q(level, prompt, 'number', ans, steps, V(expr), extra); }
  function fr(level, prompt, ans, steps, expr, extra) { return q(level, prompt, 'fraction', ans, steps, V(expr), extra); }
  function rg(level, prompt, ans, steps, expr) { return q(level, prompt + ' (dạng tối giản a/b)', 'fraction', ans, steps, V(expr), { exactForm: true }); }
  function set(level, prompt, ans, steps, expr, extra) { return q(level, prompt, 'set', ans, steps, V(expr), extra); }
  function c(level, prompt, ans, list, steps, expr) { return q(level, prompt, 'choice', ans, steps, expr ? V(expr) : null, { choices: list }); }
  var YN = ['Có', 'Không'];

  window.CHAPTERS.push({ id: 4, title: 'Phân số', topics: [

    T(C, 1, 'Hai phân số bằng nhau, tìm thành phần chưa biết', 'Nhận biết / Thông hiểu',
      '"tìm $x$ để hai phân số bằng nhau".',
      '$\\dfrac ab=\\dfrac cd$ khi $a\\cdot d=b\\cdot c$; hoặc dùng tính chất cơ bản của phân số.',
      'Rút gọn phân số đã biết trước rồi mới tìm $x$.',
      'Nhân chéo sai vị trí; quên điều kiện mẫu khác $0$.', [
        n('NB', 'Tìm $x$ biết $\\dfrac x6=\\dfrac{15}{18}$.', '5', ['$\\dfrac{15}{18}=\\dfrac56$ nên $x=5$.'], '15*6/18'),
        n('NB', 'Tìm $x$ biết $\\dfrac25=\\dfrac{x}{35}$.', '14', ['$35=5\\cdot7$ nên $x=2\\cdot7=14$.'], '2*35/5'),
        n('TH', 'Tìm $x$ biết $\\dfrac3x=\\dfrac{12}{20}$.', '5', ['$12x=60$ nên $x=5$.'], '3*20/12'),
        n('TH', 'Tìm $x$ biết $\\dfrac x7=\\dfrac{-12}{28}$.', '-3', ['$\\dfrac{-12}{28}=\\dfrac{-3}{7}$.'], '-12*7/28'),
        n('TH', 'Tìm $x$ biết $\\dfrac{-5}{8}=\\dfrac{20}{x}$.', '-32', ['$-5x=160$ nên $x=-32$.'], '8*20/-5', mk('Quên dấu âm.')),
        n('VD', 'Tìm $x$ biết $\\dfrac{x+1}{4}=\\dfrac{9}{12}$.', '2', ['$\\dfrac{9}{12}=\\dfrac34$ nên $x+1=3$.'], '9*4/12-1'),
        n('VD', 'Tìm $x$ biết $\\dfrac{2x-1}{15}=\\dfrac35$.', '5', ['$2x-1=9$ nên $x=5$.'], '(3*15/5+1)/2'),
        n('VD', 'Tìm số nguyên dương $x$ biết $\\dfrac4x=\\dfrac x9$.', '6', ['$x^2=36$, $x\\gt0$.'], 'R(1,36).find(x=>x*x===4*9)'),
        set('VD', 'Tìm số nguyên $x$ biết $\\dfrac x2=\\dfrac8x$.', '{-4; 4}', ['$x^2=16$.'], 'R(-20,20).filter(x=>x*x===16)', mk('Quên giá trị âm.')),
        c('NB', 'Phân số nào bằng $\\dfrac23$?', '3', ['$\\dfrac{4}{9}$', '$\\dfrac{3}{2}$', '$\\dfrac{10}{15}$', '$\\dfrac{5}{6}$'], ['$\\dfrac{10}{15}=\\dfrac23$.'], '[[4,9],[3,2],[10,15],[5,6]].findIndex(x=>x[0]*3===x[1]*2)+1'),
        c('TH', 'Hai phân số $\\dfrac{-3}{4}$ và $\\dfrac{6}{-8}$ có bằng nhau không?', '1', YN, ['$(-3)\\cdot(-8)=4\\cdot6=24$.'], '(-3)*(-8)===4*6?1:2')
      ]),

    T(C, 2, 'Rút gọn phân số, phân số tối giản', 'Nhận biết / Thông hiểu',
      '"rút gọn", "phân số tối giản".',
      'Chia cả tử và mẫu cho ƯCLN của giá trị tuyệt đối; giữ mẫu dương.',
      'Chỉ rút gọn được thừa số chung, không rút gọn số hạng.',
      'Rút gọn chưa hết; gạch bỏ số hạng giống nhau ở tử và mẫu.', [
        rg('NB', 'Rút gọn $\\dfrac{48}{72}$', '2/3', ['ƯCLN$(48,72)=24$.'], 'f(48,72)'),
        rg('NB', 'Rút gọn $\\dfrac{25}{100}$', '1/4', ['Chia cả tử và mẫu cho $25$.'], 'f(25,100)'),
        rg('TH', 'Rút gọn $\\dfrac{-36}{60}$', '-3/5', ['ƯCLN$(36,60)=12$.'], 'f(-36,60)'),
        rg('TH', 'Rút gọn $\\dfrac{18}{-27}$', '-2/3', ['Chia cho $9$ và đưa dấu lên tử.'], 'f(18,-27)'),
        rg('TH', 'Rút gọn $\\dfrac{-45}{-75}$', '3/5', ['Cùng âm nên phân số dương; chia cho $15$.'], 'f(-45,-75)'),
        rg('VD', 'Rút gọn $\\dfrac{2\\cdot7\\cdot15}{5\\cdot21\\cdot4}$', '1/2', ['Tử bằng $210$, mẫu bằng $420$.'], 'f(2*7*15,5*21*4)'),
        rg('VD', 'Rút gọn $\\dfrac{8\\cdot5-8\\cdot2}{16}$', '3/2', ['$\\dfrac{8\\cdot(5-2)}{8\\cdot2}=\\dfrac32$.'], 'f(8*5-8*2,16)'),
        rg('TH', 'Đổi $45$ phút ra giờ', '3/4', ['$\\dfrac{45}{60}=\\dfrac34$.'], 'f(45,60)'),
        rg('TH', 'Đổi $250$ g ra ki-lô-gam', '1/4', ['$\\dfrac{250}{1000}=\\dfrac14$.'], 'f(250,1000)'),
        c('TH', 'Phân số nào đã tối giản?', '3', ['$\\dfrac46$', '$\\dfrac9{12}$', '$\\dfrac7{15}$', '$\\dfrac{10}{25}$'], ['ƯCLN$(7,15)=1$.'], '[[4,6],[9,12],[7,15],[10,25]].findIndex(x=>g(x[0],x[1])===1)+1'),
        n('TH', 'Để rút gọn $\\dfrac{84}{126}$ về tối giản trong một bước, ta chia cả tử và mẫu cho số nào?', '42', ['ƯCLN$(84,126)=42$.'], 'g(84,126)')
      ]),

    T(C, 3, 'Quy đồng, so sánh, sắp xếp phân số', 'Thông hiểu / Vận dụng',
      '"so sánh", "sắp xếp theo thứ tự".',
      'Đưa mẫu về dương, quy đồng rồi so sánh tử; hoặc dùng số trung gian, phần bù.',
      'Phân số có phần bù đến $1$ lớn hơn thì nhỏ hơn.',
      'So sánh riêng tử với tử khi chưa cùng mẫu; quên đổi mẫu âm.', [
        n('NB', 'Mẫu chung nhỏ nhất của $\\dfrac5{12}$ và $\\dfrac7{18}$ là bao nhiêu?', '36', ['BCNN$(12,18)=36$.'], 'l(12,18)'),
        c('TH', 'Dãy nào sắp xếp $\\dfrac34;\\ \\dfrac56;\\ \\dfrac7{12}$ tăng dần?', '2', ['$\\dfrac34\\lt\\dfrac56\\lt\\dfrac7{12}$', '$\\dfrac7{12}\\lt\\dfrac34\\lt\\dfrac56$', '$\\dfrac56\\lt\\dfrac34\\lt\\dfrac7{12}$'], ['Mẫu chung $12$: $\\dfrac9{12}; \\dfrac{10}{12}; \\dfrac7{12}$.']),
        c('TH', 'So sánh $\\dfrac{-3}5$ và $\\dfrac{-2}3$.', '1', ['$\\dfrac{-3}5\\gt\\dfrac{-2}3$', '$\\dfrac{-3}5\\lt\\dfrac{-2}3$', 'Hai phân số bằng nhau'], ['$\\dfrac{-9}{15}\\gt\\dfrac{-10}{15}$.'], '-3/5>-2/3?1:2'),
        c('TH', 'Phân số nào lớn nhất?', '2', ['$\\dfrac23$', '$\\dfrac34$', '$\\dfrac58$', '$\\dfrac7{12}$'], ['Mẫu chung $24$: $16; 18; 15; 14$.'], '(a=>a.indexOf(Math.max(...a))+1)([2/3,3/4,5/8,7/12])'),
        c('TH', 'Phân số nào nhỏ nhất?', '1', ['$\\dfrac{-1}2$', '$\\dfrac{-1}3$', '$\\dfrac{-1}4$'], ['Số âm có giá trị tuyệt đối lớn nhất là nhỏ nhất.'], '(a=>a.indexOf(Math.min(...a))+1)([-1/2,-1/3,-1/4])'),
        c('VD', 'So sánh $\\dfrac{17}{18}$ và $\\dfrac{18}{19}$.', '2', ['$\\dfrac{17}{18}\\gt\\dfrac{18}{19}$', '$\\dfrac{17}{18}\\lt\\dfrac{18}{19}$', 'Bằng nhau'], ['Phần bù $\\dfrac1{18}\\gt\\dfrac1{19}$.'], '17/18>18/19?1:2'),
        c('VD', 'So sánh $\\dfrac{13}{12}$ và $\\dfrac{15}{16}$.', '1', ['$\\dfrac{13}{12}\\gt\\dfrac{15}{16}$', '$\\dfrac{13}{12}\\lt\\dfrac{15}{16}$', 'Bằng nhau'], ['$\\dfrac{13}{12}\\gt1\\gt\\dfrac{15}{16}$.'], '13/12>15/16?1:2'),
        c('VD', 'So sánh $\\dfrac{2023}{2024}$ và $\\dfrac{2024}{2025}$.', '2', ['$\\dfrac{2023}{2024}\\gt\\dfrac{2024}{2025}$', '$\\dfrac{2023}{2024}\\lt\\dfrac{2024}{2025}$', 'Bằng nhau'], ['Phần bù $\\dfrac1{2024}\\gt\\dfrac1{2025}$.'], '2023/2024>2024/2025?1:2'),
        n('VD', 'Có bao nhiêu số nguyên $x$ thỏa mãn $\\dfrac12\\lt\\dfrac x{12}\\lt\\dfrac34$?', '2', ['$6\\lt x\\lt9$ nên $x\\in\\{7;8\\}$.'], 'R(-50,50).filter(x=>x/12>1/2&&x/12<3/4).length'),
        set('VD', 'Tìm số nguyên $x$ thỏa mãn $\\dfrac{-1}2\\lt\\dfrac x8\\lt\\dfrac14$.', '{-3; -2; -1; 0; 1}', ['$-4\\lt x\\lt2$.'], 'R(-50,50).filter(x=>x/8>-1/2&&x/8<1/4)'),
        c('TH', 'Phân số nào là phân số âm?', '3', ['$\\dfrac{-2}{-5}$', '$\\dfrac{4}{7}$', '$\\dfrac{3}{-8}$', '$\\dfrac{0}{9}$'], ['Tử và mẫu khác dấu.'], '[-2/-5,4/7,3/-8,0/9].findIndex(x=>x<0)+1')
      ]),

    T(C, 4, 'Cộng, trừ phân số và hỗn số', 'Thông hiểu',
      'Biểu thức có cộng, trừ phân số hoặc hỗn số.',
      'Quy đồng mẫu dương, cộng hoặc trừ tử, giữ mẫu; hỗn số đổi ra phân số.',
      'Luôn rút gọn kết quả.',
      'Cộng tử với tử, mẫu với mẫu.', [
        fr('NB', 'Tính $\\dfrac37+\\dfrac27$.', '5/7', ['Cùng mẫu: cộng tử.'], 's([3,7],[2,7])'),
        fr('NB', 'Tính $\\dfrac12+\\dfrac13$.', '5/6', ['$\\dfrac36+\\dfrac26$.'], 's([1,2],[1,3])', mk('Viết $\\dfrac25$.')),
        fr('NB', 'Tính $1-\\dfrac35$.', '2/5', ['$\\dfrac55-\\dfrac35$.'], 's([1,1],[-3,5])'),
        fr('TH', 'Tính $\\dfrac23+\\left(-\\dfrac56\\right)$.', '-1/6', ['$\\dfrac46-\\dfrac56$.'], 's([2,3],[-5,6])'),
        fr('TH', 'Tính $\\dfrac58-\\dfrac34$.', '-1/8', ['$\\dfrac58-\\dfrac68$.'], 's([5,8],[-3,4])'),
        fr('TH', 'Tính $-\\dfrac49-\\left(-\\dfrac23\\right)$.', '2/9', ['$-\\dfrac49+\\dfrac69$.'], 's([-4,9],[2,3])'),
        fr('TH', 'Tính $\\dfrac7{10}+\\left(-\\dfrac4{15}\\right)$.', '13/30', ['Mẫu chung $30$: $\\dfrac{21}{30}-\\dfrac8{30}$.'], 's([7,10],[-4,15])'),
        fr('TH', 'Tính $-2+\\dfrac56$.', '-7/6', ['$-\\dfrac{12}6+\\dfrac56$.'], 's([-2,1],[5,6])'),
        fr('VD', 'Tính $2\\dfrac13+1\\dfrac34$ (viết dạng phân số).', '49/12', ['$\\dfrac73+\\dfrac74=\\dfrac{49}{12}$.'], 's([7,3],[7,4])'),
        fr('VD', 'Tính $3\\dfrac12-1\\dfrac23$ (viết dạng phân số).', '11/6', ['$\\dfrac72-\\dfrac53=\\dfrac{11}6$.'], 's([7,2],[-5,3])'),
        fr('VD', 'Tính $\\dfrac45+\\dfrac14-\\dfrac3{10}$.', '3/4', ['Mẫu chung $20$: $\\dfrac{16+5-6}{20}$.'], 's([4,5],[1,4],[-3,10])')
      ]),

    T(C, 5, 'Nhân, chia phân số', 'Thông hiểu',
      'Có phép nhân, chia phân số.',
      'Xét dấu, rút gọn chéo rồi nhân; chia là nhân với nghịch đảo của số chia.',
      'Rút gọn chéo ngay từ đầu cho số nhỏ.',
      'Đảo nhầm số bị chia; mất dấu âm.', [
        fr('NB', 'Tính $\\dfrac47\\cdot\\dfrac{14}5$.', '8/5', ['Rút gọn $14$ với $7$.'], 'p([4,7],[14,5])'),
        fr('NB', 'Tính $\\dfrac23:\\dfrac49$.', '3/2', ['$\\dfrac23\\cdot\\dfrac94$.'], 'p([2,3],[9,4])'),
        fr('NB', 'Tìm số nghịch đảo của $\\dfrac{-7}3$.', '-3/7', ['Đổi chỗ tử và mẫu, giữ dấu.'], 'f(3,-7)'),
        fr('TH', 'Tính $\\left(-\\dfrac34\\right)\\cdot\\dfrac89$.', '-2/3', ['$-\\dfrac{24}{36}$.'], 'p([-3,4],[8,9])'),
        fr('TH', 'Tính $\\dfrac56:\\left(-\\dfrac{10}9\\right)$.', '-3/4', ['$\\dfrac56\\cdot\\left(-\\dfrac9{10}\\right)$.'], 'p([5,6],[-9,10])'),
        fr('TH', 'Tính $\\left(-\\dfrac58\\right)\\cdot\\left(-\\dfrac{16}{15}\\right)$.', '2/3', ['Cùng âm nên tích dương.'], 'p([-5,8],[-16,15])'),
        fr('TH', 'Tính $6:\\dfrac34$.', '8', ['$6\\cdot\\dfrac43=8$.'], 'p([6,1],[4,3])'),
        fr('TH', 'Tính $\\dfrac35:9$.', '1/15', ['$\\dfrac35\\cdot\\dfrac19$.'], 'p([3,5],[1,9])'),
        fr('VD', 'Tính $1\\dfrac12\\cdot\\dfrac23$.', '1', ['$\\dfrac32\\cdot\\dfrac23=1$.'], 'p([3,2],[2,3])'),
        fr('VD', 'Tính $\\left(\\dfrac23\\right)^3$.', '8/27', ['$\\dfrac{2^3}{3^3}$.'], 'p([2,3],[2,3],[2,3])'),
        fr('VD', 'Tính $-\\dfrac{12}{25}:\\left(-\\dfrac65\\right)$.', '2/5', ['$\\dfrac{12}{25}\\cdot\\dfrac56$.'], 'p([-12,25],[-5,6])')
      ]),

    T(C, 6, 'Tính hợp lý', 'Vận dụng / Vận dụng cao',
      'Có thừa số chung, hoặc dãy phân số có quy luật.',
      'Đặt thừa số chung, nhóm phân số cùng mẫu; dùng $\\dfrac1{n(n+1)}=\\dfrac1n-\\dfrac1{n+1}$ để triệt tiêu.',
      'Viết vài số hạng đầu và cuối để thấy chỗ triệt tiêu.',
      'Khử sai các số hạng đầu, cuối.', [
        fr('VD', 'Tính $\\left(-\\dfrac59\\right)\\cdot\\dfrac37+\\left(-\\dfrac59\\right)\\cdot\\dfrac47$.', '-5/9', ['Đặt $-\\dfrac59$ làm thừa số chung, trong ngoặc bằng $1$.'], 's(p([-5,9],[3,7]).split("/").map(Number),p([-5,9],[4,7]).split("/").map(Number))'),
        fr('VD', 'Tính $\\dfrac7{19}\\cdot\\dfrac8{11}+\\dfrac7{19}\\cdot\\dfrac3{11}$.', '7/19', ['$\\dfrac7{19}\\cdot\\dfrac{11}{11}$.'], 's([7*8,19*11],[7*3,19*11])'),
        fr('TH', 'Tính $\\left(-\\dfrac38+\\dfrac5{13}\\right)+\\dfrac38$.', '5/13', ['Hai số đối nhau triệt tiêu.'], 's([-3,8],[5,13],[3,8])'),
        fr('VD', 'Tính $\\dfrac5{11}\\cdot\\left(-\\dfrac37\\right)+\\dfrac5{11}\\cdot\\left(-\\dfrac47\\right)$.', '-5/11', ['$\\dfrac5{11}\\cdot(-1)$.'], 's([-15,77],[-20,77])'),
        fr('VD', 'Tính $\\dfrac67\\cdot\\dfrac8{13}+\\dfrac6{13}\\cdot\\dfrac97-\\dfrac3{13}\\cdot\\dfrac67$.', '12/13', ['$\\dfrac67\\cdot\\dfrac{8+9-3}{13}=\\dfrac67\\cdot\\dfrac{14}{13}$.'], 's([48,91],[54,91],[-18,91])'),
        fr('TH', 'Tính $\\dfrac12+\\dfrac14+\\dfrac18+\\dfrac1{16}$.', '15/16', ['Mẫu chung $16$: $8+4+2+1=15$.'], 's([1,2],[1,4],[1,8],[1,16])'),
        fr('VD', 'Tính $\\dfrac1{2\\cdot3}+\\dfrac1{3\\cdot4}+\\dots+\\dfrac1{9\\cdot10}$.', '2/5', ['Bằng $\\dfrac12-\\dfrac1{10}$.'], 's(...R(2,9).map(k=>[1,k*(k+1)]))'),
        fr('VD', 'Tính $\\dfrac1{1\\cdot2}+\\dfrac1{2\\cdot3}+\\dots+\\dfrac1{99\\cdot100}$.', '99/100', ['Bằng $1-\\dfrac1{100}$.'], 's(...R(1,99).map(k=>[1,k*(k+1)]))'),
        fr('VD', 'Tính $\\dfrac2{1\\cdot3}+\\dfrac2{3\\cdot5}+\\dots+\\dfrac2{19\\cdot21}$.', '20/21', ['Bằng $1-\\dfrac1{21}$.'], 's(...R(0,9).map(k=>[2,(2*k+1)*(2*k+3)]))'),
        fr('VD', 'Tính $\\dfrac3{1\\cdot4}+\\dfrac3{4\\cdot7}+\\dots+\\dfrac3{97\\cdot100}$.', '99/100', ['Bằng $1-\\dfrac1{100}$.'], 's(...R(0,32).map(k=>[3,(3*k+1)*(3*k+4)]))'),
        fr('VD', 'Tính $\\left(1-\\dfrac12\\right)\\left(1-\\dfrac13\\right)\\dots\\left(1-\\dfrac1{10}\\right)$.', '1/10', ['Tích $\\dfrac12\\cdot\\dfrac23\\cdots\\dfrac9{10}$ rút gọn còn $\\dfrac1{10}$.'], 'p(...R(2,10).map(k=>[k-1,k]))')
      ]),

    T(C, 7, 'Tìm $x$ với phân số', 'Thông hiểu / Vận dụng',
      '"tìm $x$ biết ..." có phân số.',
      'Dùng phép tính ngược: số hạng bằng tổng trừ số hạng kia; thừa số bằng tích chia thừa số kia.',
      'Thử lại kết quả.',
      'Chia nhầm chiều; quên đổi dấu khi chuyển vế.', [
        fr('NB', 'Tìm $x$ biết $x-\\dfrac12=\\dfrac34$.', '5/4', ['$x=\\dfrac34+\\dfrac12$.'], 's([3,4],[1,2])'),
        fr('NB', 'Tìm $x$ biết $x+\\dfrac25=\\dfrac1{10}$.', '-3/10', ['$x=\\dfrac1{10}-\\dfrac4{10}$.'], 's([1,10],[-2,5])'),
        fr('TH', 'Tìm $x$ biết $\\dfrac56-x=\\dfrac13$.', '1/2', ['$x=\\dfrac56-\\dfrac13$.'], 's([5,6],[-1,3])'),
        fr('TH', 'Tìm $x$ biết $\\dfrac23x=\\dfrac45$.', '6/5', ['$x=\\dfrac45:\\dfrac23$.'], 'p([4,5],[3,2])'),
        fr('TH', 'Tìm $x$ biết $x:\\dfrac34=\\dfrac89$.', '2/3', ['$x=\\dfrac89\\cdot\\dfrac34$.'], 'p([8,9],[3,4])'),
        fr('TH', 'Tìm $x$ biết $-\\dfrac37x=\\dfrac9{14}$.', '-3/2', ['$x=\\dfrac9{14}:\\left(-\\dfrac37\\right)$.'], 'p([9,14],[-7,3])'),
        fr('TH', 'Tìm $x$ biết $\\dfrac25:x=\\dfrac4{15}$.', '3/2', ['$x=\\dfrac25:\\dfrac4{15}$.'], 'p([2,5],[15,4])', mk('Nhân hai phân số với nhau.')),
        fr('VD', 'Tìm $x$ biết $\\dfrac12x+\\dfrac13=\\dfrac56$.', '1', ['$\\dfrac12x=\\dfrac12$.'], 'p(s([5,6],[-1,3]).split("/").map(Number),[2,1])'),
        fr('VD', 'Tìm $x$ biết $\\dfrac34-\\dfrac12x=\\dfrac18$.', '5/4', ['$\\dfrac12x=\\dfrac58$.'], 'p(s([3,4],[-1,8]).split("/").map(Number),[2,1])'),
        fr('VD', 'Tìm $x$ biết $\\left(x-\\dfrac13\\right)\\cdot\\dfrac65=2$.', '2', ['$x-\\dfrac13=\\dfrac53$.'], 's(p([2,1],[5,6]).split("/").map(Number),[1,3])'),
        set('VD', 'Tìm số nguyên $x$ biết $\\left|x-\\dfrac12\\right|=\\dfrac32$.', '{-1; 2}', ['$x-\\dfrac12=\\pm\\dfrac32$.'], 'R(-20,20).filter(x=>Math.abs(x-1/2)===3/2)')
      ]),

    T(C, 8, 'Tìm giá trị phân số của một số', 'Vận dụng',
      '"$\\dfrac mn$ của ...", "chiếm $\\dfrac mn$ tổng số".',
      'Nhân số đã cho với phân số.',
      'Chữ "của" ứng với phép nhân.',
      'Chia thay vì nhân; lấy phân số của tổng thay vì của phần còn lại.', [
        n('NB', 'Tìm $\\dfrac35$ của $40$.', '24', ['$40\\cdot\\dfrac35=24$.'], '40*3/5'),
        n('NB', 'Tìm $\\dfrac27$ của $84$.', '24', ['$84\\cdot\\dfrac27=24$.'], '84*2/7'),
        n('NB', '$\\dfrac34$ giờ bằng bao nhiêu phút?', '45', ['$60\\cdot\\dfrac34=45$.'], '60*3/4'),
        n('TH', 'Tìm $\\dfrac59$ của $-36$.', '-20', ['$-36\\cdot\\dfrac59=-20$.'], '-36*5/9'),
        n('TH', 'Lớp có $40$ học sinh, $\\dfrac38$ số học sinh đạt loại Tốt. Có bao nhiêu học sinh đạt loại Tốt?', '15', ['$40\\cdot\\dfrac38=15$.'], '40*3/8'),
        n('TH', 'Cuộn vải dài $30$ m đã bán $\\dfrac25$. Còn lại bao nhiêu mét?', '18', ['Bán $12$ m, còn $18$ m.'], '30-30*2/5'),
        n('VD', 'Lớp có $45$ học sinh, nam chiếm $\\dfrac25$. Có bao nhiêu học sinh nữ?', '27', ['Nam: $18$; nữ: $45-18=27$.'], '45-45*2/5'),
        n('VD', 'Bạn có $150$ nghìn đồng, mua sách hết $\\dfrac13$, mua vở hết $\\dfrac25$ số tiền còn lại. Tiền vở là bao nhiêu nghìn đồng?', '40', ['Còn $100$ nghìn sau khi mua sách.', '$100\\cdot\\dfrac25=40$.'], '(150-150/3)*2/5', mk('Lấy $\\dfrac25$ của $150$.')),
        n('VD', 'Sách dày $120$ trang. Ngày đầu đọc $\\dfrac13$ số trang, ngày hai đọc $\\dfrac34$ số trang còn lại. Còn bao nhiêu trang chưa đọc?', '20', ['Ngày 1: $40$, còn $80$.', 'Ngày 2: $60$, còn $20$.'], '(120-120/3)*(1-3/4)'),
        n('VD', 'Hình chữ nhật dài $24$ m, chiều rộng bằng $\\dfrac58$ chiều dài. Diện tích là bao nhiêu mét vuông?', '360', ['Rộng $15$ m.', '$24\\cdot15=360$.'], '24*(24*5/8)'),
        n('VD', 'Bể chứa $1200$ lít nước, đã dùng $\\dfrac5{12}$. Còn lại bao nhiêu lít?', '700', ['Dùng $500$ lít.'], '1200-1200*5/12')
      ]),

    T(C, 9, 'Tìm số biết giá trị phân số của nó', 'Vận dụng',
      '"$\\dfrac mn$ của một số là ...".',
      'Lấy giá trị đã cho chia cho phân số tương ứng.',
      'Xác định phân số đó là "của số nào" trước khi tính.',
      'Nhân thay vì chia; ghép sai giá trị với phân số.', [
        n('NB', '$\\dfrac23$ của một số là $24$. Tìm số đó.', '36', ['$24:\\dfrac23=36$.'], '24*3/2', mk('Lấy $24\\cdot\\dfrac23=16$.')),
        n('NB', '$\\dfrac35$ của một số là $27$. Tìm số đó.', '45', ['$27:\\dfrac35=45$.'], '27*5/3'),
        n('TH', '$\\dfrac58$ của một số là $-40$. Tìm số đó.', '-64', ['$-40:\\dfrac58=-64$.'], '-40*8/5'),
        n('TH', 'Bạn đã đọc $90$ trang, bằng $\\dfrac37$ quyển sách. Quyển sách có bao nhiêu trang?', '210', ['$90:\\dfrac37=210$.'], '90*7/3'),
        n('TH', '$2\\dfrac12$ của một số là $35$. Tìm số đó.', '14', ['$35:\\dfrac52=14$.'], '35*2/5'),
        n('VD', 'Sau khi đi $\\dfrac35$ quãng đường thì còn lại $14$ km. Quãng đường dài bao nhiêu ki-lô-mét?', '35', ['Còn lại $\\dfrac25$ quãng đường.', '$14:\\dfrac25=35$.'], '14/(1-3/5)*1', mk('Lấy $14:\\dfrac35$.')),
        n('VD', 'Cửa hàng bán $\\dfrac49$ số gạo thì còn $35$ kg. Lúc đầu có bao nhiêu ki-lô-gam?', '63', ['Còn $\\dfrac59$.', '$35:\\dfrac59=63$.'], '35*9/(9-4)'),
        n('VD', 'Ngày đầu bán $\\dfrac13$, ngày hai bán $\\dfrac14$ số hàng, còn lại $50$ kg. Lúc đầu có bao nhiêu ki-lô-gam?', '120', ['Còn $1-\\dfrac13-\\dfrac14=\\dfrac5{12}$.', '$50:\\dfrac5{12}=120$.'], '50*12/(12-4-3)'),
        n('VD', 'Ngày đầu đọc $\\dfrac25$ quyển sách, ngày hai đọc $\\dfrac23$ phần còn lại, còn $24$ trang. Quyển sách có bao nhiêu trang?', '120', ['Phần còn lại cuối: $\\dfrac35\\cdot\\dfrac13=\\dfrac15$.', '$24:\\dfrac15=120$.'], '24*5/(5-2)*3'),
        n('VD', 'Lớp có $9$ học sinh giỏi Toán, bằng $\\dfrac14$ số học sinh cả lớp. Lớp có bao nhiêu học sinh?', '36', ['$9:\\dfrac14=36$.'], '9*4'),
        n('VD', '$\\dfrac34$ số tiền của An là $\\dfrac35$ số tiền của Bình. Bình có $100$ nghìn đồng. An có bao nhiêu nghìn đồng?', '80', ['$\\dfrac35$ của $100$ là $60$.', '$60:\\dfrac34=80$.'], '100*3/5*4/3')
      ]),

    T(C, 10, 'Chứng minh phân số tối giản', 'Vận dụng cao (HSG)',
      '"chứng tỏ phân số tối giản với mọi $n$".',
      'Gọi $d$ là ước chung của tử và mẫu, nhân hệ số để khử $n$, suy ra $d$ là ước của $1$.',
      'Chọn hệ số sao cho hệ số của $n$ triệt tiêu.',
      'Chỉ thử vài giá trị $n$ rồi kết luận.', [
        n('VD', 'Gọi $d$ là ước chung tự nhiên của $n$ và $n+1$. Tìm $d$.', '1', ['$d$ là ước của $(n+1)-n=1$.'], 'g(10,11)'),
        n('VD', 'Với $n\\in\\mathbb{N}$, tìm ƯCLN$(2n+1, 3n+2)$.', '1', ['$2(3n+2)-3(2n+1)=1$.'], 'Math.max(...R(0,200).map(k=>g(2*k+1,3*k+2)))'),
        n('VD', 'Với $n\\in\\mathbb{N}$, tìm ƯCLN$(n+1, 2n+3)$.', '1', ['$(2n+3)-2(n+1)=1$.'], 'Math.max(...R(0,200).map(k=>g(k+1,2*k+3)))'),
        n('VD', 'Với $n\\in\\mathbb{N}$, tìm ƯCLN$(15n+1, 30n+1)$.', '1', ['$2(15n+1)-(30n+1)=1$.'], 'Math.max(...R(0,200).map(k=>g(15*k+1,30*k+1)))'),
        c('VD', 'Để chứng tỏ $\\dfrac{12n+1}{30n+2}$ tối giản, ta khử $n$ bằng biểu thức nào?', '1', ['$5(12n+1)-2(30n+2)$', '$2(12n+1)-5(30n+2)$', '$3(12n+1)-(30n+2)$'], ['$5(12n+1)-2(30n+2)=1$.']),
        c('VD', 'Để chứng tỏ $\\dfrac{21n+4}{14n+3}$ tối giản, ta khử $n$ bằng biểu thức nào?', '2', ['$2(14n+3)-3(21n+4)$', '$3(14n+3)-2(21n+4)$', '$(21n+4)-(14n+3)$'], ['$3(14n+3)-2(21n+4)=1$.']),
        c('VD', 'Phân số nào tối giản với mọi $n\\in\\mathbb{N}$?', '2', ['$\\dfrac{2n+2}{4n+6}$', '$\\dfrac{n+1}{3n+4}$', '$\\dfrac{n+2}{2n+4}$', '$\\dfrac{3n+3}{6n+9}$'], ['$(3n+4)-3(n+1)=1$.'], '[[2,2,4,6],[1,1,3,4],[1,2,2,4],[3,3,6,9]].findIndex(x=>R(0,100).every(k=>g(x[0]*k+x[1],x[2]*k+x[3])===1))+1'),
        set('VD', 'Với $n\\in\\mathbb{N}$, $n\\le10$, phân số $\\dfrac{n+3}{n+5}$ chưa tối giản khi $n$ nhận những giá trị nào?', '{1; 3; 5; 7; 9}', ['ƯC của tử và mẫu là ước của $2$.', 'Chưa tối giản khi $n$ lẻ.'], 'R(0,10).filter(k=>g(k+3,k+5)>1)'),
        n('VD', 'Tìm số tự nhiên $n$ nhỏ nhất để $\\dfrac{n+7}{n+2}$ chưa tối giản.', '3', ['ƯC là ước của $5$, nên cần $n+2\\,\\vdots\\,5$.'], 'R(0,100).find(k=>g(k+7,k+2)>1)'),
        set('VD', 'Tìm số nguyên $n$ để $\\dfrac3{n-2}$ là số nguyên.', '{-1; 1; 3; 5}', ['$n-2\\in\\{\\pm1;\\pm3\\}$.'], 'R(-50,50).filter(k=>k!==2&&3%(k-2)===0)'),
        set('VD', 'Tìm $n\\in\\mathbb{N}$ để $\\dfrac{n+4}{n+1}$ là số tự nhiên.', '{0; 2}', ['$n+4=(n+1)+3$ nên $n+1\\in\\{1;3\\}$.'], 'R(0,50).filter(k=>(k+4)%(k+1)===0)')
      ]),

    T(C, 11, 'Luyện tập tổng hợp', 'Nhận biết → Vận dụng',
      'Bài trộn cả 10 dạng của chương phân số.',
      'Rút gọn trước khi tính; đưa mẫu âm về mẫu dương.',
      'Với bài thực tế, xác định đang tìm phần hay tìm cả.',
      'Cộng mẫu với mẫu; nhầm hai bài toán cơ bản.', [
        rg('NB', 'Rút gọn $\\dfrac{56}{84}$', '2/3', ['ƯCLN$=28$.'], 'f(56,84)'),
        n('NB', 'Tìm $x$ biết $\\dfrac x9=\\dfrac{14}{18}$.', '7', ['$18=2\\cdot9$ nên $x=7$.'], '14*9/18'),
        fr('NB', 'Tính $\\dfrac49+\\dfrac{-7}9$.', '-1/3', ['$\\dfrac{-3}9$.'], 's([4,9],[-7,9])'),
        fr('NB', 'Tính $\\dfrac{3}{8}\\cdot\\dfrac{4}{9}$.', '1/6', ['$\\dfrac{12}{72}$.'], 'p([3,8],[4,9])'),
        fr('TH', 'Tính $\\dfrac{-5}{12}+\\dfrac{-1}8$.', '-13/24', ['Mẫu chung $24$.'], 's([-5,12],[-1,8])'),
        fr('TH', 'Tính $\\dfrac{7}{12}\\cdot\\left(-\\dfrac{18}{35}\\right)$.', '-3/10', ['Rút gọn chéo.'], 'p([7,12],[-18,35])'),
        fr('TH', 'Tìm $x$ biết $x\\cdot\\dfrac27=\\dfrac47$.', '2', ['$x=\\dfrac47:\\dfrac27$.'], 'p([4,7],[7,2])'),
        c('TH', 'So sánh $\\dfrac{5}{6}$ và $\\dfrac{7}{8}$.', '2', ['$\\dfrac56\\gt\\dfrac78$', '$\\dfrac56\\lt\\dfrac78$', 'Bằng nhau'], ['Phần bù $\\dfrac16\\gt\\dfrac18$.'], '5/6>7/8?1:2'),
        n('TH', 'Tìm $\\dfrac4{11}$ của $99$.', '36', ['$99\\cdot\\dfrac4{11}$.'], '99*4/11'),
        n('TH', '$\\dfrac6{7}$ của một số là $42$. Tìm số đó.', '49', ['$42:\\dfrac67$.'], '42*7/6'),
        fr('VD', 'Tính $\\dfrac1{5\\cdot6}+\\dfrac1{6\\cdot7}+\\dots+\\dfrac1{24\\cdot25}$.', '4/25', ['Bằng $\\dfrac15-\\dfrac1{25}$.'], 's(...R(5,24).map(k=>[1,k*(k+1)]))'),
        n('VD', 'Lớp $42$ học sinh, $\\dfrac37$ thích bóng đá, $\\dfrac13$ thích cầu lông, còn lại thích bơi. Có bao nhiêu bạn thích bơi?', '10', ['Bóng đá $18$, cầu lông $14$, bơi $42-32=10$.'], '42-42*3/7-42/3'),
        fr('VD', 'Vòi nước chảy đầy bể trong $4$ giờ, vòi khác trong $6$ giờ. Cả hai cùng chảy $1$ giờ được mấy phần bể?', '5/12', ['$\\dfrac14+\\dfrac16=\\dfrac5{12}$.'], 's([1,4],[1,6])'),
        set('VD', 'Tìm số nguyên $n$ để $\\dfrac5{n+1}$ là số nguyên.', '{-6; -2; 0; 4}', ['$n+1$ là ước của $5$.'], 'R(-50,50).filter(k=>k!==-1&&5%(k+1)===0)'),
        fr('VD', 'Tính $\\dfrac{-3}{5}\\cdot\\dfrac{2}{7}+\\dfrac{-3}{5}\\cdot\\dfrac{5}{7}+\\dfrac35$.', '0', ['$\\dfrac{-3}5\\cdot1+\\dfrac35=0$.'], 's([-6,35],[-15,35],[3,5])')
      ])
  ] });
})();
