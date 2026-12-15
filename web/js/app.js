(function () {
  var app = document.getElementById('app');
  var store = createStore((function () { try { return window.localStorage; } catch (e) { return { getItem: function () { return null; }, setItem: function () {} }; } })());
  var LV = { NB: 'Nhận biết', TH: 'Thông hiểu', VD: 'Vận dụng' };
  var sess = null; // {topic, idx, picked, answered}

  function chapter(id) { return window.CHAPTERS.filter(function (c) { return c.id === id; })[0]; }
  function findTopic(tid) {
    for (var i = 0; i < window.CHAPTERS.length; i++) {
      var ts = window.CHAPTERS[i].topics;
      for (var j = 0; j < ts.length; j++) if (ts[j].id === tid) return { ch: window.CHAPTERS[i], t: ts[j] };
    }
    return null;
  }
  function pct(t) { var s = store.topicStats(t.id); return Math.round(100 * s.correct / t.questions.length); }
  function bar(p) { return '<div class="bar"><i style="width:' + p + '%"></i></div>'; }
  function render(html) {
    app.innerHTML = html;
    if (window.renderMathInElement) {
      try { renderMathInElement(app, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false }); } catch (e) {}
    }
    window.scrollTo(0, 0);
  }

  function home() {
    var h = '<h1>Chọn chương</h1><div class="list">';
    if (window.ExamUI) h += '<a class="item" href="#/de">📝 Đề kiểm tra học kì<small>' + ExamUI.summary() + '</small></a>';
    window.MANIFEST.forEach(function (m) {
      var c = chapter(m.id);
      if (!c) { h += '<span class="item off">Chương ' + m.id + '. ' + m.title + '<small>Sắp có</small></span>'; return; }
      var tot = c.topics.reduce(function (a, t) { return a + t.questions.length; }, 0);
      var ok = c.topics.reduce(function (a, t) { return a + store.topicStats(t.id).correct; }, 0);
      h += '<a class="item" href="#/c/' + m.id + '">Chương ' + m.id + '. ' + m.title + '<small>' + c.topics.length + ' dạng · ' + ok + '/' + tot + ' câu đúng</small>' + bar(Math.round(100 * ok / tot)) + '</a>';
    });
    render(h + '</div>');
  }

  function chapterView(id) {
    var c = chapter(id); if (!c) return home();
    var h = '<a class="crumb" href="#/">← Các chương</a><h1>Chương ' + c.id + '. ' + c.title + '</h1><div class="list">';
    c.topics.forEach(function (t, i) {
      var s = store.topicStats(t.id);
      h += '<a class="item" href="#/t/' + t.id + '">Dạng ' + (i + 1) + '. ' + t.name + '<small>' + t.level + ' · ' + s.done + '/' + t.questions.length + ' câu đã làm, ' + s.correct + ' đúng</small>' + bar(pct(t)) + '</a>';
    });
    render(h + '</div>');
  }

  function topicView(tid) {
    var f = findTopic(tid); if (!f) return home();
    var t = f.t, s = store.topicStats(tid);
    var h = '<a class="crumb" href="#/c/' + f.ch.id + '">← Chương ' + f.ch.id + '</a><h1>' + t.name + '</h1>' +
      '<div class="card"><details open><summary>📌 Phương pháp</summary>' +
      '<p><b>Dấu hiệu:</b> ' + t.signs + '</p><p><b>Cách làm:</b> ' + t.method + '</p><p><b>Mẹo:</b> ' + t.tips + '</p></details></div>' +
      '<p>' + t.questions.length + ' câu · đã làm ' + s.done + ' · đúng ' + s.correct + '</p>' +
      '<div class="row"><button id="go">' + (s.done ? 'Tiếp tục luyện' : 'Bắt đầu luyện') + '</button>' +
      (s.done ? '<button class="sec" id="again">Làm lại từ đầu</button>' : '') + '</div>';
    render(h);
    document.getElementById('go').onclick = function () {
      var done = store.doneIds(tid), i = 0;
      while (i < t.questions.length && done.indexOf(t.questions[i].id) >= 0) i++;
      sess = { t: t, ch: f.ch, idx: i >= t.questions.length ? 0 : i }; question();
    };
    var ag = document.getElementById('again');
    if (ag) ag.onclick = function () { sess = { t: t, ch: f.ch, idx: 0, fresh: true }; question(); };
  }

  function question() {
    var t = sess.t, q = t.questions[sess.idx];
    if (!q) return summary();
    sess.picked = null; sess.answered = false;
    var h = '<a class="crumb" href="#/t/' + t.id + '">← ' + t.name + '</a>' +
      '<p>Câu ' + (sess.idx + 1) + '/' + t.questions.length + '<span class="badge">' + LV[q.level] + '</span></p>' +
      '<div class="card"><div class="q-prompt">' + q.prompt + '</div>';
    if (q.type === 'choice') {
      h += '<div class="choices">' + q.choices.map(function (c, i) { return '<button data-i="' + (i + 1) + '">' + String.fromCharCode(65 + i) + '. ' + c + '</button>'; }).join('') + '</div>';
    } else {
      var hint = { fraction: 'Ví dụ: 3/4', set: 'Ví dụ: {1; 2; 3}', number: 'Nhập số', text: 'Nhập đáp án' }[q.type];
      h += '<input type="text" id="ans" autocomplete="off" autocapitalize="off" inputmode="' + (q.type === 'number' ? 'decimal' : 'text') + '" placeholder="' + hint + '" aria-label="Đáp án">';
    }
    h += '<div class="row"><button id="chk">Kiểm tra</button></div><div id="out"></div></div>';
    render(h);
    var inp = document.getElementById('ans');
    if (inp) { inp.focus(); inp.onkeydown = function (e) { if (e.key === 'Enter') submit(); }; }
    Array.prototype.forEach.call(app.querySelectorAll('.choices button'), function (b) {
      b.onclick = function () {
        if (sess.answered) return;
        sess.picked = b.getAttribute('data-i');
        Array.prototype.forEach.call(app.querySelectorAll('.choices button'), function (x) { x.classList.toggle('sel', x === b); });
      };
    });
    document.getElementById('chk').onclick = submit;
  }

  function submit() {
    if (sess.answered) return;
    var q = sess.t.questions[sess.idx], out = document.getElementById('out');
    var val = q.type === 'choice' ? sess.picked : document.getElementById('ans').value;
    var r = Checker.check(q, val);
    if (r.status === 'empty') { out.innerHTML = '<div class="res warn">Hãy nhập đáp án trước khi kiểm tra.</div>'; return; }
    sess.answered = true;
    var ok = r.status === 'correct';
    store.record(sess.t.id, q.id, ok);
    var ansText = q.type === 'choice' ? q.choices[+q.answer - 1] : q.answer;
    var h = '<div class="res ' + (ok ? 'ok' : 'bad') + '"><b>' + (ok ? '✔ Đúng rồi!' : '✘ Chưa đúng.') + '</b>' + (ok ? '' : ' Đáp án: ' + ansText) + '</div>' +
      '<div class="card"><b>Lời giải</b><ol class="steps">' + q.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' +
      (ok ? '' : '<p><b>Lỗi thường gặp:</b> ' + (q.mistake || sess.t.mistakes) + '</p>') + '</div>' +
      '<div class="row"><button id="next">' + (sess.idx + 1 >= sess.t.questions.length ? 'Xem tổng kết' : 'Câu tiếp') + '</button></div>';
    out.innerHTML = h;
    if (window.renderMathInElement) { try { renderMathInElement(out, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false }); } catch (e) {} }
    Array.prototype.forEach.call(app.querySelectorAll('.choices button'), function (b) { b.disabled = true; });
    var inp = document.getElementById('ans'); if (inp) inp.readOnly = true;
    document.getElementById('chk').disabled = true;
    document.getElementById('next').onclick = function () { sess.idx++; question(); };
    document.getElementById('next').focus();
  }

  function summary() {
    var t = sess.t, s = store.topicStats(t.id);
    render('<a class="crumb" href="#/c/' + sess.ch.id + '">← Chương ' + sess.ch.id + '</a><h1>Hoàn thành dạng này 🎉</h1>' +
      '<div class="card"><p>' + t.name + '</p><p>Đúng <b>' + s.correct + '/' + t.questions.length + '</b> câu.</p>' + bar(pct(t)) + '</div>' +
      '<div class="row"><button id="redo">Làm lại dạng này</button><a class="item" href="#/c/' + sess.ch.id + '">Chọn dạng khác</a></div>');
    document.getElementById('redo').onclick = function () { sess.idx = 0; question(); };
  }

  function route() {
    var h = location.hash.replace(/^#/, '') || '/', m;
    if (/^\/de(\/|$)/.test(h) && window.ExamUI) ExamUI.route(h);
    else if ((m = /^\/c\/(\d+)$/.exec(h))) chapterView(+m[1]);
    else if ((m = /^\/t\/(\w+)$/.exec(h))) topicView(m[1]);
    else home();
  }
  window.addEventListener('hashchange', route);
  route();
})();
