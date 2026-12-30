(function () {
  var q = Author.q, T = Author.topic, C = 10;

  // ----- Vẽ hình -----
  function svg(w, h, label, body) {
    return '<div class="fig"><svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" role="img" aria-label="' + label + '" fill="none" stroke="currentColor" stroke-width="1.5">' + body + '</svg></div>';
  }
  function r1(v) { return Math.round(v * 10) / 10; }
  function line(x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>'; }
  function txt(x, y, s, size, color, anchor) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" fill="' + (color || 'currentColor') + '" stroke="none" font-size="' + (size || 14) + '">' + s + '</text>'; }
  // Mỗi màu: [chữ ghi trên hình, màu tô, màu chữ]
  var MAU = { 'đỏ': ['Đ', '#d93025', '#fff'], 'xanh': ['X', '#1a73e8', '#fff'], 'vàng': ['V', '#f9ab00', '#000'] };

  // Hộp bi: balls = [[màu, số viên]]
  function box(balls) {
    var list = [];
    balls.forEach(function (b) { for (var i = 0; i < b[1]; i++) list.push(MAU[b[0]]); });
    var w = Math.min(list.length, 6) * 36 + 16, h = Math.ceil(list.length / 6) * 36 + 16;
    return svg(w, h, 'Hộp đựng bi', '<rect x="2" y="2" width="' + (w - 4) + '" height="' + (h - 4) + '" rx="12"/>' + list.map(function (m, i) {
      var x = 26 + (i % 6) * 36, y = 26 + Math.floor(i / 6) * 36;
      return '<circle cx="' + x + '" cy="' + y + '" r="14" fill="' + m[1] + '" stroke="none"/>' + txt(x, y + 5, m[0], 14, m[2]);
    }).join(''));
  }
  // Vòng quay: parts = [[màu hoặc số, số đo cung tính bằng độ]], tổng 360
  function spinner(parts) {
    var R = 80, from = 0;
    function at(deg, r) { var a = (deg - 90) * Math.PI / 180; return [r1(r * Math.cos(a)), r1(r * Math.sin(a))]; }
    var b = parts.map(function (p) {
      var to = from + p[1], m = MAU[p[0]], mid = at((from + to) / 2, R * 0.65);
      var s = '<path d="M0,0L' + at(from, R) + 'A' + R + ' ' + R + ' 0 ' + (p[1] > 180 ? 1 : 0) + ' 1 ' + at(to, R) + 'Z"' + (m ? ' fill="' + m[1] + '"' : '') + '/>' +
        txt(mid[0], mid[1] + 5, m ? m[0] : p[0], 15, m && m[2]);
      from = to; return s;
    }).join('');
    return svg(180, 190, 'Vòng quay', '<g transform="translate(90 100)">' + b + '<path d="M-7 -92L7 -92L0 -76Z" fill="currentColor" stroke="none"/></g>');
  }
  function even(list) { return list.map(function (x) { return [x, 360 / list.length]; }); }
  // Các thẻ đánh số
  function cards(nums) {
    return svg(nums.length * 34 + 4, 52, 'Các thẻ đánh số', nums.map(function (n, i) {
      var x = i * 34 + 4;
      return '<rect x="' + x + '" y="4" width="28" height="44" rx="4"/>' + txt(x + 14, 32, n, 16);
    }).join(''));
  }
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
      b += txt(8, y + 17, r[0], 14, null, 'start');
      for (var k = 0; k < r[1]; k++) {
        var x = 80 + Math.floor(k / 5) * 46 + (k % 5) * 8;
        b += k % 5 === 4 ? line(x - 36, y + 19, x - 4, y + 5) : line(x, y + 2, x, y + 22);
      }
    });
    return svg(300, rows.length * 34 + 8, 'Bảng kiểm đếm', b);
  }
  // Biểu thức verify tính trực tiếp từ số liệu dùng để vẽ hình: d là số liệu
  function V(data, expr) { return '(function(d){return ' + expr + '})(' + JSON.stringify(data) + ')'; }
  var SUM = 'd.reduce(function(a,b){return a+b},0)';
  var NUMS = 'd.map(function(b){return b[1]})';
  var ARGMAX = '(function(n){return n.indexOf(Math.max.apply(null,n))+1})(' + NUMS + ')';
  var ARGMIN = '(function(n){return n.indexOf(Math.min.apply(null,n))+1})(' + NUMS + ')';
  var ch = function (list) { return { choices: list }; };
  var SK = ch(['Chắc chắn', 'Không thể', 'Có thể']);
  var MB = ['Đỏ', 'Xanh', 'Vàng'];

  // ----- Dữ liệu hình -----
  var HA = [['đỏ', 5], ['xanh', 3], ['vàng', 2]], FA = box(HA);
  var HB = [['đỏ', 4], ['xanh', 4]], FB = box(HB);
  var HD = [['đỏ', 6]], FD = box(HD);
  var VQ = [['đỏ', 3], ['xanh', 4], ['vàng', 1]];
  var FVQ = spinner(even(['đỏ', 'xanh', 'đỏ', 'xanh', 'vàng', 'xanh', 'đỏ', 'xanh']));
  var FVQ2 = spinner([['đỏ', 180], ['xanh', 90], ['vàng', 90]]);
  var FVQ3 = spinner([['đỏ', 270], ['xanh', 30], ['xanh', 30], ['xanh', 30]]);
  var FSO = spinner(even([1, 2, 3, 4, 5, 6, 7, 8]));
  var N5 = [1, 2, 3, 4, 5], N10 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  var F5 = cards(N5), F10 = cards(N10);
  var XX = [9, 12, 8, 11, 6, 14];
  var TXX = '<p>Kết quả gieo một xúc xắc nhiều lần:</p>' + table([['Số chấm', 1, 2, 3, 4, 5, 6], ['Số lần'].concat(XX)]);
  var KD = [['Đỏ', 12], ['Xanh', 8], ['Vàng', 5]];
  var TKD = '<p>Kết quả quay một vòng quay nhiều lần:</p>' + tally(KD);
  var TT = table([['Số chấm', 1, 2, 3, 4, 5, 6], ['Số lần', 7, 9, '?', 8, 10, 6]]);
  // Số lần xuất hiện các mặt thoả điều kiện f(mặt)
  function face(f) { return 'd.reduce(function(s,k,i){var m=i+1;return s+((' + f + ')?k:0)},0)+"/"+' + SUM; }

  window.CHAPTERS.push({ id: 10, title: 'Xác suất thực nghiệm', topics: [

    T(C, 1, 'Liệt kê các kết quả có thể xảy ra', 'Nhận biết',
      '"tung đồng xu", "gieo xúc xắc", "rút thẻ", "quay vòng quay".',
      'Liệt kê mọi kết quả của một lần thực hiện, đầy đủ và không trùng. Sự kiện gồm những kết quả ta quan tâm.',
      'Viết tập hợp tất cả kết quả trước, rồi mới lọc ra kết quả của sự kiện.',
      'Liệt kê thiếu, hoặc thêm kết quả không thể xảy ra.', [
        q('NB', 'Tung một đồng xu một lần. Có bao nhiêu kết quả có thể xảy ra?', 'number', '2',
          ['Hai kết quả: sấp và ngửa.'], '["sấp","ngửa"].length'),
        q('NB', 'Gieo một con xúc xắc $6$ mặt một lần. Có bao nhiêu kết quả có thể xảy ra?', 'number', '6',
          ['Các kết quả: $1; 2; 3; 4; 5; 6$ chấm.'], '[1,2,3,4,5,6].length'),
        q('NB', F5 + 'Rút một thẻ trong các thẻ trên. Viết tập hợp các kết quả có thể xảy ra.', 'set', '{1; 2; 3; 4; 5}',
          ['Có thể rút được bất kì thẻ nào từ $1$ đến $5$.'], V(N5, 'd')),
        q('NB', F5 + 'Rút một thẻ. Sự kiện "rút được thẻ ghi số chẵn" gồm những kết quả nào? Nhập dạng tập hợp.', 'set', '{2; 4}',
          ['Các số chẵn trong các thẻ: $2$ và $4$.'], V(N5, 'd.filter(function(x){return x%2===0})')),
        q('NB', 'Gieo một xúc xắc. Sự kiện "số chấm là số lẻ" gồm những kết quả nào? Nhập dạng tập hợp.', 'set', '{1; 3; 5}',
          ['Số lẻ từ $1$ đến $6$: $1; 3; 5$.'], '[1,2,3,4,5,6].filter(function(x){return x%2===1})'),
        q('NB', 'Gieo một xúc xắc. Sự kiện "số chấm lớn hơn $4$" gồm những kết quả nào? Nhập dạng tập hợp.', 'set', '{5; 6}',
          ['Số chấm lớn hơn $4$ là $5$ và $6$.'], '[1,2,3,4,5,6].filter(function(x){return x>4})',
          { mistake: 'Tính cả $4$, trong khi "lớn hơn $4$" không gồm $4$.' }),
        q('TH', F10 + 'Rút một thẻ. Có bao nhiêu kết quả làm xảy ra sự kiện "số trên thẻ chia hết cho $3$"?', 'number', '3',
          ['Các thẻ $3; 6; 9$.'], V(N10, 'd.filter(function(x){return x%3===0}).length')),
        q('NB', FA + 'Lấy một viên bi trong hộp và xem màu. Các kết quả có thể xảy ra là gì?', 'choice', '3',
          ['Hộp có bi đỏ, xanh và vàng.'], null, ch(['Đỏ', 'Đỏ; xanh', 'Đỏ; xanh; vàng', 'Đỏ; xanh; vàng; trắng'])),
        q('NB', FSO + 'Quay vòng quay một lần. Có bao nhiêu kết quả có thể xảy ra?', 'number', '8',
          ['Kim có thể dừng ở một trong $8$ số.'], '[1,2,3,4,5,6,7,8].length'),
        q('NB', 'Gieo một xúc xắc $6$ mặt, kết quả nào không thể xảy ra?', 'choice', '4',
          ['Xúc xắc chỉ có từ $1$ đến $6$ chấm.'], null, ch(['$1$ chấm', '$3$ chấm', '$6$ chấm', '$7$ chấm'])),
        q('TH', 'Gieo một xúc xắc. Sự kiện "số chấm là số nguyên tố" gồm bao nhiêu kết quả?', 'number', '3',
          ['Các số nguyên tố: $2; 3; 5$.'], '[2,3,5].length', { mistake: 'Coi $1$ là số nguyên tố.' }),
        q('TH', 'Tung hai đồng xu cùng lúc và đếm số mặt ngửa. Số mặt ngửa có thể là những số nào? Nhập dạng tập hợp.', 'set', '{0; 1; 2}',
          ['Không đồng xu nào ngửa ($0$), một đồng ngửa ($1$), cả hai ngửa ($2$).'], '[0,1,2]',
          { mistake: 'Quên trường hợp không có mặt ngửa nào.' })
      ]),

    T(C, 2, 'Sự kiện chắc chắn, không thể, có thể', 'Nhận biết',
      '"chắc chắn", "không thể", "có thể".',
      'Đối chiếu sự kiện với tất cả kết quả: mọi kết quả đều thoả thì chắc chắn; không kết quả nào thoả thì không thể; còn lại là có thể.',
      '"Không thể" nghĩa là không có kết quả thuận lợi nào.',
      'Coi sự kiện hiếm khi xảy ra là "không thể".', [
        q('NB', 'Gieo một xúc xắc. Sự kiện "số chấm nhỏ hơn $7$" là:', 'choice', '1', ['Mọi kết quả $1$ đến $6$ đều nhỏ hơn $7$.'], null, SK),
        q('NB', 'Gieo một xúc xắc. Sự kiện "xuất hiện $7$ chấm" là:', 'choice', '2', ['Không mặt nào có $7$ chấm.'], null, SK),
        q('NB', 'Gieo một xúc xắc. Sự kiện "xuất hiện $4$ chấm" là:', 'choice', '3', ['Có thể ra $4$ chấm, cũng có thể ra mặt khác.'], null, SK),
        q('NB', 'Tung một đồng xu. Sự kiện "xuất hiện mặt ngửa" là:', 'choice', '3', ['Kết quả có thể là sấp hoặc ngửa.'], null, SK),
        q('NB', FD + 'Lấy một viên bi. Sự kiện "lấy được bi đỏ" là:', 'choice', '1', ['Cả hộp đều là bi đỏ.'], null, SK),
        q('NB', FD + 'Lấy một viên bi. Sự kiện "lấy được bi xanh" là:', 'choice', '2', ['Hộp không có bi xanh.'], null, SK),
        q('NB', FA + 'Lấy một viên bi. Sự kiện "lấy được bi vàng" là:', 'choice', '3', ['Hộp có bi vàng nhưng cũng có bi màu khác.'], null, SK),
        q('TH', 'Gieo một xúc xắc. Sự kiện "số chấm chia hết cho $7$" là:', 'choice', '2', ['Trong $1$ đến $6$ không có số nào chia hết cho $7$.'], null, SK),
        q('TH', 'Hộp có $1$ bi đỏ và $99$ bi xanh. Sự kiện "lấy được bi đỏ" là:', 'choice', '3',
          ['Hiếm khi xảy ra nhưng vẫn có thể xảy ra.'], null, SK),
        q('VD', 'Hộp có $4$ bi đỏ và $3$ bi xanh. Lấy cùng lúc $5$ bi. Sự kiện "có ít nhất một bi đỏ" là:', 'choice', '1',
          ['Chỉ có $3$ bi xanh nên trong $5$ bi phải có ít nhất $2$ bi đỏ.'], null, SK),
        q('VD', 'Hộp có $4$ bi đỏ và $3$ bi xanh. Lấy cùng lúc $4$ bi. Sự kiện "cả $4$ bi đều xanh" là:', 'choice', '2',
          ['Hộp chỉ có $3$ bi xanh.'], null, SK),
        q('VD', 'Hộp có $5$ bi đỏ và $3$ bi xanh. Phải lấy ít nhất bao nhiêu bi để chắc chắn có bi đỏ?', 'number', '4',
          ['Xấu nhất là lấy phải cả $3$ bi xanh.', 'Lấy thêm $1$ bi nữa chắc chắn là đỏ: $3+1=4$.'], '3+1')
      ]),

    T(C, 3, 'So sánh khả năng xảy ra', 'Thông hiểu',
      '"khả năng nào cao hơn", hộp bi, thẻ số, vòng quay.',
      'Khi các kết quả có khả năng như nhau, sự kiện có nhiều kết quả thuận lợi hơn thì dễ xảy ra hơn.',
      'Kiểm tra các phần của vòng quay có bằng nhau không trước khi đếm.',
      'Đếm số phần của vòng quay khi các phần không bằng nhau.', [
        q('NB', FA + 'Lấy một viên bi, màu nào có khả năng lấy được cao nhất?', 'choice', '1',
          ['Bi đỏ nhiều nhất ($5$ viên).'], V(HA, ARGMAX), ch(MB)),
        q('NB', FA + 'Lấy một viên bi, màu nào có khả năng lấy được thấp nhất?', 'choice', '3',
          ['Bi vàng ít nhất ($2$ viên).'], V(HA, ARGMIN), ch(MB)),
        q('NB', FB + 'Lấy một viên bi. So sánh khả năng lấy được bi đỏ và bi xanh.', 'choice', '3',
          ['Mỗi màu có $4$ viên.'], V(HB, 'd[0][1]>d[1][1]?1:d[0][1]<d[1][1]?2:3'), ch(['Đỏ cao hơn', 'Xanh cao hơn', 'Như nhau'])),
        q('TH', 'Gieo một xúc xắc. Sự kiện nào dễ xảy ra hơn?', 'choice', '1',
          ['Số chẵn: $2; 4; 6$ ($3$ kết quả).', 'Lớn hơn $4$: $5; 6$ ($2$ kết quả).'], null, ch(['Số chấm chẵn', 'Số chấm lớn hơn $4$'])),
        q('TH', 'Gieo một xúc xắc. Sự kiện nào dễ xảy ra hơn?', 'choice', '2',
          ['Nhỏ hơn $3$: $1; 2$.', 'Lớn hơn $3$: $4; 5; 6$ nhiều hơn.'], null, ch(['Số chấm nhỏ hơn $3$', 'Số chấm lớn hơn $3$'])),
        q('TH', F10 + 'Rút một thẻ. Sự kiện nào dễ xảy ra hơn?', 'choice', '1',
          ['Số chẵn có $5$ thẻ; số chia hết cho $3$ có $3$ thẻ.'], null, ch(['Được số chẵn', 'Được số chia hết cho $3$'])),
        q('TH', FVQ + 'Vòng quay chia $8$ phần bằng nhau. Kim dễ dừng ở màu nào nhất?', 'choice', '2',
          ['Đỏ $3$ phần, xanh $4$ phần, vàng $1$ phần.'], V(VQ, ARGMAX), ch(MB)),
        q('TH', FVQ2 + 'Kim dễ dừng ở màu nào nhất?', 'choice', '1',
          ['Phần đỏ chiếm nửa vòng quay, lớn hơn mỗi phần còn lại.'], null, ch(MB)),
        q('VD', FVQ3 + 'Vòng quay có $1$ phần đỏ và $3$ phần xanh. Kim dễ dừng ở màu nào hơn?', 'choice', '1',
          ['Phần đỏ chiếm $270^\\circ$, ba phần xanh chỉ chiếm $90^\\circ$.'], null, ch(['Đỏ', 'Xanh', 'Như nhau']),
          { mistake: 'Đếm số phần ($3$ xanh, $1$ đỏ) dù các phần không bằng nhau.' }),
        q('VD', 'Hộp có $7$ bi đỏ và $4$ bi xanh. Cần thêm bao nhiêu bi xanh để khả năng lấy được hai màu như nhau?', 'number', '3',
          ['Cần số bi xanh bằng số bi đỏ: $7-4=3$.'], '7-4'),
        q('VD', 'Hộp có $6$ bi đỏ và $9$ bi xanh. Cần bớt bao nhiêu bi xanh để khả năng lấy được hai màu như nhau?', 'number', '3',
          ['$9-6=3$.'], '9-6'),
        q('VD', 'Hộp A có $3$ bi đỏ, $7$ bi xanh. Hộp B có $6$ bi đỏ, $4$ bi xanh. Lấy một bi, hộp nào dễ lấy được bi đỏ hơn?', 'choice', '2',
          ['Hai hộp cùng có $10$ bi, hộp B có nhiều bi đỏ hơn.'], null, ch(['Hộp A', 'Hộp B', 'Như nhau']))
      ]),

    T(C, 4, 'Tính xác suất thực nghiệm', 'Thông hiểu',
      '"thực hiện ... lần, được ... lần".',
      'Xác suất thực nghiệm $=\\dfrac{k}{n}$: số lần sự kiện xảy ra chia cho tổng số lần thực hiện.',
      'Kết quả luôn từ $0$ đến $1$; nếu lớn hơn $1$ là sai.',
      'Lấy $\\dfrac nk$ thay vì $\\dfrac kn$; chia cho số mặt thay vì số lần.', [
        q('TH', 'Tung đồng xu $50$ lần, được mặt sấp $28$ lần. Tính xác suất thực nghiệm của sự kiện "được mặt sấp". (viết dạng a/b)', 'fraction', '14/25',
          ['$\\dfrac{28}{50}=\\dfrac{14}{25}$.'], '"28/50"'),
        q('TH', 'Tung đồng xu $50$ lần, được mặt sấp $28$ lần. Viết xác suất thực nghiệm của "mặt sấp" dưới dạng số thập phân.', 'number', '0,56',
          ['$\\dfrac{28}{50}=0{,}56$.'], '28/50'),
        q('TH', 'Tung đồng xu $50$ lần, được mặt sấp $28$ lần. Xác suất thực nghiệm của "mặt sấp" là bao nhiêu phần trăm? (chỉ nhập số)', 'number', '56',
          ['$\\dfrac{28}{50}\\cdot100\\%=56\\%$.'], '28*100/50'),
        q('TH', 'Tung đồng xu $50$ lần, được mặt sấp $28$ lần. Tính xác suất thực nghiệm của "mặt ngửa". (viết dạng a/b)', 'fraction', '11/25',
          ['Số lần ngửa: $50-28=22$.', '$\\dfrac{22}{50}=\\dfrac{11}{25}$.'], '(50-28)+"/50"'),
        q('TH', 'Gieo xúc xắc $40$ lần, có $8$ lần được $6$ chấm. Tính xác suất thực nghiệm của "được $6$ chấm". (viết dạng a/b)', 'fraction', '1/5',
          ['$\\dfrac{8}{40}=\\dfrac15$.'], '"8/40"', { mistake: 'Lấy $\\dfrac16$ vì xúc xắc có $6$ mặt.' }),
        q('TH', 'Một bạn ném bóng rổ $20$ lần, trúng $13$ lần. Viết xác suất thực nghiệm của "ném trúng" dạng số thập phân.', 'number', '0,65',
          ['$\\dfrac{13}{20}=0{,}65$.'], '13/20'),
        q('TH', 'Bắn $25$ mũi tên, trúng bia $18$ mũi. Xác suất thực nghiệm của "trúng bia" là bao nhiêu phần trăm? (chỉ nhập số)', 'number', '72',
          ['$\\dfrac{18}{25}\\cdot100\\%=72\\%$.'], '18*100/25'),
        q('TH', 'Quay vòng quay $30$ lần, kim dừng ở ô đỏ $12$ lần. Tính xác suất thực nghiệm của "kim dừng ở ô đỏ". (viết dạng a/b)', 'fraction', '2/5',
          ['$\\dfrac{12}{30}=\\dfrac25$.'], '"12/30"'),
        q('NB', 'Thực hiện thí nghiệm $n$ lần, sự kiện $A$ xảy ra $k$ lần. Xác suất thực nghiệm của $A$ là:', 'choice', '1',
          ['Lấy số lần xảy ra chia cho số lần thực hiện.'], null, ch(['$\\dfrac kn$', '$\\dfrac nk$', '$n-k$', '$k\\cdot n$'])),
        q('NB', 'Thực hiện $15$ lần, sự kiện $A$ không xảy ra lần nào. Xác suất thực nghiệm của $A$ bằng bao nhiêu?', 'number', '0',
          ['$\\dfrac{0}{15}=0$.'], '0/15'),
        q('NB', 'Thực hiện $15$ lần, lần nào sự kiện $A$ cũng xảy ra. Xác suất thực nghiệm của $A$ bằng bao nhiêu?', 'number', '1',
          ['$\\dfrac{15}{15}=1$.'], '15/15'),
        q('TH', 'Số nào sau đây không thể là một xác suất thực nghiệm?', 'choice', '4',
          ['Xác suất thực nghiệm không lớn hơn $1$.'], null, ch(['$0$', '$0{,}5$', '$1$', '$1{,}2$'])),
        q('TH', 'Gieo xúc xắc $40$ lần, có $8$ lần được $6$ chấm. Tính xác suất thực nghiệm của "không được $6$ chấm". (viết dạng a/b)', 'fraction', '4/5',
          ['Số lần không được $6$ chấm: $40-8=32$.', '$\\dfrac{32}{40}=\\dfrac45$.'], '(40-8)+"/40"'),
        q('VD', 'Tung đồng xu $60$ lần, số lần ngửa nhiều hơn số lần sấp là $12$. Tính xác suất thực nghiệm của "mặt ngửa". (viết dạng a/b)', 'fraction', '3/5',
          ['Số lần ngửa: $(60+12):2=36$.', '$\\dfrac{36}{60}=\\dfrac35$.'], '((60+12)/2)+"/60"')
      ]),

    T(C, 5, 'Xác suất thực nghiệm từ bảng kiểm đếm', 'Thông hiểu / Vận dụng',
      'Cho bảng số lần của từng kết quả, hỏi nhiều sự kiện.',
      'Cộng số lần của các kết quả thuận lợi, rồi chia cho tổng số lần thực hiện.',
      'Tính tổng số lần trước và dùng lại cho mọi câu.',
      'Quên cộng đủ kết quả thuận lợi; chia cho $6$ thay vì tổng số lần.', [
        q('NB', TXX + 'Xúc xắc đã được gieo tất cả bao nhiêu lần?', 'number', '60',
          ['$9+12+8+11+6+14=60$.'], V(XX, SUM)),
        q('TH', TXX + 'Tính xác suất thực nghiệm của "được $6$ chấm". (viết dạng a/b)', 'fraction', '7/30',
          ['$\\dfrac{14}{60}=\\dfrac{7}{30}$.'], V(XX, face('m===6'))),
        q('TH', TXX + 'Tính xác suất thực nghiệm của "được $2$ chấm". (viết dạng a/b)', 'fraction', '1/5',
          ['$\\dfrac{12}{60}=\\dfrac15$.'], V(XX, face('m===2'))),
        q('TH', TXX + 'Tính xác suất thực nghiệm của "số chấm chẵn". (viết dạng a/b)', 'fraction', '37/60',
          ['Số lần: $12+11+14=37$.', '$\\dfrac{37}{60}$.'], V(XX, face('m%2===0'))),
        q('TH', TXX + 'Tính xác suất thực nghiệm của "số chấm lẻ". (viết dạng a/b)', 'fraction', '23/60',
          ['Số lần: $9+8+6=23$.', '$\\dfrac{23}{60}$.'], V(XX, face('m%2===1'))),
        q('VD', TXX + 'Tính xác suất thực nghiệm của "số chấm không nhỏ hơn $5$". (viết dạng a/b)', 'fraction', '1/3',
          ['Mặt $5$ hoặc $6$: $6+14=20$.', '$\\dfrac{20}{60}=\\dfrac13$.'], V(XX, face('m>=5')),
          { mistake: '"Không nhỏ hơn $5$" gồm cả $5$.' }),
        q('VD', TXX + 'Tính xác suất thực nghiệm của "số chấm nhỏ hơn $3$". (viết dạng a/b)', 'fraction', '7/20',
          ['Mặt $1$ hoặc $2$: $9+12=21$.', '$\\dfrac{21}{60}=\\dfrac{7}{20}$.'], V(XX, face('m<3'))),
        q('TH', TXX + 'Mặt nào xuất hiện nhiều nhất?', 'choice', '6',
          ['Mặt $6$ xuất hiện $14$ lần.'], V(XX, 'd.indexOf(Math.max.apply(null,d))+1'), ch(['$1$ chấm', '$2$ chấm', '$3$ chấm', '$4$ chấm', '$5$ chấm', '$6$ chấm'])),
        q('VD', TXX + 'Tính xác suất thực nghiệm của "số chấm là số nguyên tố". (viết dạng a/b)', 'fraction', '13/30',
          ['Mặt $2; 3; 5$: $12+8+6=26$.', '$\\dfrac{26}{60}=\\dfrac{13}{30}$.'], V(XX, face('m===2||m===3||m===5'))),
        q('NB', TKD + 'Vòng quay đã được quay bao nhiêu lần?', 'number', '25',
          ['$12+8+5=25$.'], V(KD, NUMS + '.reduce(function(a,b){return a+b},0)')),
        q('TH', TKD + 'Tính xác suất thực nghiệm của "kim dừng ở ô đỏ". (viết dạng a/b)', 'fraction', '12/25',
          ['Đỏ $12$ lần trong $25$ lần.'], V(KD, 'd[0][1]+"/"+(d[0][1]+d[1][1]+d[2][1])')),
        q('VD', TKD + 'Tính xác suất thực nghiệm của "kim không dừng ở ô vàng". (viết dạng a/b)', 'fraction', '4/5',
          ['Đỏ hoặc xanh: $12+8=20$ lần.', '$\\dfrac{20}{25}=\\dfrac45$.'], V(KD, '(d[0][1]+d[1][1])+"/"+(d[0][1]+d[1][1]+d[2][1])')),
        q('VD', 'Gieo xúc xắc $50$ lần được bảng sau. Mặt $3$ xuất hiện bao nhiêu lần?' + TT, 'number', '10',
          ['$50-(7+9+8+10+6)=50-40=10$.'], '50-(7+9+8+10+6)'),
        q('VD', 'Gieo xúc xắc $50$ lần được bảng sau. Tính xác suất thực nghiệm của "được $3$ chấm". (viết dạng a/b)' + TT, 'fraction', '1/5',
          ['Mặt $3$: $50-40=10$ lần.', '$\\dfrac{10}{50}=\\dfrac15$.'], '(50-(7+9+8+10+6))+"/50"')
      ]),

    T(C, 6, 'Số lần thực hiện và độ tin cậy', 'Vận dụng',
      '"kết quả của ai đáng tin hơn", số lần thực hiện khác nhau.',
      'Số lần thực hiện càng lớn thì xác suất thực nghiệm càng ổn định và đáng tin. Gộp nhiều đợt: cộng số lần xảy ra, chia cho tổng số lần.',
      'Ít lần thì kết quả dao động mạnh.',
      'Kết luận đồng xu không cân đối chỉ từ vài lần tung.', [
        q('TH', 'An tung đồng xu $10$ lần được $7$ lần ngửa. Bình tung $1000$ lần được $508$ lần ngửa. Kết quả của ai đáng tin hơn?', 'choice', '2',
          ['Bình thực hiện nhiều lần hơn hẳn.'], null, ch(['An', 'Bình'])),
        q('TH', 'An tung đồng xu $10$ lần được $7$ lần ngửa. Xác suất thực nghiệm của "mặt ngửa" là bao nhiêu? (số thập phân)', 'number', '0,7',
          ['$\\dfrac{7}{10}=0{,}7$.'], '7/10'),
        q('TH', 'Bình tung đồng xu $1000$ lần được $508$ lần ngửa. Xác suất thực nghiệm của "mặt ngửa" là bao nhiêu? (số thập phân)', 'number', '0,508',
          ['$\\dfrac{508}{1000}=0{,}508$.'], '508/1000'),
        q('TH', 'Ba bạn cùng gieo một loại xúc xắc: An $20$ lần, Bình $80$ lần, Chi $200$ lần. Kết quả của bạn nào đáng tin nhất?', 'choice', '3',
          ['Chi gieo nhiều lần nhất.'], null, ch(['An', 'Bình', 'Chi'])),
        q('VD', 'Tung đồng xu $5$ lần đều được mặt ngửa. Kết luận nào đúng?', 'choice', '2',
          ['$5$ lần là quá ít để kết luận về đồng xu.'], null, ch(['Đồng xu chắc chắn có hai mặt ngửa', 'Cần tung nhiều lần hơn mới kết luận được', 'Lần sau chắc chắn ngửa'])),
        q('TH', 'Hai bạn cùng tung một đồng xu $20$ lần nhưng được số lần ngửa khác nhau. Điều này:', 'choice', '2',
          ['Xác suất thực nghiệm thay đổi theo từng đợt thực hiện.'], null, ch(['Chứng tỏ một bạn đếm sai', 'Là bình thường'])),
        q('VD', 'Đợt 1 tung đồng xu $20$ lần được $12$ lần ngửa. Đợt 2 tung $30$ lần được $13$ lần ngửa. Gộp cả hai đợt, xác suất thực nghiệm của "mặt ngửa" là? (viết dạng a/b)', 'fraction', '1/2',
          ['Tổng số lần ngửa: $12+13=25$; tổng số lần tung: $20+30=50$.', '$\\dfrac{25}{50}=\\dfrac12$.'], '(12+13)+"/"+(20+30)',
          { mistake: 'Cộng hai phân số của hai đợt.' }),
        q('VD', 'Ba đợt, mỗi đợt gieo xúc xắc $40$ lần, số lần được $6$ chấm lần lượt là $5; 8; 7$. Gộp cả ba đợt, xác suất thực nghiệm của "được $6$ chấm" là? (viết dạng a/b)', 'fraction', '1/6',
          ['$5+8+7=20$ lần trong $120$ lần.', '$\\dfrac{20}{120}=\\dfrac16$.'], '(5+8+7)+"/"+(3*40)'),
        q('NB', 'Muốn xác suất thực nghiệm đáng tin hơn, ta nên làm gì?', 'choice', '1',
          ['Số lần càng lớn, kết quả càng ổn định.'], null, ch(['Thực hiện nhiều lần hơn', 'Thực hiện ít lần hơn', 'Chỉ ghi những lần như ý'])),
        q('VD', 'An tung $50$ lần được $30$ lần ngửa; Bình tung $80$ lần được $44$ lần ngửa. Xác suất thực nghiệm "mặt ngửa" của An hơn của Bình bao nhiêu? (số thập phân)', 'number', '0,05',
          ['An: $\\dfrac{30}{50}=0{,}6$; Bình: $\\dfrac{44}{80}=0{,}55$.', '$0{,}6-0{,}55=0{,}05$.'], '30/50-44/80')
      ]),

    T(C, 7, 'Tìm số lần khi biết xác suất thực nghiệm', 'Vận dụng',
      '"xác suất thực nghiệm là ..., thực hiện ... lần".',
      'Số lần xảy ra $k=P\\cdot n$; tổng số lần thực hiện $n=k:P$.',
      'Đây chính là hai bài toán phần trăm ở Chương 5.',
      'Nhầm $k=P\\cdot n$ với $n=P\\cdot k$.', [
        q('TH', 'Thực hiện $50$ lần, xác suất thực nghiệm của $A$ là $0{,}4$. Sự kiện $A$ xảy ra bao nhiêu lần?', 'number', '20', ['$0{,}4\\cdot50=20$.'], '0.4*50'),
        q('VD', 'Sự kiện $A$ xảy ra $15$ lần và có xác suất thực nghiệm $0{,}25$. Đã thực hiện bao nhiêu lần?', 'number', '60',
          ['$15:0{,}25=60$.'], '15/0.25', { mistake: 'Lấy $15\\cdot0{,}25$.' }),
        q('TH', 'Gieo xúc xắc $30$ lần, xác suất thực nghiệm của "số chẵn" là $\\dfrac25$. Có bao nhiêu lần được số chẵn?', 'number', '12', ['$\\dfrac25\\cdot30=12$.'], '30*2/5'),
        q('TH', 'Tung đồng xu $80$ lần, xác suất thực nghiệm của "mặt sấp" là $35\\%$. Có bao nhiêu lần sấp?', 'number', '28', ['$80\\cdot35\\%=28$.'], '80*35/100'),
        q('VD', 'Ném trúng rổ $18$ lần, xác suất thực nghiệm của "ném trúng" là $0{,}6$. Đã ném bao nhiêu lần?', 'number', '30', ['$18:0{,}6=30$.'], '18/0.6'),
        q('VD', 'Rút được thẻ đỏ $24$ lần, xác suất thực nghiệm của "được thẻ đỏ" là $\\dfrac38$. Đã rút bao nhiêu lần?', 'number', '64', ['$24:\\dfrac38=64$.'], '24*8/3'),
        q('VD', 'Tung đồng xu $200$ lần, xác suất thực nghiệm của "mặt sấp" là $0{,}45$. Có bao nhiêu lần ngửa?', 'number', '110',
          ['Số lần sấp: $0{,}45\\cdot200=90$.', 'Số lần ngửa: $200-90=110$.'], '200-200*45/100'),
        q('VD', 'Lấy bi $40$ lần, xác suất thực nghiệm của "bi đỏ" là $\\dfrac14$. Có bao nhiêu lần không lấy được bi đỏ?', 'number', '30',
          ['Đỏ: $40\\cdot\\dfrac14=10$ lần.', 'Không đỏ: $40-10=30$ lần.'], '40-40/4'),
        q('VD', 'Sự kiện $A$ xảy ra $12$ lần, xác suất thực nghiệm là $0{,}3$. Có bao nhiêu lần $A$ không xảy ra?', 'number', '28',
          ['Số lần thực hiện: $12:0{,}3=40$.', '$40-12=28$.'], '12*10/3-12'),
        q('VD', 'Một xạ thủ bắn $40$ phát, xác suất thực nghiệm "trúng" là $65\\%$. Xạ thủ bắn trượt bao nhiêu phát?', 'number', '14',
          ['Trúng: $40\\cdot65\\%=26$.', 'Trượt: $40-26=14$.'], '40-40*65/100'),
        q('VD', 'Một bạn đã ném $20$ lần, trúng $12$ lần. Ném thêm $10$ lần, bạn cần trúng bao nhiêu lần để xác suất thực nghiệm "trúng" của cả $30$ lần là $0{,}7$?', 'number', '9',
          ['Cả $30$ lần cần trúng $0{,}7\\cdot30=21$.', 'Cần thêm $21-12=9$.'], '30*7/10-12'),
        q('VD', 'Tung đồng xu $40$ lần, xác suất thực nghiệm "mặt ngửa" là $0{,}5$. Tung thêm $10$ lần đều ngửa. Xác suất thực nghiệm "mặt ngửa" lúc này là? (viết dạng a/b)', 'fraction', '3/5',
          ['Ban đầu ngửa $20$ lần, sau đó $30$ lần trong $50$ lần.', '$\\dfrac{30}{50}=\\dfrac35$.'], '(40/2+10)+"/"+(40+10)')
      ]),

    T(C, 8, 'Bài toán thực tế: kiểm tra và dự đoán', 'Vận dụng',
      '"kiểm tra ... sản phẩm", "ước lượng cho cả lô".',
      'Tính xác suất thực nghiệm trên mẫu, rồi nhân với tổng số để ước lượng.',
      'Kết quả chỉ là ước lượng, dùng dấu $\\approx$.',
      'Coi kết quả ước lượng là chính xác tuyệt đối.', [
        q('TH', 'Kiểm tra $200$ sản phẩm thấy $6$ sản phẩm lỗi. Xác suất thực nghiệm của "sản phẩm lỗi" là? (số thập phân)', 'number', '0,03', ['$\\dfrac{6}{200}=0{,}03$.'], '6/200'),
        q('VD', 'Kiểm tra $200$ sản phẩm thấy $6$ sản phẩm lỗi. Ước lượng số sản phẩm lỗi trong lô $5000$ sản phẩm.', 'number', '150', ['$5000\\cdot0{,}03\\approx150$.'], '5000*6/200'),
        q('VD', 'Thử $100$ bóng đèn thấy $4$ bóng hỏng. Ước lượng số bóng hỏng trong $2000$ bóng.', 'number', '80', ['$2000\\cdot\\dfrac{4}{100}\\approx80$.'], '2000*4/100'),
        q('TH', 'Kiểm tra $500$ sản phẩm có $10$ sản phẩm lỗi. Xác suất thực nghiệm của "sản phẩm lỗi" là bao nhiêu phần trăm? (chỉ nhập số)', 'number', '2', ['$\\dfrac{10}{500}\\cdot100\\%=2\\%$.'], '10*100/500'),
        q('VD', 'Kiểm tra $300$ sản phẩm có $9$ sản phẩm lỗi. Ước lượng số sản phẩm không lỗi trong lô $4000$ sản phẩm.', 'number', '3880',
          ['Tỉ lệ lỗi $\\dfrac{9}{300}=3\\%$, nên không lỗi khoảng $97\\%$.', '$4000\\cdot97\\%\\approx3880$.'], '4000-4000*9/300',
          { mistake: 'Trả lời số sản phẩm lỗi ($120$).' }),
        q('NB', 'Từ mẫu ta tính được lô hàng có khoảng $150$ sản phẩm lỗi. Con số này là:', 'choice', '2',
          ['Mẫu chỉ cho biết gần đúng.'], null, ch(['Chính xác tuyệt đối', 'Ước lượng gần đúng'])),
        q('VD', 'Hỏi $50$ người có $32$ người thích sản phẩm mới. Ước lượng trong $800$ người có bao nhiêu người thích.', 'number', '512', ['$800\\cdot\\dfrac{32}{50}\\approx512$.'], '800*32/50'),
        q('TH', 'Gieo thử $200$ hạt giống, có $170$ hạt nảy mầm. Xác suất thực nghiệm "hạt nảy mầm" là bao nhiêu phần trăm? (chỉ nhập số)', 'number', '85', ['$\\dfrac{170}{200}\\cdot100\\%=85\\%$.'], '170*100/200'),
        q('VD', 'Gieo thử $200$ hạt có $170$ hạt nảy mầm. Gieo $1000$ hạt cùng loại thì ước lượng được bao nhiêu cây?', 'number', '850', ['$1000\\cdot85\\%\\approx850$.'], '1000*170/200'),
        q('VD', 'Gieo thử $200$ hạt có $170$ hạt nảy mầm. Muốn có khoảng $1700$ cây con thì cần gieo bao nhiêu hạt?', 'number', '2000', ['$1700:85\\%\\approx2000$.'], '1700*200/170',
          { mistake: 'Lấy $1700\\cdot85\\%$.' }),
        q('TH', 'Trong $30$ ngày theo dõi có $12$ ngày mưa. Xác suất thực nghiệm "ngày mưa" là? (số thập phân)', 'number', '0,4', ['$\\dfrac{12}{30}=0{,}4$.'], '12/30'),
        q('VD', 'Máy A làm $500$ sản phẩm có $15$ lỗi. Máy B làm $200$ sản phẩm có $10$ lỗi. Theo xác suất thực nghiệm, máy nào ít lỗi hơn?', 'choice', '1',
          ['A: $\\dfrac{15}{500}=3\\%$; B: $\\dfrac{10}{200}=5\\%$.'], '15/500<10/200?1:2', ch(['Máy A', 'Máy B']),
          { mistake: 'So số sản phẩm lỗi mà không xét tổng số.' })
      ]),

    T(C, 9, 'Ước lượng số bi trong hộp', 'Vận dụng cao (HSG)',
      '"lấy ra rồi trả lại ... lần", "ước lượng số bi mỗi màu".',
      'Tính xác suất thực nghiệm từng màu, nhân với tổng số bi, rồi làm tròn đến số tự nhiên.',
      'Tổng xác suất thực nghiệm của mọi kết quả luôn bằng $1$.',
      'Không làm tròn số bi; quên rằng đây chỉ là ước lượng.', [
        q('TH', 'Hộp có $20$ bi đỏ hoặc xanh. Lấy một bi rồi trả lại, làm $100$ lần được $38$ lần đỏ. Xác suất thực nghiệm "bi đỏ" là? (số thập phân)', 'number', '0,38', ['$\\dfrac{38}{100}=0{,}38$.'], '38/100'),
        q('VD', 'Hộp có $20$ bi đỏ hoặc xanh. Lấy rồi trả lại $100$ lần được $38$ lần đỏ. Ước lượng số bi đỏ.', 'number', '8', ['$20\\cdot0{,}38=7{,}6\\approx8$.'], 'Math.round(20*38/100)'),
        q('VD', 'Hộp có $20$ bi đỏ hoặc xanh. Lấy rồi trả lại $100$ lần được $38$ lần đỏ, $62$ lần xanh. Ước lượng số bi xanh.', 'number', '12', ['$20\\cdot0{,}62=12{,}4\\approx12$.'], 'Math.round(20*62/100)'),
        q('VD', 'Hộp có $10$ bi. Lấy rồi trả lại $50$ lần được $31$ lần bi xanh. Ước lượng số bi xanh.', 'number', '6', ['$10\\cdot\\dfrac{31}{50}=6{,}2\\approx6$.'], 'Math.round(10*31/50)'),
        q('VD', 'Hộp có $30$ bi. Lấy rồi trả lại $200$ lần được $66$ lần bi đỏ. Ước lượng số bi đỏ.', 'number', '10', ['$30\\cdot\\dfrac{66}{200}=9{,}9\\approx10$.'], 'Math.round(30*66/200)'),
        q('VD', 'Hộp có $20$ bi ba màu. Lấy rồi trả lại $100$ lần: đỏ $49$, xanh $31$, vàng $20$. Ước lượng số bi đỏ.', 'number', '10', ['$20\\cdot0{,}49=9{,}8\\approx10$.'], 'Math.round(20*49/100)'),
        q('VD', 'Hộp có $20$ bi ba màu. Lấy rồi trả lại $100$ lần: đỏ $49$, xanh $31$, vàng $20$. Ước lượng số bi xanh.', 'number', '6', ['$20\\cdot0{,}31=6{,}2\\approx6$.'], 'Math.round(20*31/100)'),
        q('VD', 'Hộp có $20$ bi ba màu. Lấy rồi trả lại $100$ lần: đỏ $49$, xanh $31$, vàng $20$. Ước lượng số bi vàng.', 'number', '4', ['$20\\cdot0{,}2=4$.'], '20*20/100'),
        q('TH', 'Hộp chỉ có bi đỏ và xanh. Lấy rồi trả lại $80$ lần được $61$ lần đỏ, $19$ lần xanh. Trong hộp có khả năng nhiều bi màu nào hơn?', 'choice', '1',
          ['Đỏ xuất hiện nhiều hơn hẳn.'], '61>19?1:2', ch(['Đỏ', 'Xanh'])),
        q('TH', 'Trong thí nghiệm ước lượng số bi, vì sao phải trả bi lại hộp sau mỗi lần lấy?', 'choice', '1',
          ['Mỗi lần lấy phải có cùng điều kiện.'], null, ch(['Để số bi trong hộp không đổi giữa các lần', 'Để lấy được nhiều bi đỏ hơn', 'Để khỏi phải ghi kết quả'])),
        q('VD', 'Hộp có $6$ bi đỏ và một số bi xanh. Xác suất thực nghiệm "bi đỏ" sau rất nhiều lần lấy là $0{,}3$. Ước lượng tổng số bi trong hộp.', 'number', '20', ['$6:0{,}3\\approx20$.'], '6*10/3'),
        q('VD', 'Lấy rồi trả lại $100$ lần, không lần nào được bi vàng. Kết luận nào đúng?', 'choice', '2',
          ['Bi vàng rất ít vẫn có thể chưa được lấy trúng lần nào.'], null, ch(['Chắc chắn hộp không có bi vàng', 'Hộp không có hoặc có rất ít bi vàng']))
      ]),

    T(C, 10, 'Luyện tập tổng hợp', 'Nhận biết → Vận dụng',
      'Bài trộn cả 9 dạng của chương: kết quả, sự kiện, so sánh khả năng và xác suất thực nghiệm.',
      'Xác định số lần thực hiện $n$ và số lần sự kiện xảy ra $k$ trước khi tính.',
      'Kết quả xác suất thực nghiệm phải nằm từ $0$ đến $1$.',
      'Chia cho số kết quả có thể thay vì số lần thực hiện.', [
        q('NB', F10 + 'Rút một thẻ. Có bao nhiêu kết quả có thể xảy ra?', 'number', '10', ['Có $10$ thẻ khác nhau.'], V(N10, 'd.length')),
        q('NB', F10 + 'Rút một thẻ. Sự kiện "số trên thẻ lớn hơn $10$" là:', 'choice', '2', ['Không thẻ nào lớn hơn $10$.'], null, SK),
        q('NB', F10 + 'Rút một thẻ. Sự kiện "số trên thẻ có một hoặc hai chữ số" là:', 'choice', '1', ['Mọi thẻ đều thoả mãn.'], null, SK),
        q('NB', F5 + 'Rút một thẻ. Sự kiện "số trên thẻ là số lẻ" gồm những kết quả nào? Nhập dạng tập hợp.', 'set', '{1; 3; 5}',
          ['Các số lẻ: $1; 3; 5$.'], V(N5, 'd.filter(function(x){return x%2===1})')),
        q('TH', FA + 'Lấy một viên bi. So sánh khả năng lấy được bi xanh và bi vàng.', 'choice', '1',
          ['Xanh $3$ viên, vàng $2$ viên.'], V(HA, 'd[1][1]>d[2][1]?1:d[1][1]<d[2][1]?2:3'), ch(['Xanh cao hơn', 'Vàng cao hơn', 'Như nhau'])),
        q('TH', 'Tung đồng xu $40$ lần được $18$ lần sấp. Tính xác suất thực nghiệm của "mặt sấp". (viết dạng a/b)', 'fraction', '9/20', ['$\\dfrac{18}{40}=\\dfrac{9}{20}$.'], '"18/40"'),
        q('TH', 'Tung đồng xu $40$ lần được $18$ lần sấp. Xác suất thực nghiệm của "mặt ngửa" là bao nhiêu phần trăm? (chỉ nhập số)', 'number', '55',
          ['Ngửa $22$ lần.', '$\\dfrac{22}{40}\\cdot100\\%=55\\%$.'], '(40-18)*100/40'),
        q('TH', TKD + 'Tính xác suất thực nghiệm của "kim dừng ở ô xanh". (viết dạng a/b)', 'fraction', '8/25', ['Xanh $8$ lần trong $25$ lần.'], V(KD, 'd[1][1]+"/"+(d[0][1]+d[1][1]+d[2][1])')),
        q('TH', TXX + 'Tính xác suất thực nghiệm của "được $4$ chấm". (viết dạng a/b)', 'fraction', '11/60', ['Mặt $4$ xuất hiện $11$ lần trong $60$ lần.'], V(XX, face('m===4'))),
        q('VD', TXX + 'Tính xác suất thực nghiệm của "số chấm chia hết cho $3$". (viết dạng a/b)', 'fraction', '11/30',
          ['Mặt $3$ và $6$: $8+14=22$.', '$\\dfrac{22}{60}=\\dfrac{11}{30}$.'], V(XX, face('m%3===0'))),
        q('VD', 'Thực hiện $120$ lần, xác suất thực nghiệm của $A$ là $\\dfrac{5}{12}$. $A$ xảy ra bao nhiêu lần?', 'number', '50', ['$120\\cdot\\dfrac{5}{12}=50$.'], '120*5/12'),
        q('VD', 'Sự kiện $A$ xảy ra $21$ lần, xác suất thực nghiệm là $70\\%$. Đã thực hiện bao nhiêu lần?', 'number', '30', ['$21:70\\%=30$.'], '21*100/70'),
        q('VD', 'Kiểm tra $150$ quả trứng thấy $3$ quả hỏng. Ước lượng số quả hỏng trong $2000$ quả.', 'number', '40', ['$2000\\cdot\\dfrac{3}{150}\\approx40$.'], '2000*3/150'),
        q('VD', 'Hộp có $15$ bi. Lấy rồi trả lại $60$ lần được $25$ lần bi đỏ. Ước lượng số bi đỏ.', 'number', '6', ['$15\\cdot\\dfrac{25}{60}=6{,}25\\approx6$.'], 'Math.round(15*25/60)'),
        q('VD', 'An gieo xúc xắc $12$ lần, Bình gieo $300$ lần. Để đánh giá khả năng được $6$ chấm nên dựa vào kết quả của ai?', 'choice', '2',
          ['Bình gieo nhiều lần hơn nên đáng tin hơn.'], null, ch(['An', 'Bình'])),
        q('VD', 'Quay vòng quay $80$ lần, số lần vào ô đỏ gấp $3$ lần số lần vào ô xanh (vòng quay chỉ có hai màu). Tính xác suất thực nghiệm "ô đỏ". (viết dạng a/b)', 'fraction', '3/4',
          ['Xanh: $80:4=20$ lần; đỏ: $60$ lần.', '$\\dfrac{60}{80}=\\dfrac34$.'], '(80/4*3)+"/80"')
      ])
  ] });
})();
