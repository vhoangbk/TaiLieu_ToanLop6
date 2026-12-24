(function () {
  var app = document.getElementById('app');
  var ES = window.ExamScore, fmt = ES.fmt;
  var cur = null; // {exam, picked:{}, endAt, timer}

  function storage() { try { return window.localStorage; } catch (e) { return null; } }
  var H = window.createHistory(storage());
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function exam(id) { return window.EXAMS.filter(function (e) { return e.id === id; })[0]; }
  function stopTimer() { if (cur && cur.timer) { clearInterval(cur.timer); cur.timer = null; } }
  function render(html) {
    app.innerHTML = html;
    mathIn(app);
    window.scrollTo(0, 0);
  }
  function mathIn(el) {
    if (window.renderMathInElement) {
      try { renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false }); } catch (e) {}
    }
  }

  function list() {
    stopTimer(); cur = null;
    var h = '<a class="crumb" href="#/">← Trang chủ</a><h1>Đề kiểm tra học kì</h1><div class="list">';
    window.EXAMS.forEach(function (e) {
      var r = H.summary(e.id);
      h += '<a class="item" href="#/de/' + e.id + '">📝 ' + e.title + '<small>' + e.minutes + ' phút · ' + fmt(ES.maxScore(e)) + ' điểm · ' +
        (r ? 'điểm cao nhất ' + fmt(r.best) + (r.last !== null ? ' · gần nhất ' + fmt(r.last) : '') + ' · đã thi ' + r.count + ' lần' : 'chưa làm') + '</small></a>';
    });
    render(h + '</div>');
  }

  function intro(id) {
    var e = exam(id); if (!e) return list();
    stopTimer(); cur = null;
    var tn = e.items.filter(function (i) { return i.part === 'tn'; }).length, tl = e.items.length - tn;
    render('<a class="crumb" href="#/de">← Các đề</a><h1>' + e.title + '</h1><div class="card">' +
      '<p><b>Thời gian:</b> ' + e.minutes + ' phút (đồng hồ chạy ngay khi bấm bắt đầu).</p>' +
      '<p><b>Cấu trúc:</b> ' + (tn ? tn + ' câu trắc nghiệm (' + fmt(ES.partMax(e).tn) + ' điểm) và ' : '') + tl + ' bài tự luận (' + fmt(ES.partMax(e).tl) + ' điểm).</p>' +
      '<ul>' + (tn ? '<li>Trắc nghiệm: chọn một đáp án.</li>' : '') + '<li>Tự luận: nhập <b>đáp án cuối</b> của từng ý (số liền nhau, không dấu chấm phân cách). Em nên làm nháp ra giấy.</li>' +
      '<li>Câu chứng minh: sau khi nộp, xem lời giải rồi tự đánh dấu đã hiểu hay chưa.</li></ul></div>' +
      '<div class="row"><button id="start">Bắt đầu làm bài</button>' +
      (H.runs(id).length ? '<a class="item" href="#/de/' + id + '/lich-su">Lịch sử làm bài (' + H.runs(id).length + ')</a>' : '') + '</div>');
    document.getElementById('start').onclick = function () { start(e); };
  }

  function start(e) {
    cur = { exam: e, picked: {}, startAt: Date.now(), endAt: Date.now() + e.minutes * 60000, timer: null };
    var h = '<div class="exambar"><span>⏱ <b id="clock"></b></span><button id="submit">Nộp bài</button></div><h1>' + e.title + '</h1>';
    var part = '';
    e.items.forEach(function (it) {
      if (it.part !== part) { part = it.part; h += '<h2>' + (part === 'tn' ? 'Phần I. Trắc nghiệm (' + fmt(ES.partMax(e).tn) + ' điểm)' : (ES.partMax(e).tn ? 'Phần II. ' : '') + 'Tự luận (' + fmt(ES.partMax(e).tl) + ' điểm)') + '</h2>'; }
      h += '<div class="card"><b>' + it.title + '</b>' + (it.part === 'tn' ? '<span class="badge">' + fmt(it.subs[0].points) + ' đ</span>' : '') +
        (it.prompt ? '<div class="q-prompt">' + it.prompt + '</div>' : '') + (it.figure ? '<div class="fig">' + it.figure + '</div>' : '');
      it.subs.forEach(function (s, si) {
        var k = ES.keyOf(it, si);
        if (s.type === 'self') {
          h += '<p class="mute">Câu chứng minh (' + fmt(s.points) + ' đ): làm ra giấy, nộp bài rồi đối chiếu lời giải.</p>';
        } else if (s.type === 'choice') {
          h += '<div class="choices" data-key="' + k + '">' + s.choices.map(function (c, i) {
            return '<button type="button" data-i="' + (i + 1) + '">' + String.fromCharCode(65 + i) + '. ' + c + '</button>';
          }).join('') + '</div>';
        } else {
          h += '<div class="sub"><div class="q-prompt">' + (s.label && s.q ? '<b>' + s.label + '</b> ' : '') + (s.q || '') + ' <span class="badge">' + fmt(s.points) + ' đ</span></div>' +
            '<input type="text" data-key="' + k + '" autocomplete="off" autocapitalize="off" inputmode="' + (s.type === 'number' ? 'decimal' : 'text') + '" placeholder="' + esc(s.hint || (s.type === 'set' ? '{...; ...}' : s.type === 'list' ? '...; ...; ...' : 'Đáp án')) + '" aria-label="Đáp án ' + esc(it.title + ' ' + s.label) + '"></div>';
        }
      });
      h += '</div>';
    });
    render(h + '<div class="row"><button id="submit2">Nộp bài</button></div>');
    Array.prototype.forEach.call(app.querySelectorAll('.choices'), function (box) {
      var k = box.getAttribute('data-key');
      Array.prototype.forEach.call(box.querySelectorAll('button'), function (b) {
        b.onclick = function () {
          cur.picked[k] = b.getAttribute('data-i');
          Array.prototype.forEach.call(box.querySelectorAll('button'), function (x) { x.classList.toggle('sel', x === b); });
        };
      });
    });
    document.getElementById('submit').onclick = document.getElementById('submit2').onclick = function () { submit(false); };
    tick();
    cur.timer = setInterval(tick, 1000);
  }

  function tick() {
    if (!cur) return;
    var left = Math.max(0, Math.round((cur.endAt - Date.now()) / 1000));
    var c = document.getElementById('clock');
    if (c) { c.textContent = Math.floor(left / 60) + ':' + ('0' + (left % 60)).slice(-2); c.parentNode.parentNode.classList.toggle('low', left <= 300); }
    if (left <= 0) submit(true);
  }

  function collect() {
    var a = {};
    for (var k in cur.picked) a[k] = cur.picked[k];
    Array.prototype.forEach.call(app.querySelectorAll('input[data-key]'), function (i) { a[i.getAttribute('data-key')] = i.value; });
    return a;
  }

  function submit(auto) {
    if (!cur || cur.done) return;
    var answers = collect(), e = cur.exam, blank = 0;
    e.items.forEach(function (it) {
      it.subs.forEach(function (s, si) {
        if (s.type === 'self') return;
        var v = answers[ES.keyOf(it, si)];
        if (v === undefined || String(v).replace(/\s+/g, '') === '') blank++;
      });
    });
    if (!auto && blank && !window.confirm('Còn ' + blank + ' ý chưa trả lời. Em vẫn muốn nộp bài?')) return;
    stopTimer(); cur.done = true;
    cur.answers = answers; cur.marks = {};
    cur.auto = !!auto; cur.sec = Math.min(e.minutes * 60, Math.round((Date.now() - cur.startAt) / 1000));
    result(auto);
  }

  function ansText(s, raw) {
    if (raw === undefined || String(raw).replace(/\s+/g, '') === '') return '<i>(bỏ trống)</i>';
    if (s.type === 'choice') return esc(String.fromCharCode(64 + +raw)) + '. ' + s.choices[+raw - 1];
    return esc(raw);
  }

  function result(auto) {
    var e = cur.exam;
    var h = (cur.readonly ? '<a class="crumb" href="#/de/' + e.id + '/lich-su">← Lịch sử</a>' : '<a class="crumb" href="#/de">← Các đề</a>') +
      '<h1>Kết quả: ' + e.title + '</h1>' + (cur.readonly ? '<p class="mute">' + runInfo(cur.run) + '</p>' : '') + (auto ? '<div class="res warn">Hết giờ, bài đã được nộp tự động.</div>' : '') +
      '<div class="card scorebox" id="scorebox"></div>';
    e.items.forEach(function (it) {
      h += '<div class="card" id="r-' + it.id + '"><b>' + it.title + '</b><span class="badge" data-score="' + it.id + '"></span>' +
        (it.prompt ? '<div class="q-prompt">' + it.prompt + '</div>' : '') + (it.figure ? '<div class="fig">' + it.figure + '</div>' : '');
      it.subs.forEach(function (s, si) {
        var k = ES.keyOf(it, si), raw = cur.answers[k];
        h += '<div class="sub" data-sub="' + k + '">' + (s.q ? '<div class="q-prompt">' + (s.label ? '<b>' + s.label + '</b> ' : '') + s.q + '</div>' : (s.label ? '<b>' + s.label + '</b>' : '')) +
          '<div class="res" data-res="' + k + '"></div>';
        if (s.type === 'self') {
          if (!cur.readonly) h += '<div class="row"><button class="sec" data-mark="' + k + '" data-v="1">Em đã hiểu / làm đúng</button><button class="sec" data-mark="' + k + '" data-v="0">Em chưa hiểu</button></div>';
        } else {
          h += '<p>Bài làm của em: ' + ansText(s, raw) + '</p><p>Đáp án: <b>' + ansText(s, s.answer) + '</b></p>';
        }
        h += '<details><summary>Xem lời giải</summary><ol class="steps">' + s.steps.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></details></div>';
      });
      h += '</div>';
    });
    render(h + '<div class="row"><button id="again">Làm lại đề này</button><a class="item" href="#/de">Chọn đề khác</a></div>');
    document.getElementById('again').onclick = function () { start(e); };
    Array.prototype.forEach.call(app.querySelectorAll('[data-mark]'), function (b) {
      b.onclick = function () { cur.marks[b.getAttribute('data-mark')] = b.getAttribute('data-v') === '1'; paint(); };
    });
    paint();
  }

  function paint() {
    var e = cur.exam, r = ES.scoreExam(e, cur.answers, cur.marks), max = ES.maxScore(e);
    if (!cur.readonly) {
      var rec = { total: r.total, tn: r.tn, tl: r.tl, marks: cur.marks };
      if (cur.runIdx === undefined) cur.runIdx = H.add(e.id, { at: Date.now(), sec: cur.sec, auto: cur.auto, answers: cur.answers, total: r.total, tn: r.tn, tl: r.tl, marks: cur.marks });
      else H.update(e.id, cur.runIdx, rec);
    }
    document.getElementById('scorebox').innerHTML = '<div class="bigscore">' + fmt(r.total) + ' / ' + fmt(max) + '</div>' +
      '<p>' + (ES.partMax(e).tn ? 'Trắc nghiệm: <b>' + fmt(r.tn) + '/' + fmt(ES.partMax(e).tn) + '</b> · ' : '') + 'Tự luận: <b>' + fmt(r.tl) + '/' + fmt(ES.partMax(e).tl) + '</b></p>' +
      '<div class="bar"><i style="width:' + Math.round(100 * r.total / max) + '%"></i></div>';
    var L = { correct: ['ok', '✔ Đúng'], wrong: ['bad', '✘ Chưa đúng'], empty: ['bad', '✘ Bỏ trống'], pending: ['warn', 'Hãy tự đối chiếu lời giải rồi chọn bên dưới'] };
    r.items.forEach(function (it) {
      var b = app.querySelector('[data-score="' + it.id + '"]'); if (b) b.textContent = fmt(it.earned) + ' đ';
      it.subs.forEach(function (s) {
        var el = app.querySelector('[data-res="' + s.key + '"]'), l = L[s.status];
        el.className = 'res ' + l[0];
        el.innerHTML = '<b>' + l[1] + '</b> (' + fmt(s.earned) + '/' + fmt(s.points) + ' đ)';
      });
    });
  }

  function runInfo(r) {
    var d = new Date(r.at), p = function (n) { return ('0' + n).slice(-2); };
    return p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()) +
      ' · làm ' + Math.floor(r.sec / 60) + ' phút ' + p(r.sec % 60) + ' giây' + (r.auto ? ' · hết giờ' : '');
  }

  function history(id) {
    var e = exam(id); if (!e) return list();
    stopTimer(); cur = null;
    var runs = H.runs(id), max = ES.maxScore(e), pm = ES.partMax(e), n = (H.summary(id) || { count: 0 }).count;
    var h = '<a class="crumb" href="#/de/' + id + '">← ' + esc(e.title) + '</a><h1>Lịch sử làm bài</h1>';
    if (!runs.length) h += '<div class="card"><p>Chưa có lần thi nào được lưu.</p></div>';
    else {
      h += '<p class="mute">Hiển thị ' + runs.length + ' lần gần nhất (tổng ' + n + ' lần).</p><div class="list">';
      for (var i = runs.length - 1; i >= 0; i--) {
        var r = runs[i];
        h += '<a class="item" href="#/de/' + id + '/lich-su/' + i + '">' + fmt(r.total) + ' / ' + fmt(max) + ' điểm<small>' + runInfo(r) +
          (pm.tn ? ' · TN ' + fmt(r.tn) + '/' + fmt(pm.tn) : '') + ' · TL ' + fmt(r.tl) + '/' + fmt(pm.tl) + '</small></a>';
      }
      h += '</div><div class="row"><button id="clearhist" class="sec">Xóa lịch sử đề này</button></div>';
    }
    render(h);
    var b = document.getElementById('clearhist');
    if (b) b.onclick = function () {
      if (window.confirm('Xóa toàn bộ lịch sử làm bài của đề này? Không thể khôi phục.')) { H.clear(id); history(id); }
    };
  }

  function review(id, idx) {
    var e = exam(id), r = e && H.runs(id)[idx]; if (!r) return history(id);
    stopTimer();
    cur = { exam: e, answers: r.answers || {}, marks: r.marks || {}, readonly: true, run: r };
    result(false);
  }

  function route(h) {
    var m;
    if ((m = /^\/de\/(\d+)\/lich-su\/(\d+)$/.exec(h))) review(+m[1], +m[2]);
    else if ((m = /^\/de\/(\d+)\/lich-su$/.exec(h))) history(+m[1]);
    else if ((m = /^\/de\/(\d+)$/.exec(h))) intro(+m[1]); else list();
  }
  // Rời trang thi giữa chừng thì dừng đồng hồ
  window.addEventListener('hashchange', function () { if (!/^#\/de\/\d+$/.test(location.hash)) stopTimer(); });
  window.ExamUI = { route: route, summary: function () { var n = window.EXAMS.length; return n + ' đề · thi thử có giờ'; } };
})();
