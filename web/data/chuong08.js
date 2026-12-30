(function () {
  var q = Author.q, T = Author.topic, C = 8;

  // ----- Vẽ SVG -----
  function svg(w, h, label, body) {
    return '<div class="fig"><svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" role="img" aria-label="' + label + '" fill="none" stroke="currentColor" stroke-width="1.5">' + body + '</svg></div>';
  }
  function r1(v) { return Math.round(v * 10) / 10; }
  function line(a, b) { return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"/>'; }
  function dot(p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.5" fill="currentColor"/>'; }
  function txt(x, y, s, size) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="middle" fill="currentColor" stroke="none" font-size="' + (size || 15) + '">' + s + '</text>'; }

  // Điểm và đường: pts = {tên: [x, y, lệch nhãn theo y (tuỳ chọn)]} (toạ độ nguyên); lines = các đoạn [[x1,y1],[x2,y2]]; texts = [[x, y, chữ]]
  function scene(w, h, pts, lines, texts) {
    return svg(w, h, 'Hình vẽ các điểm và đường thẳng', (lines || []).map(function (l) { return line(l[0], l[1]); }).join('') +
      Object.keys(pts).map(function (n) { return dot(pts[n]) + txt(pts[n][0], pts[n][1] + (pts[n][2] || -9), n); }).join('') +
      (texts || []).map(function (t) { return txt(t[0], t[1], t[2]); }).join(''));
  }
  // Các điểm trên một đường thẳng: items = [[tên, vị trí]], labels = chữ ghi trên từng đoạn liền nhau
  function seg(items, labels) {
    var lo = items[0][1], k = 300 / (items[items.length - 1][1] - lo);
    var xs = items.map(function (it) { return r1(25 + (it[1] - lo) * k); });
    return svg(350, 70, 'Các điểm trên một đường thẳng', line([xs[0], 38], [xs[xs.length - 1], 38]) +
      items.map(function (it, i) { return dot([xs[i], 38]) + txt(xs[i], 60, it[0]); }).join('') +
      (labels || []).map(function (s, i) { return txt((xs[i] + xs[i + 1]) / 2, 26, s, 14); }).join(''));
  }
  // Các tia chung gốc O: rays = [[góc tính bằng độ (ngược chiều kim đồng hồ), tên]]; arcs = [[từ, đến, chữ, bán kính]]
  function at(deg, r) { var a = deg * Math.PI / 180; return [r1(r * Math.cos(a)), r1(-r * Math.sin(a))]; }
  function angleBody(rays, arcs, len) {
    var b = dot([0, 0]) + txt(-6, 18, 'O');
    rays.forEach(function (r) {
      var e = at(r[0], len), t = at(r[0], len + 13);
      b += line([0, 0], e) + txt(t[0], t[1] + 5, r[1]);
    });
    (arcs || []).forEach(function (c) {
      var rad = c[3] || 30, p = at(c[0], rad), e = at(c[1], rad), m = at((c[0] + c[1]) / 2, rad + 17);
      b += '<path d="M' + p + 'A' + rad + ' ' + rad + ' 0 0 0 ' + e + '"/>' + (c[2] ? txt(m[0], m[1] + 5, c[2], 13) : '');
    });
    return b;
  }
  function angles(rays, arcs) {
    var L = 110, xs = [0], ys = [0];
    rays.forEach(function (r) { var e = at(r[0], L + 20); xs.push(e[0]); ys.push(e[1]); });
    var x0 = Math.min.apply(null, xs) - 16, x1 = Math.max.apply(null, xs) + 16;
    var y0 = Math.min.apply(null, ys) - 16, y1 = Math.max.apply(null, ys) + 24;
    var w = r1(x1 - x0), h = r1(y1 - y0);
    return svg(w, h, 'Các tia chung gốc O', '<g transform="translate(' + r1(-x0) + ' ' + r1(-y0) + ')">' + angleBody(rays, arcs, L) + '</g>');
  }
  // Nhiều góc xếp cạnh nhau, đánh số Hình 1, Hình 2, ...
  function angleRow(list) {
    return svg(list.length * 130, 110, 'Các góc được đánh số từ 1 đến ' + list.length, list.map(function (d, i) {
      var cx = i * 130 + 65, r = 48;
      return '<g transform="translate(' + cx + ' 68)">' + dot([0, 0]) + line([0, 0], at(0, r)) + line([0, 0], at(d, r)) + '</g>' + txt(cx, 100, 'Hình ' + (i + 1), 14);
    }).join(''));
  }
  // Thước đo góc nửa hình tròn, một vòng số tăng ngược chiều kim đồng hồ từ tia Ox
  function protractor(deg) {
    var R = 150, b = '<path d="M' + (-R) + ' 0A' + R + ' ' + R + ' 0 0 1 ' + R + ' 0Z" stroke-opacity="0.6"/>';
    var so = '';
    for (var a = 0; a <= 180; a += 10) {
      var p = at(a, R), s = at(a, R - 8), t = at(a, R - 20);
      b += line(s, p);
      so += txt(t[0], t[1] + (a === 0 || a === 180 ? -3 : 4), a, 10);
    }
    var x = at(0, R + 16), y = at(deg, R + 16);
    b += '<g stroke-width="2.5">' + line([0, 0], at(0, R + 6)) + line([0, 0], at(deg, R + 6)) + '</g>' +
      '<g style="paint-order:stroke;stroke:var(--card);stroke-width:5px">' + so.replace(/ stroke="none"/g, '') + '</g>' + dot([0, 0]) + txt(0, 18, 'O') + txt(x[0], x[1] + 5, 'x') + txt(y[0], y[1] + 5, 'y');
    return svg(360, 200, 'Thước đo góc đặt lên góc xOy', '<g transform="translate(180 175)">' + b + '</g>');
  }
  // Đồng hồ lúc h giờ đúng
  function clock(h) {
    var b = '<circle cx="0" cy="0" r="78"/>';
    for (var i = 1; i <= 12; i++) { var p = at(90 - i * 30, 64); b += txt(p[0], p[1] + 5, i, 13); }
    b += '<g stroke-width="4" stroke-linecap="round">' + line([0, 0], at(90 - h * 30, 36)) + '</g><g stroke-width="2" stroke-linecap="round">' + line([0, 0], at(90, 52)) + '</g>' + dot([0, 0]);
    return svg(176, 176, 'Mặt đồng hồ lúc ' + h + ' giờ', '<g transform="translate(88 88)">' + b + '</g>');
  }
  // Biểu thức đếm số đường thẳng đi qua ít nhất hai trong các điểm đã cho (toạ độ nguyên)
  function countLines(pts) {
    return '(function(p){var s=new Set();for(var i=0;i<p.length;i++)for(var j=i+1;j<p.length;j++){var a=p[i],b=p[j];' +
      's.add(p.map(function(c,m){return (b[0]-a[0])*(c[1]-a[1])===(b[1]-a[1])*(c[0]-a[0])?m:""}).join())}return s.size})(' +
      JSON.stringify(Object.keys(pts).map(function (k) { return pts[k]; })) + ')';
  }
  var ch = function (list) { return { choices: list }; };
  var W = function (s) { return '$\\widehat{' + s + '}$'; };

  // ----- Dữ liệu hình -----
  var P1 = { A: [60, 110], B: [160, 90], C: [260, 70], D: [120, 40], E: [240, 135] };
  var F1 = scene(350, 160, P1, [[[20, 118], [320, 58]]], [[332, 56, 'd']]);
  var F2 = scene(350, 60, { C: [40, 35], A: [110, 35], O: [190, 35], B: [290, 35] }, [[[15, 35], [335, 35]]]);
  var P5 = { A: [40, 50], B: [150, 25], C: [260, 70], D: [210, 160], E: [70, 140] };
  var P53 = { A: [40, 110], B: [140, 110], C: [260, 110], D: [80, 30], E: [220, 40] };
  var F5 = scene(300, 180, P5), F53 = scene(300, 140, P53, [[[15, 110], [285, 110]]]);
  var P6 = { A: [30, 40], B: [80, 40], C: [130, 40], D: [180, 40], E: [240, 40], F: [310, 40] };
  var F6 = scene(340, 60, P6, [[[10, 40], [330, 40]]]);
  var TG = scene(340, 195, { A: [170, 25], B: [30, 170, 20], D: [130, 170, 20], E: [220, 170, 20], C: [310, 170, 20] },
    [[[170, 25], [30, 170]], [[30, 170], [310, 170]], [[310, 170], [170, 25]], [[170, 25], [130, 170]], [[170, 25], [220, 170]]]);
  var CAT = angles([[0, 'x'], [50, 'y'], [180, 'x\''], [230, 'y\'']], [[0, 50, '50°']]);

  window.CHAPTERS.push({ id: 8, title: 'Điểm, đường thẳng, đoạn thẳng, góc', topics: [

    T(C, 1, 'Điểm, đường thẳng, ba điểm thẳng hàng', 'Nhận biết',
      '"điểm thuộc đường thẳng", "ba điểm thẳng hàng", "điểm nằm giữa".',
      'Kiểm tra các điểm có cùng nằm trên một đường thẳng không; qua hai điểm phân biệt có một và chỉ một đường thẳng.',
      'Vẽ hình trước, ghi giả thiết lên hình.',
      'Kết luận điểm nằm giữa khi chưa biết thứ tự; quên rằng ba điểm thẳng hàng mới có điểm nằm giữa.', [
        q('NB', 'Trong hình vẽ, điểm nào sau đây thuộc đường thẳng $d$?' + F1, 'choice', '3',
          ['Đường thẳng $d$ đi qua $A$, $B$, $C$.', 'Trong các lựa chọn, chỉ $B$ thuộc $d$.'], null, ch(['Điểm $D$', 'Điểm $E$', 'Điểm $B$', 'Không điểm nào'])),
        q('NB', 'Quan sát hình vẽ, khẳng định nào đúng?' + F1, 'choice', '1',
          ['$A$ nằm trên $d$ nên $A\\in d$.', '$D$ không nằm trên $d$ nên $D\\notin d$.'], null, ch(['$A\\in d$', '$D\\in d$', '$C\\notin d$', '$B\\notin d$'])),
        q('NB', 'Trong hình vẽ, có bao nhiêu điểm không thuộc đường thẳng $d$?' + F1, 'number', '2',
          ['Hai điểm $D$ và $E$ không thuộc $d$.'], '["D","E"].length'),
        q('NB', 'Trong hình vẽ, ba điểm nào thẳng hàng?' + F1, 'choice', '2',
          ['$A$, $B$, $C$ cùng nằm trên đường thẳng $d$.'], null, ch(['$A, B, D$', '$A, B, C$', '$B, D, E$', '$A, C, E$'])),
        q('NB', 'Trong ba điểm $A$, $B$, $C$ ở hình vẽ, điểm nào nằm giữa hai điểm còn lại?' + F1, 'choice', '2',
          ['Trên $d$ theo thứ tự $A$, $B$, $C$ nên $B$ nằm giữa $A$ và $C$.'], null, ch(['$A$', '$B$', '$C$', 'Cả ba điểm'])),
        q('NB', 'Qua hai điểm phân biệt $A$ và $B$ vẽ được bao nhiêu đường thẳng?', 'number', '1',
          ['Qua hai điểm phân biệt có một và chỉ một đường thẳng.'], '1'),
        q('NB', 'Qua một điểm $A$ cho trước vẽ được bao nhiêu đường thẳng?', 'choice', '4',
          ['Có thể xoay đường thẳng quanh $A$ theo mọi hướng, nên có vô số đường thẳng.'], null, ch(['$1$', '$2$', '$3$', 'Vô số'])),
        q('NB', 'Hai đường thẳng song song có bao nhiêu điểm chung?', 'number', '0',
          ['Hai đường thẳng song song không có điểm chung.'], '0'),
        q('TH', 'Hai đường thẳng phân biệt có nhiều nhất bao nhiêu điểm chung?', 'number', '1',
          ['Nếu có hai điểm chung thì hai đường thẳng trùng nhau.', 'Vậy hai đường thẳng phân biệt có nhiều nhất $1$ điểm chung.'], '1'),
        q('TH', 'Cho ba điểm không thẳng hàng. Vẽ đường thẳng đi qua từng cặp điểm thì được bao nhiêu đường thẳng?', 'number', '3',
          ['Ba cặp điểm cho ba đường thẳng phân biệt.'], '3*2/2'),
        q('TH', 'Biết $A, B, C$ thẳng hàng và $A, B, D$ cũng thẳng hàng ($A$ khác $B$). Khẳng định nào đúng?', 'choice', '1',
          ['Cả $C$ và $D$ đều thuộc đường thẳng $AB$.', 'Vậy bốn điểm cùng nằm trên một đường thẳng.'], null,
          ch(['Bốn điểm $A, B, C, D$ thẳng hàng', '$C$ trùng với $D$', '$B$ nằm giữa $C$ và $D$', '$C, D, A$ không thẳng hàng']))
      ]),

    T(C, 2, 'Tia, hai tia đối nhau, hai tia trùng nhau', 'Nhận biết',
      '"tia $Ox$", "hai tia đối nhau", "hai tia trùng nhau".',
      'Hai tia đối nhau: chung gốc và tạo thành một đường thẳng. Hai tia trùng nhau: chung gốc và cùng nằm về một phía.',
      'Luôn nhìn gốc trước: khác gốc thì không đối nhau, không trùng nhau.',
      'Coi tia $AB$ và tia $BA$ là hai tia đối nhau; không nhận ra hai tia trùng nhau khi tên khác nhau.', [
        q('NB', 'Trong hình vẽ, tia đối của tia $OA$ là tia nào?' + F2, 'choice', '2',
          ['Tia $OB$ chung gốc $O$ và nằm khác phía với tia $OA$.'], null, ch(['Tia $OC$', 'Tia $OB$', 'Tia $AO$', 'Tia $BO$'])),
        q('NB', 'Trong hình vẽ, tia nào trùng với tia $OA$?' + F2, 'choice', '1',
          ['$C$ và $A$ nằm cùng phía đối với $O$ nên tia $OC$ trùng tia $OA$.'], null, ch(['Tia $OC$', 'Tia $OB$', 'Tia $AO$', 'Tia $CO$'])),
        q('NB', 'Hai tia đối nhau là hai tia thế nào?', 'choice', '3',
          ['Hai tia đối nhau phải chung gốc và cùng tạo thành một đường thẳng.'], null,
          ch(['Nằm trên cùng một đường thẳng', 'Có chung gốc', 'Chung gốc và tạo thành một đường thẳng', 'Có đúng một điểm chung'])),
        q('NB', 'Điểm $O$ nằm trên đường thẳng $xy$. Có bao nhiêu tia gốc $O$ trên đường thẳng đó?' + scene(320, 60, { O: [160, 35] }, [[[30, 35], [290, 35]]], [[18, 40, 'x'], [302, 40, 'y']]), 'number', '2',
          ['Đó là tia $Ox$ và tia $Oy$.'], '["Ox","Oy"].length'),
        q('TH', 'Cho hai tia $AB$ và $BA$ (với $A$ khác $B$). Khẳng định nào đúng?', 'choice', '4',
          ['Tia $AB$ gốc $A$, tia $BA$ gốc $B$.', 'Khác gốc nên không đối nhau và không trùng nhau.'], null,
          ch(['Hai tia đối nhau', 'Hai tia trùng nhau', 'Hai tia chung gốc', 'Không đối nhau và không trùng nhau'])),
        q('TH', 'Trong hình vẽ, tia nào trùng với tia $AO$?' + F2, 'choice', '2',
          ['Tia $AO$ gốc $A$, đi về phía $O$ và $B$.', 'Vậy tia $AB$ trùng với tia $AO$.'], null, ch(['Tia $AC$', 'Tia $AB$', 'Tia $OA$', 'Tia $OB$'])),
        q('TH', 'Điểm $O$ nằm giữa $A$ và $B$. Khẳng định nào sai?', 'choice', '3',
          ['Tia $AO$ và tia $AB$ cùng gốc $A$, cùng phía nên trùng nhau, không đối nhau.'], null,
          ch(['Tia $OA$ và tia $OB$ đối nhau', 'Tia $AO$ và tia $AB$ trùng nhau', 'Tia $AO$ và tia $AB$ đối nhau', 'Tia $BO$ và tia $BA$ trùng nhau'])),
        q('TH', 'Hai đường thẳng cắt nhau tại $O$. Có bao nhiêu tia gốc $O$ được tạo thành?', 'number', '4',
          ['Mỗi đường thẳng cho $2$ tia gốc $O$.', 'Có $2\\cdot2=4$ tia.'], '2*2'),
        q('VD', 'Ba đường thẳng phân biệt cùng đi qua điểm $O$. Có bao nhiêu cặp tia đối nhau gốc $O$?', 'number', '3',
          ['Mỗi đường thẳng cho đúng một cặp tia đối nhau.', 'Có $3$ cặp.'], '6/2',
          { mistake: 'Đếm số tia ($6$) thay vì số cặp.' }),
        q('VD', 'Trên đường thẳng $d$ lấy ba điểm $A, B, C$ theo thứ tự đó. Có bao nhiêu tia phân biệt có gốc là một trong ba điểm và nằm trên $d$?', 'number', '6',
          ['Mỗi điểm là gốc của $2$ tia đối nhau trên $d$.', 'Có $3\\cdot2=6$ tia.'], '3*2',
          { mistake: 'Đếm $AB$ và $AC$ là hai tia khác nhau, trong khi chúng trùng nhau.' })
      ]),

    T(C, 3, 'Tính độ dài đoạn thẳng', 'Thông hiểu',
      '"điểm nằm giữa", "tính $AB$", "tính $MB$".',
      'Chỉ ra điểm nằm giữa, rồi dùng $AM+MB=AB$ để tính đoạn chưa biết.',
      'Viết một dòng lý do "vì $M$ nằm giữa $A$ và $B$" trước khi tính.',
      'Cộng độ dài khi điểm không nằm giữa; xét thiếu trường hợp khi đề chỉ cho ba điểm thẳng hàng.', [
        q('NB', 'Điểm $M$ nằm giữa $A$ và $B$ như hình vẽ. Tính $AB$ (đơn vị cm).' + seg([['A', 0], ['M', 3], ['B', 8]], ['3 cm', '5 cm']), 'number', '8',
          ['$AB=AM+MB=3+5$.', '$=8$ (cm).'], '3+5'),
        q('NB', 'Đoạn thẳng $MN$ dài $2$ cm thì bằng bao nhiêu mi-li-mét?', 'number', '20',
          ['$1$ cm $=10$ mm nên $2$ cm $=20$ mm.'], '2*10'),
        q('NB', 'Cho $AB=12$ cm, điểm $M$ nằm giữa $A$ và $B$, $AM=7$ cm. Tính $MB$ (đơn vị cm).' + seg([['A', 0], ['M', 7], ['B', 12]], ['7 cm', '?']), 'number', '5',
          ['$MB=AB-AM=12-7$.', '$=5$ (cm).'], '12-7'),
        q('TH', 'Điểm $C$ nằm giữa $A$ và $B$, $AB=9{,}5$ cm, $AC=4$ cm. Tính $CB$ (đơn vị cm).', 'number', '5,5',
          ['$CB=9{,}5-4=5{,}5$ (cm).'], '9.5-4'),
        q('TH', 'Bốn điểm $A, B, C, D$ theo thứ tự trên một đường thẳng như hình vẽ. Tính $AD$ (đơn vị cm).' + seg([['A', 0], ['B', 2], ['C', 7], ['D', 10]], ['2 cm', '5 cm', '3 cm']), 'number', '10',
          ['$AD=AB+BC+CD=2+5+3=10$ (cm).'], '2+5+3'),
        q('TH', 'Trên hình vẽ, biết $AD=15$ cm, $AB=4$ cm, $CD=6$ cm. Tính $BC$ (đơn vị cm).' + seg([['A', 0], ['B', 4], ['C', 9], ['D', 15]], ['4 cm', '?', '6 cm']), 'number', '5',
          ['$BC=AD-AB-CD=15-4-6=5$ (cm).'], '15-4-6'),
        q('TH', 'Trên tia $Ox$ lấy hai điểm $A, B$ sao cho $OA=3$ cm, $OB=8$ cm. Tính $AB$ (đơn vị cm).', 'number', '5',
          ['Trên tia $Ox$, $OA\\lt OB$ nên $A$ nằm giữa $O$ và $B$.', '$AB=8-3=5$ (cm).'], '8-3'),
        q('TH', 'Cho ba điểm $A, B, C$ có $AB=4$ cm, $BC=6$ cm, $AC=10$ cm. Điểm nào nằm giữa hai điểm còn lại?', 'choice', '2',
          ['$AB+BC=4+6=10=AC$.', 'Vậy $B$ nằm giữa $A$ và $C$.'], null, ch(['$A$', '$B$', '$C$', 'Không điểm nào'])),
        q('VD', 'Trên hai tia đối nhau $Ox$, $Oy$ lấy $A\\in Ox$, $B\\in Oy$ với $OA=3$ cm, $OB=5$ cm. Tính $AB$ (đơn vị cm).', 'number', '8',
          ['$O$ nằm giữa $A$ và $B$.', '$AB=OA+OB=3+5=8$ (cm).'], '3+5',
          { mistake: 'Lấy $5-3=2$ như khi hai điểm cùng nằm trên một tia.' }),
        q('VD', 'Điểm $M$ nằm giữa $A$ và $B$, $AB=14$ cm, $AM$ dài hơn $MB$ là $4$ cm. Tính $AM$ (đơn vị cm).', 'number', '9',
          ['$AM+MB=14$ và $AM-MB=4$.', '$AM=(14+4):2=9$ (cm).'], '(14+4)/2'),
        q('VD', 'Điểm $M$ nằm giữa $A$ và $B$, $AB=18$ cm và $AM=2\\cdot MB$. Tính $AM$ (đơn vị cm).', 'number', '12',
          ['$AB$ gồm $3$ phần bằng $MB$ nên $MB=18:3=6$.', '$AM=2\\cdot6=12$ (cm).'], '18/3*2'),
        q('VD', 'Ba điểm $A, B, C$ thẳng hàng, $AB=5$ cm, $BC=3$ cm. Độ dài $AC$ (cm) có thể nhận những giá trị nào? Nhập dạng tập hợp.', 'set', '{2; 8}',
          ['Nếu $B$ nằm giữa $A$ và $C$: $AC=5+3=8$.', 'Nếu $C$ nằm giữa $A$ và $B$: $AC=5-3=2$.'], '[5-3,5+3]',
          { mistake: 'Chỉ xét trường hợp $B$ nằm giữa $A$ và $C$.' })
      ]),

    T(C, 4, 'Trung điểm của đoạn thẳng', 'Thông hiểu / Vận dụng',
      '"trung điểm", "chứng tỏ $M$ là trung điểm".',
      '$M$ là trung điểm $AB$ khi $M$ nằm giữa $A,B$ và $MA=MB=\\dfrac{AB}{2}$.',
      'Trên một tia, điểm nào cách gốc gần hơn thì nằm giữa gốc và điểm kia.',
      'Chỉ kiểm tra $MA=MB$ mà quên điều kiện $M$ nằm giữa.', [
        q('NB', '$M$ là trung điểm của đoạn thẳng $AB=10$ cm. Tính $AM$ (đơn vị cm).', 'number', '5',
          ['$AM=AB:2=10:2=5$ (cm).'], '10/2'),
        q('NB', '$M$ là trung điểm của $AB$ và $AM=3{,}5$ cm. Tính $AB$ (đơn vị cm).', 'number', '7',
          ['$AB=2\\cdot AM=7$ (cm).'], '2*3.5'),
        q('NB', 'Điểm $M$ là trung điểm của đoạn thẳng $AB$ khi nào?', 'choice', '3',
          ['Cần đủ hai điều kiện: $M$ nằm giữa $A$, $B$ và $MA=MB$.'], null,
          ch(['$MA=MB$', '$M$ nằm giữa $A$ và $B$', '$M$ nằm giữa $A$, $B$ và $MA=MB$', '$MA+MB=AB$'])),
        q('TH', 'Trên tia $Ox$ lấy $A, B$ với $OA=4$ cm, $OB=8$ cm. Điểm $A$ có là trung điểm của $OB$ không?', 'choice', '1',
          ['$OA\\lt OB$ nên $A$ nằm giữa $O$ và $B$.', '$AB=8-4=4=OA$ nên $A$ là trung điểm của $OB$.'], null, ch(['Có', 'Không'])),
        q('TH', 'Biết $MA=MB$ nhưng ba điểm $M, A, B$ không thẳng hàng. $M$ có là trung điểm của $AB$ không?', 'choice', '2',
          ['$M$ không nằm trên đoạn $AB$ nên không phải trung điểm.'], null, ch(['Có', 'Không'])),
        q('TH', 'Trên tia $Ox$ lấy $A, B$ với $OA=2$ cm, $OB=6$ cm. $M$ là trung điểm của $AB$. Tính $OM$ (đơn vị cm).' + seg([['O', 0], ['A', 2], ['M', 4], ['B', 6]]), 'number', '4',
          ['$AB=6-2=4$ nên $AM=2$.', '$OM=OA+AM=2+2=4$ (cm).'], '2+(6-2)/2',
          { mistake: 'Lấy $OM=OB:2=3$.' }),
        q('VD', '$M$ là trung điểm của $AB=16$ cm, $N$ là trung điểm của $AM$. Tính $AN$ (đơn vị cm).', 'number', '4',
          ['$AM=16:2=8$.', '$AN=8:2=4$ (cm).'], '16/2/2'),
        q('VD', '$M$ là trung điểm của $AB=20$ cm, $N$ là trung điểm của $MB$. Tính $AN$ (đơn vị cm).', 'number', '15',
          ['$AM=MB=10$; $MN=10:2=5$.', '$AN=AM+MN=15$ (cm).'], '20/2+20/4'),
        q('VD', '$M$ là trung điểm của $AB$, $N$ là trung điểm của $AM$ và $AN=3$ cm. Tính $AB$ (đơn vị cm).', 'number', '12',
          ['$AM=2\\cdot AN=6$.', '$AB=2\\cdot AM=12$ (cm).'], '3*2*2'),
        q('VD', 'Điểm $C$ nằm giữa $A$ và $B$ với $AC=6$ cm, $CB=10$ cm. $M$, $N$ lần lượt là trung điểm của $AC$, $CB$. Tính $MN$ (đơn vị cm).' + seg([['A', 0], ['M', 3], ['C', 6], ['N', 11], ['B', 16]]), 'number', '8',
          ['$MC=3$, $CN=5$.', '$MN=MC+CN=8$ (cm).'], '6/2+10/2'),
        q('VD', 'Trên hai tia đối nhau $Ox$, $Oy$ lấy $A\\in Ox$, $B\\in Oy$ với $OA=5$ cm, $OB=3$ cm. $M$ là trung điểm của $AB$. Tính $OM$ (đơn vị cm).', 'number', '1',
          ['$AB=5+3=8$ nên $AM=4$.', '$AM\\lt AO$ nên $M$ nằm giữa $A$ và $O$; $OM=5-4=1$ (cm).'], '5-(5+3)/2')
      ]),

    T(C, 5, 'Phân loại góc và đo góc', 'Nhận biết',
      '"góc nhọn, vuông, tù, bẹt", "đo góc".',
      'So sánh số đo với $90^\\circ$ và $180^\\circ$. Khi đo: tâm thước trùng đỉnh, một cạnh qua vạch $0$.',
      'Nhìn hình ước lượng trước: góc nhỏ hơn góc vuông thì số đo dưới $90^\\circ$.',
      'Đọc nhầm vòng số trên thước đo; xếp góc $180^\\circ$ vào góc tù.', [
        q('NB', 'Góc có số đo $35^\\circ$ là góc gì?', 'choice', '1',
          ['$35^\\circ$ nhỏ hơn $90^\\circ$ nên là góc nhọn.'], null, ch(['Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'])),
        q('NB', 'Góc có số đo $125^\\circ$ là góc gì?', 'choice', '3',
          ['$125^\\circ$ lớn hơn $90^\\circ$ và nhỏ hơn $180^\\circ$ nên là góc tù.'], null, ch(['Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'])),
        q('NB', 'Góc bẹt có số đo bằng bao nhiêu độ?', 'number', '180',
          ['Góc bẹt có hai cạnh là hai tia đối nhau, số đo $180^\\circ$.'], '2*90'),
        q('NB', 'Số đo nào sau đây là của một góc nhọn?', 'choice', '2',
          ['Góc nhọn có số đo lớn hơn $0^\\circ$ và nhỏ hơn $90^\\circ$.'], null, ch(['$90^\\circ$', '$89^\\circ$', '$91^\\circ$', '$180^\\circ$'])),
        q('NB', 'Góc ' + W('xOy') + ' có đỉnh là điểm nào?', 'choice', '2',
          ['Chữ ở giữa trong kí hiệu góc là đỉnh.'], null, ch(['$x$', '$O$', '$y$', 'Không có đỉnh'])),
        q('NB', 'Trong các hình sau, hình nào là góc tù?' + angleRow([40, 90, 130, 180]), 'choice', '3',
          ['Hình 3 mở rộng hơn góc vuông nhưng chưa thành góc bẹt.'], null, ch(['Hình 1', 'Hình 2', 'Hình 3', 'Hình 4'])),
        q('TH', 'Đọc số đo góc ' + W('xOy') + ' trên thước đo góc (đơn vị độ).' + protractor(60), 'number', '60',
          ['Cạnh $Ox$ qua vạch $0$, cạnh $Oy$ qua vạch $60$.'], '60'),
        q('TH', 'Đọc số đo góc ' + W('xOy') + ' trên thước đo góc (đơn vị độ).' + protractor(130), 'number', '130',
          ['Cạnh $Oy$ qua vạch $130$.'], '130',
          { mistake: 'Đọc ngược chiều thành $50^\\circ$.' }),
        q('TH', 'Trong các số đo $15^\\circ, 90^\\circ, 105^\\circ, 89^\\circ, 180^\\circ, 150^\\circ$ có bao nhiêu số đo là góc tù?', 'number', '2',
          ['Góc tù: $105^\\circ$ và $150^\\circ$.'], '[15,90,105,89,180,150].filter(a=>a>90&&a<180).length',
          { mistake: 'Tính cả $180^\\circ$.' }),
        q('VD', 'Biết $1^\\circ=60\'$. Góc $1{,}5^\\circ$ bằng bao nhiêu phút? (chỉ nhập số)', 'number', '90',
          ['$1{,}5\\cdot60=90$ (phút).'], '1.5*60')
      ]),

    T(C, 6, 'Cộng, trừ số đo góc; tia nằm giữa', 'Thông hiểu / Vận dụng',
      '"tia $Oy$ nằm giữa", "tính số đo góc".',
      'Nếu $Oy$ nằm giữa $Ox, Oz$ thì $\\widehat{xOy}+\\widehat{yOz}=\\widehat{xOz}$.',
      'Trên cùng một nửa mặt phẳng bờ chứa $Ox$, góc nhỏ hơn thì tia nằm trong.',
      'Cộng góc khi chưa biết tia nào nằm giữa.', [
        q('NB', 'Tia $Oy$ nằm giữa $Ox$ và $Oz$ như hình vẽ. Tính ' + W('xOz') + ' (đơn vị độ).' + angles([[0, 'x'], [50, 'y'], [120, 'z']], [[0, 50, '50°'], [50, 120, '70°', 38]]), 'number', '120',
          [W('xOz') + '$=50^\\circ+70^\\circ=120^\\circ$.'], '50+70'),
        q('TH', 'Tia $Oy$ nằm giữa $Ox$ và $Oz$, ' + W('xOz') + '$=130^\\circ$, ' + W('xOy') + '$=50^\\circ$. Tính ' + W('yOz') + ' (đơn vị độ).' + angles([[0, 'x'], [50, 'y'], [130, 'z']], [[0, 50, '50°'], [50, 130, '?', 38]]), 'number', '80',
          [W('yOz') + '$=130^\\circ-50^\\circ=80^\\circ$.'], '130-50'),
        q('TH', 'Trên cùng một nửa mặt phẳng bờ chứa $Ox$ vẽ ' + W('xOy') + '$=40^\\circ$, ' + W('xOz') + '$=100^\\circ$. Tia nào nằm giữa hai tia còn lại?', 'choice', '2',
          ['$40^\\circ\\lt100^\\circ$ nên $Oy$ nằm giữa $Ox$ và $Oz$.'], null, ch(['Tia $Ox$', 'Tia $Oy$', 'Tia $Oz$', 'Không tia nào'])),
        q('TH', 'Góc vuông ' + W('xOy') + ' có tia $Oz$ nằm trong, ' + W('xOz') + '$=35^\\circ$. Tính ' + W('zOy') + ' (đơn vị độ).' + angles([[0, 'x'], [35, 'z'], [90, 'y']], [[0, 35, '35°'], [35, 90, '?', 38]]), 'number', '55',
          [W('zOy') + '$=90^\\circ-35^\\circ=55^\\circ$.'], '90-35'),
        q('TH', 'Góc ' + W('xOy') + ' là góc bẹt, ' + W('xOz') + '$=70^\\circ$. Tính ' + W('zOy') + ' (đơn vị độ).' + angles([[0, 'x'], [70, 'z'], [180, 'y']], [[0, 70, '70°'], [70, 180, '?', 38]]), 'number', '110',
          [W('zOy') + '$=180^\\circ-70^\\circ=110^\\circ$.'], '180-70'),
        q('TH', 'Ba góc liên tiếp ' + W('xOy') + '$=20^\\circ$, ' + W('yOz') + '$=45^\\circ$, ' + W('zOt') + '$=30^\\circ$ như hình vẽ. Tính ' + W('xOt') + ' (đơn vị độ).' + angles([[0, 'x'], [20, 'y'], [65, 'z'], [95, 't']], [[0, 20, '20°', 62], [20, 65, '45°', 40], [65, 95, '30°', 52]]), 'number', '95',
          [W('xOt') + '$=20^\\circ+45^\\circ+30^\\circ=95^\\circ$.'], '20+45+30'),
        q('TH', 'Hai đường thẳng $xx\'$ và $yy\'$ cắt nhau tại $O$, ' + W('xOy') + '$=50^\\circ$. Tính ' + W('yOx\'') + ' (đơn vị độ).' + CAT, 'number', '130',
          [W('xOx\'') + ' là góc bẹt.', W('yOx\'') + '$=180^\\circ-50^\\circ=130^\\circ$.'], '180-50'),
        q('VD', 'Hai đường thẳng $xx\'$ và $yy\'$ cắt nhau tại $O$, ' + W('xOy') + '$=50^\\circ$. Tính ' + W('x\'Oy\'') + ' (đơn vị độ).' + CAT, 'number', '50',
          [W('yOx\'') + '$=180^\\circ-50^\\circ=130^\\circ$.', W('x\'Oy\'') + '$=180^\\circ-130^\\circ=50^\\circ$.'], '180-(180-50)'),
        q('VD', 'Tia $Oy$ nằm giữa $Ox$, $Oz$ với ' + W('xOz') + '$=120^\\circ$ và ' + W('xOy') + ' gấp đôi ' + W('yOz') + '. Tính ' + W('xOy') + ' (đơn vị độ).', 'number', '80',
          [W('xOz') + ' gồm $3$ phần bằng ' + W('yOz') + ', mỗi phần $40^\\circ$.', W('xOy') + '$=2\\cdot40^\\circ=80^\\circ$.'], '120/3*2'),
        q('VD', 'Tia $Oy$ nằm giữa $Ox$, $Oz$ với ' + W('xOz') + '$=100^\\circ$ và ' + W('xOy') + ' lớn hơn ' + W('yOz') + ' là $20^\\circ$. Tính ' + W('xOy') + ' (đơn vị độ).', 'number', '60',
          [W('xOy') + '$=(100^\\circ+20^\\circ):2=60^\\circ$.'], '(100+20)/2'),
        q('VD', 'Cho góc bẹt ' + W('xOy') + '. Trên cùng một nửa mặt phẳng bờ $xy$ vẽ ' + W('xOz') + '$=40^\\circ$ và ' + W('yOt') + '$=60^\\circ$. Tính ' + W('zOt') + ' (đơn vị độ).' + angles([[0, 'x'], [40, 'z'], [120, 't'], [180, 'y']], [[0, 40, '40°'], [40, 120, '?', 38], [120, 180, '60°']]), 'number', '80',
          [W('zOt') + '$=180^\\circ-40^\\circ-60^\\circ=80^\\circ$.'], '180-40-60')
      ]),

    T(C, 7, 'Tia phân giác của góc', 'Vận dụng',
      '"tia phân giác", "chia đôi góc".',
      '$Ot$ là phân giác của $\\widehat{xOy}$ khi $Ot$ nằm giữa $Ox, Oy$ và $\\widehat{xOt}=\\widehat{tOy}=\\dfrac12\\widehat{xOy}$.',
      'Ghi số đo các góc nhỏ lên hình rồi mới cộng.',
      'Chia đôi nhầm góc; chỉ tính góc nhỏ mà quên cộng thêm phần còn lại.', [
        q('NB', '$Ot$ là tia phân giác của ' + W('xOy') + '$=80^\\circ$. Tính ' + W('xOt') + ' (đơn vị độ).' + angles([[0, 'x'], [40, 't'], [80, 'y']], [[0, 40, '?'], [40, 80, '', 36]]), 'number', '40',
          [W('xOt') + '$=80^\\circ:2=40^\\circ$.'], '80/2'),
        q('NB', '$Ot$ là tia phân giác của ' + W('xOy') + ' và ' + W('xOt') + '$=35^\\circ$. Tính ' + W('xOy') + ' (đơn vị độ).', 'number', '70',
          [W('xOy') + '$=2\\cdot35^\\circ=70^\\circ$.'], '35*2'),
        q('NB', 'Trong hình vẽ, tia nào là tia phân giác của góc ' + W('xOz') + '?' + angles([[0, 'x'], [35, 'y'], [70, 'z'], [110, 't']], [[0, 35, '35°', 44], [35, 70, '35°', 56], [70, 110, '40°', 44]]), 'choice', '3',
          ['$Oy$ nằm giữa $Ox$, $Oz$ và chia góc thành hai góc $35^\\circ$ bằng nhau.'], null, ch(['Tia $Ox$', 'Tia $Oz$', 'Tia $Oy$', 'Tia $Ot$'])),
        q('TH', 'Trên cùng nửa mặt phẳng bờ chứa $Ox$ có ' + W('xOy') + '$=50^\\circ$, ' + W('xOz') + '$=100^\\circ$. $Oy$ có là tia phân giác của ' + W('xOz') + ' không?', 'choice', '1',
          ['$Oy$ nằm giữa $Ox$, $Oz$ và ' + W('yOz') + '$=50^\\circ=$' + W('xOy') + '.'], null, ch(['Có', 'Không'])),
        q('TH', '$Ot$ là tia phân giác của góc bẹt ' + W('xOy') + '. Tính ' + W('xOt') + ' (đơn vị độ).', 'number', '90',
          [W('xOt') + '$=180^\\circ:2=90^\\circ$.'], '180/2'),
        q('VD', 'Trên cùng nửa mặt phẳng bờ chứa $Ox$ vẽ ' + W('xOy') + '$=30^\\circ$, ' + W('xOz') + '$=70^\\circ$. $Ot$ là phân giác của ' + W('yOz') + '. Tính ' + W('xOt') + ' (đơn vị độ).', 'number', '50',
          [W('yOz') + '$=70^\\circ-30^\\circ=40^\\circ$, nên ' + W('yOt') + '$=20^\\circ$.', W('xOt') + '$=30^\\circ+20^\\circ=50^\\circ$.'], '30+(70-30)/2',
          { mistake: 'Trả lời $20^\\circ$ hoặc $35^\\circ$.' }),
        q('VD', '$Ot$ là phân giác của ' + W('xOy') + '$=140^\\circ$, $Om$ là phân giác của ' + W('xOt') + '. Tính ' + W('xOm') + ' (đơn vị độ).', 'number', '35',
          [W('xOt') + '$=70^\\circ$.', W('xOm') + '$=35^\\circ$.'], '140/2/2'),
        q('VD', 'Góc ' + W('xOy') + ' là góc bẹt, ' + W('xOz') + '$=50^\\circ$, $Ot$ là phân giác của ' + W('zOy') + '. Tính ' + W('zOt') + ' (đơn vị độ).' + angles([[0, 'x'], [50, 'z'], [115, 't'], [180, 'y']], [[0, 50, '50°'], [50, 115, '?', 38]]), 'number', '65',
          [W('zOy') + '$=180^\\circ-50^\\circ=130^\\circ$.', W('zOt') + '$=65^\\circ$.'], '(180-50)/2'),
        q('VD', 'Góc ' + W('xOy') + ' là góc bẹt, ' + W('xOz') + '$=50^\\circ$, $Ot$ là phân giác của ' + W('zOy') + '. Tính ' + W('xOt') + ' (đơn vị độ).', 'number', '115',
          [W('zOt') + '$=(180^\\circ-50^\\circ):2=65^\\circ$.', W('xOt') + '$=50^\\circ+65^\\circ=115^\\circ$.'], '50+(180-50)/2'),
        q('VD', 'Tia $Oy$ nằm giữa $Ox$, $Oz$ với ' + W('xOy') + '$=40^\\circ$, ' + W('yOz') + '$=60^\\circ$. $Om$, $On$ lần lượt là phân giác của ' + W('xOy') + ', ' + W('yOz') + '. Tính ' + W('mOn') + ' (đơn vị độ).', 'number', '50',
          [W('mOy') + '$=20^\\circ$, ' + W('yOn') + '$=30^\\circ$.', W('mOn') + '$=50^\\circ$.'], '40/2+60/2'),
        q('VD', 'Góc ' + W('xOy') + ' là góc bẹt, $Oz$ là một tia bất kì. $Om$, $On$ là phân giác của ' + W('xOz') + ' và ' + W('zOy') + '. Tính ' + W('mOn') + ' (đơn vị độ).', 'number', '90',
          [W('mOn') + ' bằng nửa ' + W('xOz') + ' cộng nửa ' + W('zOy') + '.', 'Bằng $180^\\circ:2=90^\\circ$.'], '180/2')
      ]),

    T(C, 8, 'Đếm đường thẳng, đoạn thẳng, góc', 'Vận dụng cao (HSG)',
      '"có bao nhiêu đường thẳng / đoạn thẳng / góc".',
      'Mỗi cặp đối tượng cho một kết quả: $\\dfrac{n(n-1)}{2}$. Có điểm thẳng hàng thì trừ các đường thẳng đếm trùng rồi cộng lại $1$.',
      'Mỗi điểm nối với $n-1$ điểm còn lại, tổng $n(n-1)$ rồi chia $2$.',
      'Đếm $AB$ và $BA$ là hai; quên xét các điểm thẳng hàng.', [
        q('TH', 'Cho $5$ điểm như hình, không có ba điểm nào thẳng hàng. Vẽ được bao nhiêu đường thẳng đi qua các cặp điểm?' + F5, 'number', '10',
          ['$\\dfrac{5\\cdot4}{2}=10$ đường thẳng.'], countLines(P5)),
        q('TH', 'Trên đường thẳng có $6$ điểm như hình vẽ. Có bao nhiêu đoạn thẳng?' + F6, 'number', '15',
          ['$\\dfrac{6\\cdot5}{2}=15$ đoạn thẳng.'], '6*5/2',
          { mistake: 'Chỉ đếm $5$ đoạn liền nhau.' }),
        q('TH', 'Cho $10$ điểm, không có ba điểm nào thẳng hàng. Có bao nhiêu đường thẳng đi qua các cặp điểm?', 'number', '45',
          ['$\\dfrac{10\\cdot9}{2}=45$.'], '10*9/2'),
        q('VD', 'Cho $5$ điểm như hình, trong đó $A, B, C$ thẳng hàng. Vẽ được bao nhiêu đường thẳng phân biệt đi qua ít nhất hai điểm?' + F53, 'number', '8',
          ['Nếu không có ba điểm thẳng hàng thì có $10$ đường.', 'Ba đường $AB, BC, AC$ trùng làm một: $10-3+1=8$.'], countLines(P53),
          { mistake: 'Trả lời $10$ mà không trừ các đường trùng.' }),
        q('VD', 'Có $4$ tia chung gốc $O$, không có hai tia nào đối nhau. Có bao nhiêu góc được tạo thành?' + angles([[10, 'a'], [45, 'b'], [95, 'c'], [150, 'd']]), 'number', '6',
          ['Mỗi cặp tia tạo một góc: $\\dfrac{4\\cdot3}{2}=6$.'], '4*3/2',
          { mistake: 'Chỉ đếm $3$ góc liền nhau.' }),
        q('VD', 'Trên đường thẳng có một số điểm, đếm được tất cả $10$ đoạn thẳng. Có bao nhiêu điểm?', 'number', '5',
          ['$\\dfrac{n(n-1)}{2}=10$ nên $n(n-1)=20=5\\cdot4$.', 'Có $5$ điểm.'], '[2,3,4,5,6,7,8].find(n=>n*(n-1)/2===10)'),
        q('VD', 'Qua $n$ điểm, không có ba điểm nào thẳng hàng, vẽ được $21$ đường thẳng. Tìm $n$.', 'number', '7',
          ['$n(n-1)=42=7\\cdot6$ nên $n=7$.'], '[2,3,4,5,6,7,8,9].find(n=>n*(n-1)/2===21)'),
        q('VD', 'Cho $8$ điểm, trong đó có đúng $4$ điểm thẳng hàng (ngoài ra không có ba điểm nào khác thẳng hàng). Có bao nhiêu đường thẳng phân biệt?', 'number', '23',
          ['Không kể thẳng hàng: $\\dfrac{8\\cdot7}{2}=28$.', '$4$ điểm thẳng hàng đã bị đếm $6$ lần cho cùng một đường.', '$28-6+1=23$.'], '8*7/2-4*3/2+1'),
        q('VD', 'Bốn đường thẳng đôi một cắt nhau, không có ba đường nào cùng đi qua một điểm. Có bao nhiêu giao điểm?', 'number', '6',
          ['Mỗi cặp đường thẳng cho một giao điểm: $\\dfrac{4\\cdot3}{2}=6$.'], '4*3/2'),
        q('VD', 'Cho đường thẳng $d$ chứa $5$ điểm và một điểm $M$ nằm ngoài $d$. Có bao nhiêu đường thẳng đi qua ít nhất hai trong sáu điểm đó?', 'number', '6',
          ['$M$ nối với $5$ điểm cho $5$ đường.', 'Thêm chính đường thẳng $d$: tổng $6$.'], '5+1'),
        q('VD', 'Hình vẽ có bao nhiêu tam giác?' + TG, 'number', '6',
          ['Mỗi tam giác có đỉnh $A$ và hai trong bốn điểm $B, D, E, C$ trên đáy.', '$\\dfrac{4\\cdot3}{2}=6$ tam giác.'], '4*3/2',
          { mistake: 'Chỉ đếm $3$ tam giác nhỏ.' })
      ]),

    T(C, 9, 'Góc giữa hai kim đồng hồ', 'Vận dụng',
      '"lúc ... giờ, kim giờ và kim phút tạo góc bao nhiêu độ".',
      'Mặt đồng hồ chia $12$ phần bằng nhau, mỗi phần $360^\\circ:12=30^\\circ$. Đúng giờ thì kim phút chỉ số $12$.',
      'Sau $6$ giờ thì đếm ngược từ số $12$ để lấy góc nhỏ hơn.',
      'Lấy góc lớn hơn $180^\\circ$ (ví dụ $7$ giờ là $150^\\circ$, không phải $210^\\circ$).', [
        q('NB', 'Lúc $3$ giờ đúng, hai kim đồng hồ tạo thành góc bao nhiêu độ?' + clock(3), 'number', '90',
          ['$3\\cdot30^\\circ=90^\\circ$.'], 'Math.min(3*30,360-3*30)'),
        q('NB', 'Lúc $1$ giờ đúng, hai kim đồng hồ tạo thành góc bao nhiêu độ?' + clock(1), 'number', '30',
          ['$1\\cdot30^\\circ=30^\\circ$.'], 'Math.min(1*30,360-1*30)'),
        q('NB', 'Lúc $6$ giờ đúng, hai kim đồng hồ tạo thành góc gì?' + clock(6), 'choice', '4',
          ['$6\\cdot30^\\circ=180^\\circ$: góc bẹt.'], null, ch(['Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'])),
        q('TH', 'Lúc $4$ giờ đúng, hai kim đồng hồ tạo thành góc bao nhiêu độ?' + clock(4), 'number', '120',
          ['$4\\cdot30^\\circ=120^\\circ$.'], 'Math.min(4*30,360-4*30)'),
        q('TH', 'Lúc $5$ giờ đúng, góc giữa hai kim là góc gì?' + clock(5), 'choice', '3',
          ['$5\\cdot30^\\circ=150^\\circ$: góc tù.'], null, ch(['Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'])),
        q('TH', 'Lúc $7$ giờ đúng, góc nhỏ hơn giữa hai kim là bao nhiêu độ?' + clock(7), 'number', '150',
          ['Từ số $7$ đến số $12$ có $5$ phần.', '$5\\cdot30^\\circ=150^\\circ$.'], 'Math.min(7*30,360-7*30)',
          { mistake: 'Lấy $7\\cdot30^\\circ=210^\\circ$.' }),
        q('TH', 'Lúc $10$ giờ đúng, hai kim đồng hồ tạo thành góc bao nhiêu độ?' + clock(10), 'number', '60',
          ['Từ số $10$ đến số $12$ có $2$ phần: $60^\\circ$.'], 'Math.min(10*30,360-10*30)'),
        q('VD', 'Trong $15$ phút, kim phút quay được một góc bao nhiêu độ?', 'number', '90',
          ['$60$ phút kim phút quay $360^\\circ$.', '$15$ phút quay $360^\\circ:4=90^\\circ$.'], '360*15/60'),
        q('VD', 'Trong $2$ giờ, kim giờ quay được một góc bao nhiêu độ?', 'number', '60',
          ['Mỗi giờ kim giờ quay $30^\\circ$.', '$2$ giờ quay $60^\\circ$.'], '2*30'),
        q('VD', 'Trong các thời điểm đúng giờ từ $1$ đến $12$ giờ, hai kim tạo góc $60^\\circ$ lúc mấy giờ? Nhập dạng tập hợp.', 'set', '{2; 10}',
          ['$60^\\circ$ ứng với $2$ phần.', 'Đó là lúc $2$ giờ và $10$ giờ.'], '[1,2,3,4,5,6,7,8,9,10,11,12].filter(h=>Math.min(h*30,360-h*30)===60)',
          { mistake: 'Quên trường hợp $10$ giờ.' })
      ]),

    T(C, 10, 'Luyện tập tổng hợp', 'Nhận biết → Vận dụng',
      'Bài trộn cả 9 dạng của chương: điểm, tia, đoạn thẳng, góc và bài toán đếm.',
      'Vẽ hình, xác định điểm hoặc tia nằm giữa, rồi mới cộng trừ.',
      'Ghi rõ lý do trước mỗi phép cộng đoạn thẳng hay cộng góc.',
      'Cộng khi chưa biết phần tử nào nằm giữa; đếm trùng trong bài toán đếm.', [
        q('NB', 'Trong ba điểm thẳng hàng, có bao nhiêu điểm nằm giữa hai điểm còn lại?', 'number', '1',
          ['Có một và chỉ một điểm nằm giữa.'], '1'),
        q('NB', 'Hai tia $Ox$ và $Oy$ đối nhau tạo thành góc gì?', 'choice', '4',
          ['Hai cạnh là hai tia đối nhau thì đó là góc bẹt.'], null, ch(['Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'])),
        q('NB', '$I$ là trung điểm của $PQ=18$ cm. Tính $IQ$ (đơn vị cm).', 'number', '9',
          ['$IQ=18:2=9$ (cm).'], '18/2'),
        q('NB', 'Trong các hình sau, hình nào là góc vuông?' + angleRow([120, 60, 90, 180]), 'choice', '3',
          ['Hình 3 có số đo $90^\\circ$.'], null, ch(['Hình 1', 'Hình 2', 'Hình 3', 'Hình 4'])),
        q('NB', 'Đọc số đo góc ' + W('xOy') + ' trên thước đo góc (đơn vị độ).' + protractor(110), 'number', '110',
          ['Cạnh $Oy$ qua vạch $110$.'], '110'),
        q('NB', 'Điểm $N$ nằm giữa $E$ và $F$, $EN=4$ cm, $NF=9$ cm. Tính $EF$ (đơn vị cm).', 'number', '13',
          ['$EF=4+9=13$ (cm).'], '4+9'),
        q('TH', 'Trên tia $Ox$ lấy $M, N$ với $OM=7$ cm, $ON=3$ cm. Điểm nào nằm giữa hai điểm còn lại?', 'choice', '2',
          ['$ON\\lt OM$ nên $N$ nằm giữa $O$ và $M$.'], null, ch(['$O$', '$N$', '$M$', 'Không điểm nào'])),
        q('TH', 'Trên tia $Ox$ lấy $M, N$ với $OM=7$ cm, $ON=3$ cm. Tính $MN$ (đơn vị cm).', 'number', '4',
          ['$MN=7-3=4$ (cm).'], '7-3'),
        q('TH', 'Góc bẹt ' + W('xOy') + ' có ' + W('yOz') + '$=45^\\circ$. Tính ' + W('xOz') + ' (đơn vị độ).', 'number', '135',
          [W('xOz') + '$=180^\\circ-45^\\circ=135^\\circ$.'], '180-45'),
        q('TH', 'Lúc $8$ giờ đúng, góc nhỏ hơn giữa hai kim đồng hồ là bao nhiêu độ?' + clock(8), 'number', '120',
          ['Từ số $8$ đến số $12$ có $4$ phần: $120^\\circ$.'], 'Math.min(8*30,360-8*30)',
          { mistake: 'Lấy $240^\\circ$.' }),
        q('TH', 'Qua $4$ điểm, không có ba điểm nào thẳng hàng, vẽ được bao nhiêu đường thẳng đi qua các cặp điểm?', 'number', '6',
          ['$\\dfrac{4\\cdot3}{2}=6$.'], '4*3/2'),
        q('TH', 'Tia $Om$ là phân giác của ' + W('aOb') + '$=116^\\circ$. Tính ' + W('aOm') + ' (đơn vị độ).', 'number', '58',
          [W('aOm') + '$=116^\\circ:2=58^\\circ$.'], '116/2'),
        q('TH', 'Bốn điểm $M, N, P, Q$ theo thứ tự trên một đường thẳng. Có bao nhiêu đoạn thẳng có đầu mút là hai trong bốn điểm đó?', 'number', '6',
          ['$MN, MP, MQ, NP, NQ, PQ$: có $6$ đoạn.'], '4*3/2'),
        q('TH', 'Hai đường thẳng cắt nhau tại $O$ tạo ra một góc $65^\\circ$. Góc kề với góc đó trên cùng một đường thẳng bằng bao nhiêu độ?', 'number', '115',
          ['Hai góc tạo thành góc bẹt: $180^\\circ-65^\\circ=115^\\circ$.'], '180-65'),
        q('VD', '$M$ là trung điểm của $AB=12$ cm, điểm $N$ trên đoạn $MB$ có $MN=2$ cm. Tính $AN$ (đơn vị cm).', 'number', '8',
          ['$AM=6$.', '$AN=AM+MN=8$ (cm).'], '12/2+2'),
        q('VD', 'Trên tia $Ox$ lấy $OA=5$ cm, $OB=11$ cm. $I$ là trung điểm của $AB$. Tính $OI$ (đơn vị cm).', 'number', '8',
          ['$AB=6$ nên $AI=3$.', '$OI=5+3=8$ (cm).'], '5+(11-5)/2'),
        q('VD', 'Góc ' + W('xOy') + '$=150^\\circ$, tia $Oz$ nằm trong góc sao cho ' + W('xOz') + '$=\\dfrac13$' + W('xOy') + '. Tính ' + W('zOy') + ' (đơn vị độ).', 'number', '100',
          [W('xOz') + '$=50^\\circ$.', W('zOy') + '$=150^\\circ-50^\\circ=100^\\circ$.'], '150-150/3'),
        q('VD', 'Trên cùng nửa mặt phẳng bờ chứa $Ox$ vẽ ' + W('xOy') + '$=20^\\circ$, ' + W('xOz') + '$=120^\\circ$. $Ot$ là phân giác của ' + W('yOz') + '. Tính ' + W('xOt') + ' (đơn vị độ).', 'number', '70',
          [W('yOz') + '$=100^\\circ$ nên ' + W('yOt') + '$=50^\\circ$.', W('xOt') + '$=20^\\circ+50^\\circ=70^\\circ$.'], '20+(120-20)/2'),
        q('VD', 'Cho $7$ tia chung gốc, không có hai tia nào đối nhau và không có hai tia trùng nhau. Có bao nhiêu góc được tạo thành?', 'number', '21',
          ['$\\dfrac{7\\cdot6}{2}=21$ góc.'], '7*6/2'),
        q('VD', 'Cho $6$ điểm, trong đó có đúng $3$ điểm thẳng hàng (ngoài ra không có ba điểm nào khác thẳng hàng). Có bao nhiêu đường thẳng phân biệt?', 'number', '13',
          ['$\\dfrac{6\\cdot5}{2}=15$.', '$15-3+1=13$.'], '6*5/2-3+1'),
        q('VD', 'Điểm $M$ nằm giữa $A$ và $B$, $AB=24$ cm và $MB=3\\cdot AM$. Tính $AM$ (đơn vị cm).', 'number', '6',
          ['$AB$ gồm $4$ phần bằng $AM$.', '$AM=24:4=6$ (cm).'], '24/4'),
        q('VD', 'Lúc đúng giờ nào thì hai kim đồng hồ trùng nhau? (nhập số giờ từ $1$ đến $12$)', 'number', '12',
          ['Đúng giờ thì kim phút chỉ số $12$.', 'Hai kim trùng nhau khi kim giờ cũng chỉ số $12$.'], '[1,2,3,4,5,6,7,8,9,10,11,12].find(h=>(h*30)%360===0)')
      ])
  ] });
})();
