(function () {
  var q = Author.q, T = Author.topic, C = 9;

  // ----- Vẽ bảng và biểu đồ -----
  function svg(w, h, label, body) {
    return '<div class="fig"><svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" role="img" aria-label="' + label + '" fill="none" stroke="currentColor" stroke-width="1.5">' + body + '</svg></div>';
  }
  function r1(v) { return Math.round(v * 10) / 10; }
  function line(x1, y1, x2, y2, o) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '"' + (o ? ' stroke-opacity="' + o + '"' : '') + '/>'; }
  function txt(x, y, s, size, anchor) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" fill="currentColor" stroke="none" font-size="' + (size || 14) + '">' + s + '</text>'; }

  // Bảng thống kê: mỗi hàng là một mảng, ô đầu hàng là tiêu đề
  function table(rows) {
    return '<div class="fig"><table>' + rows.map(function (r) {
      return '<tr>' + r.map(function (c, i) { return i ? '<td>' + c + '</td>' : '<th>' + c + '</th>'; }).join('') + '</tr>';
    }).join('') + '</table></div>';
  }
  // Bảng kiểm đếm: rows = [[tên, số lần]], cứ 5 vạch gộp một nhóm
  function tally(rows) {
    var b = '';
    rows.forEach(function (r, i) {
      var y = i * 34 + 8;
      b += txt(8, y + 17, r[0], 14, 'start');
      for (var k = 0; k < r[1]; k++) {
        var x = 80 + Math.floor(k / 5) * 46 + (k % 5) * 8;
        b += k % 5 === 4 ? line(x - 36, y + 19, x - 4, y + 5) : line(x, y + 2, x, y + 22);
      }
    });
    return svg(300, rows.length * 34 + 8, 'Bảng kiểm đếm', b);
  }
  // Biểu đồ tranh: d = { title, unit: giá trị một hình tròn, noun: đơn vị, rows: [[tên, số liệu]] }
  function dot(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="11" fill="var(--accent)" stroke="none"/>'; }
  function picto(d) {
    var b = txt(160, 16, d.title, 15);
    d.rows.forEach(function (r, i) {
      var y = 42 + i * 30, k = r[1] / d.unit;
      b += txt(8, y + 5, r[0], 14, 'start');
      for (var j = 0; j < Math.floor(k); j++) b += dot(92 + j * 28, y);
      if (k % 1) { var x = 92 + Math.floor(k) * 28; b += '<path d="M' + x + ' ' + (y - 11) + 'A11 11 0 0 0 ' + x + ' ' + (y + 11) + 'Z" fill="var(--accent)" stroke="none"/>'; }
    });
    var h = 42 + d.rows.length * 30;
    b += line(8, h - 8, 312, h - 8, 0.3) + dot(92, h + 12) + txt(110, h + 17, '= ' + d.unit + ' ' + d.noun, 14, 'start');
    return svg(320, h + 30, 'Biểu đồ tranh: ' + d.title, b);
  }
  // Biểu đồ cột (1 dãy số) hoặc cột kép (2 dãy số): d = { title, unit, step, labels, series, names }
  var FILL = ['fill="var(--accent)"', 'fill="currentColor" fill-opacity="0.4"'];
  function rect(x, y, w, h, i) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + w + '" height="' + r1(h) + '" ' + FILL[i] + ' stroke="none"/>'; }
  function bars(d) {
    var ticks = Math.max.apply(null, [].concat.apply([], d.series)) / d.step + 1;
    var x0 = 40, y0 = 236, H = 180, group = 300 / d.labels.length, bw = d.series.length > 1 ? 22 : 30;
    var b = txt(180, 16, d.title, 15) + txt(4, 38, d.unit, 12, 'start');
    for (var i = 0; i <= ticks; i++) {
      var y = y0 - i * H / ticks;
      b += line(x0, y, x0 + 300, y, i ? 0.25 : 1) + txt(x0 - 6, y + 4, i * d.step, 11, 'end');
    }
    b += line(x0, y0, x0, y0 - H);
    d.labels.forEach(function (name, j) {
      var cx = x0 + group * (j + 0.5), left = cx - bw * d.series.length / 2;
      d.series.forEach(function (s, k) { var h = s[j] / d.step * H / ticks; b += rect(left + k * bw, y0 - h, bw, h, k); });
      b += txt(cx, y0 + 18, name, 13);
    });
    (d.series.length > 1 ? d.names : []).forEach(function (name, k) {
      b += rect(70 + k * 130, y0 + 30, 14, 14, k) + txt(90 + k * 130, y0 + 42, name, 13, 'start');
    });
    return svg(350, y0 + (d.series.length > 1 ? 52 : 28), (d.series.length > 1 ? 'Biểu đồ cột kép: ' : 'Biểu đồ cột: ') + d.title, b);
  }
  // Biểu thức verify tính trực tiếp từ số liệu dùng để vẽ hình: d là số liệu
  function V(data, expr) { return '(function(d){return ' + expr + '})(' + JSON.stringify(data) + ')'; }
  var SUM = 'd.reduce(function(a,b){return a+b},0)';
  var ARGMAX = 'd.indexOf(Math.max.apply(null,d))+1';
  var ARGMIN = 'd.indexOf(Math.min.apply(null,d))+1';
  function count(v) { return 'd.filter(function(x){return x===' + JSON.stringify(v) + '}).length'; }
  function values(p) { return p.rows.map(function (r) { return r[1]; }); }
  var ch = function (list) { return { choices: list }; };
  var OK = ch(['Hợp lý', 'Không hợp lý']);
  var CHART = ['Biểu đồ tranh', 'Biểu đồ cột', 'Biểu đồ cột kép'];

  // ----- Số liệu -----
  var TT = ['Bóng đá', 'Cầu lông', 'Bóng đá', 'Bơi', 'Cầu lông', 'Bóng đá', 'Bóng đá', 'Bơi', 'Cầu lông', 'Bóng đá', 'Bơi', 'Bóng đá', 'Cầu lông'];
  var TTS = '<p>Môn thể thao yêu thích của một nhóm bạn: ' + TT.join(', ') + '.</p>';
  var DIEM = [7, 8, 9, 7, 6, 8, 8, 10, 7, 8, 9, 6, 8, 7, 9, 10, 8, 5, 7, 8];
  var DIEMS = '<p>Điểm kiểm tra Toán của một tổ: ' + DIEM.join('; ') + '.</p>';
  var KD = [['Táo', 8], ['Cam', 12], ['Xoài', 5], ['Nho', 3]];
  var KDS = '<p>Bảng kiểm đếm loại quả yêu thích:</p>' + tally(KD);
  var KDv = KD.map(function (r) { return r[1]; });

  var P1 = { title: 'Số táo thu hoạch', unit: 10, noun: 'kg', rows: [['Lớp 6A', 35], ['Lớp 6B', 50], ['Lớp 6C', 25], ['Lớp 6D', 60]] };
  var P2 = { title: 'Số sách thư viện cho mượn', unit: 20, noun: 'quyển', rows: [['Thứ Hai', 80], ['Thứ Ba', 60], ['Thứ Tư', 100], ['Thứ Năm', 50], ['Thứ Sáu', 120]] };
  var P3 = { title: 'Số cây trồng được', unit: 10, noun: 'cây', rows: [['Tổ 1', 20], ['Tổ 2', 35], ['Tổ 3', 25]] };
  var P4 = { title: 'Số bông hoa điểm tốt', unit: 4, noun: 'bông', rows: [['An', 12], ['Bình', 18], ['Chi', 8]] };

  var B1 = { title: 'Môn học yêu thích', unit: 'Số học sinh', step: 3, labels: ['Toán', 'Văn', 'Anh', 'Tin'], series: [[12, 9, 15, 6]] };
  var B2 = { title: 'Số cây các lớp trồng được', unit: 'Số cây', step: 10, labels: ['6A', '6B', '6C', '6D', '6E'], series: [[40, 50, 30, 60, 20]] };
  var B3 = { title: 'Số chai nước bán được', unit: 'Số chai', step: 5, labels: ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5'], series: [[15, 25, 20, 30]] };
  var B4 = { title: 'Vật nuôi yêu thích', unit: 'Số bạn', step: 2, labels: ['Chó', 'Mèo', 'Cá', 'Chim'], series: [[10, 14, 6, 4]] };

  var D1 = { title: 'Số học sinh nam, nữ', unit: 'Số học sinh', step: 2, labels: ['6A', '6B', '6C'], series: [[18, 16, 20], [22, 26, 18]], names: ['Nam', 'Nữ'] };
  var D2 = { title: 'Số quyển sách đọc được', unit: 'Số quyển', step: 5, labels: ['Tổ 1', 'Tổ 2', 'Tổ 3', 'Tổ 4'], series: [[20, 25, 15, 30], [30, 25, 20, 45]], names: ['Học kì I', 'Học kì II'] };
  var D3 = { title: 'Số que kem bán được', unit: 'Số que', step: 10, labels: ['Sáng', 'Trưa', 'Chiều'], series: [[20, 50, 40], [30, 60, 80]], names: ['Thứ Bảy', 'Chủ nhật'] };

  var F1 = picto(P1), F2 = picto(P2), F3 = picto(P3), F4 = picto(P4);
  var G1 = bars(B1), G2 = bars(B2), G3 = bars(B3), G4 = bars(B4);
  var H1 = bars(D1), H2 = bars(D2), H3 = bars(D3);

  window.CHAPTERS.push({ id: 9, title: 'Thu thập và biểu diễn dữ liệu', topics: [

    T(C, 1, 'Phân loại và thu thập dữ liệu', 'Nhận biết',
      '"dữ liệu nào là số", "loại dữ liệu", "thu thập bằng cách nào".',
      'Đo, đếm được và cộng trừ có nghĩa thì là số liệu; tên, màu, loại thì không là số. Thu thập bằng quan sát, phỏng vấn, phiếu hỏi hoặc tra cứu.',
      'Hỏi "cộng các giá trị này lại có nghĩa không?".',
      'Coi số điện thoại, số áo cầu thủ là số liệu, trong khi đó chỉ là mã nhận dạng.', [
        q('NB', 'Dữ liệu nào sau đây là số liệu?', 'choice', '2',
          ['Chiều cao đo được bằng số.'], null, ch(['Màu mắt', 'Chiều cao', 'Môn học yêu thích', 'Món ăn yêu thích'])),
        q('NB', 'Dữ liệu nào sau đây không phải là số?', 'choice', '3',
          ['Loại trái cây là tên gọi, không đo hay đếm được.'], null, ch(['Cân nặng', 'Điểm kiểm tra Toán', 'Loại trái cây yêu thích', 'Số anh chị em'])),
        q('NB', 'Dãy dữ liệu "đỏ, xanh, vàng, xanh" thuộc loại nào?', 'choice', '2',
          ['Đó là tên các màu nên không phải số liệu.'], null, ch(['Dữ liệu là số', 'Dữ liệu không là số'])),
        q('NB', 'Dãy chiều cao (cm) $135; 142; 138; 150$ thuộc loại nào?', 'choice', '1',
          ['Chiều cao là đại lượng đo được.'], null, ch(['Dữ liệu là số', 'Dữ liệu không là số'])),
        q('NB', 'Cho các dữ liệu: màu áo, cân nặng, số trang sách, tên bạn thân, nhiệt độ, nghề nghiệp của bố mẹ. Có bao nhiêu dữ liệu là số?', 'number', '3',
          ['Số liệu gồm: cân nặng, số trang sách, nhiệt độ.'], '["cân nặng","số trang sách","nhiệt độ"].length'),
        q('NB', 'Muốn biết nhiệt độ lúc $12$ giờ ở trường trong một tuần, cách thu thập phù hợp nhất là gì?', 'choice', '1',
          ['Nhiệt độ cần được đo và ghi lại từng ngày.'], null, ch(['Đo và ghi lại hằng ngày', 'Phỏng vấn các bạn', 'Đoán theo cảm giác', 'Phát phiếu hỏi sở thích'])),
        q('NB', 'Muốn biết môn thể thao yêu thích của các bạn trong lớp, em nên làm gì?', 'choice', '2',
          ['Sở thích của mỗi người cần hỏi trực tiếp hoặc dùng phiếu hỏi.'], null, ch(['Tra sách giáo khoa', 'Lập phiếu hỏi các bạn', 'Đo bằng thước', 'Quan sát thời tiết'])),
        q('TH', 'Dữ liệu nào được viết bằng chữ số nhưng không phải là số liệu?', 'choice', '2',
          ['Số áo dùng để phân biệt cầu thủ; cộng hai số áo không có nghĩa.'], null, ch(['Số bạn vắng', 'Số áo của cầu thủ', 'Số quyển vở đã mua', 'Số bước chân'])),
        q('TH', 'Cho các dữ liệu: số điện thoại, tuổi, số nhà, quãng đường đến trường, mã học sinh, số giờ ngủ. Có bao nhiêu dữ liệu là số liệu?', 'number', '3',
          ['Số điện thoại, số nhà, mã học sinh chỉ để nhận dạng.', 'Còn lại: tuổi, quãng đường, số giờ ngủ.'], '["tuổi","quãng đường","số giờ ngủ"].length',
          { mistake: 'Đếm cả $6$ dữ liệu vì đều viết bằng chữ số.' }),
        q('TH', 'Ghi số con của $5$ gia đình được dãy: $2; 1; 3$; "Lan"$; 2$. Giá trị nào không phù hợp?', 'choice', '4',
          ['Số con phải là một số, "Lan" là tên người.'], null, ch(['$2$', '$1$', '$3$', '"Lan"'])),
        q('TH', 'Số sách đã đọc của $6$ bạn: $5; 7; 5; 9; 7; 5$. Các giá trị khác nhau trong dãy là những số nào? Nhập dạng tập hợp.', 'set', '{5; 7; 9}',
          ['Mỗi giá trị chỉ viết một lần: $5, 7, 9$.'], V([5, 7, 5, 9, 7, 5], 'Array.from(new Set(d))'))
      ]),

    T(C, 2, 'Kiểm đếm và lập bảng thống kê', 'Nhận biết / Thông hiểu',
      'Cho một dãy dữ liệu, yêu cầu đếm hoặc lập bảng.',
      'Liệt kê các giá trị khác nhau, kiểm đếm từng giá trị, rồi cộng lại để so với tổng số dữ liệu.',
      'Gạch mỗi dữ liệu đã đếm để không đếm trùng.',
      'Đếm sót hoặc đếm trùng; tổng không khớp với số đối tượng.', [
        q('NB', TTS + 'Có bao nhiêu bạn thích Bóng đá?', 'number', '6',
          ['Đếm các lần xuất hiện của "Bóng đá": $6$.'], V(TT, count('Bóng đá'))),
        q('NB', TTS + 'Có bao nhiêu bạn thích Cầu lông?', 'number', '4',
          ['Đếm các lần xuất hiện của "Cầu lông": $4$.'], V(TT, count('Cầu lông'))),
        q('NB', TTS + 'Có bao nhiêu bạn thích Bơi?', 'number', '3',
          ['Đếm các lần xuất hiện của "Bơi": $3$.'], V(TT, count('Bơi'))),
        q('NB', TTS + 'Nhóm có tất cả bao nhiêu bạn?', 'number', '13',
          ['Bóng đá $6$, Cầu lông $4$, Bơi $3$.', 'Tổng $6+4+3=13$.'], V(TT, 'd.length')),
        q('TH', TTS + 'Môn nào được yêu thích nhất?', 'choice', '3',
          ['Bóng đá có $6$ bạn chọn, nhiều hơn các môn khác.'], null, ch(['Bơi', 'Cầu lông', 'Bóng đá'])),
        q('TH', DIEMS + 'Có bao nhiêu bạn được điểm $8$?', 'number', '7',
          ['Đếm các số $8$ trong dãy: $7$.'], V(DIEM, count(8))),
        q('TH', DIEMS + 'Có bao nhiêu bạn được từ $8$ điểm trở lên?', 'number', '12',
          ['Điểm $8$: $7$ bạn; điểm $9$: $3$ bạn; điểm $10$: $2$ bạn.', 'Tổng $7+3+2=12$.'], V(DIEM, 'd.filter(function(x){return x>=8}).length'),
          { mistake: 'Chỉ đếm điểm lớn hơn $8$, bỏ mất điểm $8$.' }),
        q('TH', DIEMS + 'Có bao nhiêu bạn được dưới $7$ điểm?', 'number', '3',
          ['Điểm $5$: $1$ bạn; điểm $6$: $2$ bạn.', 'Tổng $3$ bạn.'], V(DIEM, 'd.filter(function(x){return x<7}).length')),
        q('NB', KDS + 'Có bao nhiêu bạn thích Cam?', 'number', '12',
          ['Có $2$ nhóm $5$ vạch và $2$ vạch lẻ.', '$2\\cdot5+2=12$.'], V(KDv, 'd[1]')),
        q('NB', 'Khi kiểm đếm được $3$ nhóm $5$ vạch và $2$ vạch lẻ thì số lần xuất hiện là bao nhiêu?', 'number', '17',
          ['$3\\cdot5+2=17$.'], '3*5+2'),
        q('TH', KDS + 'Có tất cả bao nhiêu bạn được hỏi (mỗi bạn chọn một loại quả)?', 'number', '28',
          ['$8+12+5+3=28$.'], V(KDv, SUM)),
        q('TH', KDS + 'Số bạn thích Cam nhiều hơn số bạn thích Xoài bao nhiêu?', 'number', '7',
          ['Cam $12$, Xoài $5$.', '$12-5=7$.'], V(KDv, 'd[1]-d[2]'))
      ]),

    T(C, 3, 'Đọc và vẽ biểu đồ tranh', 'Thông hiểu',
      'Có các biểu tượng và chú thích "mỗi hình ứng với ...".',
      'Đọc chú thích trước. Số liệu bằng số biểu tượng nhân giá trị một biểu tượng; nửa biểu tượng bằng nửa giá trị.',
      'Luôn đọc chú thích rồi mới đếm hình.',
      'Bỏ qua chú thích; quên tính nửa biểu tượng.', [
        q('NB', F1 + 'Lớp 6B thu hoạch được bao nhiêu kg táo?', 'number', '50',
          ['Lớp 6B có $5$ hình: $5\\cdot10=50$ (kg).'], V(values(P1), 'd[1]')),
        q('TH', F1 + 'Lớp 6A thu hoạch được bao nhiêu kg táo?', 'number', '35',
          ['Lớp 6A có $3$ hình và một nửa hình.', '$3\\cdot10+5=35$ (kg).'], V(values(P1), 'd[0]'),
          { mistake: 'Bỏ qua nửa hình và trả lời $30$.' }),
        q('TH', F1 + 'Lớp 6C thu hoạch được bao nhiêu kg táo?', 'number', '25',
          ['$2\\cdot10+5=25$ (kg).'], V(values(P1), 'd[2]')),
        q('TH', F1 + 'Cả bốn lớp thu hoạch được bao nhiêu kg táo?', 'number', '170',
          ['$35+50+25+60=170$ (kg).'], V(values(P1), SUM)),
        q('TH', F1 + 'Lớp nào thu hoạch được nhiều táo nhất?', 'choice', '4',
          ['Lớp 6D có nhiều hình nhất ($6$ hình, tức $60$ kg).'], V(values(P1), ARGMAX), ch(['6A', '6B', '6C', '6D'])),
        q('VD', F1 + 'Lớp 6D thu hoạch nhiều hơn lớp 6C bao nhiêu kg?', 'number', '35',
          ['6D: $60$ kg; 6C: $25$ kg.', '$60-25=35$ (kg).'], V(values(P1), 'd[3]-d[2]')),
        q('TH', F2 + 'Thứ Năm thư viện cho mượn bao nhiêu quyển sách?', 'number', '50',
          ['Có $2$ hình và một nửa hình.', '$2\\cdot20+10=50$ (quyển).'], V(values(P2), 'd[3]'),
          { mistake: 'Đếm số hình ($2{,}5$) mà không nhân với $20$.' }),
        q('TH', F2 + 'Cả năm ngày thư viện cho mượn bao nhiêu quyển sách?', 'number', '410',
          ['$80+60+100+50+120=410$ (quyển).'], V(values(P2), SUM)),
        q('VD', F2 + 'Số sách cho mượn ngày Thứ Tư bằng bao nhiêu phần trăm số sách ngày Thứ Hai? (chỉ nhập số)', 'number', '125',
          ['Thứ Tư: $100$ quyển; Thứ Hai: $80$ quyển.', '$\\dfrac{100}{80}\\cdot100\\%=125\\%$.'], V(values(P2), 'd[2]*100/d[0]')),
        q('TH', 'Vẽ biểu đồ tranh, mỗi biểu tượng ứng với $5$ học sinh. Để biểu diễn $45$ học sinh cần bao nhiêu biểu tượng?', 'number', '9',
          ['$45:5=9$ biểu tượng.'], '45/5'),
        q('TH', 'Mỗi biểu tượng ứng với $10$ cây. Để biểu diễn $45$ cây cần bao nhiêu biểu tượng? (tính cả nửa biểu tượng)', 'number', '4,5',
          ['$45:10=4{,}5$, tức $4$ biểu tượng và một nửa.'], '45/10'),
        q('VD', 'Trong một biểu đồ tranh, $4$ biểu tượng biểu diễn $60$ chiếc xe. Mỗi biểu tượng ứng với bao nhiêu chiếc xe?', 'number', '15',
          ['$60:4=15$ (chiếc).'], '60/4')
      ]),

    T(C, 4, 'Đọc và vẽ biểu đồ cột', 'Thông hiểu / Vận dụng',
      'Có biểu đồ cột, hoặc bảng số liệu cần vẽ.',
      'Đọc tên biểu đồ, hai trục và đơn vị, rồi đọc chiều cao từng cột theo trục dọc. Khi vẽ: chia vạch đều, các cột rộng bằng nhau.',
      'Ghi số liệu từng cột ra giấy trước khi tính.',
      'Đọc nhầm vạch trên trục dọc; vẽ các cột không bằng nhau về chiều rộng.', [
        q('NB', G1 + 'Có bao nhiêu học sinh chọn môn Toán?', 'number', '12',
          ['Cột Toán cao đến vạch $12$.'], V(B1.series[0], 'd[0]')),
        q('NB', G1 + 'Môn nào được nhiều học sinh chọn nhất?', 'choice', '3',
          ['Cột Anh cao nhất ($15$).'], V(B1.series[0], ARGMAX), ch(B1.labels)),
        q('NB', G1 + 'Môn nào được ít học sinh chọn nhất?', 'choice', '4',
          ['Cột Tin thấp nhất ($6$).'], V(B1.series[0], ARGMIN), ch(B1.labels)),
        q('TH', G1 + 'Có tất cả bao nhiêu học sinh được khảo sát (mỗi em chọn một môn)?', 'number', '42',
          ['$12+9+15+6=42$.'], V(B1.series[0], SUM)),
        q('VD', G1 + 'Số học sinh chọn Toán chiếm phân số nào trong tổng số? (viết dạng a/b)', 'fraction', '2/7',
          ['Toán: $12$; tổng: $42$.', '$\\dfrac{12}{42}=\\dfrac27$.'], V(B1.series[0], 'd[0]+"/"+' + SUM)),
        q('VD', G1 + 'Số học sinh chọn Anh bằng bao nhiêu phần trăm số học sinh chọn Toán? (chỉ nhập số)', 'number', '125',
          ['$\\dfrac{15}{12}\\cdot100\\%=125\\%$.'], V(B1.series[0], 'd[2]*100/d[0]')),
        q('TH', G2 + 'Năm lớp trồng được tất cả bao nhiêu cây?', 'number', '200',
          ['$40+50+30+60+20=200$ (cây).'], V(B2.series[0], SUM)),
        q('VD', G2 + 'Số cây của lớp 6D chiếm bao nhiêu phần trăm tổng số cây? (chỉ nhập số)', 'number', '30',
          ['Tổng $200$ cây, lớp 6D trồng $60$ cây.', '$\\dfrac{60}{200}\\cdot100\\%=30\\%$.'], V(B2.series[0], 'd[3]*100/' + SUM)),
        q('TH', G2 + 'Có bao nhiêu lớp trồng được nhiều hơn $35$ cây?', 'number', '3',
          ['Các lớp 6A ($40$), 6B ($50$), 6D ($60$).'], V(B2.series[0], 'd.filter(function(x){return x>35}).length')),
        q('VD', G2 + 'Tổng số cây của hai lớp nào bằng số cây của lớp 6B?', 'choice', '2',
          ['Lớp 6B trồng $50$ cây.', '6C và 6E: $30+20=50$.'], V(B2.series[0], '[d[0]+d[2],d[2]+d[4],d[0]+d[4],d[2]+d[3]].indexOf(d[1])+1'), ch(['6A và 6C', '6C và 6E', '6A và 6E', '6C và 6D'])),
        q('TH', 'Vẽ biểu đồ cột, mỗi vạch trên trục dọc ứng với $5$ đơn vị. Cột biểu diễn số $35$ cao đến vạch thứ mấy (vạch $0$ không tính)?', 'number', '7',
          ['$35:5=7$.'], '35/5'),
        q('TH', 'Trong một biểu đồ cột, các cột phải có yếu tố nào bằng nhau?', 'choice', '2',
          ['Chiều cao biểu diễn số liệu; chiều rộng các cột phải bằng nhau.'], null, ch(['Chiều cao', 'Chiều rộng', 'Số liệu']))
      ]),

    T(C, 5, 'Đọc và phân tích biểu đồ cột kép', 'Vận dụng',
      'Mỗi đối tượng có hai cột cạnh nhau, kèm chú thích hai màu.',
      'Xem chú thích để biết màu nào ứng với nhóm nào, đọc từng cặp cột, rồi tính tổng và chênh lệch.',
      'Chuyển biểu đồ thành bảng số liệu trước khi tính.',
      'Nhầm màu cột; chỉ so sánh một nhóm.', [
        q('NB', H1 + 'Lớp 6A có bao nhiêu học sinh nam?', 'number', '18',
          ['Cột "Nam" của lớp 6A cao đến vạch $18$.'], V(D1.series, 'd[0][0]')),
        q('NB', H1 + 'Lớp 6B có bao nhiêu học sinh nữ?', 'number', '26',
          ['Cột "Nữ" của lớp 6B cao đến vạch $26$.'], V(D1.series, 'd[1][1]')),
        q('TH', H1 + 'Cả ba lớp có bao nhiêu học sinh nam?', 'number', '54',
          ['$18+16+20=54$.'], V(D1.series, 'd[0][0]+d[0][1]+d[0][2]')),
        q('TH', H1 + 'Cả ba lớp có bao nhiêu học sinh nữ?', 'number', '66',
          ['$22+26+18=66$.'], V(D1.series, 'd[1][0]+d[1][1]+d[1][2]')),
        q('TH', H1 + 'Lớp nào đông học sinh nhất?', 'choice', '2',
          ['6A: $40$; 6B: $42$; 6C: $38$.', 'Lớp 6B đông nhất.'], V(D1.series, '(function(t){return t.indexOf(Math.max.apply(null,t))+1})(d[0].map(function(x,i){return x+d[1][i]}))'), ch(D1.labels),
          { mistake: 'Chỉ so sánh số học sinh nam.' }),
        q('TH', H1 + 'Lớp nào có số học sinh nam nhiều hơn số học sinh nữ?', 'choice', '3',
          ['Chỉ lớp 6C có $20$ nam và $18$ nữ.'], V(D1.series, 'd[0].findIndex(function(x,i){return x>d[1][i]})+1'), ch(D1.labels)),
        q('VD', H1 + 'Cả ba lớp, số học sinh nữ nhiều hơn số học sinh nam bao nhiêu?', 'number', '12',
          ['Nữ $66$, nam $54$.', '$66-54=12$.'], V(D1.series, '(d[1][0]+d[1][1]+d[1][2])-(d[0][0]+d[0][1]+d[0][2])')),
        q('TH', H2 + 'Học kì II, cả bốn tổ đọc được bao nhiêu quyển sách?', 'number', '120',
          ['$30+25+20+45=120$ (quyển).'], V(D2.series[1], SUM)),
        q('VD', H2 + 'Tổ nào tăng số sách đọc được nhiều nhất từ học kì I sang học kì II?', 'choice', '4',
          ['Mức tăng: Tổ 1: $10$; Tổ 2: $0$; Tổ 3: $5$; Tổ 4: $15$.'], V(D2.series, '(function(t){return t.indexOf(Math.max.apply(null,t))+1})(d[1].map(function(x,i){return x-d[0][i]}))'), ch(D2.labels),
          { mistake: 'Chọn tổ có cột cao nhất mà không tính mức tăng.' }),
        q('TH', H2 + 'Tổ nào có số sách đọc được không đổi qua hai học kì?', 'choice', '2',
          ['Tổ 2 đọc $25$ quyển ở cả hai học kì.'], V(D2.series, 'd[0].findIndex(function(x,i){return x===d[1][i]})+1'), ch(D2.labels)),
        q('VD', H2 + 'Tổng số sách học kì I bằng bao nhiêu phần trăm tổng số sách học kì II? (chỉ nhập số)', 'number', '75',
          ['Học kì I: $90$ quyển; học kì II: $120$ quyển.', '$\\dfrac{90}{120}\\cdot100\\%=75\\%$.'], V(D2.series, '(d[0][0]+d[0][1]+d[0][2]+d[0][3])*100/(d[1][0]+d[1][1]+d[1][2]+d[1][3])')),
        q('VD', H2 + 'Tính cả năm, tổ đọc nhiều nhất hơn tổ đọc ít nhất bao nhiêu quyển?', 'number', '40',
          ['Cả năm: Tổ 1: $50$; Tổ 2: $50$; Tổ 3: $35$; Tổ 4: $75$.', '$75-35=40$ (quyển).'], V(D2.series, '(function(t){return Math.max.apply(null,t)-Math.min.apply(null,t)})(d[0].map(function(x,i){return x+d[1][i]}))'))
      ]),

    T(C, 6, 'Tính hợp lý của dữ liệu', 'Thông hiểu / Vận dụng',
      '"dữ liệu có hợp lý không", tổng không khớp, giá trị vô lý.',
      'Kiểm tra: giá trị có đúng thực tế không; nếu mỗi người chọn một mục thì tổng không được vượt số người được hỏi.',
      'Đọc kỹ đề xem được "chọn một" hay "chọn nhiều".',
      'Quên rằng khi được chọn nhiều mục thì tổng có thể lớn hơn số người được hỏi.', [
        q('NB', 'Trong các số đo chiều cao của học sinh lớp 6 sau, số đo nào không hợp lý?', 'choice', '3',
          ['Học sinh lớp 6 không thể cao $3$ m.'], null, ch(['$1{,}45$ m', '$1{,}52$ m', '$3$ m', '$1{,}38$ m'])),
        q('NB', 'Ghi tuổi các bạn trong lớp 6, giá trị nào không hợp lý?', 'choice', '3',
          ['Học sinh lớp 6 không thể $45$ tuổi.'], null, ch(['$11$', '$12$', '$45$', '$13$'])),
        q('NB', 'Điểm kiểm tra theo thang điểm $10$, giá trị nào không hợp lý?', 'choice', '3',
          ['Điểm không thể vượt quá $10$.'], null, ch(['$8$', '$9$', '$12$', '$6$'])),
        q('TH', 'Khảo sát $40$ học sinh, mỗi em chọn đúng một môn: Bóng đá $18$, Cầu lông $12$, Bơi $15$. Dữ liệu có hợp lý không?', 'choice', '2',
          ['$18+12+15=45\\gt40$ nên không hợp lý.'], V([18, 12, 15], '(' + SUM + ')===40?1:2'), OK),
        q('TH', 'Khảo sát $40$ học sinh, mỗi em chọn đúng một môn, được số liệu $18$, $12$, $15$. Tổng các số liệu vượt số học sinh bao nhiêu?', 'number', '5',
          ['$18+12+15-40=5$.'], '18+12+15-40'),
        q('TH', 'Khảo sát $35$ học sinh, mỗi em chọn đúng một màu: đỏ $14$, xanh $11$, vàng $10$. Dữ liệu có hợp lý không?', 'choice', '1',
          ['$14+11+10=35$, đúng bằng số học sinh.'], V([14, 11, 10], '(' + SUM + ')===35?1:2'), OK),
        q('TH', 'Khảo sát $40$ học sinh, mỗi em được chọn nhiều môn: Bóng đá $25$, Cầu lông $20$, Bơi $15$. Nhận xét nào đúng?', 'choice', '1',
          ['Một em có thể được đếm ở nhiều môn nên tổng $60\\gt40$ vẫn chấp nhận được.'], null, ch(['Hợp lý, vì mỗi em được chọn nhiều môn', 'Không hợp lý, vì tổng lớn hơn $40$'])),
        q('TH', 'Lớp có $45$ học sinh. Số học sinh vắng được ghi như bảng. Số liệu ngày nào không hợp lý?' + table([['Ngày', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5'], ['Số bạn vắng', 2, 0, 50, 1]]), 'choice', '3',
          ['Số bạn vắng không thể lớn hơn sĩ số $45$.'], null, ch(['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5'])),
        q('VD', 'Lớp có $42$ học sinh, mỗi em được xếp đúng một mức: Tốt $15$, Khá $18$, Đạt $12$. Số liệu bị thừa bao nhiêu học sinh?', 'number', '3',
          ['$15+18+12=45$.', '$45-42=3$.'], '15+18+12-42'),
        q('VD', 'Lớp $40$ học sinh, mỗi em đến trường bằng một cách: đi bộ $12$, xe đạp $17$, bố mẹ chở $10$, cách khác $4$. Biết chỉ số "bố mẹ chở" bị ghi sai, số đúng là bao nhiêu?', 'number', '7',
          ['Ba số đúng có tổng $12+17+4=33$.', '$40-33=7$.'], '40-(12+17+4)'),
        q('VD', 'Lớp $30$ học sinh, mỗi em tham gia nhiều nhất một câu lạc bộ: Vẽ $8$, Đàn $10$, Cờ vua $9$. Dữ liệu có hợp lý không?', 'choice', '1',
          ['$8+10+9=27\\le30$.', 'Còn $3$ em không tham gia nên vẫn hợp lý.'], V([8, 10, 9], '(' + SUM + ')<=30?1:2'), OK,
          { mistake: 'Cho rằng tổng phải đúng bằng $30$.' })
      ]),

    T(C, 7, 'Chọn biểu đồ phù hợp', 'Thông hiểu',
      '"nên dùng biểu đồ nào để ...".',
      'Một nhóm số liệu là bội của một đơn vị, cần trực quan: biểu đồ tranh. So sánh nhiều đối tượng: biểu đồ cột. So sánh hai nhóm trên cùng đối tượng: biểu đồ cột kép.',
      'Thấy hai nhóm số liệu cùng đối tượng thì nghĩ đến cột kép.',
      'Dùng biểu đồ cột đơn khi cần so sánh hai nhóm.', [
        q('NB', 'Loại biểu đồ nào dùng các hình ảnh, biểu tượng để biểu diễn số liệu?', 'choice', '1',
          ['Đó là biểu đồ tranh.'], null, ch(CHART)),
        q('NB', 'Loại biểu đồ nào mà mỗi đối tượng có hai cột đặt cạnh nhau?', 'choice', '3',
          ['Đó là biểu đồ cột kép.'], null, ch(CHART)),
        q('TH', 'Muốn so sánh số học sinh nam và nữ của $5$ lớp, nên dùng biểu đồ nào?', 'choice', '3',
          ['Có hai nhóm (nam, nữ) trên cùng các lớp.'], null, ch(CHART)),
        q('TH', 'Muốn so sánh dân số của $8$ tỉnh (các số không tròn), nên dùng biểu đồ nào?', 'choice', '2',
          ['Một nhóm số liệu, nhiều đối tượng, số lẻ: dùng biểu đồ cột.'], null, ch(CHART)),
        q('TH', 'Làm áp phích cho các em nhỏ về số quả táo mỗi tổ hái được (đều là bội của $10$), dùng hình quả táo cho sinh động. Đó là biểu đồ nào?', 'choice', '1',
          ['Biểu diễn bằng hình ảnh là biểu đồ tranh.'], null, ch(CHART)),
        q('TH', 'Muốn so sánh điểm thi đua học kì I và học kì II của từng tổ, nên dùng biểu đồ nào?', 'choice', '3',
          ['Hai học kì là hai nhóm số liệu trên cùng các tổ.'], null, ch(CHART)),
        q('TH', 'Muốn biểu diễn số ngày mưa của từng tháng trong một năm, nên dùng biểu đồ nào trong hai loại sau?', 'choice', '1',
          ['Chỉ có một nhóm số liệu nên dùng cột đơn.'], null, ch(['Biểu đồ cột', 'Biểu đồ cột kép'])),
        q('TH', 'Muốn so sánh lượng mưa của hai thành phố trong $6$ tháng, nên dùng biểu đồ nào?', 'choice', '3',
          ['Hai thành phố là hai nhóm số liệu trên cùng các tháng.'], null, ch(CHART)),
        q('TH', 'Số lượt khách ba ngày là $1237$, $894$, $2051$. Vì sao không nên dùng biểu đồ tranh?', 'choice', '1',
          ['Các số lẻ khó chia thành các biểu tượng và nửa biểu tượng.'], null, ch(['Số liệu lẻ, khó biểu diễn bằng biểu tượng', 'Không có đối tượng để so sánh', 'Số liệu không phải là số'])),
        q('TH', 'Biểu đồ cột kép so sánh số học sinh nam, nữ của $4$ lớp có tất cả bao nhiêu cột (mọi số liệu đều khác $0$)?', 'number', '8',
          ['Mỗi lớp có $2$ cột: $4\\cdot2=8$.'], '4*2')
      ]),

    T(C, 8, 'Tìm số liệu còn thiếu, bài toán suy luận', 'Vận dụng cao',
      'Bảng thiếu một ô, cho tổng hoặc cho quan hệ giữa các số liệu.',
      'Lấy tổng trừ các số đã biết. Khi có quan hệ "gấp", "hơn" thì chia thành các phần bằng nhau.',
      'Viết lại bảng đầy đủ, ô chưa biết đánh dấu hỏi.',
      'Cộng thiếu mục; lập sai quan hệ "gấp", "hơn".', [
        q('TH', 'Khảo sát $50$ học sinh về loại sách yêu thích (mỗi em chọn một loại). Tìm số còn thiếu.' + table([['Loại sách', 'Truyện', 'Khoa học', 'Thơ', 'Khác'], ['Số học sinh', 18, 12, 9, '?']]), 'number', '11',
          ['$50-(18+12+9)=50-39=11$.'], '50-(18+12+9)'),
        q('TH', 'Lớp $40$ học sinh, mỗi em chọn một màu. Có bao nhiêu em chọn màu vàng?' + table([['Màu', 'Đỏ', 'Xanh', 'Vàng'], ['Số học sinh', 12, 15, '?']]), 'number', '13',
          ['$40-12-15=13$.'], '40-12-15'),
        q('TH', 'Năm ngày cửa hàng bán được $150$ chai sữa. Thứ 5 bán bao nhiêu chai?' + table([['Ngày', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'], ['Số chai', 25, 32, 28, '?', 35]]), 'number', '30',
          ['$150-(25+32+28+35)=150-120=30$.'], '150-(25+32+28+35)'),
        q('VD', 'Khảo sát $45$ học sinh: $18$ em chọn Truyện, số còn lại chọn Khoa học hoặc Thơ. Số em chọn Khoa học gấp đôi số em chọn Thơ. Có bao nhiêu em chọn Thơ?', 'number', '9',
          ['Khoa học và Thơ có $45-18=27$ em.', 'Chia $3$ phần, Thơ là $1$ phần: $27:3=9$.'], '(45-18)/3'),
        q('VD', 'Khảo sát $45$ học sinh: $18$ em chọn Truyện, số còn lại chọn Khoa học hoặc Thơ. Số em chọn Khoa học gấp đôi số em chọn Thơ. Có bao nhiêu em chọn Khoa học?', 'number', '18',
          ['Thơ: $(45-18):3=9$ em.', 'Khoa học: $2\\cdot9=18$ em.'], '(45-18)/3*2'),
        q('VD', 'Hai lớp 6A và 6B quyên góp được $74$ quyển sách, lớp 6A nhiều hơn lớp 6B $6$ quyển. Lớp 6A quyên góp bao nhiêu quyển?', 'number', '40',
          ['6A: $(74+6):2=40$ (quyển).'], '(74+6)/2'),
        q('VD', 'Lớp $36$ học sinh, mỗi em chọn một môn: Cầu lông $8$ em, còn lại chọn Bóng đá hoặc Bơi. Số em chọn Bóng đá gấp $3$ lần số em chọn Bơi. Có bao nhiêu em chọn Bóng đá?', 'number', '21',
          ['Bóng đá và Bơi: $36-8=28$ em.', 'Bơi: $28:4=7$; Bóng đá: $3\\cdot7=21$.'], '(36-8)/4*3',
          { mistake: 'Lấy $28:3$ thay vì chia thành $4$ phần.' }),
        q('VD', 'Khảo sát $40$ học sinh, mỗi em chọn một môn: $35\\%$ chọn Toán, $25\\%$ chọn Văn, còn lại chọn Anh. Có bao nhiêu em chọn Anh?', 'number', '16',
          ['Anh chiếm $100\\%-35\\%-25\\%=40\\%$.', '$40\\cdot40\\%=16$ (em).'], '40*(100-35-25)/100'),
        q('VD', F3 + 'Bốn tổ trồng được tất cả $110$ cây. Tổ 4 trồng được bao nhiêu cây?', 'number', '30',
          ['Ba tổ đầu: $20+35+25=80$ cây.', 'Tổ 4: $110-80=30$ cây.'], V(values(P3), '110-(' + SUM + ')')),
        q('VD', F3 + 'Bốn tổ trồng được tất cả $110$ cây. Để biểu diễn số cây của Tổ 4 cần bao nhiêu hình tròn?', 'number', '3',
          ['Tổ 4 trồng $110-80=30$ cây.', '$30:10=3$ hình.'], V(values(P3), '(110-(' + SUM + '))/10')),
        q('VD', G3 + 'Từ Thứ 2 đến Thứ 6 cửa hàng bán được $125$ chai. Thứ 6 bán được bao nhiêu chai?', 'number', '35',
          ['Bốn ngày đầu: $15+25+20+30=90$ chai.', 'Thứ 6: $125-90=35$ chai.'], V(B3.series[0], '125-(' + SUM + ')')),
        q('VD', 'Ba tổ thu được tổng cộng $65$ kg giấy vụn. Tổ 2 hơn Tổ 1 là $5$ kg, Tổ 3 gấp đôi Tổ 1. Tổ 1 thu được bao nhiêu kg?', 'number', '15',
          ['Bớt $5$ kg của Tổ 2 thì tổng còn $60$ kg, gồm $4$ phần bằng Tổ 1.', '$60:4=15$ (kg).'], '(65-5)/4')
      ]),

    T(C, 9, 'Luyện tập tổng hợp', 'Nhận biết → Vận dụng',
      'Bài trộn cả 8 dạng của chương: dữ liệu, bảng thống kê, biểu đồ và suy luận.',
      'Đọc kỹ tiêu đề, chú thích và đơn vị; chép số liệu ra trước khi tính.',
      'Tính xong, so lại với tổng số đối tượng để kiểm tra.',
      'Bỏ qua chú thích; nhầm màu cột; quên kiểm tra tổng.', [
        q('NB', 'Dữ liệu nào sau đây là số liệu?', 'choice', '1',
          ['Cân nặng đo được bằng số.'], null, ch(['Cân nặng', 'Quê quán', 'Màu tóc', 'Họ tên'])),
        q('NB', tally([['Cam', 9], ['Ổi', 14]]) + 'Theo bảng kiểm đếm, có bao nhiêu bạn thích Ổi?', 'number', '14',
          ['$2\\cdot5+4=14$.'], '2*5+4'),
        q('NB', F4 + 'Bạn Bình được bao nhiêu bông hoa điểm tốt?', 'number', '18',
          ['Bình có $4$ hình và một nửa: $4\\cdot4+2=18$.'], V(values(P4), 'd[1]')),
        q('NB', G4 + 'Vật nuôi nào được nhiều bạn thích nhất?', 'choice', '2',
          ['Cột Mèo cao nhất.'], V(B4.series[0], ARGMAX), ch(B4.labels)),
        q('NB', G4 + 'Có bao nhiêu bạn thích nuôi Cá?', 'number', '6',
          ['Cột Cá cao đến vạch $6$.'], V(B4.series[0], 'd[2]')),
        q('NB', 'Ghi cân nặng học sinh lớp 6, giá trị nào không hợp lý?', 'choice', '3',
          ['Học sinh lớp 6 không thể nặng $400$ kg.'], null, ch(['$35$ kg', '$42$ kg', '$400$ kg', '$38$ kg'])),
        q('TH', G4 + 'Có tất cả bao nhiêu bạn được hỏi (mỗi bạn chọn một con vật)?', 'number', '34',
          ['$10+14+6+4=34$.'], V(B4.series[0], SUM)),
        q('TH', F4 + 'Ba bạn được tất cả bao nhiêu bông hoa điểm tốt?', 'number', '38',
          ['$12+18+8=38$.'], V(values(P4), SUM)),
        q('TH', F4 + 'Bình được nhiều hơn Chi bao nhiêu bông hoa?', 'number', '10',
          ['$18-8=10$.'], V(values(P4), 'd[1]-d[2]')),
        q('TH', 'Muốn so sánh số học sinh giỏi Toán và giỏi Văn của $4$ lớp, nên dùng biểu đồ nào?', 'choice', '3',
          ['Hai nhóm số liệu trên cùng các lớp: cột kép.'], null, ch(CHART)),
        q('TH', H3 + 'Chủ nhật bán được tất cả bao nhiêu que kem?', 'number', '170',
          ['$30+60+80=170$ (que).'], V(D3.series[1], SUM)),
        q('TH', H3 + 'Tính cả hai ngày, buổi nào bán được nhiều kem nhất?', 'choice', '3',
          ['Sáng: $50$; Trưa: $110$; Chiều: $120$.'], V(D3.series, '(function(t){return t.indexOf(Math.max.apply(null,t))+1})(d[0].map(function(x,i){return x+d[1][i]}))'), ch(D3.labels)),
        q('VD', H3 + 'Chủ nhật bán được nhiều hơn Thứ Bảy bao nhiêu que kem?', 'number', '60',
          ['Thứ Bảy: $110$ que; Chủ nhật: $170$ que.', '$170-110=60$ (que).'], V(D3.series, '(d[1][0]+d[1][1]+d[1][2])-(d[0][0]+d[0][1]+d[0][2])')),
        q('TH', 'Lớp $32$ học sinh, mỗi em đến trường bằng một cách. Có bao nhiêu em đi xe buýt?' + table([['Phương tiện', 'Xe đạp', 'Đi bộ', 'Xe buýt'], ['Số học sinh', 14, 10, '?']]), 'number', '8',
          ['$32-14-10=8$.'], '32-14-10'),
        q('VD', 'Lớp $40$ học sinh có $14$ em đi xe đạp. Số em đi xe đạp chiếm bao nhiêu phần trăm? (chỉ nhập số)', 'number', '35',
          ['$\\dfrac{14}{40}\\cdot100\\%=35\\%$.'], '14*100/40'),
        q('VD', G4 + 'Số bạn thích nuôi Mèo chiếm phân số nào trong tổng số? (viết dạng a/b)', 'fraction', '7/17',
          ['Mèo: $14$; tổng: $34$.', '$\\dfrac{14}{34}=\\dfrac{7}{17}$.'], V(B4.series[0], 'd[1]+"/"+' + SUM)),
        q('VD', 'Lớp $40$ học sinh, mỗi em chọn một môn: Anh $13$ em, còn lại chọn Toán hoặc Văn. Số em chọn Toán gấp đôi số em chọn Văn. Có bao nhiêu em chọn Văn?', 'number', '9',
          ['Toán và Văn: $40-13=27$ em.', 'Văn là $1$ trong $3$ phần: $27:3=9$.'], '(40-13)/3'),
        q('VD', 'Khảo sát $30$ học sinh, mỗi em chọn đúng một món: phở $14$, bún $10$, xôi $9$. Dữ liệu có hợp lý không?', 'choice', '2',
          ['$14+10+9=33\\gt30$.'], V([14, 10, 9], '(' + SUM + ')<=30?1:2'), OK)
      ])
  ] });
})();
