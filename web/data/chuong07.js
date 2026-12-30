(function () {
  var q = Author.q, T = Author.topic, C = 7;

  // ----- Hình học dùng để vẽ (mỗi hình nằm trong ô 100×100, tâm ô là (50;50)) -----
  function r1(v) { return Math.round(v * 10) / 10; }
  function rot(p, deg) {
    var a = deg * Math.PI / 180, x = p[0] - 50, y = p[1] - 50;
    return [r1(50 + x * Math.cos(a) - y * Math.sin(a)), r1(50 + x * Math.sin(a) + y * Math.cos(a))];
  }
  function ngon(n, r, start) {
    var p = [];
    for (var i = 0; i < n; i++) p.push(rot([50, 50 - r], (start || 0) + i * 360 / n));
    return p;
  }
  function star(n, R, r) {
    var p = [];
    for (var i = 0; i < 2 * n; i++) p.push(rot([50, 50 - (i % 2 ? r : R)], i * 180 / n));
    return p;
  }
  function blades(n) {
    var b = [[50, 50], [50, 8], [75, 25]], out = [];
    for (var i = 0; i < n; i++) out.push(b.map(function (p) { return rot(p, i * 360 / n); }));
    return out;
  }
  function bez(a, b, c, d) {
    var out = [];
    for (var i = 0; i < 12; i++) {
      var t = i / 12, u = 1 - t;
      out.push([0, 1].map(function (k) { return r1(u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]); }));
    }
    return out;
  }
  var HEART = [].concat(
    bez([50, 88], [20, 66], [6, 50], [6, 32]), bez([6, 32], [6, 18], [17, 10], [29, 10]), bez([29, 10], [39, 10], [47, 16], [50, 26]),
    bez([50, 26], [53, 16], [61, 10], [71, 10]), bez([71, 10], [83, 10], [94, 18], [94, 32]), bez([94, 32], [94, 50], [80, 66], [50, 88]));

  // p: đa giác; l: đoạn thẳng; c: đường tròn [x, y, r]; f: đa giác được tô
  var S = {
    tgd: { p: [ngon(3, 46)] },
    tgc: { p: [[[50, 8], [74, 88], [26, 88]]] },
    tgt: { p: [[[15, 85], [90, 85], [32, 20]]] },
    vuong: { p: [[[18, 18], [82, 18], [82, 82], [18, 82]]] },
    cn: { p: [[[8, 26], [92, 26], [92, 74], [8, 74]]] },
    thoi: { p: [[[50, 6], [74, 50], [50, 94], [26, 50]]] },
    bh: { p: [[[30, 25], [95, 25], [70, 75], [5, 75]]] },
    htc: { p: [[[32, 22], [68, 22], [92, 78], [8, 78]]] },
    htv: { p: [[[20, 22], [60, 22], [90, 78], [20, 78]]] },
    ngu: { p: [ngon(5, 44)] },
    luc: { p: [ngon(6, 44, 30)] },
    bat: { p: [ngon(8, 44, 22.5)] },
    tron: { c: [[50, 50, 42]] },
    sao5: { p: [star(5, 46, 19)] },
    sao6: { p: [star(6, 46, 25)] },
    tim: { p: [HEART] },
    muiten: { p: [[[8, 38], [56, 38], [56, 18], [94, 50], [56, 82], [56, 62], [8, 62]]] },
    cc4: { p: blades(4) },
    cc3: { p: blades(3) },
    bien: { p: [[[22, 42], [78, 42], [78, 58], [22, 58]]], c: [[50, 50, 42]] },
    baTia: { c: [[50, 50, 42]], l: [0, 120, 240].map(function (a) { return [[50, 50], rot([50, 8], a)]; }) },
    vong: { c: [[20, 42, 13], [50, 42, 13], [80, 42, 13], [35, 56, 13], [65, 56, 13]] },
    vuongCheo1: { p: [[[18, 18], [82, 18], [82, 82], [18, 82]]], l: [[[18, 18], [82, 82]]] },
    vuongCheo2: { p: [[[18, 18], [82, 18], [82, 82], [18, 82]]], l: [[[18, 18], [82, 82]], [[82, 18], [18, 82]]] },
    cnCheo1: { p: [[[8, 26], [92, 26], [92, 74], [8, 74]]], l: [[[8, 26], [92, 74]]] },
    cnCheo2: { p: [[[8, 26], [92, 26], [92, 74], [8, 74]]], l: [[[8, 26], [92, 74]], [[92, 26], [8, 74]]] },
    tronVuong: { c: [[50, 50, 42]], p: [ngon(4, 42, 45)] }
  };
  // Lục giác đều chia 6 tam giác, tô các tam giác có số thứ tự trong ds
  function hexShade(ds) {
    var v = ngon(6, 44, 30);
    return { p: [v], l: [0, 1, 2].map(function (i) { return [v[i], v[i + 3]]; }), f: ds.map(function (i) { return [[50, 50], v[i], v[(i + 1) % 6]]; }) };
  }
  S.lucXenKe = hexShade([0, 2, 4]);
  S.lucDoi = hexShade([0, 3]);
  S.lucKe = hexShade([0, 1]);

  // ----- Vẽ SVG -----
  function svg(w, h, label, body) {
    return '<div class="fig"><svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" role="img" aria-label="' + label + '" fill="none" stroke="currentColor" stroke-width="1.5">' + body + '</svg></div>';
  }
  function line(a, b, extra) { return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"' + (extra || '') + '/>'; }
  function txt(x, y, s, anchor) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" fill="currentColor" stroke="none" font-size="14">' + s + '</text>'; }
  function draw(s) {
    return (s.f || []).map(function (p) { return '<polygon points="' + p.join(' ') + '" fill="currentColor" fill-opacity="0.35"/>'; }).join('') +
      (s.p || []).map(function (p) { return '<polygon points="' + p.join(' ') + '"/>'; }).join('') +
      (s.l || []).map(function (l) { return line(l[0], l[1]); }).join('') +
      (s.c || []).map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '"/>'; }).join('');
  }
  function fig(name, label) { return svg(130, 110, label || 'Hình vẽ', '<g transform="translate(15 5)">' + draw(S[name]) + '</g>'); }
  // Nhiều hình xếp cạnh nhau, đánh số Hình 1, Hình 2, ...; axes[i] là đường nét đứt của hình i
  function row(names, axes) {
    return svg(names.length * 115, 128, 'Các hình được đánh số từ 1 đến ' + names.length, names.map(function (n, i) {
      var a = axes && axes[i];
      return '<g transform="translate(' + (i * 115 + 7) + ' 4)">' + draw(S[n]) + (a ? line(a[0], a[1], ' stroke-dasharray="5 4"') : '') + txt(50, 118, 'Hình ' + (i + 1)) + '</g>';
    }).join(''));
  }
  var HINH = function (n) { var a = []; for (var i = 1; i <= n; i++) a.push('Hình ' + i); return { choices: a }; };

  // Chữ số kiểu đồng hồ điện tử
  var SEG = { 0: 'abcdef', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
  var POS = { a: [[0, 0], [24, 0]], b: [[24, 0], [24, 24]], c: [[24, 24], [24, 48]], d: [[0, 48], [24, 48]], e: [[0, 24], [0, 48]], f: [[0, 0], [0, 24]], g: [[0, 24], [24, 24]] };
  function digits(s) {
    return svg(s.length * 42 + 8, 66, 'Các chữ số điện tử ' + s.split('').join(' '), s.split('').map(function (d, i) {
      return '<g transform="translate(' + (i * 42 + 12) + ' 9)" stroke-width="5" stroke-linecap="round">' + SEG[d].split('').map(function (k) { return line(POS[k][0], POS[k][1]); }).join('') + '</g>';
    }).join(''));
  }
  function letters(s) { return '<div class="letters">' + s + '</div>'; }

  // Lưới ô vuông W×H; o.cells: ô được tô [cột, hàng]; o.v / o.h: trục dọc / ngang (theo vạch lưới);
  // o.pts: điểm ở nút lưới [x, y, tên]
  function grid(W, H, o) {
    var k = 28, m = 18, b = '';
    (o.cells || []).forEach(function (c) { b += '<rect x="' + (m + c[0] * k) + '" y="' + (m + c[1] * k) + '" width="' + k + '" height="' + k + '" fill="currentColor" fill-opacity="0.45" stroke="none"/>'; });
    for (var x = 0; x <= W; x++) b += line([m + x * k, m], [m + x * k, m + H * k], ' stroke-opacity="0.35"');
    for (var y = 0; y <= H; y++) b += line([m, m + y * k], [m + W * k, m + y * k], ' stroke-opacity="0.35"');
    if (o.v !== undefined) b += line([m + o.v * k, 4], [m + o.v * k, m + H * k + 14], ' stroke-dasharray="6 4" stroke-width="2.5"') + txt(m + o.v * k + 8, 13, 'd', 'start');
    if (o.h !== undefined) b += line([4, m + o.h * k], [m + W * k + 14, m + o.h * k], ' stroke-dasharray="6 4" stroke-width="2.5"');
    (o.pts || []).forEach(function (p) {
      b += '<circle cx="' + (m + p[0] * k) + '" cy="' + (m + p[1] * k) + '" r="4" fill="currentColor"/>' + txt(m + p[0] * k + 7, m + p[1] * k - 6, p[2], 'start');
    });
    return svg(W * k + 2 * m, H * k + 2 * m, 'Hình vẽ trên lưới ô vuông', b);
  }
  // Biểu thức tính số ô ít nhất cần tô thêm; maps gồm 'v' (trục dọc giữa lưới), 'h' (trục ngang giữa lưới), 'o' (tâm lưới)
  function need(cells, W, H, maps) {
    return '(function(c,w,h,g){var s=new Set(c.map(String)),n=s.size,a=c.slice();for(var i=0;i<a.length;i++)g.forEach(function(k){' +
      'var p=a[i],r=k==="v"?[w-1-p[0],p[1]]:k==="h"?[p[0],h-1-p[1]]:[w-1-p[0],h-1-p[1]];if(!s.has(String(r))){s.add(String(r));a.push(r)}});return s.size-n})(' +
      JSON.stringify(cells) + ',' + W + ',' + H + ',' + JSON.stringify(maps) + ')';
  }

  var G1 = [[0, 0], [5, 0], [1, 1], [2, 2], [4, 2]];
  var G2 = [[0, 0], [0, 1], [5, 1], [5, 2], [2, 3], [4, 0]];
  var G3 = [[0, 0], [1, 0], [2, 1], [1, 2], [3, 0]];
  var G4 = [[1, 0], [1, 1], [0, 2], [3, 3], [5, 1]];
  var G5 = [[0, 0], [4, 3], [1, 0], [0, 2], [2, 2]];
  var G6 = [[0, 0], [1, 1], [2, 0]];

  window.CHAPTERS.push({ id: 7, title: 'Tính đối xứng của hình phẳng', topics: [

    T(C, 1, 'Nhận biết hình có trục đối xứng', 'Nhận biết',
      '"hình nào có trục đối xứng", "gấp theo đường thẳng thì hai phần trùng nhau".',
      'Tưởng tượng gấp hình theo một đường thẳng; nếu hai phần chồng khít lên nhau thì đường đó là trục đối xứng.',
      'Thử cả đường gấp dọc, ngang và xiên; chỉ cần một đường gấp được là hình có trục đối xứng.',
      'Nhầm "hai nửa nhìn giống nhau" với "chồng khít khi gấp" (ví dụ hình bình hành).', [
        q('NB', 'Khi gấp một hình theo trục đối xứng của nó thì điều gì xảy ra?', 'choice', '1',
          ['Đó là định nghĩa trục đối xứng: hai phần của hình chồng khít lên nhau.'], null,
          { choices: ['Hai phần của hình chồng khít lên nhau', 'Hình bị chia thành hai phần khác nhau', 'Hình quay được nửa vòng', 'Diện tích của hình tăng gấp đôi'] }),
        q('NB', 'Trong các hình sau, hình nào có trục đối xứng?' + row(['tgt', 'tgc', 'bh', 'htv']), 'choice', '2',
          ['Hình 2 là tam giác cân: gấp theo đường thẳng đứng qua đỉnh thì hai nửa chồng khít.'], null, HINH(4)),
        q('NB', 'Trong các hình sau, hình nào có trục đối xứng?' + row(['bh', 'tgt', 'htc', 'htv']), 'choice', '3',
          ['Hình 3 là hình thang cân: trục đi qua trung điểm hai đáy.'], null, HINH(4)),
        q('NB', 'Trong các hình sau, hình nào có trục đối xứng?' + row(['tim', 'cc4', 'tgt', 'cc3']), 'choice', '1',
          ['Hình trái tim gấp đôi theo đường thẳng đứng thì chồng khít.', 'Các chong chóng và tam giác thường không gấp được như vậy.'], null, HINH(4)),
        q('NB', 'Trong các hình sau, hình nào KHÔNG có trục đối xứng?' + row(['tron', 'tim', 'muiten', 'bh']), 'choice', '4',
          ['Hình tròn, trái tim, mũi tên đều có trục.', 'Hình bình hành (không phải hình thoi, hình chữ nhật) không có trục đối xứng.'], null, HINH(4)),
        q('NB', 'Vật nào sau đây (nhìn chính diện) có trục đối xứng?', 'choice', '2',
          ['Hai cánh bướm gấp lại theo thân thì chồng khít.'], null,
          { choices: ['Bàn tay trái', 'Con bướm đang xòe hai cánh', 'Chiếc giày bên phải', 'Chong chóng ba cánh xoắn một chiều'] }),
        q('TH', 'Trong các hình sau có bao nhiêu hình có trục đối xứng?' + row(['tgc', 'bh', 'htc', 'tgt']), 'number', '2',
          ['Hình 1 (tam giác cân) và hình 3 (hình thang cân) có trục đối xứng.', 'Có $2$ hình.'], '["tgc","bh","htc","tgt"].filter(h=>["tgc","htc"].includes(h)).length'),
        q('TH', 'Trong các hình sau có bao nhiêu hình có trục đối xứng?' + row(['tim', 'muiten', 'vong', 'cc3', 'htv']), 'number', '3',
          ['Trái tim, mũi tên và hình năm vòng tròn có trục đối xứng.', 'Có $3$ hình.'], '["tim","muiten","vong","cc3","htv"].filter(h=>["tim","muiten","vong"].includes(h)).length',
          { mistake: 'Bỏ sót mũi tên vì trục của nó nằm ngang.' }),
        q('TH', 'Trong hình nào, đường nét đứt là trục đối xứng của hình?' + row(['cn', 'bh', 'htc', 'thoi'], [[[8, 26], [92, 74]], [[50, 10], [50, 90]], [[50, 10], [50, 90]], [[30, 20], [70, 80]]]), 'choice', '3',
          ['Gấp theo đường chéo hình chữ nhật thì hai phần không chồng khít.', 'Đường thẳng đi qua trung điểm hai đáy hình thang cân là trục đối xứng.'], null, HINH(4))
      ]),

    T(C, 2, 'Đếm số trục đối xứng', 'Nhận biết / Thông hiểu',
      '"có bao nhiêu trục đối xứng".',
      'Nhớ: đa giác đều $n$ cạnh có $n$ trục. Với tứ giác, lần lượt thử hai đường chéo và hai đường nối trung điểm cạnh đối.',
      'Hình chữ nhật: trục nối trung điểm hai cạnh đối. Hình thoi: trục là hai đường chéo.',
      'Coi đường chéo hình chữ nhật là trục; cho rằng hình bình hành có trục đối xứng.', [
        q('NB', 'Tam giác đều có bao nhiêu trục đối xứng?' + fig('tgd'), 'number', '3',
          ['Mỗi đường thẳng đi qua một đỉnh và trung điểm cạnh đối diện là một trục.', 'Có $3$ trục.'], '["đỉnh A","đỉnh B","đỉnh C"].length'),
        q('NB', 'Hình vuông có bao nhiêu trục đối xứng?', 'number', '4',
          ['Hai đường chéo và hai đường nối trung điểm các cạnh đối.', 'Có $2+2=4$ trục.'], '2+2'),
        q('NB', 'Hình chữ nhật (không phải hình vuông) có bao nhiêu trục đối xứng?', 'number', '2',
          ['Chỉ hai đường nối trung điểm các cạnh đối là trục.', 'Đường chéo không là trục.'], '4-2',
          { mistake: 'Tính thêm hai đường chéo thành $4$ trục.' }),
        q('NB', 'Hình thoi (không phải hình vuông) có bao nhiêu trục đối xứng?', 'number', '2',
          ['Hai đường chéo của hình thoi là hai trục đối xứng.'], '4-2'),
        q('NB', 'Hình tròn có bao nhiêu trục đối xứng?', 'choice', '4',
          ['Mỗi đường thẳng đi qua tâm đều là trục đối xứng.', 'Vì vậy hình tròn có vô số trục.'], null,
          { choices: ['$1$', '$2$', '$4$', 'Vô số'] }),
        q('NB', 'Hình thang cân (không phải hình chữ nhật) có bao nhiêu trục đối xứng?', 'number', '1',
          ['Chỉ đường thẳng đi qua trung điểm hai đáy.'], '1'),
        q('TH', 'Hình bình hành (không phải hình thoi, hình chữ nhật) có bao nhiêu trục đối xứng?' + fig('bh'), 'number', '0',
          ['Gấp theo đường chéo hay đường nối trung điểm, hai phần đều không chồng khít.', 'Hình không có trục đối xứng.'], '0',
          { mistake: 'Cho rằng hai đường chéo là trục đối xứng.' }),
        q('TH', 'Một đoạn thẳng $AB$ có bao nhiêu trục đối xứng?', 'number', '2',
          ['Đường trung trực của $AB$.', 'Đường thẳng chứa đoạn $AB$.', 'Có $2$ trục.'], '1+1',
          { mistake: 'Quên đường thẳng chứa chính đoạn thẳng đó.' }),
        q('TH', 'Ngôi sao năm cánh đều trong hình có bao nhiêu trục đối xứng?' + fig('sao5'), 'number', '5',
          ['Mỗi trục đi qua một đỉnh cánh sao và tâm.', 'Có $5$ cánh nên có $5$ trục.'], '10/2'),
        q('VD', 'Hình vuông có vẽ thêm một đường chéo như hình bên. Hình này có bao nhiêu trục đối xứng?' + fig('vuongCheo1'), 'number', '2',
          ['Hai đường chéo của hình vuông vẫn là trục.', 'Hai đường nối trung điểm cạnh đối làm đường chéo đã vẽ lệch đi.', 'Còn $2$ trục.'], '4-2',
          { mistake: 'Chỉ đếm số trục của hình vuông mà quên đường vẽ thêm.' }),
        q('VD', 'Hình chữ nhật có vẽ thêm một đường chéo như hình bên. Hình này có bao nhiêu trục đối xứng?' + fig('cnCheo1'), 'number', '0',
          ['Gấp theo hai đường nối trung điểm thì đường chéo đã vẽ chuyển thành đường chéo kia.', 'Hình không còn trục đối xứng nào.'], '2-2',
          { mistake: 'Trả lời $2$ như hình chữ nhật thường.' })
      ]),

    T(C, 3, 'Xác định tâm đối xứng', 'Nhận biết / Thông hiểu',
      '"hình nào có tâm đối xứng", "xác định tâm đối xứng".',
      'Quay hình nửa vòng ($180^\\circ$) quanh một điểm, nếu trùng với chính nó thì đó là tâm. Tâm của hình bình hành, chữ nhật, thoi, vuông là giao điểm hai đường chéo.',
      'Tam giác và hình thang cân (không phải hình chữ nhật) không có tâm đối xứng.',
      'Cho rằng hình nào có trục đối xứng cũng có tâm đối xứng.', [
        q('NB', 'Trong các hình sau, hình nào có tâm đối xứng?' + row(['tgd', 'htc', 'bh', 'tgc']), 'choice', '3',
          ['Quay hình bình hành nửa vòng quanh giao điểm hai đường chéo, hình trùng với chính nó.'], null, HINH(4)),
        q('NB', 'Hình nào sau đây KHÔNG có tâm đối xứng?', 'choice', '3',
          ['Tam giác đều có ba trục đối xứng nhưng không có tâm đối xứng.'], null,
          { choices: ['Hình vuông', 'Hình thoi', 'Tam giác đều', 'Lục giác đều'] }),
        q('NB', 'Tâm đối xứng của hình bình hành là điểm nào?', 'choice', '2',
          ['Hai đường chéo cắt nhau tại trung điểm mỗi đường, đó là tâm đối xứng.'], null,
          { choices: ['Một đỉnh bất kì', 'Giao điểm hai đường chéo', 'Trung điểm một cạnh', 'Hình bình hành không có tâm đối xứng'] }),
        q('TH', 'Trong các hình sau, hình nào có tâm đối xứng?' + row(['cc3', 'cc4', 'muiten', 'tgd']), 'choice', '2',
          ['Chong chóng bốn cánh quay nửa vòng thì trùng với chính nó.', 'Chong chóng ba cánh quay nửa vòng thì không trùng.'], null, HINH(4)),
        q('TH', 'Trong các hình: hình bình hành, ngũ giác đều, hình tròn, hình thang cân, hình chữ nhật, có bao nhiêu hình có tâm đối xứng?', 'number', '3',
          ['Hình bình hành, hình tròn, hình chữ nhật có tâm đối xứng.', 'Có $3$ hình.'], '["bh","ngu","tron","htc","cn"].filter(h=>["bh","tron","cn"].includes(h)).length'),
        q('TH', 'Hình bình hành $ABCD$ có tâm đối xứng $O$, biết $OA=4$ cm. Độ dài đường chéo $AC$ là bao nhiêu cm?', 'number', '8',
          ['$O$ là trung điểm của $AC$.', '$AC=2\\cdot OA=8$ (cm).'], '2*4'),
        q('TH', 'Đoạn thẳng $AB=12$ cm có tâm đối xứng $O$. Độ dài $OA$ là bao nhiêu cm?', 'number', '6',
          ['Tâm đối xứng của đoạn thẳng là trung điểm của nó.', '$OA=12:2=6$ (cm).'], '12/2'),
        q('TH', 'Hình chữ nhật có đường chéo dài $10$ cm. Tâm đối xứng cách mỗi đỉnh bao nhiêu cm?', 'number', '5',
          ['Tâm là giao điểm hai đường chéo, đồng thời là trung điểm mỗi đường.', 'Hai đường chéo hình chữ nhật bằng nhau nên khoảng cách là $10:2=5$ (cm).'], '10/2'),
        q('VD', 'Lục giác đều cạnh $5$ cm có tâm đối xứng $O$. Khoảng cách giữa hai đỉnh đối xứng nhau qua $O$ là bao nhiêu cm?' + fig('luc'), 'number', '10',
          ['Lục giác đều gồm $6$ tam giác đều cạnh $5$ cm nên mỗi đỉnh cách $O$ là $5$ cm.', 'Khoảng cách: $2\\cdot5=10$ (cm).'], '2*5'),
        q('VD', 'Hình thoi $ABCD$ có hai đường chéo $AC=10$ cm, $BD=8$ cm, tâm đối xứng $O$. Tính $OA+OB$ (đơn vị cm).', 'number', '9',
          ['$OA=10:2=5$; $OB=8:2=4$.', '$OA+OB=9$ (cm).'], '10/2+8/2',
          { mistake: 'Cộng cả hai đường chéo mà không chia đôi.' })
      ]),

    T(C, 4, 'Chữ cái và chữ số có đối xứng', 'Thông hiểu',
      '"chữ cái nào", "chữ số nào" có trục hoặc tâm đối xứng (chữ in hoa không chân).',
      'Tìm trục: gấp theo đường dọc rồi đường ngang. Tìm tâm: quay ngược chữ lại (nửa vòng) xem có giữ nguyên không.',
      'Lật ngược trang vở: chữ vẫn đọc được như cũ thì có tâm đối xứng. N, S, Z có tâm nhưng không có trục.',
      'Nhầm chữ N, S, Z là có trục đối xứng.', [
        q('NB', 'Chữ cái nào sau đây có trục đối xứng?', 'choice', '2',
          ['Chữ A có một trục đối xứng thẳng đứng.'], null,
          { choices: ['F', 'A', 'G', 'J'] }),
        q('NB', 'Chữ cái nào sau đây có trục đối xứng nằm ngang?', 'choice', '4',
          ['Chữ E gấp theo đường ngang ở giữa thì hai nửa chồng khít.'], null,
          { choices: ['A', 'T', 'M', 'E'] }),
        q('NB', 'Chữ cái nào sau đây không có trục đối xứng và cũng không có tâm đối xứng?', 'choice', '4',
          ['O, X có cả trục và tâm; Z có tâm.', 'R không có đối xứng nào.'], null,
          { choices: ['O', 'Z', 'X', 'R'] }),
        q('TH', 'Chữ cái nào sau đây có tâm đối xứng nhưng không có trục đối xứng?', 'choice', '1',
          ['Quay chữ N nửa vòng vẫn được chữ N, nhưng không gấp đôi được.'], null,
          { choices: ['N', 'A', 'T', 'H'] }),
        q('TH', 'Chữ cái nào sau đây vừa có trục đối xứng vừa có tâm đối xứng?', 'choice', '3',
          ['Chữ H có trục dọc, trục ngang và tâm đối xứng.'], null,
          { choices: ['M', 'C', 'H', 'S'] }),
        q('TH', 'Trong các chữ cái dưới đây, có bao nhiêu chữ có trục đối xứng?' + letters('A H N S T'), 'number', '3',
          ['A, T có trục dọc; H có cả trục dọc và ngang.', 'N, S không có trục.', 'Có $3$ chữ.'], '["A","H","N","S","T"].filter(c=>"AHIMOTUVWXYBCDE".includes(c)).length'),
        q('TH', 'Trong các chữ cái dưới đây, có bao nhiêu chữ có tâm đối xứng?' + letters('A H N S T'), 'number', '3',
          ['H, N, S quay nửa vòng vẫn giữ nguyên.', 'Có $3$ chữ.'], '["A","H","N","S","T"].filter(c=>"HINOSXZ".includes(c)).length'),
        q('VD', 'Từ nào sau đây (cả từ) có một trục đối xứng thẳng đứng?', 'choice', '1',
          ['Từ MOM: chữ M và O đều có trục dọc, hai chữ M đứng đối nhau qua chữ O.'], null,
          { choices: ['MOM', 'NON', 'BOB', 'HAT'] }),
        q('VD', 'Từ nào sau đây (cả từ) có một trục đối xứng nằm ngang?', 'choice', '3',
          ['Các chữ C, O, D, E đều có trục ngang và viết thẳng hàng nên cả từ CODE có trục ngang.'], null,
          { choices: ['TOAN', 'MAI', 'CODE', 'VUI'] }),
        q('VD', 'Từ nào sau đây (cả từ) có tâm đối xứng nhưng không có trục đối xứng?', 'choice', '2',
          ['Quay từ SOS nửa vòng vẫn đọc được SOS.', 'Chữ S không có trục nên cả từ không có trục.'], null,
          { choices: ['TOT', 'SOS', 'BOO', 'ANNA'] }),
        q('VD', 'Trong các chữ số kiểu đồng hồ điện tử dưới đây, có bao nhiêu chữ số có tâm đối xứng?' + digits('023456789'), 'number', '4',
          ['Các chữ số $0; 2; 5; 8$ quay nửa vòng vẫn giữ nguyên.', 'Có $4$ chữ số.'], '[0,2,3,4,5,6,7,8,9].filter(d=>[0,2,5,8].includes(d)).length',
          { mistake: 'Đếm cả $6$ và $9$: quay $6$ được $9$, không phải chính nó.' }),
        q('VD', 'Trong các chữ số kiểu đồng hồ điện tử dưới đây, có bao nhiêu chữ số có trục đối xứng?' + digits('023456789'), 'number', '3',
          ['$0; 8$ có cả trục dọc và ngang; $3$ có trục ngang.', 'Có $3$ chữ số.'], '[0,2,3,4,5,6,7,8,9].filter(d=>[0,3,8].includes(d)).length'),
        q('VD', 'Viết bằng chữ số điện tử, số nào sau đây quay nửa vòng vẫn đọc được như cũ?', 'choice', '2',
          ['Quay nửa vòng: chữ số $6$ thành $9$, $9$ thành $6$, và thứ tự bị đảo.', 'Vì vậy $69$ vẫn là $69$.'], null,
          { choices: ['$66$', '$69$', '$99$', '$68$'] })
      ]),

    T(C, 5, 'Phân loại hình theo trục và tâm đối xứng', 'Vận dụng',
      '"có trục nhưng không có tâm", "có cả trục và tâm", "không có đối xứng nào".',
      'Lập bảng hai cột "trục đối xứng" và "tâm đối xứng" cho từng hình rồi mới chọn.',
      'Hình vuông, chữ nhật, thoi, tròn, lục giác đều có cả hai; hình bình hành chỉ có tâm; tam giác đều và thang cân chỉ có trục.',
      'Quên rằng hình bình hành thường không có trục đối xứng.', [
        q('TH', 'Hình nào sau đây có cả trục đối xứng và tâm đối xứng?', 'choice', '2',
          ['Hình vuông có $4$ trục và $1$ tâm.'], null,
          { choices: ['Tam giác đều', 'Hình vuông', 'Hình thang cân', 'Hình bình hành'] }),
        q('TH', 'Hình nào sau đây có trục đối xứng nhưng không có tâm đối xứng?', 'choice', '1',
          ['Tam giác đều có $3$ trục nhưng quay nửa vòng không trùng.'], null,
          { choices: ['Tam giác đều', 'Hình chữ nhật', 'Hình tròn', 'Hình bình hành'] }),
        q('TH', 'Hình nào sau đây có tâm đối xứng nhưng không có trục đối xứng?', 'choice', '4',
          ['Hình bình hành thường có tâm là giao điểm hai đường chéo nhưng không có trục.'], null,
          { choices: ['Hình thoi', 'Hình thang cân', 'Lục giác đều', 'Hình bình hành'] }),
        q('TH', 'Hình nào sau đây không có trục đối xứng và cũng không có tâm đối xứng?', 'choice', '2',
          ['Hình thang vuông không gấp đôi được và quay nửa vòng không trùng.'], null,
          { choices: ['Hình thoi', 'Hình thang vuông', 'Hình chữ nhật', 'Hình tròn'] }),
        q('VD', 'Cho: tam giác đều, hình vuông, hình thang cân, hình bình hành, lục giác đều. Có bao nhiêu hình có trục đối xứng?', 'number', '4',
          ['Chỉ hình bình hành không có trục.', 'Có $5-1=4$ hình.'], '["tgd","vuong","htc","bh","luc"].filter(h=>h!=="bh").length'),
        q('VD', 'Cho: tam giác đều, hình vuông, hình thang cân, hình bình hành, lục giác đều. Có bao nhiêu hình có tâm đối xứng?', 'number', '3',
          ['Hình vuông, hình bình hành, lục giác đều.', 'Có $3$ hình.'], '["tgd","vuong","htc","bh","luc"].filter(h=>["vuong","bh","luc"].includes(h)).length'),
        q('VD', 'Cho: tam giác đều, hình vuông, hình thang cân, hình bình hành, lục giác đều. Có bao nhiêu hình có cả trục và tâm đối xứng?', 'number', '2',
          ['Hình vuông và lục giác đều.', 'Có $2$ hình.'], '["tgd","vuong","htc","bh","luc"].filter(h=>["vuong","luc"].includes(h)).length',
          { mistake: 'Đếm cả hình bình hành dù nó không có trục.' }),
        q('VD', 'Trong các hình sau, hình nào có cả trục và tâm đối xứng?' + row(['sao5', 'sao6', 'cc3', 'cc4']), 'choice', '2',
          ['Ngôi sao sáu cánh đều có $6$ trục và có tâm đối xứng.'], null, HINH(4)),
        q('VD', 'Trong các hình sau, hình nào không có trục đối xứng và cũng không có tâm đối xứng?' + row(['sao5', 'sao6', 'cc3', 'cc4']), 'choice', '3',
          ['Chong chóng ba cánh không gấp đôi được, quay nửa vòng cũng không trùng.', 'Chong chóng bốn cánh không có trục nhưng có tâm.'], null, HINH(4)),
        q('VD', 'Khẳng định nào sau đây đúng?', 'choice', '3',
          ['Hai đường chéo hình thoi là trục, giao điểm của chúng là tâm.', 'Các khẳng định còn lại sai: tam giác đều có trục mà không có tâm; hình bình hành thường không có trục.'], null,
          { choices: ['Hình có trục đối xứng thì luôn có tâm đối xứng', 'Hình bình hành luôn có trục đối xứng', 'Hình thoi có cả trục và tâm đối xứng', 'Tam giác đều có tâm đối xứng'] })
      ]),

    T(C, 6, 'Điểm đối xứng và vẽ hình đối xứng', 'Vận dụng',
      '"điểm đối xứng với $A$ qua đường thẳng $d$ / qua điểm $O$", giấy kẻ ô.',
      'Qua trục $d$: kẻ $AH\\perp d$, lấy $A\'$ sao cho $H$ là trung điểm $AA\'$. Qua tâm $O$: lấy $A\'$ trên tia đối của tia $OA$ sao cho $OA\'=OA$.',
      'Trên giấy kẻ ô, đếm số ô từ điểm đến trục (hoặc tâm) rồi đếm tiếp bấy nhiêu ô sang phía bên kia.',
      'Vẽ $AA\'$ không vuông góc với trục; lấy $OA\'$ khác $OA$.', [
        q('NB', 'Điểm $A$ cách đường thẳng $d$ là $5$ ô. Điểm $A\'$ đối xứng với $A$ qua $d$ cách $d$ bao nhiêu ô?', 'number', '5',
          ['Hai điểm đối xứng qua trục cách trục một khoảng bằng nhau.', '$A\'$ cách $d$ là $5$ ô.'], '5'),
        q('NB', 'Điểm $A\'$ đối xứng với $A$ qua điểm $O$, biết $OA=4$ cm. Độ dài $OA\'$ là bao nhiêu cm?', 'number', '4',
          ['$O$ là trung điểm của $AA\'$ nên $OA\'=OA=4$ (cm).'], '4'),
        q('TH', 'Điểm $A$ cách đường thẳng $d$ là $3$ cm, $A\'$ đối xứng với $A$ qua $d$. Độ dài $AA\'$ là bao nhiêu cm?', 'number', '6',
          ['$d$ đi qua trung điểm của $AA\'$ và $AA\'\\perp d$.', '$AA\'=2\\cdot3=6$ (cm).'], '2*3',
          { mistake: 'Trả lời $3$ cm: đó mới là khoảng cách từ một điểm đến trục.' }),
        q('TH', 'Hai điểm $M$, $M\'$ đối xứng nhau qua điểm $O$ và $MM\'=14$ cm. Độ dài $OM$ là bao nhiêu cm?', 'number', '7',
          ['$O$ là trung điểm của $MM\'$.', '$OM=14:2=7$ (cm).'], '14/2'),
        q('TH', 'Trên hình vẽ, điểm nào đối xứng với $A$ qua đường thẳng $d$?' + grid(8, 4, { v: 4, pts: [[1, 1, 'A'], [5, 1, 'B'], [7, 1, 'C'], [7, 3, 'D'], [6, 1, 'E']] }), 'choice', '2',
          ['$A$ cách $d$ là $3$ ô về bên trái.', 'Đi ngang sang phải thêm $3$ ô được điểm $C$.'], null,
          { choices: ['Điểm B', 'Điểm C', 'Điểm D', 'Điểm E'] }),
        q('TH', 'Trên hình vẽ, điểm nào đối xứng với $A$ qua điểm $O$?' + grid(8, 4, { pts: [[2, 1, 'A'], [4, 2, 'O'], [6, 1, 'B'], [2, 3, 'C'], [6, 3, 'D'], [5, 3, 'E']] }), 'choice', '3',
          ['Từ $A$ đến $O$: sang phải $2$ ô, xuống $1$ ô.', 'Đi tiếp từ $O$ đúng như vậy được điểm $D$.'], null,
          { choices: ['Điểm B', 'Điểm C', 'Điểm D', 'Điểm E'] }),
        q('TH', 'Đoạn thẳng $AB=5$ cm. $A\'B\'$ đối xứng với $AB$ qua một đường thẳng $d$. Độ dài $A\'B\'$ là bao nhiêu cm?', 'number', '5',
          ['Hình đối xứng qua trục giữ nguyên hình dạng và kích thước.', '$A\'B\'=AB=5$ (cm).'], '5'),
        q('VD', 'Cần tô thêm ít nhất bao nhiêu ô để hình nhận đường thẳng $d$ làm trục đối xứng?' + grid(6, 4, { cells: G1, v: 3 }), 'number', String(3),
          ['Với mỗi ô đã tô, tìm ô đối xứng với nó qua $d$.', 'Hai ô ở hàng trên cùng đã đối xứng nhau; ba ô còn lại chưa có ô đối xứng.', 'Cần tô thêm $3$ ô.'], need(G1, 6, 4, ['v']),
          { mistake: 'Đếm cả những ô đã có sẵn ô đối xứng.' }),
        q('VD', 'Cần tô thêm ít nhất bao nhiêu ô để hình nhận đường thẳng $d$ làm trục đối xứng?' + grid(6, 4, { cells: G2, v: 3 }), 'number', '4',
          ['Với mỗi ô đã tô, tìm ô cùng hàng và cách $d$ bằng như vậy ở phía bên kia.', 'Hai ô ngoài cùng ở hàng thứ hai đã đối xứng nhau; bốn ô còn lại chưa có ô đối xứng.', 'Cần tô thêm $4$ ô.'], need(G2, 6, 4, ['v'])),
        q('VD', 'Cần tô thêm ít nhất bao nhiêu ô để hình nhận tâm của lưới (điểm $O$) làm tâm đối xứng?' + grid(6, 4, { cells: G3, pts: [[3, 2, 'O']] }), 'number', '5',
          ['Ô đối xứng qua $O$ nằm ở phía đối diện cả theo chiều ngang lẫn chiều dọc.', 'Không có hai ô nào đã tô đối xứng nhau qua $O$, nên cần thêm $5$ ô.'], need(G3, 6, 4, ['o']),
          { mistake: 'Lấy đối xứng qua một đường dọc thay vì quay nửa vòng quanh $O$.' })
      ]),

    T(C, 7, 'Gấp giấy, cắt hình', 'Vận dụng',
      '"gấp đôi tờ giấy rồi cắt", "đục lỗ", "mở ra được hình gì".',
      'Nếp gấp là trục đối xứng của hình khi mở ra. Vẽ thêm phần đối xứng qua từng nếp gấp, theo thứ tự ngược lại lúc gấp.',
      'Mỗi lần gấp đôi làm số lớp giấy tăng gấp đôi, nên một lỗ đục (không nằm trên nếp gấp) nhân đôi lên.',
      'Quên một nếp gấp; không để ý lỗ hoặc đường cắt nằm ngay trên nếp gấp.', [
        q('NB', 'Gấp đôi một tờ giấy, cắt theo một đường rồi mở ra. Nếp gấp đóng vai trò gì đối với hình cắt được?', 'choice', '1',
          ['Hai lớp giấy được cắt giống hệt nhau nên nếp gấp là trục đối xứng.'], null,
          { choices: ['Trục đối xứng của hình', 'Đường chéo của hình', 'Cạnh của hình', 'Không có vai trò gì'] }),
        q('NB', 'Gấp đôi tờ giấy rồi đục $1$ lỗ (không nằm trên nếp gấp). Mở ra, tờ giấy có mấy lỗ?', 'number', '2',
          ['Có $2$ lớp giấy nên được $2$ lỗ.'], '2**1'),
        q('TH', 'Gấp đôi tờ giấy hai lần liên tiếp rồi đục $1$ lỗ xuyên qua các lớp (không nằm trên nếp gấp). Mở ra có mấy lỗ?', 'number', '4',
          ['Sau hai lần gấp có $4$ lớp giấy.', 'Được $4$ lỗ.'], '2**2'),
        q('TH', 'Gấp đôi tờ giấy rồi đục một lỗ cách nếp gấp $3$ cm. Mở ra, khoảng cách giữa hai lỗ là bao nhiêu cm?', 'number', '6',
          ['Hai lỗ đối xứng nhau qua nếp gấp.', 'Khoảng cách: $2\\cdot3=6$ (cm).'], '2*3'),
        q('TH', 'Gấp đôi tờ giấy rồi cắt một đường thẳng tạo ra một tam giác vuông có một cạnh góc vuông nằm trên nếp gấp. Mở mảnh giấy cắt được ra, ta có hình gì?', 'choice', '1',
          ['Hai tam giác vuông đối xứng nhau qua nếp gấp ghép thành một tam giác cân.'], null,
          { choices: ['Tam giác cân', 'Hình chữ nhật', 'Hình bình hành', 'Lục giác đều'] }),
        q('TH', 'Gấp đôi tờ giấy. Muốn cắt một lần dọc theo nếp gấp mà mở ra được cả chữ cái, ta cắt được chữ nào sau đây?', 'choice', '3',
          ['Chỉ chữ có trục đối xứng mới cắt được theo cách này.', 'Trong bốn chữ, chỉ A có trục đối xứng.'], null,
          { choices: ['N', 'S', 'A', 'Z'] }),
        q('VD', 'Gấp đôi tờ giấy ba lần liên tiếp rồi đục $1$ lỗ (không nằm trên nếp gấp). Mở ra có mấy lỗ?', 'number', '8',
          ['Số lớp giấy: $2\\cdot2\\cdot2=8$.', 'Được $8$ lỗ.'], '2**3',
          { mistake: 'Lấy $3\\cdot2=6$ lỗ.' }),
        q('VD', 'Gấp tờ giấy hai lần theo hai đường vuông góc rồi cắt một hình bất kì. Hình mở ra có ít nhất bao nhiêu trục đối xứng?', 'number', '2',
          ['Cả hai nếp gấp đều là trục đối xứng.', 'Vậy có ít nhất $2$ trục.'], '1+1'),
        q('VD', 'Gấp tờ giấy hai lần theo hai đường vuông góc, rồi cắt rời góc ở chỗ giao hai nếp gấp bằng một đường thẳng, trên hai nếp gấp lấy lần lượt $3$ cm và $4$ cm. Mảnh cắt ra khi mở có hình gì?', 'choice', '2',
          ['Bốn tam giác vuông bằng nhau ghép lại, hai đường chéo vuông góc và cắt nhau tại trung điểm.', 'Đó là hình thoi với đường chéo $6$ cm và $8$ cm.'], null,
          { choices: ['Hình chữ nhật', 'Hình thoi', 'Hình thang cân', 'Tam giác đều'] }),
        q('VD', 'Gấp tờ giấy hai lần theo hai đường vuông góc, rồi cắt rời góc ở chỗ giao hai nếp gấp bằng một đường thẳng, trên hai nếp gấp lấy lần lượt $3$ cm và $4$ cm. Diện tích mảnh cắt ra (đã mở) là bao nhiêu cm²?', 'number', '24',
          ['Hình thoi có đường chéo $6$ cm và $8$ cm.', '$S=\\dfrac{6\\cdot8}{2}=24$ (cm²).'], '4*(3*4/2)',
          { mistake: 'Chỉ tính một tam giác $6$ cm².' })
      ]),

    T(C, 8, 'Đa giác đều và hình ghép', 'Vận dụng cao (HSG)',
      '"đa giác đều $n$ cạnh", "ngôi sao", "tổng số trục đối xứng", hình được tô màu.',
      'Đa giác đều $n$ cạnh có $n$ trục và có tâm đối xứng khi $n$ chẵn. Với hình tô màu, chỉ giữ lại những trục làm phần tô trùng lên phần tô.',
      'Số cạnh lẻ thì không có tâm đối xứng.',
      'Cho rằng ngũ giác đều có tâm đối xứng; bỏ qua phần tô màu khi đếm trục.', [
        q('TH', 'Ngũ giác đều có bao nhiêu trục đối xứng?' + fig('ngu'), 'number', '5',
          ['Đa giác đều $5$ cạnh có $5$ trục.'], '5'),
        q('TH', 'Hình bát giác đều (8 cạnh) có bao nhiêu trục đối xứng?' + fig('bat'), 'number', '8',
          ['$4$ trục đi qua hai đỉnh đối diện, $4$ trục đi qua trung điểm hai cạnh đối diện.', 'Có $8$ trục.'], '4+4'),
        q('TH', 'Đa giác đều nào sau đây có tâm đối xứng?', 'choice', '3',
          ['Chỉ đa giác đều có số cạnh chẵn mới có tâm đối xứng.'], null,
          { choices: ['Ngũ giác đều', 'Đa giác đều 7 cạnh', 'Bát giác đều', 'Tam giác đều'] }),
        q('VD', 'Một đa giác đều có đúng $10$ trục đối xứng. Đa giác đó có bao nhiêu cạnh?', 'number', '10',
          ['Số trục bằng số cạnh.', 'Đa giác có $10$ cạnh.'], '10'),
        q('VD', 'Tổng số trục đối xứng của tam giác đều, hình vuông, ngũ giác đều và lục giác đều là bao nhiêu?', 'number', '18',
          ['$3+4+5+6=18$.'], '3+4+5+6'),
        q('VD', 'Trong các đa giác đều có số cạnh từ $3$ đến $12$, có bao nhiêu đa giác có tâm đối xứng?', 'number', '5',
          ['Số cạnh chẵn: $4;\\ 6;\\ 8;\\ 10;\\ 12$.', 'Có $5$ đa giác.'], '[3,4,5,6,7,8,9,10,11,12].filter(n=>n%2===0).length'),
        q('VD', 'Một đa giác đều có $8$ trục đối xứng và mỗi cạnh dài $3$ cm. Chu vi của nó là bao nhiêu cm?', 'number', '24',
          ['Đa giác có $8$ cạnh.', 'Chu vi: $8\\cdot3=24$ (cm).'], '8*3'),
        q('VD', 'Lục giác đều được chia thành $6$ tam giác và tô $3$ tam giác xen kẽ như hình vẽ. Hình có bao nhiêu trục đối xứng?' + fig('lucXenKe'), 'number', '3',
          ['Trục phải biến phần tô thành phần tô.', 'Chỉ còn $3$ trục đi qua trung điểm các cạnh đối diện.'], '6/2',
          { mistake: 'Trả lời $6$ mà không xét phần tô.' }),
        q('VD', 'Lục giác đều tô hai tam giác đối diện nhau như hình vẽ. Hình có bao nhiêu trục đối xứng?' + fig('lucDoi'), 'number', '2',
          ['Trục thứ nhất đi qua giữa hai tam giác được tô.', 'Trục thứ hai vuông góc với trục thứ nhất.', 'Có $2$ trục.'], '1+1'),
        q('VD', 'Hình lục giác đều ở bên (tô $3$ tam giác xen kẽ) có tâm đối xứng không?' + fig('lucXenKe'), 'choice', '2',
          ['Quay nửa vòng, mỗi tam giác tô chuyển đến vị trí một tam giác không tô.', 'Hình không có tâm đối xứng.'], null,
          { choices: ['Có', 'Không'] })
      ]),

    T(C, 9, 'Luyện tập tổng hợp', 'Nhận biết → Vận dụng',
      'Bài trộn cả 8 dạng của chương: xác định đề hỏi trục đối xứng, tâm đối xứng hay điểm đối xứng.',
      'Trục: thử gấp đôi. Tâm: thử quay nửa vòng. Điểm đối xứng: đếm khoảng cách bằng nhau về hai phía.',
      'Đọc kĩ xem hình có vẽ thêm đường hay tô màu không.',
      'Lẫn giữa trục và tâm đối xứng; coi đường chéo hình chữ nhật là trục; quên xét phần tô.', [
        q('NB', 'Hình nào sau đây có đúng $1$ trục đối xứng?', 'choice', '1',
          ['Hình thang cân (không phải hình chữ nhật) có đúng một trục.'], null,
          { choices: ['Hình thang cân', 'Hình chữ nhật', 'Hình thoi', 'Tam giác đều'] }),
        q('NB', 'Lục giác đều có bao nhiêu trục đối xứng?', 'number', '6',
          ['$3$ trục qua hai đỉnh đối diện và $3$ trục qua trung điểm hai cạnh đối diện.'], '3+3'),
        q('NB', 'Trong các hình sau, hình nào có trục đối xứng?' + row(['cc3', 'tim', 'cc4', 'bh']), 'choice', '2',
          ['Chỉ trái tim gấp đôi được.'], null, HINH(4)),
        q('NB', 'Trong các chữ cái dưới đây, có bao nhiêu chữ có trục đối xứng thẳng đứng?' + letters('M N U V Z'), 'number', '3',
          ['M, U, V có trục dọc.', 'Có $3$ chữ.'], '["M","N","U","V","Z"].filter(c=>"AHIMOTUVWXY".includes(c)).length'),
        q('NB', 'Điểm $A$ cách đường thẳng $d$ là $2{,}5$ cm, $A\'$ đối xứng với $A$ qua $d$. Độ dài $AA\'$ là bao nhiêu cm?', 'number', '5',
          ['$AA\'=2\\cdot2{,}5=5$ (cm).'], '2*2.5'),
        q('NB', 'Khẳng định nào đúng về hình tròn?', 'choice', '3',
          ['Mọi đường thẳng qua tâm là trục, và tâm đường tròn là tâm đối xứng.'], null,
          { choices: ['Chỉ có $2$ trục đối xứng', 'Không có tâm đối xứng', 'Có vô số trục đối xứng và một tâm đối xứng', 'Có vô số tâm đối xứng'] }),
        q('TH', 'Trong các hình sau, hình nào có tâm đối xứng?' + row(['bien', 'baTia', 'vong', 'cc3']), 'choice', '1',
          ['Hình 1 (hình tròn có thanh ngang ở giữa) quay nửa vòng vẫn trùng.'], null, HINH(4)),
        q('TH', 'Biển báo gồm hình tròn và một thanh chữ nhật nằm ngang ở chính giữa có bao nhiêu trục đối xứng?' + fig('bien'), 'number', '2',
          ['Một trục nằm ngang và một trục thẳng đứng.', 'Thanh ngang làm mất các trục xiên của hình tròn.'], '1+1',
          { mistake: 'Cho rằng có vô số trục như hình tròn.' }),
        q('TH', 'Hình gồm một hình tròn và ba bán kính chia đều như hình vẽ. Hình có bao nhiêu trục đối xứng?' + fig('baTia'), 'number', '3',
          ['Mỗi đường thẳng chứa một bán kính đã vẽ là một trục.', 'Có $3$ trục.'], '360/120'),
        q('TH', 'Hình gồm hình tròn và hình vuông nội tiếp bên trong như hình vẽ có bao nhiêu trục đối xứng?' + fig('tronVuong'), 'number', '4',
          ['Trục phải là trục của cả hình tròn và hình vuông.', 'Đó là $4$ trục của hình vuông.'], '2+2'),
        q('TH', 'Trong các chữ cái dưới đây, có bao nhiêu chữ vừa có trục dọc vừa có trục ngang?' + letters('A B H I M O X'), 'number', '4',
          ['H, I, O, X.', 'Có $4$ chữ.'], '["A","B","H","I","M","O","X"].filter(c=>"AHIMOTUVWXY".includes(c)&&"BCDEHIKOX".includes(c)).length'),
        q('TH', 'Trong các chữ số kiểu đồng hồ điện tử dưới đây, có bao nhiêu chữ số có cả trục và tâm đối xứng?' + digits('8035'), 'number', '2',
          ['$8$ và $0$ có cả hai.', '$3$ chỉ có trục; $5$ chỉ có tâm.'], '[8,0,3,5].filter(d=>[0,8].includes(d)).length'),
        q('TH', 'Hình bình hành $ABCD$ có $AC=14$ cm, $BD=10$ cm, tâm đối xứng $O$. Tính $OA+OB$ (đơn vị cm).', 'number', '12',
          ['$OA=7$; $OB=5$.', '$OA+OB=12$ (cm).'], '14/2+10/2'),
        q('TH', 'Gấp đôi tờ giấy rồi đục $3$ lỗ (không lỗ nào nằm trên nếp gấp). Mở ra có mấy lỗ?', 'number', '6',
          ['Mỗi lỗ thành $2$ lỗ: $3\\cdot2=6$.'], '3*2'),
        q('VD', 'Hình chữ nhật có vẽ cả hai đường chéo có bao nhiêu trục đối xứng?' + fig('cnCheo2'), 'number', '2',
          ['Hai đường nối trung điểm cạnh đối đổi hai đường chéo cho nhau nên hình vẫn trùng.', 'Có $2$ trục.'], '1+1',
          { mistake: 'Đếm thêm hai đường chéo thành $4$ trục.' }),
        q('VD', 'Hình vuông có vẽ cả hai đường chéo có bao nhiêu trục đối xứng?' + fig('vuongCheo2'), 'number', '4',
          ['Vẽ cả hai đường chéo không làm mất trục nào của hình vuông.', 'Có $4$ trục.'], '2+2'),
        q('VD', 'Lục giác đều tô hai tam giác kề nhau như hình vẽ. Hình có bao nhiêu trục đối xứng?' + fig('lucKe'), 'number', '1',
          ['Chỉ đường thẳng chứa cạnh chung của hai tam giác tô là trục.', 'Có $1$ trục.'], '1'),
        q('VD', 'Cần tô thêm ít nhất bao nhiêu ô để hình nhận đường thẳng $d$ làm trục đối xứng?' + grid(6, 4, { cells: G4, v: 3 }), 'number', '5',
          ['Lấy đối xứng từng ô đã tô qua $d$.', 'Cả $5$ ô đối xứng đều chưa được tô.'], need(G4, 6, 4, ['v'])),
        q('VD', 'Cần tô thêm ít nhất bao nhiêu ô để hình nhận tâm của lưới (điểm $O$) làm tâm đối xứng?' + grid(5, 4, { cells: G5, pts: [[2.5, 2, 'O']] }), 'number', '3',
          ['Ô ở góc trên bên trái và ô ở góc dưới bên phải đã đối xứng nhau qua $O$.', 'Ba ô còn lại chưa có ô đối xứng.', 'Cần tô thêm $3$ ô.'], need(G5, 5, 4, ['o'])),
        q('VD', 'Cần tô thêm ít nhất bao nhiêu ô để hình nhận cả hai đường nét đứt làm trục đối xứng?' + grid(6, 4, { cells: G6, v: 3, h: 2 }), 'number', '9',
          ['Lấy đối xứng qua trục dọc: được thêm $3$ ô, tổng $6$ ô ở nửa trên.', 'Lấy đối xứng $6$ ô đó qua trục ngang: tổng $12$ ô.', 'Cần tô thêm $12-3=9$ ô.'], need(G6, 6, 4, ['v', 'h']),
          { mistake: 'Chỉ xét một trục rồi dừng.' }),
        q('VD', 'Gấp tờ giấy hai lần theo hai đường vuông góc, cắt rời góc ở chỗ giao hai nếp gấp bằng một đường thẳng, trên hai nếp gấp lấy lần lượt $5$ cm và $6$ cm. Diện tích mảnh cắt ra (đã mở) là bao nhiêu cm²?', 'number', '60',
          ['Được hình thoi có đường chéo $10$ cm và $12$ cm.', '$S=\\dfrac{10\\cdot12}{2}=60$ (cm²).'], '10*12/2'),
        q('VD', 'Trong các đa giác đều có số cạnh từ $7$ đến $11$, tổng số trục đối xứng của những đa giác có tâm đối xứng là bao nhiêu?', 'number', '18',
          ['Đa giác có tâm: $8$ cạnh và $10$ cạnh.', 'Tổng số trục: $8+10=18$.'], '[7,8,9,10,11].filter(n=>n%2===0).reduce((a,b)=>a+b,0)',
          { mistake: 'Cộng cả đa giác có số cạnh lẻ.' })
      ])
  ] });
})();
