// Đề thi thử Học kì I — Toán 6. Nguồn: 05_DeThi/*.pdf (loigiaihay.com; đề 10: thuvienhoclieu.com).
// Mỗi item = một câu/bài; mỗi sub = một ý chấm riêng. type 'self' = câu chứng minh, em tự đối chiếu.
// verify: biểu thức JS tính lại đáp án (tools/validate.js kiểm tra tự động).
(function () {
  function S(label, type, answer, points, steps, verify, extra) {
    var o = { label: label, type: type, answer: String(answer), points: points, steps: steps };
    if (verify !== undefined && verify !== null) o.verify = verify;
    if (extra) for (var k in extra) o[k] = extra[k];
    return o;
  }
  function TN(no, prompt, choices, ans, steps, verify, fig) {
    return { id: 'tn' + no, part: 'tn', title: 'Câu ' + no, prompt: prompt, figure: fig || '',
      subs: [S('', 'choice', ans, 0.4, steps, verify, { choices: choices })] };
  }
  function TL(no, heading, prompt, subs, fig) {
    return { id: 'tl' + no, part: 'tl', title: 'Bài ' + no + ' ' + heading, prompt: prompt, figure: fig || '', subs: subs };
  }
  var G = 'fill="none" stroke="currentColor" stroke-width="2"';
  var T = 'fill="currentColor" font-size="14"';

  // ---------- Hình vẽ ----------
  var D1C8 = '<svg viewBox="0 0 400 165" width="400" role="img" aria-label="Hình thang có đáy 14 m, đáy 36 m, đường cao 12 m">' +
    '<g ' + G + '><polygon points="110,22 250,22 380,142 20,142"/><line x1="110" y1="22" x2="110" y2="142"/></g>' +
    '<g ' + T + ' text-anchor="middle"><text x="180" y="15">14 m</text><text x="200" y="160">36 m</text></g>' +
    '<g ' + T + '><text x="118" y="88">12 m</text></g></svg>';

  var D1C9 = '<svg viewBox="0 0 560 150" width="560" role="img" aria-label="Bốn hình: hình vuông cạnh 4 cm; hình bình hành đáy 5 cm cao 2 cm; hình chữ nhật 4 cm và 3 cm; hình thoi hai đường chéo 6 cm và 3 cm">' +
    '<g ' + G + '><rect x="10" y="20" width="80" height="80"/>' +
    '<polygon points="130,100 230,100 260,60 160,60"/><line x1="160" y1="60" x2="160" y2="100" stroke-dasharray="4"/>' +
    '<rect x="290" y="40" width="80" height="60"/>' +
    '<polygon points="400,70 460,40 520,70 460,100"/><line x1="400" y1="70" x2="520" y2="70"/><line x1="460" y1="40" x2="460" y2="100"/></g>' +
    '<g ' + T + ' text-anchor="middle"><text x="50" y="14">4 cm</text><text x="195" y="54">5 cm</text><text x="330" y="34">4 cm</text><text x="460" y="30">6 cm</text>' +
    '<text x="50" y="125">Hình 1</text><text x="195" y="125">Hình 2</text><text x="330" y="125">Hình 3</text><text x="460" y="125">Hình 4</text></g>' +
    '<g ' + T + '><text x="166" y="86">2 cm</text><text x="526" y="74">3 cm</text></g>' +
    '<g ' + T + ' text-anchor="end"><text x="284" y="74">3 cm</text></g></svg>';

  var D1B4 = '<svg viewBox="0 0 390 270" width="390" role="img" aria-label="Mảnh đất gồm hình bình hành ABCD và hình thang cân BEFC (hình không đúng tỉ lệ)">' +
    '<g ' + G + '><polyline points="26,12 210,52 336,80 336,156 210,246 26,216 26,12"/>' +
    '<line x1="210" y1="52" x2="210" y2="246"/>' +
    '<line x1="210" y1="80" x2="336" y2="80" stroke-dasharray="4"/><line x1="26" y1="216" x2="210" y2="216" stroke-dasharray="4"/>' +
    '<path d="M210 92 h-10 v-12 M210 204 h-10 v12" stroke-width="1.5"/></g>' +
    '<g ' + T + ' text-anchor="middle"><text x="118" y="26">44 m</text><text x="273" y="98">42 m</text><text x="118" y="208">41 m</text><text x="105" y="256">44 m</text><text x="292" y="226">45 m</text></g>' +
    '<g ' + T + ' text-anchor="end"><text x="20" y="118">40 m</text><text x="14" y="14">A</text><text x="14" y="226">D</text></g>' +
    '<g ' + T + '><text x="344" y="122">24 m</text><text x="214" y="46">B</text><text x="342" y="76">E</text><text x="342" y="166">F</text><text x="214" y="264">C</text><text x="190" y="72">N</text><text x="214" y="210">M</text></g></svg>';

  var D2C7 = '<svg viewBox="0 0 300 185" width="260" role="img" aria-label="Hình gồm các tam giác đều ghép lại: một tam giác nhỏ ở trên và một lục giác gồm 6 tam giác nhỏ ở dưới">' +
    '<g ' + G + ' stroke-linejoin="round"><polygon points="150,10 117,65 183,65"/><polygon points="117,65 183,65 216,120 183,175 117,175 84,120"/>' +
    '<path d="M150,120 L117,65 M150,120 L183,65 M150,120 L216,120 M150,120 L183,175 M150,120 L117,175 M150,120 L84,120"/></g></svg>';

  var D2C10 = '<div class="letters" aria-label="Các chữ cái H, K, M, N, X">H&nbsp;&nbsp;K&nbsp;&nbsp;M&nbsp;&nbsp;N&nbsp;&nbsp;X</div>';

  var D2B4 = '<svg viewBox="0 0 360 255" width="360" role="img" aria-label="Bãi cỏ hình thang vuông: đáy trên 75 m, cạnh bên 54 m, đáy dưới 82 m; bên trong có trại chăn nuôi hình chữ nhật 30 m x 12 m">' +
    '<g ' + G + '><polygon points="30,20 305,20 335,230 30,230"/><rect x="120" y="110" width="120" height="48" stroke="#d33"/>' +
    '<path d="M42 20 v12 h-12 M42 230 v-12 h-12" stroke-width="1.5"/></g>' +
    '<g ' + T + ' text-anchor="middle"><text x="167" y="14">75</text><text x="182" y="248">82</text><text x="180" y="104">30</text></g>' +
    '<g ' + T + ' text-anchor="end"><text x="24" y="130">54</text></g><g ' + T + '><text x="246" y="138">12</text></g></svg>';

  // ================= ĐỀ 1 =================
  var de1 = [
    TN(1, 'Tìm cách viết đúng trong các cách viết sau?',
      ['$3{,}2\\in ℕ$', '$0\\in ℕ^*$', '$0\\in ℕ$', '$0\\notin ℕ$'], 3,
      ['Số 0 là số tự nhiên nên $0\\in ℕ$ là cách viết đúng.', '$3{,}2$ không phải số tự nhiên, $0\\notin ℕ^*$ nên các đáp án A, B, D sai.']),
    TN(2, 'Số nào sau đây chia hết cho $2;3;5;9$?',
      ['39595', '39590', '39690', '39592'], 3,
      ['Chia hết cho 2 và 5 thì tận cùng là 0, loại A và D.', '$3+9+5+9+0=26$ không chia hết cho 9, loại 39590.', '$3+9+6+9+0=27$ chia hết cho 9 (và cho 3). Vậy số cần tìm là 39690.'],
      '[39595,39590,39690,39592].findIndex(n=>n%2==0&&n%3==0&&n%5==0&&n%9==0)+1'),
    TN(3, 'Kết quả của phép tính $3^{15}:9^3$ là:',
      ['$3^9$', '$3^{12}$', '$3^{18}$', '$3^{21}$'], 1,
      ['$9^3=(3^2)^3=3^6$.', '$3^{15}:3^6=3^{15-6}=3^9$.'],
      '[9,12,18,21].indexOf(15-6)+1'),
    TN(4, 'Số nguyên $x$ thỏa mãn $x-(-199)=-1$ là:',
      ['$x=198$', '$x=-200$', '$x=200$', '$x=-198$'], 2,
      ['$x-(-199)=x+199=-1$.', '$x=(-1)-199=-200$.'],
      '[198,-200,200,-198].findIndex(x=>x+199===-1)+1'),
    TN(5, 'Kết quả của phép tính nào dưới đây là số nguyên tố?',
      ['$5^3-5^2$', '$4^2-3^2$', '$6^2-3^2$', '$5^2-3^2$'], 2,
      ['$5^3-5^2=100$ là hợp số.', '$4^2-3^2=16-9=7$ là số nguyên tố.', '$6^2-3^2=27$ và $5^2-3^2=16$ đều là hợp số.'],
      '[5**3-5**2,4**2-3**2,6**2-3**2,5**2-3**2].findIndex(n=>n>1&&[...Array(n).keys()].slice(2).every(d=>n%d))+1'),
    TN(6, 'Khẳng định nào dưới đây là <b>không đúng</b>?',
      ['$6>5$', '$-6<-5$', '$6>-5$', '$-6>-5$'], 4,
      ['Với hai số nguyên âm, số có giá trị tuyệt đối lớn hơn thì nhỏ hơn.', 'Vì $6>5$ nên $-6<-5$. Do đó $-6>-5$ là khẳng định sai.'],
      '[6>5,-6<-5,6>-5,-6>-5].findIndex(b=>!b)+1'),
    TN(7, 'Hình vuông có cạnh là $10\\ cm$ thì chu vi của nó là:',
      ['$40\\ cm$', '$40\\ cm^2$', '$100\\ cm$', '$100\\ cm^2$'], 1,
      ['Chu vi hình vuông cạnh $a$ là $P=4a$.', '$P=4\\cdot10=40\\ (cm)$. (Chu vi có đơn vị độ dài, không phải $cm^2$.)'],
      '4*10===40?1:0'),
    TN(8, 'Một hiên nhà được thiết kế như hình vẽ bên. Hãy tính chi phí làm hiên nhà, biết chi phí làm $1\\ m^2$ là $120\\,000$ đồng.',
      ['7 440 000 đồng', '144 000 000 đồng', '36 000 000 đồng', '72 000 000 đồng'], 3,
      ['Diện tích hình thang: $\\dfrac{(14+36)\\cdot12}{2}=300\\ (m^2)$.', 'Chi phí: $300\\cdot120\\,000=36\\,000\\,000$ (đồng).'],
      '[7440000,144000000,36000000,72000000].indexOf((14+36)*12/2*120000)+1', D1C8),
    TN(9, 'Trong các hình sau, hình nào có diện tích bé nhất?',
      ['Hình 1', 'Hình 2', 'Hình 3', 'Hình 4'], 4,
      ['Hình 1: $4\\cdot4=16\\ (cm^2)$. Hình 2: $5\\cdot2=10\\ (cm^2)$.', 'Hình 3: $4\\cdot3=12\\ (cm^2)$. Hình 4 (hình thoi): $\\dfrac12\\cdot6\\cdot3=9\\ (cm^2)$.', 'Vì $9<10<12<16$ nên hình 4 có diện tích bé nhất.'],
      '[16,10,12,9].indexOf(Math.min(16,10,12,9))+1', D1C9),
    TN(10, 'Hình chữ nhật có bao nhiêu trục đối xứng?',
      ['1', '2', '3', '4'], 2,
      ['Hình chữ nhật (không phải hình vuông) có 2 trục đối xứng: hai đường thẳng đi qua trung điểm của các cặp cạnh đối.']),

    TL(1, '(1,5 điểm)', 'Thực hiện phép tính:', [
      S('a)', 'number', 6, 0.5, ['$125+25\\cdot4=125+100=225$.', '$450:225=2$.', '$12:2=6$.'], '12/(450/(125+25*4))', { q: '$12:[450:(125+25\\cdot4)]$' }),
      S('b)', 'number', 82, 0.5, ['$4\\cdot5^2=100$; $3^2=9$; $2015^0+1^{100}=1+1=2$.', '$100-9\\cdot2=100-18=82$.'], '4*5**2-3**2*(2015**0+1**100)', { q: '$4\\cdot5^2-3^2\\cdot(2015^0+1^{100})$' }),
      S('c)', 'number', 2469000, 0.5, ['Đặt thừa số chung: $12345\\cdot(98+101+1)$.', '$=12345\\cdot200=2\\,469\\,000$. (Nhập số liền, không dấu chấm.)'], '98*12345+12345*101+12345', { q: '$98\\cdot12345+12345\\cdot101+12345$' })
    ]),
    TL(2, '(1,0 điểm)', 'Tìm $x$, biết:', [
      S('a)', 'number', 12, 0.5, ['$33+x=71-26=45$.', '$x=45-33=12$.'], '71-26-33', { q: '$71-(33+x)=26$' }),
      S('b)', 'number', 8, 0.5, ['$27=3^3$ nên $27^{x+3}=3^{3(x+3)}$.', 'Hai lũy thừa cùng cơ số bằng nhau thì số mũ bằng nhau: $4x+1=3(x+3)=3x+9$.', '$x=8$.'],
        '(()=>{for(let x=0;x<100;x++)if(4*x+1===3*(x+3))return x})()', { q: '$3^{4x+1}=27^{x+3}$' })
    ]),
    TL(3, '(1,0 điểm)', 'Tìm số tự nhiên $x$, biết:', [
      S('a)', 'number', 120, 0.5, ['$x$ lớn nhất, $480\\vdots x$ và $600\\vdots x$ nên $x=\\text{ƯCLN}(480;600)$.', '$480=2^5\\cdot3\\cdot5$; $600=2^3\\cdot3\\cdot5^2$.', 'ƯCLN $=2^3\\cdot3\\cdot5=120$.'],
        '(()=>{let a=480,b=600;while(b){[a,b]=[b,a%b]}return a})()', { q: '$x$ lớn nhất và $480\\vdots x$; $600\\vdots x$' }),
      S('b)', 'set', '{0;140;280;420}', 0.5, ['$x\\in\\text{BC}(20;35)$. $20=2^2\\cdot5$; $35=5\\cdot7$ nên BCNN $=2^2\\cdot5\\cdot7=140$.', 'BC$(20;35)=\\{0;140;280;420;560;\\dots\\}$.', 'Vì $x<500$ nên $x\\in\\{0;140;280;420\\}$.'],
        '[...Array(500).keys()].filter(x=>x%20==0&&x%35==0).join(";")', { q: '$x\\vdots20$, $x\\vdots35$ và $x<500$ (nhập các giá trị, ví dụ: 1; 2; 3)' })
    ]),
    TL(4, '(2 điểm)', 'Để tính diện tích và chu vi mảnh đất có dạng như hình vẽ, người ta chia nó thành hình bình hành $ABCD$ và hình thang cân $BEFC$ có kích thước: $AD=40\\ m$; $EF=24\\ m$; $DC=44\\ m$; $DM=41\\ m$; $EN=42\\ m$; $CF=45\\ m$. Tính chu vi và diện tích mảnh đất này.', [
      S('Chu vi (m)', 'number', 242, 1, ['Hình bình hành $ABCD$: $AB=CD=44\\ m$, $BC=AD=40\\ m$. Hình thang cân $BEFC$: $BE=CF=45\\ m$.', 'Chu vi mảnh đất $=AB+BE+EF+FC+CD+DA$.', '$=44+45+24+45+44+40=242\\ (m)$.'], '44+45+24+45+44+40', { q: 'Chu vi mảnh đất (đơn vị m)' }),
      S('Diện tích (m²)', 'number', 2984, 1, ['Diện tích hình bình hành $ABCD$: $DM\\cdot BC=41\\cdot40=1640\\ (m^2)$.', 'Diện tích hình thang cân $BEFC$: $\\dfrac{(EF+BC)\\cdot EN}{2}=\\dfrac{(24+40)\\cdot42}{2}=1344\\ (m^2)$.', 'Diện tích mảnh đất: $1640+1344=2984\\ (m^2)$.'], '41*40+(24+40)*42/2', { q: 'Diện tích mảnh đất (đơn vị m²)' })
    ], D1B4),
    TL(5, '(0,5 điểm)', 'Cho $A=1+3+3^2+3^3+\\dots+3^{11}$. Chứng minh rằng $A\\vdots13$.', [
      S('', 'self', 'self', 0.5, ['Nhóm 3 số hạng liên tiếp: $A=(1+3+3^2)+(3^3+3^4+3^5)+\\dots+(3^9+3^{10}+3^{11})$.', 'Mỗi nhóm có dạng $3^k(1+3+3^2)=3^k\\cdot13$.', '$A=13+3^3\\cdot13+\\dots+3^9\\cdot13=13\\cdot(1+3^3+\\dots+3^9)$.', 'Vậy $A\\vdots13$.'],
        '(()=>{let s=0;for(let i=0;i<=11;i++)s+=3**i;return s%13===0})()')
    ])
  ];

  // ================= ĐỀ 2 =================
  var de2 = [
    TN(1, 'Tập hợp số tự nhiên khác 0 được kí hiệu là:',
      ['$ℕ^*=\\{0;1;3;5;\\dots\\}$', '$ℕ^*=\\{1;2;3;4;\\dots\\}$', '$ℕ^*=\\{0;1;2;3;\\dots\\}$', '$ℕ^*=\\{0;1;5\\}$'], 2,
      ['$ℕ^*$ là tập các số tự nhiên khác 0: $ℕ^*=\\{1;2;3;4;\\dots\\}$.']),
    TN(2, 'Kết quả của phép tính $8^2\\cdot2^3$ là:',
      ['$2^5$', '$2^9$', '$2^{18}$', '$2^{12}$'], 2,
      ['$8^2=(2^3)^2=2^6$.', '$2^6\\cdot2^3=2^{6+3}=2^9$.'],
      '[2**5,2**9,2**18,2**12].indexOf(8**2*2**3)+1'),
    TN(3, 'Trong các số sau đây, số nào chia hết cho $3$ nhưng không chia hết cho $9$?',
      ['900', '180', '93', '729'], 3,
      ['900: $9+0+0=9$ chia hết cho 9. 180: $1+8+0=9$ chia hết cho 9. 729: $7+2+9=18$ chia hết cho 9.', '93: $9+3=12$ chia hết cho 3 nhưng không chia hết cho 9. Chọn 93.'],
      '[900,180,93,729].findIndex(n=>n%3==0&&n%9!=0)+1'),
    TN(4, 'Có bao nhiêu ước chung của $120$ và $400$?',
      ['10', '4', '5', '8'], 4,
      ['$120=2^3\\cdot3\\cdot5$; $400=2^4\\cdot5^2$.', 'ƯCLN$(120;400)=2^3\\cdot5=40$.', 'ƯC$(120;400)=$ Ư$(40)=\\{1;2;4;5;8;10;20;40\\}$ nên có 8 ước chung.'],
      '["10","4","5","8"].indexOf(String([...Array(400)].map((_,i)=>i+1).filter(d=>120%d==0&&400%d==0).length))+1'),
    TN(5, 'Cho bốn số nguyên $a,b,c$ và $d$. Khẳng định nào dưới đây là đúng?',
      ['$(a+b)-(c-d)=a+b+c-d$', '$(a+b)-(c-d)=a+b-c+d$', '$(a+b)-(c-d)=a+b-c-d$', '$(a+b)-(c-d)=a+b+c+d$'], 2,
      ['Bỏ ngoặc có dấu "$-$" đằng trước thì đổi dấu mọi số hạng trong ngoặc.', '$(a+b)-(c-d)=a+b-c+d$.']),
    TN(6, 'Một tòa nhà có 12 tầng và 3 tầng hầm (tầng trệt đánh số là tầng 0). Một thang máy đang ở tầng số $3$, nó đi lên $7$ tầng rồi đi xuống $12$ tầng. Hỏi cuối cùng thang máy dừng ở tầng nào?',
      ['Tầng hầm 2', 'Tầng 2', 'Tầng trệt', 'Tầng 10'], 1,
      ['Tầng cuối: $3+7+(-12)=-2$.', 'Số âm là tầng hầm nên thang máy dừng ở tầng hầm 2.'],
      '(3+7-12)===-2?1:0'),
    TN(7, 'Hình vẽ bên có bao nhiêu tam giác đều?',
      ['6', '7', '8', '9'], 3,
      ['Có 7 tam giác đều cạnh 1 (nhỏ nhất).', 'Có 1 tam giác đều cạnh 2 (ghép từ 4 tam giác nhỏ ở phía trên).', 'Tổng cộng $7+1=8$ tam giác đều.'], null, D2C7),
    TN(8, 'Hình tròn có bao nhiêu tâm đối xứng?',
      ['0', '1', '2', 'Vô số'], 2,
      ['Hình tròn có duy nhất một tâm đối xứng, chính là tâm của hình tròn.']),
    TN(9, 'Một chiếc khăn trải bàn có thêu một hình thoi ở giữa. Tính diện tích hình thoi biết hai đường chéo của nó bằng $6\\ dm$ và $3\\ dm$.',
      ['$18\\ dm^2$', '$9\\ dm^2$', '$12\\ dm^2$', '$24\\ dm^2$'], 2,
      ['Diện tích hình thoi $=\\dfrac12\\cdot m\\cdot n$ ($m,n$ là hai đường chéo).', '$S=\\dfrac{6\\cdot3}{2}=9\\ (dm^2)$.'],
      '[18,9,12,24].indexOf(6*3/2)+1'),
    TN(10, 'Trong các hình dưới đây, hình nào có tâm đối xứng?',
      ['H, M, N', 'H, N, X', 'H, K, X', 'H, K'], 2,
      ['Hình có tâm đối xứng là hình khi quay nửa vòng quanh một điểm thì chồng khít với chính nó.', 'Các chữ H, N, X có tâm đối xứng; K và M thì không.'], null, D2C10),

    TL(1, '(1,0 điểm)', 'Thực hiện phép tính:', [
      S('a)', 'number', 2350, 0.5, ['$25\\cdot(69+31)-150=25\\cdot100-150$.', '$=2500-150=2350$.'], '25*69+31*25-150', { q: '$25\\cdot69+31\\cdot25-150$' }),
      S('b)', 'number', 4, 0.5, ['$(27-19)^2=8^2=64$ và $2021^0=1$.', '$198:(130-64)+1=198:66+1=3+1=4$.'], '198/(130-(27-19)**2)+2021**0', { q: '$198:[130-(27-19)^2]+2021^0$' })
    ]),
    TL(2, '(1,0 điểm)', 'Tìm $x$, biết:', [
      S('a)', 'number', 28, 0.5, ['$x-8=140:7=20$.', '$x=20+8=28$.'], '140/7+8', { q: '$140:(x-8)=7$' }),
      S('b)', 'number', 2, 0.5, ['$4^{x}\\cdot4^3+4^x=4^x\\cdot(4^3+1)=4^x\\cdot65=1040$.', '$4^x=1040:65=16=4^2$ nên $x=2$.'],
        '(()=>{for(let x=0;x<10;x++)if(4**(x+3)+4**x===1040)return x})()', { q: '$4^{x+3}+4^x=1040$' })
    ]),
    TL(3, '(1,5 điểm)', 'Số học sinh tham quan của một trường khoảng từ 1200 đến 1500 em. Nếu thuê xe 30 chỗ thì thừa 21 chỗ, nếu thuê xe 35 chỗ thì thừa 26 chỗ, nếu thuê xe 45 chỗ thì thiếu 9 ghế. Hỏi có tất cả bao nhiêu học sinh đi tham quan?', [
      S('', 'number', 1269, 1.5, ['Gọi số học sinh là $x$ ($1200\\le x\\le1500$). Ta có $(x+21)\\vdots30$, $(x+26)\\vdots35$, $(x-9)\\vdots45$.', 'Vì $x+21-30=x-9$ và $x+26-35=x-9$ nên $(x-9)\\vdots30$, $(x-9)\\vdots35$, $(x-9)\\vdots45$.', 'BCNN$(30;35;45)=2\\cdot3^2\\cdot5\\cdot7=630$ nên $x-9\\in\\{0;630;1260;1890;\\dots\\}$, tức $x\\in\\{9;639;1269;1899;\\dots\\}$.', 'Vì $1200\\le x\\le1500$ nên $x=1269$. Vậy có 1269 học sinh.'],
        '(()=>{for(let x=1200;x<=1500;x++)if((x+21)%30==0&&(x+26)%35==0&&(x-9)%45==0)return x})()', { q: 'Số học sinh đi tham quan' })
    ]),
    TL(4, '(2 điểm)', 'Một trại chăn nuôi có bãi cỏ bao quanh dạng hình thang vuông với kích thước như hình vẽ (đơn vị m).', [
      S('a)', 'number', 3879, 1, ['Diện tích trại chăn nuôi: $30\\cdot12=360\\ (m^2)$.', 'Diện tích hình thang vuông: $\\dfrac{(75+82)\\cdot54}{2}=4239\\ (m^2)$.', 'Diện tích bãi cỏ: $4239-360=3879\\ (m^2)$.'], '(75+82)*54/2-30*12', { q: 'Tính diện tích của bãi cỏ (đơn vị m²)' }),
      S('b)', 'number', 33, 1, ['$3879:120=32$ dư $39$.', 'Còn dư 39 m² nên cần thêm 1 túi: $32+1=33$ túi hạt giống.'], 'Math.ceil(3879/120)', { q: 'Cần bao nhiêu túi hạt giống, biết một túi gieo vừa đủ trên $120\\ m^2$ đất?' })
    ], D2B4),
    TL(5, '(0,5 điểm)', 'Tìm số tự nhiên $x,y,z$ biết $x\\le y\\le z$ và $2^x+3^y+5^z=156$.', [
      S('', 'text', '2;3;3', 0.5, ['$5^z<156<625=5^4$ nên $z\\le3$.', 'Nếu $z=2$: $2^x+3^y=131$, mà $x\\le y\\le2$ nên $2^x+3^y\\le2^2+3^2=13$: loại.', 'Vậy $z=3$: $2^x+3^y=156-125=31$. Vì $3^y<31<81$ nên $y\\le3$.', '$y=0,1,2$ cho $2^x=30;28;22$: đều không là lũy thừa của 2. $y=3$: $2^x=31-27=4=2^2$ nên $x=2$.', 'Vậy $x=2;\\ y=3;\\ z=3$.'],
        '(()=>{for(let x=0;x<8;x++)for(let y=x;y<8;y++)for(let z=y;z<8;z++)if(2**x+3**y+5**z===156)return x+";"+y+";"+z})()', { q: 'Nhập theo thứ tự $x;y;z$, ví dụ: 1;2;3', hint: 'x;y;z' })
    ])
  ];

  var D3C8 = '<svg viewBox="0 0 480 130" width="480" role="img" aria-label="Bốn hình: A tam giác đều, B cánh quạt, C trái tim, D cánh diều">' +
    '<g ' + G + ' stroke-linejoin="round"><polygon points="60,15 15,90 105,90"/>' +
    '<path d="M190,65 L168,28 M190,65 L212,28 M190,65 L168,102 M190,65 L212,102" stroke-width="9" stroke-linecap="round"/><circle cx="190" cy="65" r="6"/>' +
    '<path d="M320,95 C270,60 285,25 320,48 C355,25 370,60 320,95 Z"/>' +
    '<polygon points="430,12 465,50 430,100 395,50"/></g>' +
    '<g ' + T + ' text-anchor="middle"><text x="60" y="122">A. Tam giác đều</text><text x="190" y="122">B. Cánh quạt</text><text x="320" y="122">C. Trái tim</text><text x="430" y="122">D. Cánh diều</text></g></svg>';

  var D3B4 = '<svg viewBox="0 0 300 150" width="300" role="img" aria-label="Hình chữ nhật dài 6 m, rộng 4 m; bốn đỉnh của hình thoi nằm ở trung điểm các cạnh">' +
    '<g ' + G + ' stroke-linejoin="round"><rect x="20" y="25" width="240" height="100"/><polygon points="140,25 260,75 140,125 20,75" stroke="#2a9d3f"/></g>' +
    '<g ' + T + ' text-anchor="middle"><text x="140" y="18">6 m</text></g><g ' + T + '><text x="266" y="80">4 m</text></g></svg>';

  // ================= ĐỀ 3 =================
  var de3 = [
    TN(1, 'Phần tử nào <b>không</b> thuộc tập hợp $A=\\{x\\in ℕ\\mid 10\\le x<20\\}$?',
      ['20', '10', '19', '15'], 1,
      ['$A=\\{10;11;12;\\dots;19\\}$.', 'Số 20 không nhỏ hơn 20 nên $20\\notin A$.'],
      '[20,10,19,15].findIndex(n=>!(n>=10&&n<20))+1'),
    TN(2, 'Bội chung nhỏ nhất của $12;15;18$ là:',
      ['360', '180', '450', '90'], 2,
      ['$12=2^2\\cdot3$; $15=3\\cdot5$; $18=2\\cdot3^2$.', 'BCNN $=2^2\\cdot3^2\\cdot5=180$.'],
      '[360,180,450,90].indexOf((()=>{let n=1;while(n%12||n%15||n%18)n++;return n})())+1'),
    TN(3, 'Lũy thừa với số mũ là $5$, cơ số là $12$ được viết là:',
      ['$12^5$', '$5^{12}$', '$51^2$', '$21^5$'], 1,
      ['Lũy thừa cơ số $a$, số mũ $n$ viết là $a^n$.', 'Cơ số 12, số mũ 5 nên viết $12^5$.']),
    TN(4, 'Số nào chia hết cho $5$ nhưng không chia hết cho $9$?',
      ['180', '225', '405', '305'], 4,
      ['180, 225, 405 có tổng các chữ số là 9, đều chia hết cho 9.', '$305$ tận cùng là 5 nên chia hết cho 5, và $3+0+5=8$ không chia hết cho 9.'],
      '[180,225,405,305].findIndex(n=>n%5==0&&n%9!=0)+1'),
    TN(5, 'Chiếc diều của bạn Minh bay cao $15\\ m$ (so với mặt đất). Sau một lúc, độ cao của chiếc diều tăng $2\\ m$, rồi sau đó lại giảm $3\\ m$. Hỏi chiếc diều ở độ cao bao nhiêu (so với mặt đất) sau hai lần thay đổi?',
      ['$13\\ m$', '$14\\ m$', '$16\\ m$', '$21\\ m$'], 2,
      ['Độ cao: $15+2+(-3)=14\\ (m)$.'],
      '[13,14,16,21].indexOf(15+2-3)+1'),
    TN(6, 'Tập hợp nào chỉ gồm các số nguyên tố?',
      ['$\\{1;2;5;7\\}$', '$\\{3;10;7;13\\}$', '$\\{3;5;7;11\\}$', '$\\{13;15;17;19\\}$'], 3,
      ['A có số 1 không phải số nguyên tố. B có 10 là hợp số. D có 15 là hợp số.', '$\\{3;5;7;11\\}$ gồm toàn số nguyên tố.'],
      '[[1,2,5,7],[3,10,7,13],[3,5,7,11],[13,15,17,19]].findIndex(a=>a.every(n=>n>1&&[...Array(n).keys()].slice(2).every(d=>n%d)))+1'),
    TN(7, 'Trong các số nguyên sau: $(-2022);(-2000);(-2021);(-1999)$. Số lớn nhất là:',
      ['$-1999$', '$-2022$', '$-2000$', '$-2021$'], 1,
      ['Với số nguyên âm, giá trị tuyệt đối càng nhỏ thì số càng lớn.', '$1999<2000<2021<2022$ nên $-1999>-2000>-2021>-2022$.'],
      '[-1999,-2022,-2000,-2021].indexOf(Math.max(-2022,-2000,-2021,-1999))+1'),
    TN(8, 'Trong các hình dưới đây, hình nào có tâm đối xứng?',
      ['Tam giác đều', 'Cánh quạt', 'Trái tim', 'Cánh diều'], 2,
      ['Chỉ có hình cánh quạt khi quay nửa vòng quanh tâm thì chồng khít với chính nó.'], null, D3C8),
    TN(9, 'Một khu vườn hình thoi có độ dài hai đường chéo lần lượt là $8\\ m$ và $6\\ m$. Khi đó, diện tích khu vườn là:',
      ['$24\\ m^2$', '$12\\ m^2$', '$48\\ m^2$', '$36\\ m^2$'], 1,
      ['$S=\\dfrac12\\cdot8\\cdot6=24\\ (m^2)$.'],
      '[24,12,48,36].indexOf(8*6/2)+1'),
    TN(10, 'Một thửa ruộng hình bình hành có cạnh $30\\ m$, chiều cao tương ứng $12\\ m$. Người ta trồng lúa trên mảnh ruộng, năng suất lúa là $0{,}8\\ kg/m^2$. Tính sản lượng lúa thu hoạch được của thửa ruộng đó.',
      ['$228\\ kg$', '$288\\ kg$', '$360\\ kg$', '$144\\ kg$'], 2,
      ['Diện tích: $30\\cdot12=360\\ (m^2)$.', 'Sản lượng: $360\\cdot0{,}8=288\\ (kg)$.'],
      '[228,288,360,144].indexOf(Math.round(30*12*0.8))+1'),

    TL(1, '(1,0 điểm)', 'Thực hiện phép tính:', [
      S('a)', 'number', 7, 0.5, ['$(-14)+(-2)=-16$.', '$12-(-16)=28$.', '$35-28=7$.'], '35-(12-((-14)+(-2)))', { q: '$35-\\{12-[(-14)+(-2)]\\}$' }),
      S('b)', 'number', 1979, 0.5, ['$4^3-56=8$; $10\\cdot8:2^3=10$; $10+2^3=18$; $2023^0=1$.', '$1997-18\\cdot1=1979$.'], '1997-(10*(4**3-56)/2**3+2**3)*2023**0', { q: '$1997-[10\\cdot(4^3-56):2^3+2^3]\\cdot2023^0$' })
    ]),
    TL(2, '(1,0 điểm)', 'Tìm $x$, biết:', [
      S('a)', 'number', 25, 0.5, ['$118-x=217-124=93$.', '$x=118-93=25$.'], '118-(217-124)', { q: '$124+(118-x)=217$' }),
      S('b)', 'number', 0, 0.5, ['$3^{x+2}+3^x=3^x\\cdot(3^2+1)=3^x\\cdot10=10$.', '$3^x=1=3^0$ nên $x=0$.'],
        '(()=>{for(let x=0;x<20;x++)if(3**(x+2)+3**x===10)return x})()', { q: '$3^{x+2}+3^x=10$' })
    ]),
    TL(3, '(1,5 điểm)', 'Trong cuộc thi HSG cấp tỉnh có ba môn Toán, Văn, Anh; số học sinh tham gia như sau: Văn có 96 học sinh, Toán có 120 học sinh và Anh có 72 học sinh. Trong buổi tổng kết các bạn được phân công đứng thành hàng dọc sao cho mỗi hàng có số bạn thi mỗi môn bằng nhau. Hỏi có thể phân học sinh đứng thành ít nhất bao nhiêu hàng?', [
      S('', 'number', 12, 1.5, ['Gọi $x$ là số học sinh mỗi môn trong một hàng: $96\\vdots x$; $120\\vdots x$; $72\\vdots x$. Số hàng ít nhất khi $x$ lớn nhất nên $x=\\text{ƯCLN}(96;120;72)$.', '$96=2^5\\cdot3$; $120=2^3\\cdot3\\cdot5$; $72=2^3\\cdot3^2$ nên ƯCLN $=2^3\\cdot3=24$.', 'Số hàng ít nhất: $96:24+120:24+72:24=4+5+3=12$ (hàng).'],
        '(()=>{const g=(a,b)=>b?g(b,a%b):a;const x=g(g(96,120),72);return (96+120+72)/x})()', { q: 'Số hàng ít nhất' })
    ]),
    TL(4, '(2 điểm)', 'Trong mảnh vườn hình chữ nhật có chiều dài $6\\ m$, chiều rộng $4\\ m$, người ta trồng hoa hồng trong mảnh đất hình thoi như hình bên (mỗi đỉnh của hình thoi nằm chính giữa các cạnh của hình chữ nhật). Nếu mỗi mét vuông trồng được $3$ cây hoa thì cần bao nhiêu cây để trồng mảnh đất hình thoi đó?', [
      S('', 'number', 36, 2, ['Hình thoi có hai đường chéo bằng hai kích thước của hình chữ nhật: $6\\ m$ và $4\\ m$.', 'Diện tích hình thoi: $\\dfrac12\\cdot6\\cdot4=12\\ (m^2)$.', 'Số cây hoa: $12\\cdot3=36$ (cây).'], '6*4/2*3', { q: 'Số cây hoa cần trồng' })
    ], D3B4),
    TL(5, '(0,5 điểm)', 'Cho $B=3+3^2+3^3+\\dots+3^{2014}+3^{2015}$. Chứng minh rằng $2B+3$ là một lũy thừa của $3$.', [
      S('', 'self', 'self', 0.5, ['Nhân hai vế với 3: $3B=3^2+3^3+\\dots+3^{2015}+3^{2016}$.', 'Lấy $3B-B$: $2B=3^{2016}-3$.', 'Suy ra $2B+3=3^{2016}$, là một lũy thừa của 3.'],
        '(()=>{let s=0n;for(let i=1n;i<=2015n;i++)s+=3n**i;return 2n*s+3n===3n**2016n})()')
    ])
  ];

  var D4C8 = '<svg viewBox="0 0 300 235" width="280" role="img" aria-label="Tam giác đều cạnh 3 đơn vị được chia lưới thành 9 tam giác đều nhỏ cạnh 1">' +
    '<g ' + G + ' stroke-linejoin="round"><polygon points="150,12 30,220 270,220"/>' +
    '<path d="M70,150.7 L230,150.7 M110,81.4 L190,81.4 M110,220 L70,150.7 M190,220 L110,81.4 M190,220 L230,150.7 M110,220 L190,81.4" stroke-width="1.5"/></g></svg>';

  var D4C9 = '<svg viewBox="0 0 520 150" width="520" role="img" aria-label="Bốn hình: a) lá cờ đỏ sao vàng; b) chữ P; c) lá cỏ ba lá; d) biển cấm">' +
    '<rect x="15" y="25" width="110" height="75" fill="#d62828"/><polygon points="70,40 76,59 96,59 80,70 86,89 70,77 54,89 60,70 44,59 64,59" fill="#ffd60a"/>' +
    '<text x="215" y="102" font-size="90" font-weight="bold" font-family="serif" text-anchor="middle" fill="#7b1e1e">P</text>' +
    '<g fill="#3bb143"><circle cx="330" cy="45" r="22"/><circle cx="308" cy="72" r="22"/><circle cx="352" cy="72" r="22"/><polygon points="326,70 334,70 338,110 322,110"/></g>' +
    '<circle cx="450" cy="62" r="40" fill="none" stroke="#d62828" stroke-width="9"/><line x1="422" y1="34" x2="478" y2="90" stroke="#d62828" stroke-width="9"/>' +
    '<g ' + T + ' text-anchor="middle"><text x="70" y="130">a)</text><text x="215" y="130">b)</text><text x="330" y="130">c)</text><text x="450" y="130">d)</text></g></svg>';

  var D4B4 = '<svg viewBox="0 0 300 150" width="300" role="img" aria-label="Bãi cỏ hình chữ nhật dài 16 m, rộng 8 m; ở giữa là hồ nước hình thoi diện tích 6 m²">' +
    '<g ' + G + ' stroke-linejoin="round"><rect x="30" y="25" width="240" height="110" fill="#8fe388" stroke="currentColor"/><polygon points="150,60 195,85 150,110 105,85" fill="#4a7bc8"/></g>' +
    '<g ' + T + ' text-anchor="middle"><text x="150" y="18">16 m</text><text x="150" y="90" fill="#fff">6 m²</text></g><g ' + T + '><text x="276" y="84">8 m</text></g></svg>';

  // ================= ĐỀ 4 =================
  var de4 = [
    TN(1, 'Biến đổi nào sau đây là <b>sai</b>?',
      ['$a-b-c=a-(b+c)$', '$a(b+c)=ac+ab$', '$a-(b-c)=a-b-c$', '$a-(-b)=a+b$'], 3,
      ['Bỏ ngoặc có dấu "$-$" đằng trước thì đổi dấu mọi số hạng trong ngoặc.', 'Đúng ra $a-(b-c)=a-b+c$, nên đáp án C sai.'],
      '(()=>{const a=7,b=3,c=2;return [a-b-c===a-(b+c),a*(b+c)===a*c+a*b,a-(b-c)===a-b-c,a-(-b)===a+b].findIndex(t=>!t)+1})()'),
    TN(2, 'Tập hợp $M=\\{x\\mid12\\le x\\le15;\\ x\\in ℕ\\}$ còn được viết là:',
      ['$M=\\{12;13;14\\}$', '$M=\\{12;14;15\\}$', '$M=\\{12;13;14;15\\}$', '$M=\\{13;14\\}$'], 3,
      ['$12\\le x\\le15$ nên $x$ nhận các giá trị $12;13;14;15$.']),
    TN(3, 'Kết quả sắp xếp các số $-4;-98;5;-100;12;0$ theo thứ tự giảm dần là:',
      ['$-100;-98;-4;0;5;12$', '$12;5;-4;-98;-100$', '$12;5;0;-4;-98;-100$', '$-100;-98;-4;5;12$'], 3,
      ['Số nguyên dương lớn hơn 0 và lớn hơn số nguyên âm: $12>5>0$.', 'Với số âm, giá trị tuyệt đối càng nhỏ thì số càng lớn: $-4>-98>-100$.', 'Thứ tự giảm dần: $12;5;0;-4;-98;-100$.'],
      '[[-100,-98,-4,0,5,12],[12,5,-4,-98,-100],[12,5,0,-4,-98,-100],[-100,-98,-4,5,12]].findIndex(a=>a.join()===[-4,-98,5,-100,12,0].sort((x,y)=>y-x).join())+1'),
    TN(4, 'Có bao nhiêu bội chung lớn hơn $500$ và nhỏ hơn $1000$ của $4;12;22$?',
      ['5', '2', '3', '4'], 4,
      ['$4=2^2$; $12=2^2\\cdot3$; $22=2\\cdot11$ nên BCNN $=2^2\\cdot3\\cdot11=132$.', 'BC $=\\{0;132;264;396;528;660;792;924;1056;\\dots\\}$.', 'Các bội chung trong khoảng $(500;1000)$: $528;660;792;924$, có 4 số.'],
      '["5","2","3","4"].indexOf(String([...Array(1000).keys()].filter(n=>n>500&&n%4==0&&n%12==0&&n%22==0).length))+1'),
    TN(5, 'Tìm $x$, biết: $4x+6\\cdot(-125)=2\\cdot(-125)$.',
      ['$x=50$', '$x=75$', '$x=100$', '$x=125$'], 4,
      ['$4x=2\\cdot(-125)-6\\cdot(-125)=(2-6)\\cdot(-125)=(-4)\\cdot(-125)$.', '$4x=4\\cdot125$ nên $x=125$.'],
      '[50,75,100,125].findIndex(x=>4*x+6*(-125)===2*(-125))+1'),
    TN(6, 'Có bao nhiêu giá trị của chữ số $x$ để số $\\overline{53x7}$ chia hết cho $3$?',
      ['5', '4', '3', '6'], 2,
      ['$\\overline{53x7}\\vdots3$ khi $(5+3+x+7)=(15+x)\\vdots3$, tức $x\\vdots3$.', '$x\\in\\{0;3;6;9\\}$ nên có 4 giá trị.'],
      '["5","4","3","6"].indexOf(String([...Array(10).keys()].filter(x=>(5+3+x+7)%3==0).length))+1'),
    TN(7, 'Công ty Đại Lộc có lợi nhuận ở mỗi tháng trong quý I là $-60$ triệu đồng. Trong quý II, lợi nhuận của công ty là $40$ triệu đồng. Sau 6 tháng đầu năm, lợi nhuận của công ty Đại Lộc là bao nhiêu?',
      ['$-60$ triệu', '$-40$ triệu', '$-20$ triệu', '$100$ triệu'], 3,
      ['Theo lời giải của đề: lợi nhuận sau 6 tháng $=(-60)+40$.', '$(-60)+40=-(60-40)=-20$ (triệu).'],
      '[-60,-40,-20,100].indexOf(-60+40)+1'),
    TN(8, 'Trong hình vẽ sau có bao nhiêu tam giác đều?',
      ['9', '12', '13', '15'], 3,
      ['Tam giác đều cạnh 1: 9 tam giác.', 'Tam giác đều cạnh 2: 3 tam giác.', 'Tam giác đều cạnh 3: 1 tam giác.', 'Tổng cộng $9+3+1=13$ tam giác đều.'],
      '[9,12,13,15].indexOf(9+3+1)+1', D4C8),
    TN(9, 'Trong các hình dưới đây, hình nào có trục đối xứng?',
      ['a), c), d)', 'a), c)', 'c), d)', 'a), b), d)'], 1,
      ['Hình a (lá cờ), hình c (cỏ ba lá) và hình d (biển cấm) đều có trục đối xứng.', 'Chữ P ở hình b không có trục đối xứng.'], null, D4C9),
    TN(10, 'Một mảnh vườn hình chữ nhật có diện tích là $3600\\ m^2$, chiều rộng $40\\ m$. Chu vi của mảnh vườn là:',
      ['$130\\ m$', '$150\\ m$', '$260\\ m$', '$250\\ m$'], 3,
      ['Chiều dài: $3600:40=90\\ (m)$.', 'Chu vi: $2\\cdot(90+40)=260\\ (m)$.'],
      '[130,150,260,250].indexOf(2*(3600/40+40))+1'),

    TL(1, '(1,0 điểm)', 'Thực hiện phép tính:', [
      S('a)', 'number', 1800, 0.5, ['$3\\cdot9\\cdot30=18\\cdot45$ (vì $3\\cdot9\\cdot30=810=18\\cdot45$).', '$18\\cdot23+18\\cdot32+18\\cdot45=18\\cdot(23+32+45)=18\\cdot100=1800$.'], '9*2*23+18*32+3*9*30', { q: '$9\\cdot2\\cdot23+18\\cdot32+3\\cdot9\\cdot30$' }),
      S('b)', 'number', 3, 0.5, ['$3^8:3^5=3^3=27$; $2023^0=1$; $(100-95)^2=5^2=25$.', '$27+1-25=3$.'], '3**8/3**5+2023**0-(100-95)**2', { q: '$3^8:3^5+2023^0-(100-95)^2$' })
    ]),
    TL(2, '(1,0 điểm)', 'Tìm $x$, biết:', [
      S('a)', 'number', 16, 0.5, ['$x-9=77:11=7$.', '$x=7+9=16$.'], '77/11+9', { q: '$11\\cdot(x-9)=77$' }),
      S('b)', 'number', 3, 0.5, ['$2^x+2^x\\cdot2^4=2^x\\cdot(1+16)=2^x\\cdot17=136$.', '$2^x=136:17=8=2^3$ nên $x=3$.'],
        '(()=>{for(let x=0;x<20;x++)if(2**x+2**(x+4)===136)return x})()', { q: '$2^x+2^{x+4}=136$' })
    ]),
    TL(3, '(1,5 điểm)', 'Một trường THCS xếp hàng 20, 25, 30 đều dư 15 học sinh, nhưng xếp hàng 41 thì vừa đủ. Tính số học sinh của trường đó, biết rằng số học sinh của trường đó chưa đến 1000.', [
      S('', 'number', 615, 1.5, ['Gọi số học sinh là $x$ ($x<1000$). Khi đó $(x-15)\\vdots20;25;30$ và $x\\vdots41$.', 'BCNN$(20;25;30)=2^2\\cdot5^2\\cdot3=300$ nên $x-15\\in\\{0;300;600;900;\\dots\\}$, suy ra $x\\in\\{15;315;615;915;\\dots\\}$.', 'Vì $x\\vdots41$ nên $x=615$ ($615=41\\cdot15$).'],
        '(()=>{for(let x=1;x<1000;x++)if((x-15)%20==0&&(x-15)%25==0&&(x-15)%30==0&&x%41==0)return x})()', { q: 'Số học sinh của trường' })
    ]),
    TL(4, '(2 điểm)', 'Một công viên thiết kế hồ nước hình thoi có diện tích $6\\ m^2$. Để an toàn cho mọi người đến tham quan hồ nước, công ty đã trồng bãi cỏ xung quanh hồ nước, được bao quanh là hình chữ nhật với kích thước như hình vẽ.', [
      S('a)', 'number', 122, 1, ['Diện tích hình chữ nhật: $16\\cdot8=128\\ (m^2)$.', 'Diện tích bãi cỏ: $128-6=122\\ (m^2)$.'], '16*8-6', { q: 'Tính diện tích của bãi cỏ (đơn vị m²)' }),
      S('b)', 'number', 30500000, 1, ['Biết giá phủ kín $1\\ m^2$ là $250\\,000$ đồng.', 'Số tiền: $122\\cdot250\\,000=30\\,500\\,000$ (đồng). (Nhập số liền, không dấu chấm.)'], '122*250000', { q: 'Tính số tiền để phủ kín bãi cỏ, biết giá phủ kín $1\\ m^2$ là $250\\,000$ đồng (đơn vị đồng)' })
    ], D4B4),
    TL(5, '(0,5 điểm)', 'Tìm các số nguyên $x;y$ sao cho: $(x-2)\\cdot(y+1)=7$.', [
      S('', 'text', '(-5;-2);(1;-8);(3;6);(9;0)', 0.5, ['$7=1\\cdot7=7\\cdot1=(-1)\\cdot(-7)=(-7)\\cdot(-1)$.', '$x-2\\in\\{-7;-1;1;7\\}$ thì $y+1\\in\\{-1;-7;7;1\\}$.', 'Các cặp $(x;y)$: $(-5;-2);(1;-8);(3;6);(9;0)$.'],
        '(()=>{const r=[];for(let x=-20;x<=20;x++)for(let y=-20;y<=20;y++)if((x-2)*(y+1)===7)r.push("("+x+";"+y+")");return r.join(";")})()', { q: 'Nhập tất cả các cặp $(x;y)$ theo thứ tự $x$ tăng dần, ví dụ: (1;2);(3;4)', hint: '(x;y);(x;y);...' })
    ])
  ];


  var D5C7 = '<svg viewBox="0 0 200 200" width="200" role="img" aria-label="Lưới 4 x 4 ô vuông, mỗi ô cạnh 1">' +
    '<g ' + G + ' stroke-width="1.5"><rect x="10" y="10" width="180" height="180"/>' +
    '<path d="M55 10 v180 M100 10 v180 M145 10 v180 M10 55 h180 M10 100 h180 M10 145 h180"/></g></svg>';

  var D5C9 = '<div class="letters" aria-label="Các chữ cái A, B, G, H, E, F">A&nbsp;&nbsp;B&nbsp;&nbsp;G&nbsp;&nbsp;H&nbsp;&nbsp;E&nbsp;&nbsp;F</div>';

  var D5C10 = '<svg viewBox="0 0 300 180" width="300" role="img" aria-label="Khu vườn hình chữ nhật 30 m x 25 m, ở giữa có bồn hoa hình thoi hai đường chéo 3 m và 4 m">' +
    '<g ' + G + '><rect x="10" y="10" width="280" height="160"/><polygon points="150,70 180,90 150,110 120,90"/></g></svg>';

  var D5B4 = '<svg viewBox="0 0 300 220" width="300" role="img" aria-label="Sân gồm một hình vuông lớn bên phải và hai hình vuông nhỏ bằng nhau xếp chồng bên trái">' +
    '<g ' + G + '><rect x="10" y="10" width="280" height="200"/><line x1="110" y1="10" x2="110" y2="210"/><line x1="10" y1="110" x2="110" y2="110"/></g></svg>';

  // ================= ĐỀ 5 =================
  var de5 = [
    TN(1, 'Trong các khẳng định sau, khẳng định nào đúng?',
      ['$0\\in ℕ^*$', '$0{,}5\\in ℕ$', '$15\\in ℕ$', '$\\dfrac32\\in ℕ$'], 3,
      ['$ℕ=\\{0;1;2;3;4;\\dots\\}$ nên $15\\in ℕ$.', '$0\\notin ℕ^*$; $0{,}5$ và $\\dfrac32$ không phải số tự nhiên.']),
    TN(2, 'Tập hợp các chữ số của số $2022$ là:',
      ['$\\{2;0;2;2\\}$', '$\\{2;0\\}$', '$\\{2\\}$', '$\\{0\\}$'], 2,
      ['Mỗi phần tử của tập hợp chỉ được liệt kê một lần.', 'Số $2022$ có hai chữ số khác nhau là $2$ và $0$ nên tập hợp là $\\{2;0\\}$.']),
    TN(3, 'Tìm ước chung lớn nhất của $36$ và $120$.',
      ['ƯCLN$(36,120)=6$', 'ƯCLN$(36,120)=12$', 'ƯCLN$(36,120)=18$', 'ƯCLN$(36,120)=36$'], 2,
      ['$36=2^2\\cdot3^2$; $120=2^3\\cdot3\\cdot5$.', 'Thừa số chung với số mũ nhỏ nhất: $2^2$ và $3$, nên ƯCLN $=2^2\\cdot3=12$.', '(Đáp án gốc trong PDF ghi nhầm là $6$; đáp số đúng là $12$.)'],
      '[6,12,18,36].indexOf((function g(a,b){return b?g(b,a%b):a})(36,120))+1'),
    TN(4, 'Kết quả phép tính $(-46)+72-172+(-54)$ là:',
      ['$-200$', '$0$', '$100$', '$200$'], 1,
      ['Nhóm: $(-46-54)+(72-172)$.', '$=-100-100=-200$.'],
      '[-200,0,100,200].indexOf(-46+72-172-54)+1'),
    TN(5, 'Số nào chia hết cho cả $2;3;5;9$ trong các số sau?',
      ['$6400$', '$3195$', '$6480$', '$9036$'], 3,
      ['Chia hết cho $2$ và $5$ thì tận cùng là $0$: loại $3195$ và $9036$.', '$6+4+0+0=10$ không chia hết cho $9$, loại $6400$.', '$6+4+8+0=18$ chia hết cho $9$ (và $3$) nên chọn $6480$.'],
      '[6400,3195,6480,9036].findIndex(n=>n%2==0&&n%3==0&&n%5==0&&n%9==0)+1'),
    TN(6, 'Sắp xếp các số sau theo thứ tự tăng dần: $-3;-99;3;-5;12;-18$.',
      ['$-99;-18;-5;-3;12$', '$-99;-18;-5;3;12$', '$12;3;-3;-5;-18;-99$', '$-99;-18;-5;-3;3;12$'], 4,
      ['Số âm: $-99<-18<-5<-3$.', 'Số dương: $3<12$, và mọi số dương lớn hơn số âm.', 'Thứ tự tăng dần: $-99;-18;-5;-3;3;12$.'],
      '[[-99,-18,-5,-3,12],[-99,-18,-5,3,12],[12,3,-3,-5,-18,-99],[-99,-18,-5,-3,3,12]].findIndex(a=>a.join()===[-3,-99,3,-5,12,-18].sort((x,y)=>x-y).join())+1'),
    TN(7, 'Có tất cả bao nhiêu hình vuông được vẽ trong hình?',
      ['16', '25', '27', '30'], 4,
      ['Hình vuông cạnh $1$: $16$; cạnh $2$: $9$; cạnh $3$: $4$; cạnh $4$: $1$.', 'Tổng: $16+9+4+1=30$ hình vuông.'],
      '[16,25,27,30].indexOf(16+9+4+1)+1', D5C7),
    TN(8, 'Hình bình hành có độ dài một cạnh $10\\ cm$ và chiều cao tương ứng $5\\ cm$ thì diện tích của hình bình hành đó gấp mấy lần diện tích của hình vuông có cạnh $5\\ cm$?',
      ['$2$', '$3$', '$4$', '$5$'], 1,
      ['Diện tích hình bình hành: $10\\cdot5=50\\ (cm^2)$.', 'Diện tích hình vuông: $5\\cdot5=25\\ (cm^2)$.', '$50:25=2$ (lần).'],
      '[2,3,4,5].indexOf((10*5)/(5*5))+1'),
    TN(9, 'Trong các hình dưới đây, hình nào có trục đối xứng?',
      ['A, B, E', 'H, E', 'A, H, E', 'B, H'], 3,
      ['Các chữ $A$, $H$, $E$ đều có trục đối xứng ($A$, $H$: trục dọc; $E$: trục ngang; $H$ còn có trục ngang).', 'Các chữ $B$, $G$, $F$ không có trục đối xứng.'], null, D5C9),
    TN(10, 'Một khu vườn hình chữ nhật có chiều dài $30\\ m$ và chiều rộng $25\\ m$. Ở giữa khu vườn người ta xây một bồn hoa hình thoi có độ dài hai đường chéo là $3\\ m$ và $4\\ m$. Tính diện tích phần còn lại của khu vườn?',
      ['$750\\ m^2$', '$744\\ m^2$', '$756\\ m^2$', '$700\\ m^2$'], 2,
      ['Diện tích khu vườn: $30\\cdot25=750\\ (m^2)$.', 'Diện tích bồn hoa hình thoi: $\\dfrac12\\cdot3\\cdot4=6\\ (m^2)$.', 'Phần còn lại: $750-6=744\\ (m^2)$.'],
      '[750,744,756,700].indexOf(30*25-3*4/2)+1', D5C10),

    TL(1, '(1,0 điểm)', 'Thực hiện phép tính:', [
      S('a)', 'number', 24, 0.5, ['$23-6=17$; $119-17=102$.', '$2448:102=24$.'], '2448/(119-(23-6))', { q: '$2448:[119-(23-6)]$' }),
      S('b)', 'number', 6400, 0.5, ['$87\\cdot3^3-23\\cdot3^3=3^3\\cdot(87-23)=27\\cdot64$.', '$27\\cdot64+64\\cdot73=64\\cdot(27+73)=64\\cdot100=6400$.'], '87*3**3+64*73-23*3**3', { q: '$87\\cdot3^3+64\\cdot73-23\\cdot3^3$' })
    ]),
    TL(2, '(1,0 điểm)', 'Tìm $x$, biết:', [
      S('a)', 'number', 53, 0.5, ['$4x+15=272-45=227$.', '$4x=227-15=212$ nên $x=212:4=53$.'], '(272-45-15)/4', { q: '$272-(4x+15)=45$' }),
      S('b)', 'number', 2, 0.5, ['$5^x+5^x\\cdot5^2=5^x\\cdot(1+25)=5^x\\cdot26=650$.', '$5^x=650:26=25=5^2$ nên $x=2$.'],
        '(()=>{for(let x=0;x<20;x++)if(5**x+5**(x+2)===650)return x})()', { q: '$5^x+5^{x+2}=650$' })
    ]),
    TL(3, '(1,5 điểm)', 'Tìm số tự nhiên $x$, biết:', [
      S('a)', 'number', 1386, 0.75, ['$x$ nhỏ nhất khác $0$ và $x\\vdots126$, $x\\vdots198$ nên $x=\\text{BCNN}(126;198)$.', '$126=2\\cdot3^2\\cdot7$; $198=2\\cdot3^2\\cdot11$.', 'BCNN $=2\\cdot3^2\\cdot7\\cdot11=1386$. (Lời giải gốc ghi nhầm $1286$, đáp số đúng là $1386$.)'],
        '(()=>{for(let x=1;;x++)if(x%126==0&&x%198==0)return x})()', { q: '$x$ nhỏ nhất khác $0$ và $x\\vdots126$; $x\\vdots198$' }),
      S('b)', 'set', '{6;10;15}', 0.75, ['$90\\vdots x$ và $150\\vdots x$ nên $x\\in\\text{ƯC}(90;150)$.', 'ƯCLN$(90;150)=2\\cdot3\\cdot5=30$ nên ƯC$=\\text{Ư}(30)=\\{1;2;3;5;6;10;15;30\\}$.', 'Vì $5<x<30$ nên $x\\in\\{6;10;15\\}$.'],
        '[...Array(31).keys()].filter(x=>x>5&&x<30&&90%x==0&&150%x==0).join(";")', { q: '$90\\vdots x$; $150\\vdots x$ và $5<x<30$', hint: '{a;b;c}' })
    ]),
    TL(4, '(2 điểm)', 'Bác An muốn lát sân phía trước nhà. Sân nhà có hình vẽ bên (một hình vuông lớn và hai hình vuông nhỏ bằng nhau). Biết hình vuông lớn có chu vi là $16\\ m$, hai hình vuông nhỏ bằng nhau có chu vi là $8\\ m$. Bác muốn lát sân bằng các viên gạch hình vuông có cạnh dài $20\\ cm$, giá mỗi viên gạch là $6000$ đồng. Tính số tiền bác An cần để mua đủ gạch lát toàn bộ sân nhà? (Mạch vữa giữa các viên gạch không đáng kể.)', [
      S('', 'number', 3600000, 2, ['Cạnh hình vuông lớn: $16:4=4\\ (m)$, diện tích $4\\cdot4=16\\ (m^2)$.', 'Cạnh hình vuông nhỏ: $8:4=2\\ (m)$, diện tích $2\\cdot2=4\\ (m^2)$; hai hình nhỏ: $8\\ m^2$.', 'Diện tích sân: $16+8=24\\ (m^2)$.', 'Diện tích một viên gạch: $20\\cdot20=400\\ (cm^2)=0{,}04\\ (m^2)$.', 'Số viên gạch: $24:0{,}04=600$ (viên).', 'Số tiền: $600\\cdot6000=3\\,600\\,000$ (đồng). (Nhập số liền, không dấu chấm.)'],
        '((16/4)**2+2*(8/4)**2)/(0.2*0.2)*6000', { q: 'Số tiền cần để mua đủ gạch (đơn vị đồng)' })
    ], D5B4),
    TL(5, '(0,5 điểm)', 'Chứng minh rằng với mọi số tự nhiên $n$ thì $7n+10$ và $5n+7$ là các số nguyên tố cùng nhau.', [
      S('', 'self', 'self', 0.5, ['Gọi $d=\\text{ƯCLN}(7n+10;5n+7)$, khi đó $(7n+10)\\vdots d$ và $(5n+7)\\vdots d$.', 'Suy ra $5(7n+10)-7(5n+7)\\vdots d$, tức $(35n+50-35n-49)\\vdots d$.', '$1\\vdots d$ nên $d=1$. Vậy $7n+10$ và $5n+7$ nguyên tố cùng nhau.'],
        '(()=>{const g=(a,b)=>b?g(b,a%b):a;for(let n=0;n<500;n++)if(g(7*n+10,5*n+7)!==1)return false;return true})()')
    ])
  ];

  // ================= ĐỀ 6 =================
  // Đề 6: 8 câu TN (0,5 đ/câu) + 5 bài tự luận (6 đ). Điểm TN khác đề 1–5 nên dùng TN5.
  function TN5(no, prompt, choices, ans, steps, verify, fig) {
    return { id: 'tn' + no, part: 'tn', title: 'Câu ' + no, prompt: prompt, figure: fig || '',
      subs: [S('', 'choice', ans, 0.5, steps, verify, { choices: choices })] };
  }
  var D6B4 = '<svg viewBox="0 0 400 240" width="400" role="img" aria-label="Khu đất hình chữ nhật ABCD dài 10 m, rộng 6 m; lối đi là hình bình hành AECF với AE = 2 m và CF = 2 m">' +
    '<g ' + G + '><rect x="50" y="30" width="300" height="180"/><polygon points="50,30 110,30 350,210 290,210"/></g>' +
    '<g ' + T + ' text-anchor="middle"><text x="80" y="22">2 m</text><text x="320" y="228">2 m</text></g>' +
    '<g ' + T + ' text-anchor="end"><text x="42" y="26">A</text><text x="42" y="222">D</text></g>' +
    '<g ' + T + '><text x="108" y="22">E</text><text x="348" y="22">B</text><text x="286" y="228">F</text><text x="354" y="222">C</text></g></svg>';

  var de6 = [
    TN5(1, 'Kết quả của phép tính $276+62-38$ bằng:', ['$338$', '$262$', '$238$', '$300$'], 4,
      ['Thực hiện từ trái qua phải: $276+62=338$.', '$338-38=300$.'], '[338,262,238,300].indexOf(276+62-38)+1'),
    TN5(2, 'Chữ số 8 trong số $968572$ có giá trị bằng', ['8 đơn vị', '8000 đơn vị', '8572 đơn vị', '968 đơn vị'], 2,
      ['Trong số $968572$, chữ số 8 đứng ở hàng nghìn.', 'Nên có giá trị bằng $8000$ đơn vị.'], null),
    TN5(3, 'Số đối của số $2021$ là:', ['$2021$', '$-2021$', '$0$', '$-(-2021)$'], 2,
      ['Số đối của $a$ là $-a$, nên số đối của $2021$ là $-2021$.', 'Lưu ý: bảng đáp án gốc ghi D, nhưng $-(-2021)=2021$ không phải số đối; lời giải gốc cũng chọn B.'],
      '[2021,-2021,0,-(-2021)].indexOf(-2021)+1'),
    TN5(4, 'Tập hợp $M=\\{x\\in\\mathbb{Z}\\mid -3\\le x<2\\}$ được viết dưới dạng liệt kê các phần tử là:',
      ['$M=\\{-3;-2;-1;1\\}$', '$M=\\{-2;-1;0;1\\}$', '$M=\\{-3;-2;-1;0;1\\}$', '$M=\\{-3;-2;-1;0;1;2\\}$'], 3,
      ['Các số nguyên từ $-3$ (lấy cả $-3$) đến $2$ (không lấy $2$).', '$M=\\{-3;-2;-1;0;1\\}$.'], null),
    TN5(5, 'Nhiệt độ lúc 5 giờ sáng ở thủ đô Luân Đôn (nước Anh) là $-3^\\circ C$. Đến 12 giờ cùng ngày nhiệt độ tăng thêm $7^\\circ C$. Nhiệt độ lúc 12 giờ trưa cùng ngày ở thủ đô Luân Đôn là:',
      ['$4^\\circ C$', '$10^\\circ C$', '$-4^\\circ C$', '$-10^\\circ C$'], 1,
      ['Nhiệt độ lúc 12 giờ: $-3+7=4\\ (^\\circ C)$.'], '[4,10,-4,-10].indexOf(-3+7)+1'),
    TN5(6, 'Cho hình bình hành $ABCD$ có độ dài cạnh $AB=12\\ cm$, cạnh $BC=9\\ cm$. Chu vi hình bình hành $ABCD$ là:',
      ['$21\\ cm$', '$42\\ cm^2$', '$42\\ cm$', '$30\\ cm$'], 3,
      ['Chu vi $=(AB+BC)\\cdot2=(12+9)\\cdot2=42\\ (cm)$.'], '[21,"42cm2",42,30].indexOf((12+9)*2)+1'),
    TN5(7, 'Hình nào sau đây có đúng hai trục đối xứng?', ['Hình vuông', 'Hình bình hành', 'Hình thang cân', 'Hình thoi'], 4,
      ['Hình vuông có 4 trục; hình bình hành không có trục; hình thang cân có 1 trục.', 'Hình thoi có đúng 2 trục đối xứng là hai đường chéo.'], null),
    TN5(8, 'Hình thang cân $ABCD$ có đáy $AB=6\\ cm$, đáy $CD$ dài hơn đáy $AB$ là $5\\ cm$, chiều cao $AH=4\\ cm$. Diện tích hình thang cân $ABCD$ là:',
      ['$34\\ cm^2$', '$68\\ cm^2$', '$22\\ cm^2$', '$44\\ cm^2$'], 1,
      ['Đáy $CD=6+5=11\\ (cm)$.', '$S=\\dfrac{(6+11)\\cdot4}{2}=34\\ (cm^2)$.'], '[34,68,22,44].indexOf((6+11)*4/2)+1'),

    TL(1, '(1,5 điểm)', 'Thực hiện phép tính:', [
      S('a)', 'number', 53, 0.5, ['Nhân chia trước, cộng trừ sau: $125:25=5$; $12\\cdot4=48$.', '$5+48=53$.'], '125/25+12*4', { q: '$125:25+12\\cdot4$' }),
      S('b)', 'number', 0, 0.5, ['$62-75=-13$ nên $25-(-13)=25+13=38$.', '$38+(-38)=0$.'], '25-(62-75)+(-38)', { q: '$25-(62-75)+(-38)$' }),
      S('c)', 'number', 2700, 0.5, ['$4^3=64$; $5^2=25$; $2^4=16$. Trong ngoặc: $64-54=10$.', '$10\\cdot10:25+16=100:25+16=4+16=20$.', '$2680+20=2700$.'], '2680+(10*(4**3-54)/5**2+2**4)', { q: '$2680+[10\\cdot(4^3-54):5^2+2^4]$' })
    ]),
    TL(2, '(1,0 điểm)', 'Tìm số nguyên $x$, biết:', [
      S('a)', 'number', 5, 0.5, ['$15x=100-25=75$.', '$x=75:15=5$.'], '(100-25)/15', { q: '$15x+25=100$' }),
      S('b)', 'number', 2, 0.5, ['$12:2=6$ và $-(-32)=+32$ nên $42-(5x+32)+6=6$.', '$42-(5x+32)=0$, suy ra $5x+32=42$.', '$5x=10$, vậy $x=2$.'],
        '(()=>{for(let x=-50;x<=50;x++)if(42-(5*x-(-32))+12/2===6)return x})()', { q: '$42-[5x-(-32)]+12:2=6$' })
    ]),
    TL(3, '(1,0 điểm)', 'Một nhân viên ở cửa hàng bán đồ ăn nhanh khi xếp số bánh ngọt vào các túi thì thấy rằng nếu xếp mỗi túi 10 chiếc, 12 chiếc hoặc 15 chiếc đều vừa đủ. Tính số bánh ngọt của cửa hàng biết rằng số bánh ngọt trong khoảng 100 đến 150 chiếc.', [
      S('', 'number', 120, 1, ['Gọi số bánh là $x$ ($100\\le x\\le150$). Khi đó $x\\in BC(10;12;15)$.', '$10=2\\cdot5$; $12=2^2\\cdot3$; $15=3\\cdot5$ nên $BCNN(10;12;15)=2^2\\cdot3\\cdot5=60$.', '$BC(10;12;15)=B(60)=\\{0;60;120;180;\\dots\\}$.', 'Vì $100\\le x\\le150$ nên $x=120$.'],
        '(()=>{for(let x=100;x<=150;x++)if(x%10==0&&x%12==0&&x%15==0)return x})()', { q: 'Số bánh ngọt của cửa hàng' })
    ]),
    TL(4, '(2,0 điểm)', 'Bác Nam có một khu đất hình chữ nhật $ABCD$ chiều dài là $10\\ m$, chiều rộng bằng $6\\ m$. Bác Nam làm một lối đi bằng bê tông hình bình hành $AECF$ và kích thước như hình vẽ, phần đất còn lại dùng để trồng hoa.', [
      S('a)', 'number', 32, 0.25, ['Chu vi: $(10+6)\\cdot2=32\\ (m)$.'], '(10+6)*2', { q: 'Tính chu vi của khu đất hình chữ nhật (đơn vị m)' }),
      S('a)', 'number', 60, 0.25, ['Diện tích: $10\\cdot6=60\\ (m^2)$.'], '10*6', { q: 'Tính diện tích của khu đất hình chữ nhật (đơn vị m²)' }),
      S('b)', 'number', 12, 0.5, ['Lối đi là hình bình hành $AECF$ có cạnh $AE=2\\ m$, chiều cao tương ứng $BC=6\\ m$.', 'Diện tích: $6\\cdot2=12\\ (m^2)$.'], '6*2', { q: 'Tính diện tích của lối đi bằng bê tông (đơn vị m²)' }),
      S('c)', 'number', 1020000, 1, ['Diện tích đất trồng hoa: $60-12=48\\ (m^2)$.', 'Tiền trồng hoa: $48\\cdot15\\,000=720\\,000$ (đồng).', 'Tiền đổ bê tông: $12\\cdot25\\,000=300\\,000$ (đồng).', 'Tổng: $720\\,000+300\\,000=1\\,020\\,000$ (đồng). (Nhập số liền, không dấu chấm.)'],
        '(60-12)*15000+12*25000', { q: 'Tính tổng số tiền công để đổ bê tông và trồng hoa (đơn vị đồng)' })
    ], D6B4),
    TL(5, '(0,5 điểm)', 'Chứng minh rằng hiệu $\\overline{abc}-\\overline{cba}$ chia hết cho $11$ (với $a>c$).', [
      S('', 'self', 'self', 0.5, ['$\\overline{abc}=100a+10b+c$ và $\\overline{cba}=100c+10b+a$.', '$\\overline{abc}-\\overline{cba}=99a-99c=99\\cdot(a-c)$.', 'Vì $99=11\\cdot9$ nên $99\\cdot(a-c)\\vdots11$. Vậy hiệu chia hết cho $11$.'],
        '(()=>{for(let a=1;a<=9;a++)for(let c=0;c<a;c++)for(let b=0;b<=9;b++)if(((100*a+10*b+c)-(100*c+10*b+a))%11!==0)return false;return true})()')
    ])
  ];

  // ================= ĐỀ 7 =================
  // Đề 7: 12 câu TN (0,25 đ/câu = 3 đ) + 5 bài tự luận (7 đ). Bản gốc ghi "TN 4 điểm" nhưng tự luận đã 7 điểm nên TN chỉ có thể là 3 điểm.
  function TN3(no, prompt, choices, ans, steps, verify, fig) {
    return { id: 'tn' + no, part: 'tn', title: 'Câu ' + no, prompt: prompt, figure: fig || '',
      subs: [S('', 'choice', ans, 0.25, steps, verify, { choices: choices })] };
  }
  var D7B4 = '<svg viewBox="0 0 400 250" width="400" role="img" aria-label="Mảnh sân hình chữ L: AB = 20 m, BC = 4 m, EF = 5 m, FA = 14 m">' +
    '<g ' + G + ' stroke-linejoin="round"><polygon points="50,220 330,220 330,164 120,164 120,24 50,24"/></g>' +
    '<g ' + T + ' text-anchor="middle"><text x="85" y="17">5 m</text><text x="190" y="240">20 m</text></g>' +
    '<g ' + T + ' text-anchor="end"><text x="42" y="126">14 m</text><text x="42" y="20">F</text><text x="42" y="232">A</text></g>' +
    '<g ' + T + '><text x="336" y="196">4 m</text><text x="124" y="18">E</text><text x="100" y="160">D</text><text x="336" y="162">C</text><text x="336" y="234">B</text></g></svg>';

  var de7 = [
    TN3(1, 'Cho tập hợp $A=\\{x\\in\\mathbb{N}\\mid 3<x<10\\}$. Số phần tử của tập hợp $A$ là:', ['5 phần tử', '6 phần tử', '7 phần tử', '8 phần tử'], 2,
      ['$A=\\{4;5;6;7;8;9\\}$.', 'Vậy $A$ có 6 phần tử.'], '[5,6,7,8].indexOf([4,5,6,7,8,9].length)+1'),
    TN3(2, 'Tổng của số tự nhiên bé nhất có ba chữ số và số tự nhiên lớn nhất có bốn chữ số là:', ['$1999$', '$9100$', '$1099$', '$10\\,099$'], 4,
      ['Số bé nhất có ba chữ số là $100$; số lớn nhất có bốn chữ số là $9999$.', '$100+9999=10\\,099$.'], '[1999,9100,1099,10099].indexOf(100+9999)+1'),
    TN3(3, 'Cho hai số nguyên $a,b$ thỏa mãn $a+b=-1$. Tích $a\\cdot b$ lớn nhất là:', ['$0$', '$1$', '$-2$', '$-1$'], 1,
      ['Nếu $a,b$ cùng dấu thì cả hai âm (vì tổng âm) nên $a+b\\le-2$: không thỏa mãn.', 'Nếu trái dấu thì $a\\cdot b<0$.', 'Nếu một số bằng 0 thì số kia bằng $-1$ và $a\\cdot b=0$. Vậy tích lớn nhất bằng $0$.'],
      '(()=>{let m=-1e9;for(let a=-50;a<=50;a++)m=Math.max(m,a*(-1-a));return [0,1,-2,-1].indexOf(m)+1})()'),
    TN3(4, 'Lũy thừa $(-3)^3$ có giá trị bằng', ['$27$', '$9$', '$-27$', '$-9$'], 3,
      ['$(-3)^3=(-3)\\cdot(-3)\\cdot(-3)=-27$.'], '[27,9,-27,-9].indexOf((-3)**3)+1'),
    TN3(5, 'Sắp xếp các số nguyên $3;-13;17;-5;0$ theo thứ tự tăng dần là:', ['$-5;-13;0;3;17$', '$0;-13;-5;3;17$', '$17;3;0;-5;-13$', '$-13;-5;0;3;17$'], 4,
      ['Số âm nhỏ hơn $0$, $0$ nhỏ hơn số dương; trong hai số âm, số có giá trị tuyệt đối lớn hơn thì nhỏ hơn.', 'Thứ tự tăng dần: $-13;-5;0;3;17$.'], null),
    TN3(6, 'Hoa gấp được $97$ ngôi sao và xếp vào các hộp, mỗi hộp $8$ ngôi sao. Số ngôi sao còn lại thừa không xếp vào hộp là:', ['1 ngôi sao', '5 ngôi sao', '6 ngôi sao', '2 ngôi sao'], 1,
      ['$97:8=12$ dư $1$.', 'Vậy còn thừa 1 ngôi sao.'], '[1,5,6,2].indexOf(97%8)+1'),
    TN3(7, 'Diện tích của hình vuông có độ dài cạnh $a=4\\cdot5+2^2\\cdot(8-3)\\ (cm)$ là:', ['$160\\ cm^2$', '$400\\ cm^2$', '$40\\ cm^2$', '$1600\\ cm^2$'], 4,
      ['$a=20+4\\cdot5=20+20=40\\ (cm)$.', 'Diện tích: $40^2=1600\\ (cm^2)$.'], '[160,400,40,1600].indexOf((4*5+2**2*(8-3))**2)+1'),
    TN3(8, 'Hình bình hành không có tính chất nào dưới đây?', ['Hai cạnh đối bằng nhau', 'Hai cạnh đối song song với nhau', 'Chu vi bằng chu vi hình chữ nhật', 'Bốn cạnh bằng nhau'], 4,
      ['Hình bình hành có các cạnh đối song song và bằng nhau.', 'Bốn cạnh chưa chắc bằng nhau (đó là tính chất của hình thoi).'], null),
    TN3(9, 'Một đoàn khách du lịch gồm $52$ người muốn qua sông nhưng mỗi chiếc thuyền chỉ chở được $6$ người (kể cả người lái thuyền). Hỏi cần ít nhất bao nhiêu thuyền để chở hết số khách?', ['9 thuyền', '10 thuyền', '11 thuyền', '12 thuyền'], 1,
      ['$52:6=8$ dư $4$.', 'Còn $4$ người nữa nên cần thêm một thuyền: $8+1=9$ thuyền.'], '[9,10,11,12].indexOf(Math.ceil(52/6))+1'),
    TN3(10, 'Trong các câu sau, câu nào đúng?', ['Tam giác đều có 6 trục đối xứng.', 'Hình chữ nhật có hai kích thước khác nhau có 4 trục đối xứng.', 'Hình thang cân, góc ở đáy khác $90^\\circ$, có đúng một trục đối xứng.', 'Hình bình hành có hai trục đối xứng.'], 3,
      ['Tam giác đều có 3 trục đối xứng (A sai).', 'Hình chữ nhật có hai kích thước khác nhau có 2 trục đối xứng (B sai).', 'Hình thang cân có đúng một trục đối xứng (C đúng).', 'Hình bình hành không có trục đối xứng (D sai).'], null),
    TN3(11, 'Tổng hai số nguyên tố bằng $8$. Tích hai số đó là', ['$7$', '$15$', '$10$', '$12$'], 2,
      ['Hai số nguyên tố có tổng bằng $8$ là $3$ và $5$.', 'Tích: $3\\cdot5=15$.'],
      '(()=>{const p=n=>n>1&&[...Array(n).keys()].every(d=>d<2||n%d);for(let a=2;a<8;a++)if(p(a)&&p(8-a))return [7,15,10,12].indexOf(a*(8-a))+1})()'),
    TN3(12, 'Trong các phát biểu dưới đây, phát biểu nào đúng?', ['Tam giác đều $ABC$ là hình có tâm đối xứng.', 'Hình bình hành $MNPQ$ luôn nhận $MP$ làm trục đối xứng.', 'Hình bình hành luôn có 4 trục đối xứng.', 'Hình thang cân luôn có trục đối xứng.'], 4,
      ['Tam giác đều có trục đối xứng nhưng không có tâm đối xứng (A sai).', 'Hình bình hành không có trục đối xứng (B, C sai).', 'Hình thang cân luôn có một trục đối xứng (D đúng).', 'Lưu ý: bảng đáp án gốc ghi B nhưng lời giải gốc chọn D, và D mới đúng.'], null),

    TL(1, '(1,5 điểm)', 'Thực hiện phép tính:', [
      S('a)', 'number', 100, 0.75, ['$152-274-(-248)+(-26)=152-274+248-26$.', '$=(152+248)-(274+26)=400-300=100$.'], '152-274-(-248)+(-26)', { q: '$152-274-(-248)+(-26)$' }),
      S('b)', 'number', -73, 0.75, ['$87-37=50$ nên $50:(-5)=-10$.', '$19-26=-7$ và $(-3)^2=9$ nên $(-7)\\cdot9=-63$.', '$-10+(-63)=-73$.'], '(87-37)/(-5)+(19-26)*(-3)**2', { q: '$(87-37):(-5)+(19-26)\\cdot(-3)^2$' })
    ]),
    TL(2, '(1,5 điểm)', 'Tìm $x$ (số nguyên), biết:', [
      S('a)', 'number', 1, 0.75, ['$23-32=-9$ nên $(-4)\\cdot x-5=-9$.', '$(-4)\\cdot x=-9+5=-4$.', '$x=(-4):(-4)=1$.'],
        '(()=>{for(let x=-50;x<=50;x++)if((-4)*x-5===23-32)return x})()', { q: '$(-4)\\cdot x-5=23-32$' }),
      S('b)', 'number', -17, 0.75, ['$(-5)^2+2\\cdot(-4)=25-8=17$ nên $(-34):x+15=17$.', '$(-34):x=17-15=2$.', '$x=(-34):2=-17$.'],
        '(()=>{for(let x=-50;x<=50;x++)if(x&&(-34)/x+15===25+2*(-4))return x})()', { q: '$(-34):x+15=(-5)^2+2\\cdot(-4)$' })
    ]),
    TL(3, '(1,5 điểm)', 'Một đoàn y tế Hải Phòng vào tăng cường cho thành phố Đà Nẵng trong dịp phòng chống covit 19 gồm $72$ bác sĩ và $120$ điều dưỡng viên. Hỏi có thể chia đoàn y tế thành nhiều nhất bao nhiêu tổ (số bác sĩ và điều dưỡng viên được chia đều vào các tổ). Khi đó số bác sĩ và điều dưỡng viên của mỗi tổ là bao nhiêu?', [
      S('a)', 'number', 24, 0.5, ['Số tổ là ước chung của $72$ và $120$; nhiều nhất nên là ƯCLN$(72;120)$.', '$72=2^3\\cdot3^2$; $120=2^3\\cdot3\\cdot5$ nên ƯCLN $=2^3\\cdot3=24$.'],
        '(()=>{const g=(a,b)=>b?g(b,a%b):a;return g(72,120)})()', { q: 'Số tổ nhiều nhất có thể chia' }),
      S('b)', 'number', 3, 0.5, ['Số bác sĩ mỗi tổ: $72:24=3$.'], '72/24', { q: 'Số bác sĩ của mỗi tổ' }),
      S('c)', 'number', 5, 0.5, ['Số điều dưỡng viên mỗi tổ: $120:24=5$.'], '120/24', { q: 'Số điều dưỡng viên của mỗi tổ' })
    ]),
    TL(4, '(2,0 điểm)', 'Một mảnh sân nhà có hình dạng và kích thước như hình vẽ dưới đây.', [
      S('a)', 'number', 68, 0.5, ['$CD=20-5=15\\ (m)$ và $DE=14-4=10\\ (m)$.', 'Chu vi: $AB+BC+CD+DE+EF+FA=20+4+15+10+5+14=68\\ (m)$.'], '20+4+(20-5)+(14-4)+5+14', { q: 'Tính chu vi mảnh sân (đơn vị m)' }),
      S('a)', 'number', 130, 0.5, ['Chia mảnh sân thành hai hình chữ nhật: $10\\cdot5=50\\ (m^2)$ và $20\\cdot4=80\\ (m^2)$.', 'Diện tích: $50+80=130\\ (m^2)$.'], '(14-4)*5+20*4', { q: 'Tính diện tích mảnh sân (đơn vị m²)' }),
      S('b)', 'number', 3250, 1, ['Diện tích một viên gạch: $20\\cdot20=400\\ (cm^2)=0{,}04\\ (m^2)$.', 'Số viên gạch: $130:0{,}04=3250$ (viên).'], '130/(0.2*0.2)', { q: 'Nếu lát sân bằng những viên gạch hình vuông có cạnh $20\\ cm$ thì cần bao nhiêu viên gạch?' })
    ], D7B4),
    TL(5, '(0,5 điểm)', 'Chứng minh rằng $A=1+5+5^2+\\dots+5^{402}+5^{403}+5^{404}$ chia hết cho $31$.', [
      S('', 'self', 'self', 0.5, ['Nhóm 3 số hạng liên tiếp: $A=(1+5+5^2)+(5^3+5^4+5^5)+\\dots+(5^{402}+5^{403}+5^{404})$.', 'Mỗi nhóm bằng $5^k\\cdot(1+5+5^2)=5^k\\cdot31$.', '$A=31\\cdot(1+5^3+\\dots+5^{402})$ nên $A\\vdots31$.'],
        '(()=>{let s=0n;for(let i=0n;i<=404n;i++)s+=5n**i;return s%31n===0n})()')
    ])
  ];

  // ================= ĐỀ 8 =================
  // Đề 8: 8 câu TN (0,25 đ/câu = 2 đ) + 5 bài tự luận (8 đ).
  function TN2(no, prompt, choices, ans, steps, verify, fig) {
    return { id: 'tn' + no, part: 'tn', title: 'Câu ' + no, prompt: prompt, figure: fig || '',
      subs: [S('', 'choice', ans, 0.25, steps, verify, { choices: choices })] };
  }
  var D8C6 = '<svg viewBox="0 0 560 130" width="520" role="img" aria-label="Bốn hình: (1) hình thang vuông, (2) hình thang cân, (3) tam giác, (4) hình bình hành">' +
    '<g ' + G + ' stroke-linejoin="round"><polygon points="20,25 85,25 120,90 20,90"/><polygon points="190,25 250,25 290,90 150,90"/>' +
    '<polygon points="345,25 440,88 330,90"/><polygon points="475,25 545,25 515,90 445,90"/></g>' +
    '<g ' + T + ' text-anchor="middle"><text x="70" y="118">(1)</text><text x="220" y="118">(2)</text><text x="385" y="118">(3)</text><text x="495" y="118">(4)</text></g></svg>';
  var D8C8 = '<svg viewBox="0 0 560 130" width="520" role="img" aria-label="Bốn hình: (1) hình bình hành, (2) hình tròn, (3) hình chữ nhật, (4) hình thang cân">' +
    '<g ' + G + ' stroke-linejoin="round"><polygon points="45,25 115,25 95,90 25,90"/><circle cx="220" cy="58" r="35"/>' +
    '<rect x="330" y="25" width="80" height="65"/><polygon points="450,25 520,25 535,90 435,90"/></g>' +
    '<g ' + T + ' text-anchor="middle"><text x="70" y="118">(1)</text><text x="220" y="118">(2)</text><text x="370" y="118">(3)</text><text x="485" y="118">(4)</text></g></svg>';
  var D8B4 = '<svg viewBox="0 0 330 135" width="330" role="img" aria-label="Hình thang cân MNPQ: MN = 4 cm, QP = 12 cm, đường cao MH = 3 cm, cạnh bên NP = 5 cm">' +
    '<g ' + G + ' stroke-linejoin="round"><polygon points="120,40 200,40 280,100 40,100"/><line x1="120" y1="40" x2="120" y2="100" stroke-dasharray="4"/>' +
    '<path d="M120 90 h10 v10" stroke-width="1.5"/></g>' +
    '<g ' + T + ' text-anchor="middle"><text x="160" y="32">4 cm</text><text x="160" y="122">QP</text></g>' +
    '<g ' + T + ' text-anchor="end"><text x="112" y="54">M</text><text x="32" y="106">Q</text><text x="114" y="76">3 cm</text></g>' +
    '<g ' + T + '><text x="204" y="34">N</text><text x="286" y="106">P</text><text x="124" y="114">H</text><text x="250" y="66">5 cm</text></g></svg>';

  var de8 = [
    TN2(1, 'Tập hợp $A$ gồm các số tự nhiên không vượt quá $6$ được viết là:',
      ['$A=\\{1;2;3;4;5\\}$', '$A=\\{x\\mid x$ là số tự nhiên, $x<6\\}$', '$A=\\{x\\mid x$ là số tự nhiên, $x\\le6\\}$', '$A=\\{x\\mid x$ là số tự nhiên, $x\\ge6\\}$'], 3,
      ['“Không vượt quá 6” nghĩa là nhỏ hơn hoặc bằng $6$.', 'Vậy $A=\\{x\\mid x$ là số tự nhiên, $x\\le6\\}$.'], null),
    TN2(2, 'Trong các tập hợp sau, tập hợp nào có các số nguyên được sắp xếp theo thứ tự tăng dần?',
      ['$\\{3;-13;5;1;-2;0\\}$', '$\\{0;1;-2;3;5;-13\\}$', '$\\{-2;-13;5;3;1;0\\}$', '$\\{-13;-2;0;1;3;5\\}$'], 4,
      ['Ta có $-13<-2<0<1<3<5$.', 'Vậy chọn $\\{-13;-2;0;1;3;5\\}$.'], null),
    TN2(3, 'BCNN của $2^3\\cdot3\\cdot5$ và $2\\cdot3^2\\cdot5$ là:', ['$480$', '$360$', '$380$', '$540$'], 2,
      ['Lấy mỗi thừa số nguyên tố chung và riêng với số mũ lớn nhất: $2^3\\cdot3^2\\cdot5=360$.'],
      '[480,360,380,540].indexOf(2**3*3**2*5)+1'),
    TN2(4, 'Tổng các số nguyên $x$ thoả mãn $-10\\le x<11$ bằng:', ['$11$', '$0$', '$1$', '$-10$'], 2,
      ['$x\\in\\{-10;-9;\\dots;9;10\\}$.', 'Các cặp số đối nhau cộng lại bằng $0$ nên tổng bằng $0$.'],
      '[11,0,1,-10].indexOf((()=>{let s=0;for(let x=-10;x<11;x++)s+=x;return s})())+1'),
    TN2(5, 'Số tự nhiên $x$ để $(32-x)$ là số liền trước của $21$ là', ['$12$', '$20$', '$22$', '$52$'], 1,
      ['Số liền trước của $21$ là $20$ nên $32-x=20$.', '$x=32-20=12$.'], '[12,20,22,52].indexOf(32-20)+1'),
    TN2(6, 'Trong các hình dưới đây, hình nào là hình thang cân?', ['Hình (3)', 'Hình (1)', 'Hình (2)', 'Hình (4)'], 3,
      ['Hình thang cân có hai góc ở đáy bằng nhau và hai cạnh bên bằng nhau.', 'Đó là hình (2).'], null, D8C6),
    TN2(7, 'Hình thoi có độ dài hai đường chéo lần lượt là $6\\ cm$ và $8\\ cm$ thì diện tích của nó là', ['$24\\ cm^2$', '$7\\ cm^2$', '$14\\ cm^2$', '$48\\ cm^2$'], 1,
      ['$S=\\dfrac12\\cdot6\\cdot8=24\\ (cm^2)$.'], '[24,7,14,48].indexOf(6*8/2)+1'),
    TN2(8, 'Hình nào dưới đây không có trục đối xứng?', ['Hình (2)', 'Hình (3)', 'Hình (4)', 'Hình (1)'], 4,
      ['Hình (1) là hình bình hành nên không có trục đối xứng.', 'Hình tròn, hình chữ nhật, hình thang cân đều có trục đối xứng.', 'Lưu ý: bảng đáp án gốc ghi A (Hình (2)) nhưng lời giải gốc chỉ ra hình (1), tức phương án D.'], null, D8C8),

    TL(1, '(2 điểm)', 'Thực hiện các phép tính:', [
      S('a)', 'number', 54, 0.5, ['$(-17)+54+17=[(-17)+17]+54=0+54=54$.'], '(-17)+54+17', { q: '$(-17)+54+17$' }),
      S('b)', 'number', 20, 0.75, ['$5^{10}:5^8=5^2=25$ và $60:12=5$.', '$25+5+(-10)=20$.'], '5**10/5**8+60/12+(-10)', { q: '$5^{10}:5^8+60:12+(-10)$' }),
      S('c)', 'number', 4, 0.75, ['$(9-3)^2=6^2=36$; $76-36=40$.', '$240-40=200$; $200:50=4$.'], '(240-(76-(9-3)**2))/50', { q: '$\\{240-[76-(9-3)^2]\\}:50$' })
    ]),
    TL(2, '(1,5 điểm)', 'Tìm $x$, biết:', [
      S('a)', 'number', 2, 0.75, ['Chuyển vế: $x=-15+17=2$.'], '-15+17', { q: '$x-17=-15$' }),
      S('b)', 'number', 1, 0.75, ['$(x+3)\\cdot20=75+5=80$.', '$x+3=80:20=4$.', '$x=4-3=1$.'],
        '(()=>{for(let x=-50;x<=50;x++)if((x+3)*20-5===75)return x})()', { q: '$(x+3)\\cdot20-5=75$' })
    ]),
    TL(3, '(1,5 điểm)', 'Hai lớp 6A và 6B tham gia phong trào trồng cây của toàn trường. Lớp 6A trồng được $132$ cây, lớp 6B trồng được $135$ cây. Biết rằng, mỗi bạn trong cả hai lớp đều trồng được một số cây như nhau và trồng được nhiều hơn $2$ cây.', [
      S('a)', 'number', 3, 0.5, ['Số cây mỗi bạn trồng là ước chung lớn hơn $2$ của $132$ và $135$.', '$132=2^2\\cdot3\\cdot11$; $135=3^3\\cdot5$ nên ƯCLN$(132;135)=3$ và ƯC$=\\{1;3\\}$.', 'Vì số cây lớn hơn $2$ nên mỗi bạn trồng $3$ cây.'],
        '(()=>{for(let x=3;x<=135;x++)if(132%x==0&&135%x==0)return x})()', { q: 'Hỏi mỗi bạn của hai lớp trồng được bao nhiêu cây?' }),
      S('b)', 'number', 44, 0.5, ['Số học sinh lớp 6A: $132:3=44$ (học sinh).'], '132/3', { q: 'Tính số học sinh của lớp 6A' }),
      S('b)', 'number', 45, 0.5, ['Số học sinh lớp 6B: $135:3=45$ (học sinh).'], '135/3', { q: 'Tính số học sinh của lớp 6B' })
    ]),
    TL(4, '(2,5 điểm)', 'Cho hình thang cân $MNPQ$ có độ dài đáy $MN=4\\ cm$, độ dài đáy $QP$ gấp $3$ lần độ dài đáy $MN$. Độ dài chiều cao $MH=3\\ cm$, cạnh bên $NP=5\\ cm$.', [
      S('a)', 'number', 12, 0.5, ['$QP=3\\cdot MN=3\\cdot4=12\\ (cm)$.'], '3*4', { q: 'Tính độ dài đáy $QP$ (đơn vị cm)' }),
      S('b)', 'number', 24, 1, ['$S=\\dfrac{(MN+QP)\\cdot MH}{2}=\\dfrac{(4+12)\\cdot3}{2}=24\\ (cm^2)$.'], '(4+12)*3/2', { q: 'Tính diện tích hình thang $MNPQ$ (đơn vị cm²)' }),
      S('c)', 'number', 26, 1, ['$MNPQ$ là hình thang cân nên hai cạnh bên bằng nhau: $MQ=NP=5\\ cm$.', 'Chu vi: $5+4+12+5=26\\ (cm)$.'], '5+4+12+5', { q: 'Tính chu vi hình thang $MNPQ$ (đơn vị cm)' })
    ], D8B4),
    TL(5, '(0,5 điểm)', 'Chứng minh rằng: $\\forall n\\ge1$, ta có $3n^4-14n^3+21n^2-10n\\vdots24$.', [
      S('', 'self', 'self', 0.5, ['Cách 1 (quy nạp, như lời giải gốc): $n=1$ cho $3-14+21-10=0\\vdots24$. Giả sử đúng với $n=k$; với $n=k+1$ biểu thức bằng $(3k^4-14k^3+21k^2-10k)+12k(k-1)^2$.', 'Số hạng đầu chia hết cho $24$ theo giả thiết; $k(k-1)\\vdots2$ nên $12k(k-1)^2\\vdots24$. Vậy đúng với mọi $n\\ge1$.',
        'Cách 2 (phân tích): $3n^4-14n^3+21n^2-10n=n(n-1)(n-2)(3n-5)$.', 'Ba số liên tiếp $n(n-1)(n-2)$ chia hết cho $3$. Nếu $n$ chẵn thì $n(n-2)\\vdots8$; nếu $n$ lẻ thì $n-1$ và $3n-5$ đều chẵn và tích chia hết cho $8$. Vì $3$ và $8$ nguyên tố cùng nhau nên biểu thức chia hết cho $24$.'],
        '(()=>{for(let n=1;n<=2000;n++){if(3*n**4-14*n**3+21*n**2-10*n!==n*(n-1)*(n-2)*(3*n-5))return false;if((n*(n-1)*(n-2)*(3*n-5))%24!==0)return false}return true})()')
    ])
  ];

  // ================= ĐỀ 9 — THCS Quang Trung (2021–2022) =================
  // 10 câu TN (0,5 đ/câu = 5 đ) + 4 bài tự luận (5 đ). Nguồn: 05_DeThi/De-thi-HK1-Toan-6-THCS-Quang-Trung.pdf
  var D9C5 = '<svg viewBox="0 0 250 110" width="250" role="img" aria-label="Hình thang cân lớn được chia bởi hai đoạn thẳng đứng và một đoạn xiên thành các tam giác, hình chữ nhật, hình bình hành và hình thang cân">' +
    '<g ' + G + ' stroke-linejoin="round"><polygon points="15,95 68,10 175,10 228,95"/><line x1="68" y1="10" x2="68" y2="95"/>' +
    '<line x1="175" y1="10" x2="175" y2="95"/><line x1="68" y1="10" x2="120" y2="95"/></g></svg>';
  var D9B3 = (function () {
    var rows = [['Phương', 2], ['Thúy', 1], ['Hằng', 4], ['Ngọc', 3], ['Lan', 5]], s = '', i, j;
    s += '<svg viewBox="0 0 400 250" width="400" role="img" aria-label="Biểu đồ tranh số hoa điểm 10: Phương 2 bông, Thúy 1 bông, Hằng 4 bông, Ngọc 3 bông, Lan 5 bông; mỗi bông bằng 2 hoa điểm 10">' +
      '<g ' + G + ' stroke-width="1.5"><rect x="10" y="10" width="380" height="195"/><line x1="110" y1="10" x2="110" y2="205"/><line x1="10" y1="40" x2="390" y2="40"/>';
    for (i = 1; i < 6; i++) s += '<line x1="10" y1="' + (40 + i * 33) + '" x2="390" y2="' + (40 + i * 33) + '"/>';
    s += '</g><g ' + T + ' font-weight="bold" text-anchor="middle"><text x="60" y="31">Tên HS</text><text x="250" y="31">Số hoa điểm 10</text></g>';
    for (i = 0; i < 5; i++) {
      s += '<g ' + T + ' text-anchor="middle"><text x="60" y="' + (62 + i * 33) + '">' + rows[i][0] + '</text></g>';
      for (j = 0; j < rows[i][1]; j++) s += '<g ' + G + ' stroke-width="1.5"><circle cx="' + (130 + j * 30) + '" cy="' + (57 + i * 33) + '" r="11"/><circle cx="' + (130 + j * 30) + '" cy="' + (57 + i * 33) + '" r="3" fill="currentColor"/></g>';
    }
    s += '<g ' + G + ' stroke-width="1.5"><circle cx="150" cy="227" r="11"/><circle cx="150" cy="227" r="3" fill="currentColor"/></g>' +
      '<g ' + T + '><text x="168" y="232">= 2 hoa điểm 10</text></g></svg>';
    return s;
  })();
  var D9B4 = '<svg viewBox="0 0 300 170" width="300" role="img" aria-label="Khu vườn hình chữ nhật dài 11 m, rộng 6 m; ở giữa có hồ cá hình vuông cạnh 2 m, phần còn lại gạch chéo">' +
    '<defs><pattern id="qthatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" stroke-width="1"/></pattern></defs>' +
    '<rect x="40" y="25" width="220" height="120" fill="url(#qthatch)" stroke="currentColor" stroke-width="2"/>' +
    '<rect x="130" y="65" width="40" height="40" fill="#fff" stroke="currentColor" stroke-width="2"/>' +
    '<g ' + T + ' text-anchor="middle"><text x="150" y="18">11 m</text><text x="150" y="162" font-size="12">hồ cá 2 m × 2 m</text></g>' +
    '<g ' + T + ' text-anchor="end"><text x="34" y="90">6 m</text></g></svg>';

  var de9 = [
    TN5(1, 'Giá trị của lũy thừa $2^3$ là:', ['$8$', '$6$', '$5$', '$-8$'], 1,
      ['$2^3=2\\cdot2\\cdot2=8$.'], '[8,6,5,-8].indexOf(2**3)+1'),
    TN5(2, 'Để số $\\overline{25x}$ chia hết cho $5$ thì $x$ có thể nhận giá trị nào?', ['$0$', '$0$ hoặc $5$', '$2$ hoặc $4$', '$6$ hoặc $8$'], 2,
      ['Một số chia hết cho $5$ khi chữ số tận cùng là $0$ hoặc $5$.', 'Vậy $x=0$ hoặc $x=5$.'], null),
    TN5(3, 'Phân tích số $150$ thành tích các thừa số nguyên tố ta được:', ['$150=2\\cdot3\\cdot5^2$', '$150=2^2\\cdot3\\cdot5^2$', '$150=2\\cdot3\\cdot5$', '$150=2\\cdot3^2\\cdot5$'], 1,
      ['$150=2\\cdot75=2\\cdot3\\cdot25=2\\cdot3\\cdot5^2$.'],
      '[2*3*5**2,2**2*3*5**2,2*3*5,2*3**2*5].indexOf(150)+1'),
    TN5(4, 'Số đối của số $-8$ là:', ['$5$', '$8$', '$18$', '$-18$'], 2,
      ['Số đối của $a$ là $-a$, nên số đối của $-8$ là $8$.'], null),
    TN5(5, 'Hình vẽ bên có các hình:', ['hình chữ nhật, hình tam giác', 'hình tam giác, hình chữ nhật, hình bình hành, hình thang cân', 'hình tam giác, hình chữ nhật, hình bình hành', 'hình chữ nhật, hình bình hành, hình thang cân'], 2,
      ['Trong hình có các tam giác, hình chữ nhật, hình bình hành, và cả hình lớn bên ngoài là hình thang cân.', 'Chỉ phương án B nêu đủ cả bốn loại hình.'], null, D9C5),
    TN5(6, 'Cho tập hợp $A=\\{x\\in\\mathbb{Z}\\mid -2\\le x<3\\}$. Hãy viết tập hợp $A$ theo cách liệt kê:',
      ['$A=\\{-1;0;1;2\\}$', '$A=\\{-2;-1;0;1;2;3\\}$', '$A=\\{-1;0;1;2;3\\}$', '$A=\\{-2;-1;0;1;2\\}$'], 4,
      ['Các số nguyên từ $-2$ (lấy cả $-2$) đến $3$ (không lấy $3$).', '$A=\\{-2;-1;0;1;2\\}$.'], null),
    TN5(7, 'Số nào sau đây không phải là số nguyên tố?', ['$5$', '$17$', '$24$', '$31$'], 3,
      ['$24$ chia hết cho $2$, $3$, $4$, $6$,… nên là hợp số.', '$5$, $17$, $31$ đều là số nguyên tố.'],
      '(()=>{const p=n=>n>1&&[...Array(n).keys()].every(d=>d<2||n%d);return [5,17,24,31].findIndex(n=>!p(n))+1})()'),
    TN5(8, 'Biểu thức $a-(b+c+d)$ bằng:', ['$a-b+c+d$', '$a-b-c-d$', '$a-b+c-d$', '$a-b-c+d$'], 2,
      ['Bỏ ngoặc có dấu “$-$” đằng trước thì đổi dấu tất cả các số hạng trong ngoặc.', '$a-(b+c+d)=a-b-c-d$.'], null),
    TN5(9, 'Số nào sau đây là ước của $10$?', ['$3$', '$4$', '$5$', '$9$'], 3,
      ['$10=2\\cdot5$ nên các ước của $10$ là $1;2;5;10$.', 'Trong bốn số, chỉ $5$ là ước của $10$.'], '[3,4,5,9].indexOf([3,4,5,9].filter(d=>10%d===0)[0])+1'),
    TN5(10, 'Một khung ảnh hình chữ nhật có kích thước là $7\\ dm$ và $5\\ dm$. Hãy tính chu vi của khung ảnh?', ['$12\\ dm$', '$24\\ dm$', '$35\\ dm$', '$40\\ dm$'], 2,
      ['Chu vi: $(7+5)\\cdot2=24\\ (dm)$.'], '[12,24,35,40].indexOf((7+5)*2)+1'),

    TL(1, '(2 điểm)', 'Thực hiện các phép tính:', [
      S('a)', 'number', 200, 0.75, ['Chia trước: $81:3=27$.', '$227-27=200$.'], '227-81/3', { q: '$227-81:3$' }),
      S('b)', 'number', 276, 0.75, ['$3^2\\cdot2=9\\cdot2=18$ nên $62-18=44$.', '$(-40)+44=4$.', '$280-4=276$.'], '280-((-40)+(62-3**2*2))', { q: '$280-[(-40)+(62-3^2\\cdot2)]$' }),
      S('c)', 'number', 79000, 0.5, ['Số tiền bạn Minh phải trả: $5\\cdot5000+6\\cdot9000=25\\,000+54\\,000=79\\,000$ (đồng). (Nhập số liền, không dấu chấm.)'], '5*5000+6*9000',
        { q: 'Một nhà sách có giá bán lẻ 1 cây bút bi giá 5000 đồng, 1 cuốn tập giá 9000 đồng. Hỏi bạn Minh đến nhà sách mua 5 cây bút bi và 6 cuốn tập thì phải trả bao nhiêu tiền (đơn vị đồng)?' })
    ]),
    TL(2, '(1 điểm)', 'Tìm $x$:', [
      S('a)', 'number', 5, 0.5, ['$12+x=51:3=17$.', '$x=17-12=5$.'], '51/3-12', { q: '$3(12+x)=51$' }),
      S('b)', 'number', 24, 0.5, ['$x\\vdots8$, $x\\vdots12$ và $x$ nhỏ nhất (khác $0$) nên $x=BCNN(8;12)$.', '$8=2^3$; $12=2^2\\cdot3$ nên $BCNN(8;12)=2^3\\cdot3=24$.'],
        '(()=>{for(let x=1;;x++)if(x%8==0&&x%12==0)return x})()', { q: '$x\\vdots8$, $x\\vdots12$ và $x$ nhỏ nhất (khác 0)' })
    ]),
    TL(3, '(1 điểm)', 'Biểu đồ tranh dưới đây cho biết số hoa điểm 10 của các bạn học sinh nữ tổ 2 lớp 6A.', [
      S('a)', 'text', 'Lan', 0.25, ['Lan có 5 biểu tượng, nhiều nhất.'], '(()=>{const d={Phương:2,Thúy:1,Hằng:4,Ngọc:3,Lan:5};return Object.keys(d).sort((x,y)=>d[y]-d[x])[0]})()', { q: 'Bạn nào có nhiều hoa điểm 10 nhất? (nhập tên)', hint: 'Tên bạn' }),
      S('a)', 'text', 'Thúy', 0.25, ['Thúy có 1 biểu tượng, ít nhất.'], '(()=>{const d={Phương:2,Thúy:1,Hằng:4,Ngọc:3,Lan:5};return Object.keys(d).sort((x,y)=>d[x]-d[y])[0]})()', { q: 'Bạn nào có ít hoa điểm 10 nhất? (nhập tên)', hint: 'Tên bạn' }),
      S('b)', 'number', 4, 0.5, ['Hằng có $4$ biểu tượng, Phương có $2$ biểu tượng; mỗi biểu tượng bằng $2$ hoa điểm 10.', 'Số hoa Hằng nhiều hơn Phương: $(4-2)\\cdot2=4$ (hoa điểm 10).'], '(4-2)*2', { q: 'Bạn Hằng có nhiều hơn bạn Phương bao nhiêu hoa điểm 10?' })
    ], D9B3),
    TL(4, '(1 điểm)', 'Ông Tư có một khu vườn hình chữ nhật có kích thước như hình vẽ, ở giữa khu vườn ông xây một cái hồ cá hình vuông cạnh $2\\ m$.', [
      S('a)', 'number', 4, 0.5, ['Diện tích hồ cá: $2\\cdot2=4\\ (m^2)$.'], '2*2', { q: 'Tính diện tích của hồ cá (đơn vị m²)' }),
      S('b)', 'number', 62, 0.5, ['Diện tích cả khu vườn: $11\\cdot6=66\\ (m^2)$.', 'Diện tích phần còn lại (phần gạch chéo): $66-4=62\\ (m^2)$.'], '11*6-2*2', { q: 'Tính diện tích phần còn lại của khu vườn (phần gạch chéo) (đơn vị m²)' })
    ], D9B4)
  ];

  // ================= ĐỀ 10 — THCS Hoàng Hoa Thám, Tân Bình (2021–2022) =================
  var D10B5 = '<svg viewBox="0 0 330 200" width="330" role="img" aria-label="Mảnh vườn hình chữ nhật dài 30 m, rộng 16 m; ở giữa có ao hình vuông cạnh 9 m">' +
    '<g ' + G + '><rect x="50" y="28" width="240" height="128"/><rect x="134" y="56" width="72" height="72" fill="#bbb"/></g>' +
    '<g ' + T + ' text-anchor="middle"><text x="170" y="18">30 m</text></g>' +
    '<g ' + T + ' text-anchor="end"><text x="42" y="97">16 m</text></g><g ' + T + '><text x="213" y="97">9 m</text></g></svg>';
  var D10B6 = (function () {
    var rows = [['Hai', 6], ['Ba', 3.5], ['Tư', 5], ['Năm', 4.5], ['Sáu', 4], ['Bảy', 8]], s, i, j, y;
    function apple(x, cy, half) {
      var body = half ? '<path d="M' + x + ' ' + (cy - 8) + ' a9 9 0 0 0 0 18 z" fill="#d33"/>' : '<circle cx="' + x + '" cy="' + (cy + 1) + '" r="9" fill="#d33"/>';
      return body + '<path d="M' + x + ' ' + (cy - 8) + ' q1 -5 6 -5" fill="none" stroke="#2a7" stroke-width="2"/>';
    }
    s = '<svg viewBox="0 0 360 260" width="360" role="img" aria-label="Biểu đồ tranh số táo bán được: thứ Hai 6 quả; thứ Ba 3 quả rưỡi; thứ Tư 5 quả; thứ Năm 4 quả rưỡi; thứ Sáu 4 quả; thứ Bảy 8 quả; mỗi quả bằng 10 kg, nửa quả bằng 5 kg">' +
      '<g ' + G + ' stroke-width="1.5"><rect x="10" y="10" width="340" height="210"/><line x1="90" y1="10" x2="90" y2="220"/>';
    for (i = 0; i < 6; i++) s += '<line x1="10" y1="' + (40 + i * 30) + '" x2="350" y2="' + (40 + i * 30) + '"/>';
    s += '</g><g ' + T + ' font-weight="bold" text-anchor="middle"><text x="50" y="30">Thứ</text><text x="220" y="30">Số ki-lô-gam táo bán được</text></g>';
    for (i = 0; i < rows.length; i++) {
      y = 55 + i * 30;
      s += '<g ' + T + ' text-anchor="middle"><text x="50" y="' + (y + 5) + '">' + rows[i][0] + '</text></g>';
      for (j = 0; j < Math.floor(rows[i][1]); j++) s += apple(108 + j * 28, y, false);
      if (rows[i][1] % 1) s += apple(108 + j * 28, y, true);
    }
    s += apple(100, 242, false) + apple(200, 242, true) +
      '<g ' + T + '><text x="115" y="247">= 10 kg;</text><text x="208" y="247">= 5 kg</text></g></svg>';
    return s;
  })();

  var de10 = [
    TL(1, '(3 điểm)', 'Thực hiện phép tính (tính hợp lí nếu có thể):', [
      S('a)', 'number', 2300, 1, ['Đặt thừa số chung: $23\\cdot15+23\\cdot85=23\\cdot(15+85)$.', '$=23\\cdot100=2300$.'], '23*15+23*85', { q: '$23\\cdot15+23\\cdot85$' }),
      S('b)', 'number', 50, 1, ['$37+23=60$.', '$60+(-10)=50$.'], '37+23+(-10)', { q: '$37+23+(-10)$' }),
      S('c)', 'number', 101, 1, ['$4^2=16$ và $2021^0=1$.', '$16:2=8$.', '$108-8+1=101$.'], '108-4**2/2+2021**0', { q: '$108-4^2:2+2021^0$' })
    ]),
    TL(2, '(1,5 điểm)', 'Tìm số tự nhiên $x$, biết:', [
      S('a)', 'number', 19, 0.75, ['$28-x=3^2=9$.', '$x=28-9=19$.'], '28-3**2', { q: '$28-x=3^2$' }),
      S('b)', 'number', 20, 0.75, ['$x+6=18+8=26$.', '$x=26-6=20$.'], '18+8-6', { q: '$(x+6)-8=18$' })
    ]),
    TL(3, '(1 điểm)', 'Một con diều hình thoi có hai đường chéo lần lượt là $5\\ dm$ và $8\\ dm$. Tính diện tích con diều. Biết diện tích hình thoi có độ dài hai đường chéo $m$ và $n$ là $S=\\dfrac{m\\cdot n}{2}$.', [
      S('', 'number', 20, 1, ['Diện tích con diều: $5\\cdot8:2=20\\ (dm^2)$.'], '5*8/2', { q: 'Diện tích con diều (đơn vị dm²)' })
    ]),
    TL(4, '(1,5 điểm)', 'Một kiện hoa hồng có khoảng $100$ đến $150$ bông. Người ta bó thành từng bó $10$ bông, $12$ bông đều vừa đủ. Hỏi kiện hoa hồng có tổng cộng bao nhiêu bông?', [
      S('', 'number', 120, 1.5, ['Số bông là một bội chung của $10$ và $12$.', '$10=2\\cdot5$; $12=2^2\\cdot3$ nên $BCNN(10;12)=2^2\\cdot3\\cdot5=60$.', '$BC(10;12)=B(60)=\\{0;60;120;180;\\ldots\\}$.', 'Vì số bông từ $100$ đến $150$ nên kiện hoa có $120$ bông.'],
        '(()=>{for(let n=100;n<=150;n++)if(n%10==0&&n%12==0)return n})()', { q: 'Số bông hoa hồng' })
    ]),
    TL(5, '(1,5 điểm)', 'Cô Hương có một mảnh vườn hình chữ nhật với chiều dài $30\\ m$, chiều rộng $16\\ m$. Giữa mảnh vườn có một cái ao hình vuông cạnh $9\\ m$ dùng để nuôi cá, phần còn lại của mảnh vườn cô Hương dùng để trồng cam.', [
      S('a)', 'number', 399, 1, ['Diện tích mảnh vườn: $30\\cdot16=480\\ (m^2)$.', 'Diện tích ao: $9^2=81\\ (m^2)$.', 'Diện tích trồng cam: $480-81=399\\ (m^2)$.'], '30*16-9*9', { q: 'Tính diện tích trồng cam (đơn vị m²)' }),
      S('b)', 'number', 92, 0.5, ['Tấm lưới rào quanh vườn dài ít nhất bằng chu vi mảnh vườn.', '$2\\cdot(30+16)=92\\ (m)$.'], '2*(30+16)', { q: 'Cô Hương dự định mua một tấm lưới để rào xung quanh khu vườn. Hỏi cô cần phải mua tấm lưới dài ít nhất là bao nhiêu mét?' })
    ], D10B5),
    TL(6, '(1,5 điểm)', 'Biểu đồ tranh dưới đây cho biết khối lượng táo một cửa hàng bán được của các ngày trong tuần:', [
      S('a)', 'list', '60;35;50;45;40;80', 0.75, ['Mỗi quả táo là $10\\ kg$, nửa quả là $5\\ kg$.', 'Thứ Hai: 60; Thứ Ba: 35; Thứ Tư: 50; Thứ Năm: 45; Thứ Sáu: 40; Thứ Bảy: 80 (kg).'], '[6,3.5,5,4.5,4,8].map(n=>n*10).join(";")',
        { q: 'Lập bảng thống kê: nhập số kg táo bán được từ thứ Hai đến thứ Bảy (6 số, cách nhau bằng dấu ;)' }),
      S('b)', 'text', 'Thứ Bảy', 0.25, ['Thứ Bảy bán được $80\\ kg$, nhiều nhất.'], '(()=>{const d=[60,35,50,45,40,80];return ["Thứ Hai","Thứ Ba","Thứ Tư","Thứ Năm","Thứ Sáu","Thứ Bảy"][d.indexOf(Math.max(...d))]})()',
        { q: 'Ngày nào cửa hàng bán được khối lượng táo nhiều nhất?', hint: 'Viết bằng chữ, VD: Thứ Hai' }),
      S('c)', 'text', 'Thứ Ba', 0.25, ['Thứ Ba bán được $35\\ kg$, ít nhất.'], '(()=>{const d=[60,35,50,45,40,80];return ["Thứ Hai","Thứ Ba","Thứ Tư","Thứ Năm","Thứ Sáu","Thứ Bảy"][d.indexOf(Math.min(...d))]})()',
        { q: 'Ngày nào cửa hàng bán được khối lượng táo ít nhất?', hint: 'Viết bằng chữ, VD: Thứ Hai' }),
      S('d)', 'number', 310, 0.25, ['$60+35+50+45+40+80=310\\ (kg)$.'], '60+35+50+45+40+80', { q: 'Tính tổng khối lượng táo cửa hàng bán được trong 6 ngày (đơn vị kg)' })
    ], D10B6)
  ];

  window.EXAMS = [
    { id: 1, title: 'Đề thi học kì I — Đề số 1', minutes: 90, items: de1 },
    { id: 2, title: 'Đề thi học kì I — Đề số 2', minutes: 90, items: de2 },
    { id: 3, title: 'Đề thi học kì I — Đề số 3', minutes: 90, items: de3 },
    { id: 4, title: 'Đề thi học kì I — Đề số 4', minutes: 90, items: de4 },
    { id: 5, title: 'Đề thi học kì I — Đề số 5', minutes: 90, items: de5 },
    { id: 6, title: 'Đề thi học kì I — Đề số 6', minutes: 90, items: de6 },
    { id: 7, title: 'Đề thi học kì I — Đề số 7', minutes: 90, items: de7 },
    { id: 8, title: 'Đề thi học kì I — Đề số 8', minutes: 90, items: de8 },
    { id: 9, title: 'Đề thi học kì I — THCS Quang Trung (2021–2022)', minutes: 90, items: de9 },
    { id: 10, title: 'Đề thi học kì I — THCS Hoàng Hoa Thám (2021–2022)', minutes: 90, items: de10 }
  ];
})();
