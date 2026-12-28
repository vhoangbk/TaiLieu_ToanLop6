(function () {
  var q = Author.q, T = Author.topic, C = 6;

  // Các hàm vẽ hình minh họa (SVG). Số đo ghi trên hình lấy từ tham số truyền vào.
  function svg(w, h, label, body) {
    return '<div class="fig"><svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" role="img" aria-label="' + label + '" fill="none" stroke="currentColor" stroke-width="1.5">' + body + '</svg></div>';
  }
  function poly(p) { return '<polygon points="' + p + '"/>'; }
  function dash(x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke-dasharray="5 4"/>'; }
  function txt(x, y, s, anchor) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" fill="currentColor" stroke="none" font-size="14">' + s + '</text>'; }

  // Hình chữ nhật W×H khuyết góc trên bên phải một hình chữ nhật nw×nh
  function lShape(W, H, nw, nh) {
    var k = 240 / W, x0 = 50, y0 = 20, x1 = x0 + (W - nw) * k, x2 = x0 + W * k, y1 = y0 + nh * k, y2 = y0 + H * k;
    return svg(x2 + 50, y2 + 30, 'Mảnh đất hình chữ L',
      poly([x0, y0, x1, y0, x1, y1, x2, y1, x2, y2, x0, y2].join(' ')) + dash(x1, y0, x2, y0) + dash(x2, y0, x2, y1) +
      txt((x0 + x2) / 2, y2 + 20, W + ' m') + txt(x0 - 8, (y0 + y2) / 2, H + ' m', 'end') +
      txt((x1 + x2) / 2, y1 - 6, nw + ' m') + txt(x1 + 8, (y0 + y1) / 2 - 4, nh + ' m', 'start'));
  }
  // Hình thang cân đáy bé a, đáy lớn b, chiều cao h, cạnh bên c
  function trap(a, b, h, c) {
    var k = 240 / b, x0 = 45, x3 = x0 + b * k, x1 = x0 + (b - a) / 2 * k, x2 = x1 + a * k, y0 = 28, y1 = y0 + Math.max(h * k, 60);
    return svg(x3 + 60, y1 + 30, 'Hình thang cân',
      poly([x1, y0, x2, y0, x3, y1, x0, y1].join(' ')) + dash(x1, y0, x1, y1) +
      txt((x1 + x2) / 2, y0 - 8, a + ' cm') + txt((x0 + x3) / 2, y1 + 20, b + ' cm') +
      txt(x1 + 6, (y0 + y1) / 2 + 5, h + ' cm', 'start') + txt((x2 + x3) / 2 + 8, (y0 + y1) / 2, c + ' cm', 'start'));
  }
  // Hình bình hành đáy a, cạnh bên s, chiều cao h
  function para(a, s, h) {
    var k = 220 / a, off = Math.sqrt(s * s - h * h) * k, x0 = 20, y0 = 20, y1 = y0 + h * k;
    return svg(x0 + off + a * k + 70, y1 + 30, 'Hình bình hành',
      poly([x0 + off, y0, x0 + off + a * k, y0, x0 + a * k, y1, x0, y1].join(' ')) + dash(x0 + off, y0, x0 + off, y1) +
      txt(x0 + a * k / 2, y1 + 20, a + ' cm') + txt(x0 + off + 6, (y0 + y1) / 2 + 5, h + ' cm', 'start') +
      txt(x0 + a * k + off / 2 + 8, (y0 + y1) / 2 + 5, s + ' cm', 'start'));
  }
  // Hình thoi có hai đường chéo d1 (ngang), d2 (dọc), cạnh s
  function rhombus(d1, d2, s) {
    var k = 220 / d1, cx = 140, cy = d2 * k / 2 + 16, rx = d1 * k / 2, ry = d2 * k / 2;
    return svg(290, cy + ry + 16, 'Hình thoi và hai đường chéo',
      poly([cx - rx, cy, cx, cy - ry, cx + rx, cy, cx, cy + ry].join(' ')) + dash(cx - rx, cy, cx + rx, cy) + dash(cx, cy - ry, cx, cy + ry) +
      txt(cx - rx / 2, cy - 6, (d1 / 2) + ' cm') + txt(cx + 6, cy - ry / 2 + 8, (d2 / 2) + ' cm', 'start') +
      txt(cx + rx / 2 + 8, cy + ry / 2 + 16, s + ' cm', 'start'));
  }

  var SAN = svg(340, 230, 'Sân chữ nhật có bồn hoa hình vuông',
    poly('50 20 290 20 290 180 50 180') + poly('110 70 170 70 170 130 110 130') +
    txt(170, 202, '12 m') + txt(42, 105, '8 m', 'end') + txt(140, 62, '3 m') + txt(140, 105, 'Bồn hoa'));
  var LOIDI = svg(370, 220, 'Khu vườn chữ nhật có lối đi rộng 1 m bao quanh bên trong',
    poly('40 20 300 20 300 176 40 176') + poly('53 33 287 33 287 163 53 163') +
    txt(170, 198, '20 m') + txt(32, 103, '12 m', 'end') + txt(170, 103, 'Trồng cây') + txt(306, 30, 'lối 1 m', 'start'));
  var NHA = svg(320, 250, 'Hình gồm một hình chữ nhật và một hình thang cân ở phía trên',
    poly('100 30 196 30 244 102 52 102') + poly('52 102 244 102 244 222 52 222') + dash(100, 30, 100, 102) +
    txt(148, 22, '4 m') + txt(148, 118, '8 m') + txt(106, 70, '3 m', 'start') + txt(44, 166, '5 m', 'end'));
  var CHU_U = svg(340, 220, 'Hình chữ nhật bị khuyết một hình chữ nhật ở giữa cạnh trên',
    poly('50 20 130 20 130 80 210 80 210 20 290 20 290 180 50 180') + dash(130, 20, 210, 20) +
    txt(170, 202, '12 m') + txt(42, 105, '8 m', 'end') + txt(170, 98, '4 m') + txt(216, 56, '3 m', 'start'));
  var LOINGANG = svg(360, 240, 'Vườn chữ nhật có một lối đi thẳng cắt ngang theo chiều rộng',
    poly('40 20 340 20 340 200 40 200') + dash(180, 20, 180, 200) + dash(200, 20, 200, 200) +
    txt(190, 222, '15 m') + txt(32, 115, '10 m', 'end') + txt(190, 14, '1 m') + txt(110, 115, 'Rau') + txt(270, 115, 'Rau'));
  var LUCGIAC = svg(260, 210, 'Lục giác đều chia thành 6 tam giác đều',
    poly('220 105 175 183 85 183 40 105 85 27 175 27') +
    '<path d="M40 105H220M85 27L175 183M175 27L85 183"/>' + txt(138, 100, 'O', 'start') + txt(130, 201, '4 cm'));

  window.CHAPTERS.push({ id: 6, title: 'Hình phẳng trong thực tiễn', topics: [

    T(C, 1, 'Nhận biết hình; chu vi tam giác đều, lục giác đều', 'Nhận biết',
      '"hình nào có bốn cạnh bằng nhau", "đường chéo", "tam giác đều cạnh ...".',
      'Đối chiếu tính chất về cạnh, góc, đường chéo. Tam giác đều: $P=3a$; lục giác đều: $P=6a$.',
      '"Đều" nghĩa là mọi cạnh bằng nhau và mọi góc bằng nhau.',
      'Nhầm tính chất đường chéo của hình thoi (vuông góc) và hình chữ nhật (bằng nhau).', [
        q('NB', 'Mỗi góc của tam giác đều bằng bao nhiêu độ?', 'number', '60',
          ['Tam giác đều có ba góc bằng nhau.', 'Mỗi góc bằng $60^\\circ$.'], '180/3'),
        q('NB', 'Tính chu vi tam giác đều cạnh $6$ cm (đơn vị cm).', 'number', '18',
          ['$P=3a=3\\cdot6$.', '$=18$ (cm).'], '3*6'),
        q('NB', 'Tính chu vi lục giác đều cạnh $4$ cm (đơn vị cm).', 'number', '24',
          ['$P=6a=6\\cdot4$.', '$=24$ (cm).'], '6*4'),
        q('NB', 'Hình nào sau đây luôn có hai đường chéo vuông góc với nhau?', 'choice', '2',
          ['Hình thoi có hai đường chéo vuông góc với nhau.'], null,
          { choices: ['Hình chữ nhật', 'Hình thoi', 'Hình bình hành', 'Hình thang cân'] }),
        q('NB', 'Hình nào sau đây có bốn góc vuông và bốn cạnh bằng nhau?', 'choice', '1',
          ['Hình vuông có bốn góc vuông và bốn cạnh bằng nhau.'], null,
          { choices: ['Hình vuông', 'Hình chữ nhật', 'Hình thoi', 'Hình thang cân'] }),
        q('NB', 'Lục giác đều có bao nhiêu đường chéo chính?', 'number', '3',
          ['Đường chéo chính nối hai đỉnh đối diện.', 'Có 6 đỉnh nên có $6:2=3$ đường chéo chính.'], '6/2'),
        q('TH', 'Một tam giác đều có chu vi $27$ cm. Độ dài mỗi cạnh là bao nhiêu cm?', 'number', '9',
          ['$a=P:3=27:3$.', '$=9$ (cm).'], '27/3'),
        q('TH', 'Khẳng định nào sau đây là sai?', 'choice', '4',
          ['Hình bình hành nói chung có hai đường chéo không bằng nhau.'], null,
          { choices: ['Hình chữ nhật có hai đường chéo bằng nhau', 'Hình thang cân có hai cạnh bên bằng nhau', 'Hình thoi có bốn cạnh bằng nhau', 'Hình bình hành luôn có hai đường chéo bằng nhau'] })
      ]),

    T(C, 2, 'Chu vi và diện tích hình chữ nhật, hình vuông', 'Nhận biết / Thông hiểu',
      '"chữ nhật", "hình vuông", "chu vi", "diện tích".',
      'Hình chữ nhật: $P=2(a+b)$, $S=ab$. Hình vuông: $P=4a$, $S=a^2$. Biết chu vi thì tìm nửa chu vi $a+b$.',
      'Chu vi dùng đơn vị độ dài, diện tích dùng đơn vị bình phương.',
      'Nhầm chu vi với diện tích; quên chia đôi khi tìm nửa chu vi.', [
        q('NB', 'Hình chữ nhật dài $12$ cm, rộng $5$ cm. Tính chu vi (đơn vị cm).', 'number', '34',
          ['$P=2(12+5)$.', '$=34$ (cm).'], '2*(12+5)'),
        q('NB', 'Hình chữ nhật dài $12$ cm, rộng $5$ cm. Tính diện tích (đơn vị cm²).', 'number', '60',
          ['$S=12\\cdot5$.', '$=60$ (cm²).'], '12*5'),
        q('NB', 'Hình vuông cạnh $9$ m có diện tích bao nhiêu m²?', 'number', '81',
          ['$S=a^2=9^2$.', '$=81$ (m²).'], '9*9'),
        q('TH', 'Hình vuông có chu vi $28$ cm. Diện tích của nó là bao nhiêu cm²?', 'number', '49',
          ['Cạnh: $28:4=7$ (cm).', 'Diện tích: $7^2=49$ (cm²).'], '(28/4)**2'),
        q('TH', 'Hình chữ nhật có diện tích $96$ m², chiều dài $12$ m. Tính chiều rộng (đơn vị m).', 'number', '8',
          ['$b=S:a=96:12$.', '$=8$ (m).'], '96/12'),
        q('TH', 'Hình chữ nhật có chu vi $40$ cm, chiều rộng $7$ cm. Tính chiều dài (đơn vị cm).', 'number', '13',
          ['Nửa chu vi: $40:2=20$.', 'Chiều dài: $20-7=13$ (cm).'], '40/2-7'),
        q('VD', 'Hình chữ nhật có chu vi $30$ cm, chiều dài hơn chiều rộng $3$ cm. Tính diện tích (đơn vị cm²).', 'number', '54',
          ['Nửa chu vi: $15$.', 'Chiều dài: $(15+3):2=9$; chiều rộng: $6$.', '$S=9\\cdot6=54$ (cm²).'], '((15+3)/2)*((15-3)/2)',
          { mistake: 'Dùng cả chu vi $30$ làm tổng hai cạnh.' }),
        q('VD', 'Hình chữ nhật có chiều dài gấp $3$ lần chiều rộng, chu vi $64$ m. Tính diện tích (đơn vị m²).', 'number', '192',
          ['Nửa chu vi: $32$, gồm $4$ phần bằng nhau.', 'Chiều rộng: $32:4=8$; chiều dài: $24$.', '$S=24\\cdot8=192$ (m²).'], '(32/4)*(32/4*3)')
      ]),

    T(C, 3, 'Hình thoi: chu vi và diện tích', 'Thông hiểu',
      '"hình thoi", "đường chéo".',
      '$P=4a$; $S=\\dfrac{d_1\\cdot d_2}{2}$; tìm đường chéo: $d_2=2S:d_1$.',
      'Diện tích hình thoi bằng nửa diện tích hình chữ nhật có hai kích thước là hai đường chéo.',
      'Quên chia 2 khi tính diện tích; dùng cạnh thay cho đường chéo.', [
        q('NB', 'Hình thoi cạnh $7$ cm có chu vi bao nhiêu cm?', 'number', '28',
          ['$P=4a=4\\cdot7$.', '$=28$ (cm).'], '4*7'),
        q('NB', 'Hình thoi có hai đường chéo $10$ cm và $6$ cm. Tính diện tích (đơn vị cm²).', 'number', '30',
          ['$S=\\dfrac{10\\cdot6}{2}$.', '$=30$ (cm²).'], '10*6/2'),
        q('TH', 'Hình thoi có chu vi $52$ m. Độ dài mỗi cạnh là bao nhiêu mét?', 'number', '13',
          ['$a=52:4$.', '$=13$ (m).'], '52/4'),
        q('TH', 'Hình thoi có diện tích $48$ cm², một đường chéo dài $12$ cm. Tính đường chéo còn lại (đơn vị cm).', 'number', '8',
          ['$d_2=2S:d_1=96:12$.', '$=8$ (cm).'], '2*48/12',
          { mistake: 'Lấy $48:12=4$ mà quên nhân đôi diện tích.' }),
        q('TH', 'Cho hình thoi như hình vẽ (các đường nét đứt là nửa đường chéo). Tính diện tích hình thoi (đơn vị cm²).' + rhombus(16, 12, 10), 'number', '96',
          ['Hai đường chéo dài $2\\cdot8=16$ cm và $2\\cdot6=12$ cm.', '$S=\\dfrac{16\\cdot12}{2}=96$ (cm²).'], '16*12/2',
          { mistake: 'Dùng nửa đường chéo làm đường chéo.' }),
        q('TH', 'Cho hình thoi như hình vẽ. Tính chu vi hình thoi (đơn vị cm).' + rhombus(16, 12, 10), 'number', '40',
          ['Cạnh hình thoi dài $10$ cm.', '$P=4\\cdot10=40$ (cm).'], '4*10'),
        q('VD', 'Một mảnh bìa hình thoi có hai đường chéo $4$ dm và $30$ cm. Tính diện tích (đơn vị cm²).', 'number', '600',
          ['Đổi $4$ dm $=40$ cm.', '$S=\\dfrac{40\\cdot30}{2}=600$ (cm²).'], '40*30/2',
          { mistake: 'Không đổi về cùng đơn vị.' }),
        q('VD', 'Hình thoi có đường chéo thứ nhất $18$ cm, đường chéo thứ hai bằng $\\dfrac23$ đường chéo thứ nhất. Tính diện tích (đơn vị cm²).', 'number', '108',
          ['Đường chéo thứ hai: $18\\cdot\\dfrac23=12$ (cm).', '$S=\\dfrac{18\\cdot12}{2}=108$ (cm²).'], '18*(18*2/3)/2')
      ]),

    T(C, 4, 'Hình bình hành', 'Thông hiểu',
      '"hình bình hành", "chiều cao ứng với cạnh".',
      '$S=a\\cdot h$ ($h$ vuông góc với đáy $a$); $P=2(a+b)$; $h=S:a$.',
      'Chiều cao vuông góc với đáy và ngắn hơn cạnh bên.',
      'Lấy cạnh bên thay cho chiều cao.', [
        q('NB', 'Hình bình hành có đáy $12$ cm, chiều cao $5$ cm. Tính diện tích (đơn vị cm²).', 'number', '60',
          ['$S=a\\cdot h=12\\cdot5$.', '$=60$ (cm²).'], '12*5'),
        q('NB', 'Hình bình hành có hai cạnh kề dài $12$ cm và $7$ cm. Tính chu vi (đơn vị cm).', 'number', '38',
          ['$P=2(12+7)$.', '$=38$ (cm).'], '2*(12+7)'),
        q('TH', 'Cho hình bình hành như hình vẽ. Tính diện tích (đơn vị cm²).' + para(15, 10, 8), 'number', '120',
          ['Đáy $15$ cm, chiều cao ứng với đáy là $8$ cm.', '$S=15\\cdot8=120$ (cm²).'], '15*8',
          { mistake: 'Nhân đáy với cạnh bên: $15\\cdot10=150$.' }),
        q('TH', 'Cho hình bình hành như hình vẽ. Tính chu vi (đơn vị cm).' + para(15, 10, 8), 'number', '50',
          ['Hai cạnh kề dài $15$ cm và $10$ cm.', '$P=2(15+10)=50$ (cm).'], '2*(15+10)'),
        q('TH', 'Hình bình hành có diện tích $84$ cm², đáy $14$ cm. Tính chiều cao (đơn vị cm).', 'number', '6',
          ['$h=S:a=84:14$.', '$=6$ (cm).'], '84/14'),
        q('TH', 'Hình bình hành có diện tích $135$ m², chiều cao $9$ m. Tính đáy tương ứng (đơn vị m).', 'number', '15',
          ['$a=S:h=135:9$.', '$=15$ (m).'], '135/9'),
        q('VD', 'Hình bình hành có chu vi $48$ cm, một cạnh dài $15$ cm. Tính cạnh kề với nó (đơn vị cm).', 'number', '9',
          ['Nửa chu vi: $48:2=24$.', 'Cạnh kề: $24-15=9$ (cm).'], '48/2-15'),
        q('VD', 'Mảnh đất hình bình hành có đáy $20$ m, chiều cao bằng một nửa đáy. Mỗi mét vuông thu được $3$ kg rau. Cả mảnh thu được bao nhiêu kg rau?', 'number', '600',
          ['Chiều cao: $20:2=10$ (m).', 'Diện tích: $20\\cdot10=200$ (m²).', 'Số rau: $200\\cdot3=600$ (kg).'], '20*(20/2)*3')
      ]),

    T(C, 5, 'Hình thang cân', 'Thông hiểu / Vận dụng',
      '"hình thang cân", "hai đáy", "cạnh bên".',
      '$S=\\dfrac{(a+b)\\cdot h}{2}$; $P=a+b+2c$ ($a,b$ là hai đáy, $c$ là cạnh bên, $h$ là chiều cao).',
      'Lấy trung bình cộng hai đáy rồi nhân với chiều cao.',
      'Quên chia 2; lấy cạnh bên làm chiều cao; tính chu vi thiếu một cạnh bên.', [
        q('NB', 'Hình thang cân có hai đáy $8$ cm và $14$ cm, chiều cao $4$ cm. Tính diện tích (đơn vị cm²).', 'number', '44',
          ['$S=\\dfrac{(8+14)\\cdot4}{2}$.', '$=44$ (cm²).'], '(8+14)*4/2'),
        q('NB', 'Hình thang cân có hai đáy $8$ cm và $14$ cm, cạnh bên $5$ cm. Tính chu vi (đơn vị cm).', 'number', '32',
          ['$P=8+14+2\\cdot5$.', '$=32$ (cm).'], '8+14+2*5'),
        q('TH', 'Cho hình thang cân như hình vẽ. Tính diện tích (đơn vị cm²).' + trap(6, 12, 4, 5), 'number', '36',
          ['Hai đáy $6$ cm, $12$ cm; chiều cao $4$ cm.', '$S=\\dfrac{(6+12)\\cdot4}{2}=36$ (cm²).'], '(6+12)*4/2',
          { mistake: 'Dùng cạnh bên $5$ cm làm chiều cao.' }),
        q('TH', 'Cho hình thang cân như hình vẽ. Tính chu vi (đơn vị cm).' + trap(6, 12, 4, 5), 'number', '28',
          ['Hai cạnh bên bằng nhau, mỗi cạnh $5$ cm.', '$P=6+12+2\\cdot5=28$ (cm).'], '6+12+2*5',
          { mistake: 'Chỉ cộng một cạnh bên.' }),
        q('TH', 'Hình thang cân có diện tích $60$ m², hai đáy $9$ m và $15$ m. Tính chiều cao (đơn vị m).', 'number', '5',
          ['$h=2S:(a+b)=120:24$.', '$=5$ (m).'], '2*60/(9+15)'),
        q('TH', 'Hình thang cân có chu vi $40$ cm, hai đáy $10$ cm và $18$ cm. Tính cạnh bên (đơn vị cm).', 'number', '6',
          ['Tổng hai cạnh bên: $40-10-18=12$.', 'Mỗi cạnh bên: $12:2=6$ (cm).'], '(40-10-18)/2'),
        q('VD', 'Hình thang cân có đáy lớn $20$ cm, đáy bé bằng $\\dfrac35$ đáy lớn, chiều cao $7$ cm. Tính diện tích (đơn vị cm²).', 'number', '112',
          ['Đáy bé: $20\\cdot\\dfrac35=12$ (cm).', '$S=\\dfrac{(20+12)\\cdot7}{2}=112$ (cm²).'], '(20+20*3/5)*7/2'),
        q('VD', 'Hình thang cân có diện tích $90$ m², chiều cao $6$ m, đáy lớn $18$ m. Tính đáy bé (đơn vị m).', 'number', '12',
          ['Tổng hai đáy: $2\\cdot90:6=30$.', 'Đáy bé: $30-18=12$ (m).'], '2*90/6-18')
      ]),

    T(C, 6, 'Hình ghép, hình khuyết', 'Vận dụng',
      'Hình chữ L, sân có bồn hoa, lối đi trong vườn.',
      'Chia hình thành các hình đơn giản rồi cộng, hoặc bù hình rồi trừ phần khuyết.',
      'Khi khuyết ở góc, chu vi hình chữ L bằng chu vi hình chữ nhật bao ngoài.',
      'Quên trừ phần khuyết; tính sai kích thước phần còn lại.', [
        q('TH', 'Mảnh đất hình chữ L như hình vẽ. Tính diện tích (đơn vị m²).' + lShape(10, 6, 4, 3), 'number', '48',
          ['Hình chữ nhật bao ngoài: $10\\cdot6=60$.', 'Phần khuyết: $4\\cdot3=12$.', '$S=60-12=48$ (m²).'], '10*6-4*3'),
        q('TH', 'Mảnh đất hình chữ L như hình vẽ. Tính chu vi (đơn vị m).' + lShape(10, 6, 4, 3), 'number', '32',
          ['Dời hai cạnh của phần khuyết ra ngoài được hình chữ nhật $10\\times6$.', '$P=2(10+6)=32$ (m).'], '10+3+4+3+6+6',
          { mistake: 'Trừ chu vi phần khuyết khỏi chu vi hình chữ nhật.' }),
        q('TH', 'Sân hình chữ nhật có một bồn hoa hình vuông như hình vẽ. Tính diện tích phần sân còn lại (đơn vị m²).' + SAN, 'number', '87',
          ['Diện tích sân: $12\\cdot8=96$.', 'Diện tích bồn hoa: $3\\cdot3=9$.', 'Còn lại: $96-9=87$ (m²).'], '12*8-3*3'),
        q('VD', 'Khu vườn hình chữ nhật có lối đi rộng $1$ m chạy vòng quanh phía trong như hình vẽ. Tính diện tích lối đi (đơn vị m²).' + LOIDI, 'number', '60',
          ['Phần trồng cây dài $20-2=18$ m, rộng $12-2=10$ m.', 'Diện tích lối đi: $20\\cdot12-18\\cdot10=60$ (m²).'], '20*12-18*10',
          { mistake: 'Mỗi chiều chỉ trừ $1$ m thay vì $2$ m.' }),
        q('VD', 'Một bức tường gồm phần hình chữ nhật và phần hình thang cân ở trên như hình vẽ. Tính diện tích cả bức tường (đơn vị m²).' + NHA, 'number', '58',
          ['Phần chữ nhật: $8\\cdot5=40$.', 'Phần thang cân: $\\dfrac{(4+8)\\cdot3}{2}=18$.', 'Tổng: $40+18=58$ (m²).'], '8*5+(4+8)*3/2'),
        q('VD', 'Mảnh đất có dạng như hình vẽ. Tính diện tích (đơn vị m²).' + CHU_U, 'number', '84',
          ['Hình chữ nhật bao ngoài: $12\\cdot8=96$.', 'Phần khuyết: $4\\cdot3=12$.', '$S=96-12=84$ (m²).'], '12*8-4*3'),
        q('VD', 'Mảnh đất có dạng như hình vẽ. Tính chu vi (đơn vị m).' + CHU_U, 'number', '46',
          ['Phần khuyết nằm giữa cạnh trên nên chu vi tăng thêm hai cạnh dài $3$ m.', '$P=2(12+8)+2\\cdot3=46$ (m).'], '2*(12+8)+2*3',
          { mistake: 'Cho rằng chu vi bằng chu vi hình chữ nhật bao ngoài như khi khuyết ở góc.' }),
        q('VD', 'Khu vườn hình chữ nhật có một lối đi thẳng rộng $1$ m cắt ngang theo chiều rộng như hình vẽ. Tính diện tích phần trồng rau (đơn vị m²).' + LOINGANG, 'number', '140',
          ['Diện tích vườn: $15\\cdot10=150$.', 'Diện tích lối đi: $1\\cdot10=10$.', 'Trồng rau: $150-10=140$ (m²).'], '15*10-1*10')
      ]),

    T(C, 7, 'Bài toán thực tế: lát gạch, sơn tường, rào vườn', 'Vận dụng',
      '"lát nền", "bao nhiêu viên gạch", "chi phí", "hàng rào".',
      'Tính diện tích hoặc chu vi cần làm, chia cho một đơn vị vật liệu hoặc nhân với đơn giá; đưa về cùng đơn vị.',
      'Mua vật liệu mà chia không hết thì làm tròn lên.',
      'Quên đổi đơn vị; làm tròn xuống khiến thiếu vật liệu.', [
        q('TH', 'Vườn hình chữ nhật $15$ m × $8$ m được rào xung quanh, chừa cổng rộng $2$ m. Hàng rào dài bao nhiêu mét?', 'number', '44',
          ['Chu vi: $2(15+8)=46$.', 'Trừ cổng: $46-2=44$ (m).'], '2*(15+8)-2'),
        q('TH', 'Sàn hình vuông cạnh $4$ m được lát gỗ giá $200$ nghìn đồng mỗi m². Chi phí là bao nhiêu nghìn đồng?', 'number', '3200',
          ['Diện tích: $4^2=16$ (m²).', 'Chi phí: $16\\cdot200=3200$ nghìn đồng.'], '4*4*200'),
        q('VD', 'Nền phòng $6$ m × $4{,}5$ m được lát gạch vuông cạnh $30$ cm. Cần bao nhiêu viên gạch?', 'number', '300',
          ['Đổi: $600$ cm và $450$ cm.', 'Mỗi chiều: $600:30=20$ viên, $450:30=15$ viên.', 'Cần $20\\cdot15=300$ viên.'], '(600/30)*(450/30)',
          { mistake: 'Không đổi mét sang xăng-ti-mét.' }),
        q('VD', 'Cần $130$ viên gạch, mỗi hộp có $8$ viên. Phải mua ít nhất bao nhiêu hộp?', 'number', '17',
          ['$130:8=16$ dư $2$.', 'Phải mua thêm một hộp cho $2$ viên còn lại: $17$ hộp.'], 'Math.ceil(130/8)',
          { mistake: 'Chỉ mua $16$ hộp nên thiếu $2$ viên.' }),
        q('VD', 'Bức tường $5$ m × $3$ m có một cửa sổ $1{,}5$ m × $1$ m. Tính diện tích cần sơn (đơn vị m²).', 'number', '13,5',
          ['Diện tích tường: $5\\cdot3=15$.', 'Cửa sổ: $1{,}5\\cdot1=1{,}5$.', 'Cần sơn: $15-1{,}5=13{,}5$ (m²).'], '5*3-1.5*1'),
        q('VD', 'Mảnh đất hình vuông cạnh $12$ m được rào $3$ vòng dây thép. Cần bao nhiêu mét dây?', 'number', '144',
          ['Chu vi: $4\\cdot12=48$ (m).', '$3$ vòng: $48\\cdot3=144$ (m).'], '4*12*3'),
        q('VD', 'Thửa ruộng hình thang cân có hai đáy $30$ m và $50$ m, chiều cao $20$ m. Mỗi $100$ m² thu được $60$ kg thóc. Cả thửa thu được bao nhiêu kg thóc?', 'number', '480',
          ['Diện tích: $\\dfrac{(30+50)\\cdot20}{2}=800$ (m²).', 'Số thóc: $800:100\\cdot60=480$ (kg).'], '(30+50)*20/2/100*60'),
        q('VD', 'Khung ảnh hình thoi cạnh $25$ cm được viền dây trang trí giá $2$ nghìn đồng mỗi $10$ cm. Viền $4$ khung như vậy hết bao nhiêu nghìn đồng?', 'number', '80',
          ['Mỗi khung cần $4\\cdot25=100$ cm dây.', '$4$ khung cần $400$ cm.', 'Tiền: $400:10\\cdot2=80$ nghìn đồng.'], '4*25*4/10*2')
      ]),

    T(C, 8, 'Thay đổi kích thước, chu vi và diện tích', 'Vận dụng cao (HSG)',
      '"tăng gấp đôi", "giảm một nửa", "diện tích thay đổi thế nào".',
      'Gọi kích thước ban đầu, tính trước và sau rồi so sánh.',
      'Mọi kích thước dài tăng $k$ lần thì chu vi tăng $k$ lần, diện tích tăng $k^2$ lần.',
      'Cho rằng diện tích tăng cùng số lần với cạnh.', [
        q('TH', 'Cạnh hình vuông tăng gấp $3$ lần thì chu vi tăng gấp mấy lần?', 'number', '3',
          ['Chu vi mới: $4\\cdot3a=12a$.', 'So với $4a$ thì gấp $3$ lần.'], '(4*3)/4'),
        q('TH', 'Cạnh hình vuông tăng gấp $3$ lần thì diện tích tăng gấp mấy lần?', 'number', '9',
          ['Diện tích mới: $(3a)^2=9a^2$.', 'Gấp $9$ lần.'], '3**2',
          { mistake: 'Trả lời $3$ lần như chu vi.' }),
        q('TH', 'Chiều dài hình chữ nhật tăng gấp đôi, chiều rộng giữ nguyên. Diện tích tăng gấp mấy lần?', 'number', '2',
          ['$S=2a\\cdot b=2ab$.', 'Gấp $2$ lần.'], '2*1'),
        q('VD', 'Cả chiều dài và chiều rộng hình chữ nhật đều tăng gấp đôi. Diện tích tăng gấp mấy lần?', 'number', '4',
          ['$S=2a\\cdot2b=4ab$.', 'Gấp $4$ lần.'], '2*2'),
        q('VD', 'Hai đường chéo hình thoi đều giảm đi một nửa. Diện tích giảm đi mấy lần?', 'number', '4',
          ['Diện tích mới: $\\dfrac12\\cdot\\dfrac{d_1}{2}\\cdot\\dfrac{d_2}{2}$.', 'Bằng $\\dfrac14$ diện tích cũ, tức giảm $4$ lần.'], '1/(0.5*0.5)'),
        q('VD', 'Hình vuông cạnh $5$ cm được tăng mỗi cạnh thêm $2$ cm. Diện tích tăng thêm bao nhiêu cm²?', 'number', '24',
          ['Diện tích cũ: $25$; diện tích mới: $7^2=49$.', 'Tăng thêm: $49-25=24$ (cm²).'], '7*7-5*5',
          { mistake: 'Lấy $2^2=4$ làm phần tăng thêm.' }),
        q('VD', 'Chiều dài hình chữ nhật tăng $20\\%$, chiều rộng giảm $20\\%$. Diện tích mới bằng bao nhiêu phần trăm diện tích cũ? (chỉ nhập số)', 'number', '96',
          ['$S=1{,}2a\\cdot0{,}8b=0{,}96ab$.', 'Bằng $96\\%$ diện tích cũ.'], '120*80/100',
          { mistake: 'Cho rằng diện tích không đổi.' }),
        q('VD', 'Một hình chữ nhật có chiều rộng $8$ m. Nếu chiều dài tăng thêm $3$ m thì diện tích tăng thêm bao nhiêu m²?', 'number', '24',
          ['Phần tăng thêm là hình chữ nhật $3\\times8$.', '$3\\cdot8=24$ (m²).'], '3*8')
      ]),

    T(C, 9, 'Cực trị và chia hình đều', 'Vận dụng cao (HSG)',
      '"chu vi cho trước, diện tích lớn nhất"; lục giác đều chia thành tam giác.',
      'Liệt kê các cặp số tự nhiên có tổng bằng nửa chu vi rồi so sánh tích; lục giác đều gồm 6 tam giác đều bằng nhau.',
      'Hai số có tổng không đổi thì tích lớn nhất khi chúng gần nhau nhất.',
      'Xét thiếu trường hợp.', [
        q('TH', 'Lục giác đều cạnh $4$ cm được chia thành $6$ tam giác đều như hình vẽ. Mỗi tam giác đó có chu vi bao nhiêu cm?' + LUCGIAC, 'number', '12',
          ['Mỗi tam giác đều có cạnh $4$ cm.', 'Chu vi: $3\\cdot4=12$ (cm).'], '3*4'),
        q('TH', 'Lục giác đều ở hình vẽ có đường chéo chính dài bao nhiêu cm?' + LUCGIAC, 'number', '8',
          ['Đường chéo chính gồm hai cạnh của hai tam giác đều.', '$2\\cdot4=8$ (cm).'], '2*4'),
        q('VD', 'Lục giác đều được chia thành $6$ tam giác đều, mỗi tam giác có diện tích $5$ cm². Diện tích lục giác là bao nhiêu cm²?', 'number', '30',
          ['$S=6\\cdot5$.', '$=30$ (cm²).'], '6*5'),
        q('VD', 'Trong các hình chữ nhật có chu vi $20$ cm và cạnh là số tự nhiên (cm), diện tích lớn nhất là bao nhiêu cm²?', 'number', '25',
          ['Nửa chu vi bằng $10$.', 'Các tích: $9;\\ 16;\\ 21;\\ 24;\\ 25$.', 'Lớn nhất là $25$ khi hình là hình vuông.'], 'Math.max(...[1,2,3,4,5,6,7,8,9].map(a=>a*(10-a)))'),
        q('VD', 'Trong các hình chữ nhật có chu vi $26$ m và cạnh là số tự nhiên (m), diện tích lớn nhất là bao nhiêu m²?', 'number', '42',
          ['Nửa chu vi bằng $13$.', 'Hai cạnh gần nhau nhất là $6$ và $7$.', '$S=6\\cdot7=42$ (m²).'], 'Math.max(...Array.from({length:12},(_,i)=>(i+1)*(12-i)))'),
        q('VD', 'Trong các hình chữ nhật có diện tích $36$ cm² và cạnh là số tự nhiên (cm), chu vi nhỏ nhất là bao nhiêu cm?', 'number', '24',
          ['Các cặp cạnh: $1\\times36;\\ 2\\times18;\\ 3\\times12;\\ 4\\times9;\\ 6\\times6$.', 'Chu vi nhỏ nhất khi là hình vuông cạnh $6$: $4\\cdot6=24$ (cm).'], 'Math.min(...[1,2,3,4,6].map(a=>2*(a+36/a)))'),
        q('VD', 'Có bao nhiêu hình chữ nhật khác nhau có diện tích $24$ cm², cạnh là số tự nhiên (cm)?', 'number', '4',
          ['Các cặp: $1\\times24;\\ 2\\times12;\\ 3\\times8;\\ 4\\times6$.', 'Có $4$ hình.'], '[1,2,3,4].filter(a=>24%a===0).length',
          { mistake: 'Đếm $4\\times6$ và $6\\times4$ là hai hình.' }),
        q('VD', 'Chia một hình vuông cạnh $12$ cm thành các hình vuông nhỏ cạnh $3$ cm. Được bao nhiêu hình vuông nhỏ?', 'number', '16',
          ['Mỗi chiều có $12:3=4$ hình.', 'Tổng cộng $4\\cdot4=16$ hình.'], '(12/3)**2')
      ]),

    T(C, 10, 'Luyện tập tổng hợp', 'Nhận biết → Vận dụng',
      'Bài trộn cả 9 dạng của chương: nhận ra loại hình và đại lượng cần tính trước khi làm.',
      'Vẽ hình, ghi số đo, đổi về cùng đơn vị, chọn đúng công thức.',
      'Tính xong kiểm tra đơn vị: chu vi là đơn vị độ dài, diện tích là đơn vị bình phương.',
      'Nhầm chu vi với diện tích; quên chia 2; lấy cạnh bên làm chiều cao; quên đổi đơn vị.', [
        q('NB', 'Hình nào sau đây có hai cạnh đáy song song và hai đường chéo bằng nhau, nhưng hai đáy không bằng nhau?', 'choice', '3',
          ['Đó là hình thang cân.'], null,
          { choices: ['Hình bình hành', 'Hình thoi', 'Hình thang cân', 'Lục giác đều'] }),
        q('NB', 'Hình vuông cạnh $11$ cm có chu vi bao nhiêu cm?', 'number', '44',
          ['$P=4\\cdot11=44$ (cm).'], '4*11'),
        q('NB', 'Hình thoi có hai đường chéo $14$ cm và $9$ cm. Tính diện tích (đơn vị cm²).', 'number', '63',
          ['$S=\\dfrac{14\\cdot9}{2}=63$ (cm²).'], '14*9/2'),
        q('NB', 'Hình bình hành có đáy $25$ m, chiều cao $16$ m. Tính diện tích (đơn vị m²).', 'number', '400',
          ['$S=25\\cdot16=400$ (m²).'], '25*16'),
        q('NB', 'Hình thang cân có hai đáy $5$ cm, $11$ cm và chiều cao $6$ cm. Tính diện tích (đơn vị cm²).', 'number', '48',
          ['$S=\\dfrac{(5+11)\\cdot6}{2}=48$ (cm²).'], '(5+11)*6/2'),
        q('NB', 'Lục giác đều có chu vi $42$ cm. Mỗi cạnh dài bao nhiêu cm?', 'number', '7',
          ['$a=42:6=7$ (cm).'], '42/6'),
        q('TH', 'Hình chữ nhật có chu vi $46$ cm, chiều dài $14$ cm. Tính diện tích (đơn vị cm²).', 'number', '126',
          ['Chiều rộng: $46:2-14=9$ (cm).', '$S=14\\cdot9=126$ (cm²).'], '14*(46/2-14)'),
        q('TH', 'Hình thoi có diện tích $70$ dm², một đường chéo dài $10$ dm. Tính đường chéo còn lại (đơn vị dm).', 'number', '14',
          ['$d_2=2\\cdot70:10=14$ (dm).'], '2*70/10'),
        q('TH', 'Hình bình hành có đáy $1{,}8$ m, chiều cao $50$ cm. Tính diện tích (đơn vị cm²).', 'number', '9000',
          ['Đổi $1{,}8$ m $=180$ cm.', '$S=180\\cdot50=9000$ (cm²).'], '180*50',
          { mistake: 'Không đổi về cùng đơn vị.' }),
        q('TH', 'Cho hình thang cân như hình vẽ. Tính chu vi (đơn vị cm).' + trap(10, 18, 3, 5), 'number', '38',
          ['$P=10+18+2\\cdot5=38$ (cm).'], '10+18+2*5'),
        q('TH', 'Mảnh đất hình chữ L như hình vẽ. Tính diện tích (đơn vị m²).' + lShape(9, 7, 5, 4), 'number', '43',
          ['$S=9\\cdot7-5\\cdot4=43$ (m²).'], '9*7-5*4'),
        q('TH', 'Mặt bàn hình chữ nhật $120$ cm × $80$ cm được dán viền quanh mép. Cần bao nhiêu mét viền?', 'number', '4',
          ['Chu vi: $2(120+80)=400$ (cm).', 'Đổi: $400$ cm $=4$ m.'], '2*(120+80)/100'),
        q('TH', 'Cạnh hình vuông tăng gấp $5$ lần thì diện tích tăng gấp mấy lần?', 'number', '25',
          ['$(5a)^2=25a^2$, gấp $25$ lần.'], '5**2'),
        q('TH', 'Trong các hình chữ nhật có chu vi $16$ cm và cạnh là số tự nhiên (cm), diện tích lớn nhất là bao nhiêu cm²?', 'number', '16',
          ['Nửa chu vi bằng $8$.', 'Lớn nhất khi hai cạnh đều bằng $4$: $S=16$ (cm²).'], 'Math.max(...[1,2,3,4,5,6,7].map(a=>a*(8-a)))'),
        q('VD', 'Cho hình thang cân như hình vẽ. Người ta trồng hoa trên đó, mỗi cm² cần $2$ hạt giống. Cần bao nhiêu hạt giống?' + trap(10, 18, 3, 5), 'number', '84',
          ['$S=\\dfrac{(10+18)\\cdot3}{2}=42$ (cm²).', 'Số hạt: $42\\cdot2=84$.'], '(10+18)*3/2*2'),
        q('VD', 'Sân hình vuông cạnh $8$ m được lát gạch vuông cạnh $40$ cm. Cần bao nhiêu viên gạch?', 'number', '400',
          ['Đổi $8$ m $=800$ cm.', 'Mỗi chiều $800:40=20$ viên, cần $20\\cdot20=400$ viên.'], '(800/40)**2'),
        q('VD', 'Vườn hình chữ nhật $14$ m × $9$ m có một ao hình vuông cạnh $5$ m. Phần còn lại trồng cỏ giá $30$ nghìn đồng mỗi m². Tiền trồng cỏ là bao nhiêu nghìn đồng?', 'number', '3030',
          ['Diện tích trồng cỏ: $14\\cdot9-5\\cdot5=101$ (m²).', 'Tiền: $101\\cdot30=3030$ nghìn đồng.'], '(14*9-5*5)*30'),
        q('VD', 'Một hình chữ nhật $16$ cm × $9$ cm có diện tích bằng diện tích một hình vuông. Chu vi hình vuông đó là bao nhiêu cm?', 'number', '48',
          ['Diện tích: $16\\cdot9=144=12^2$.', 'Cạnh hình vuông $12$ cm, chu vi $48$ cm.'], 'Math.sqrt(16*9)*4'),
        q('VD', 'Chiều dài và chiều rộng hình chữ nhật đều tăng $10\\%$. Diện tích tăng bao nhiêu phần trăm? (chỉ nhập số)', 'number', '21',
          ['$S=1{,}1a\\cdot1{,}1b=1{,}21ab$.', 'Tăng $21\\%$.'], '110*110/100-100',
          { mistake: 'Cho rằng diện tích tăng $20\\%$.' }),
        q('VD', 'Khu đất hình chữ nhật $25$ m × $16$ m có lối đi rộng $2$ m chạy vòng quanh phía trong. Diện tích phần đất bên trong lối đi là bao nhiêu m²?', 'number', '252',
          ['Chiều dài bên trong: $25-4=21$; chiều rộng: $16-4=12$.', '$S=21\\cdot12=252$ (m²).'], '(25-2*2)*(16-2*2)',
          { mistake: 'Mỗi chiều chỉ trừ $2$ m thay vì $4$ m.' })
      ])
  ] });
})();
