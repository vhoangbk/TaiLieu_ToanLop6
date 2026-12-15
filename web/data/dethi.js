// Đề thi thử Học kì I — Toán 6. Nguồn: 05_DeThi/*.pdf (loigiaihay.com).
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

  window.EXAMS = [
    { id: 1, title: 'Đề thi học kì I — Đề số 1', minutes: 90, items: de1 },
    { id: 2, title: 'Đề thi học kì I — Đề số 2', minutes: 90, items: de2 }
  ];
})();
