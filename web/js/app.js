(function () {
  var app = document.getElementById('app');
  var store = createStore((function () { try { return window.localStorage; } catch (e) { return { getItem: function () { return null; }, setItem: function () {} }; } })());
  var LV = { NB: 'Nhận biết', TH: 'Thông hiểu', VD: 'Vận dụng' };
  var ICONS = ['🔢', '🧮', '🌡️', '🍕', '💯', '📐', '🦋', '📏', '📊', '🎲'];
  var sess = null; // {t, ch, idx, picked, answered, run: {qid: đúng?}}
  var autostart = null; // dạng được mở từ thẻ "Học tiếp"

  function el(id) { return document.getElementById(id); }
  function chapter(id) { return window.CHAPTERS.filter(function (c) { return c.id === id; })[0]; }
  function findTopic(tid) {
    for (var i = 0; i < window.CHAPTERS.length; i++) {
      var ts = window.CHAPTERS[i].topics;
      for (var j = 0; j < ts.length; j++) if (ts[j].id === tid) return { ch: window.CHAPTERS[i], t: ts[j] };
    }
    return null;
  }
  function bar(p) { return '<div class="bar"><i style="width:' + p + '%"></i></div>'; }
  function mathIn(node) {
    if (window.renderMathInElement) {
      try { renderMathInElement(node, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false }); } catch (e) {}
    }
  }
  function render(html) { app.innerHTML = html; mathIn(app); window.scrollTo(0, 0); }

  function home() {
    var n = pickNext(window.CHAPTERS, store);
    var h = n
      ? '<a class="hero" id="resume" href="#/t/' + n.t.id + '">Chương ' + n.ch.id + '<strong>' + n.t.name + '</strong><span class="hero__cta">▶ ' + n.label + '</span></a>'
      : '<a class="hero" href="#/de"><strong>Em đã làm hết mọi câu 🎉</strong><span class="hero__cta">Thử sức với đề thi</span></a>';
    if (window.ExamUI) h += '<a class="card card--interactive" href="#/de"><h2 class="card__title">📝 Đề kiểm tra học kì</h2><span class="card__meta">' + ExamUI.summary() + '</span></a>';
    h += '<h1>Chọn chương</h1><div class="grid">';
    window.MANIFEST.forEach(function (m) {
      var c = chapter(m.id), inner = '<span class="tile-icon" aria-hidden="true">' + ICONS[m.id - 1] + '</span><span class="card__meta">Chương ' + m.id + '</span><h2 class="card__title">' + m.title + '</h2>';
      var cls = 'card card--tile card--tile-' + ((m.id - 1) % 4 + 1);
      if (!c) { h += '<div class="' + cls + ' off">' + inner + '<span class="card__meta">Sắp có</span></div>'; return; }
      var tot = 0, ok = 0, done = 0;
      c.topics.forEach(function (t) { var s = store.topicStats(t.id); tot += t.questions.length; ok += s.correct; done += s.done; });
      h += '<a class="' + cls + ' card--interactive" href="#/c/' + m.id + '">' + inner + '<span class="card__meta">' + (done ? Math.round(100 * ok / tot) + '% câu đúng' : 'Chưa học') + '</span></a>';
    });
    render(h + '</div>');
    if (n) el('resume').onclick = function () { autostart = n.t.id; };
  }

  function chapterView(id) {
    var c = chapter(id); if (!c) return home();
    var h = '<a class="crumb" href="#/">← Các chương</a><h1>Chương ' + c.id + '. ' + c.title + '</h1><div class="list">';
    c.topics.forEach(function (t, i) {
      var s = store.topicStats(t.id), n = t.questions.length;
      h += '<a class="card card--interactive" href="#/t/' + t.id + '"><h2 class="card__title">Dạng ' + (i + 1) + '. ' + t.name + (s.correct === n ? '<span class="badge">✓ Đã xong</span>' : '') + '</h2>' +
        '<span class="card__meta">' + t.level + ' · ' + s.done + '/' + n + ' câu đã làm, ' + s.correct + ' đúng</span>' + bar(Math.round(100 * s.correct / n)) + '</a>';
    });
    render(h + '</div>');
  }

  function start(f, fresh) {
    var t = f.t, done = store.doneIds(t.id), i = 0;
    if (!fresh) while (i < t.questions.length && done.indexOf(t.questions[i].id) >= 0) i++;
    store.setLast(t.id);
    sess = { t: t, ch: f.ch, idx: i >= t.questions.length ? 0 : i, run: fresh ? {} : store.results(t.id) };
    question();
  }

  function topicView(tid) {
    var f = findTopic(tid); if (!f) return home();
    var t = f.t, s = store.topicStats(tid);
    render('<a class="crumb" href="#/c/' + f.ch.id + '">← Chương ' + f.ch.id + '</a><h1>' + t.name + '</h1>' +
      '<p class="mute">' + t.questions.length + ' câu · đã làm ' + s.done + ' · đúng ' + s.correct + '</p>' +
      '<div class="row"><button class="btn btn--primary btn--lg" id="go">' + (s.done ? 'Tiếp tục luyện' : 'Bắt đầu luyện') + '</button>' +
      (s.done ? '<button class="btn btn--secondary btn--lg" id="again">Làm lại từ đầu</button>' : '') + '</div>' +
      '<div class="card"><details open><summary>📌 Phương pháp</summary>' +
      '<p><b>Dấu hiệu:</b> ' + t.signs + '</p><p><b>Cách làm:</b> ' + t.method + '</p><p><b>Mẹo:</b> ' + t.tips + '</p></details></div>');
    el('go').onclick = function () { start(f, false); };
    var ag = el('again');
    if (ag) ag.onclick = function () { start(f, true); };
  }

  // Thanh tiến độ: mỗi câu một đoạn
  function segs() {
    return sess.t.questions.map(function (q, i) {
      var c = i === sess.idx && !sess.answered ? ' cur' : (q.id in sess.run ? (sess.run[q.id] ? ' ok' : ' bad') : '');
      return '<li class="seg' + c + '"></li>';
    }).join('');
  }
  function segsLabel() {
    var ids = sess.t.questions.map(function (q) { return q.id; });
    var done = ids.filter(function (k) { return k in sess.run; }), ok = done.filter(function (k) { return sess.run[k]; }).length;
    return 'Đúng ' + ok + ', sai ' + (done.length - ok) + ', chưa làm ' + (ids.length - done.length);
  }
  function choiceButtons() { return app.querySelectorAll('.choices button'); }

  function question() {
    var t = sess.t, q = t.questions[sess.idx];
    if (!q) return summary();
    sess.picked = null; sess.answered = false;
    var h = '<div class="qtop"><button class="btn btn--tertiary btn--sm" id="quit" aria-label="Thoát, về trang dạng">✕</button>' +
      '<span>Câu ' + (sess.idx + 1) + '/' + t.questions.length + '<span class="badge">' + LV[q.level] + '</span></span></div>' +
      '<ol class="segs" id="segs" aria-label="' + segsLabel() + '">' + segs() + '</ol>' +
      '<div class="mute">' + t.name + '</div><div class="card"><div class="q-prompt">' + q.prompt + '</div>';
    if (q.type === 'choice') {
      h += '<div class="choices">' + q.choices.map(function (c, i) {
        return '<button type="button" class="btn btn--choice" data-i="' + (i + 1) + '" aria-pressed="false"><span class="btn__key">' + String.fromCharCode(65 + i) + '</span><span>' + c + '</span></button>';
      }).join('') + '</div>';
    } else {
      var hint = { fraction: 'Ví dụ: 3/4', set: 'Ví dụ: {1; 2; 3}', number: 'Nhập số', text: 'Nhập đáp án' }[q.type];
      h += '<div class="field"><label class="field__label" for="ans">Đáp án</label><input class="input" type="text" id="ans" autocomplete="off" autocapitalize="off" inputmode="' + (q.type === 'number' ? 'decimal' : 'text') + '" placeholder="' + hint + '"></div>';
    }
    h += '</div><div id="out" aria-live="polite"></div><div class="actionbar" id="act"><button class="btn btn--primary btn--lg btn--block" id="chk">Kiểm tra</button></div>';
    render(h);
    el('quit').onclick = function () { topicView(t.id); };
    if (q.type !== 'choice') {
      var inp = el('ans');
      inp.focus();
      // preventDefault: Enter không được kích hoạt luôn nút "Câu tiếp" vừa nhận focus
      inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); submit(); } };
    }
    Array.prototype.forEach.call(choiceButtons(), function (b) {
      b.onclick = function () {
        if (sess.answered) return;
        sess.picked = b.getAttribute('data-i');
        Array.prototype.forEach.call(choiceButtons(), function (x) {
          x.classList.toggle('is-selected', x === b); x.setAttribute('aria-pressed', String(x === b));
        });
      };
    });
    el('chk').onclick = submit;
  }

  function submit() {
    if (sess.answered) return;
    var q = sess.t.questions[sess.idx], out = el('out'), inp = q.type === 'choice' ? null : el('ans');
    var r = Checker.check(q, inp ? inp.value : sess.picked);
    if (r.status === 'empty') {
      if (inp) inp.setAttribute('aria-invalid', 'true');
      out.innerHTML = '<p class="field__error" role="alert">' + (inp ? 'Hãy nhập đáp án trước khi kiểm tra.' : 'Hãy chọn một đáp án trước khi kiểm tra.') + '</p>';
      return;
    }
    sess.answered = true;
    var ok = r.status === 'correct';
    store.record(sess.t.id, q.id, ok);
    sess.run[q.id] = ok;
    el('segs').innerHTML = segs();
    el('segs').setAttribute('aria-label', segsLabel());
    var ansText = q.type === 'choice' ? q.choices[+q.answer - 1] : q.answer;
    out.innerHTML = '<div class="res ' + (ok ? 'ok' : 'bad') + '"><b>' + (ok ? '✔ Đúng rồi!' : '✘ Chưa đúng.') + '</b>' + (ok ? '' : ' Đáp án: ' + ansText) + '</div>' +
      '<div class="card"><b>Lời giải</b><ol class="steps">' + q.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' +
      (ok ? '' : '<p><b>Lỗi thường gặp:</b> ' + (q.mistake || sess.t.mistakes) + '</p>') + '</div>';
    mathIn(out);
    Array.prototype.forEach.call(choiceButtons(), function (b) {
      var i = b.getAttribute('data-i'), right = +i === +q.answer;
      if (right || i === sess.picked) {
        b.classList.add(right ? 'is-correct' : 'is-wrong');
        b.querySelector('.btn__key').textContent = right ? '✓' : '✗';
      }
      b.disabled = true;
    });
    if (inp) {
      inp.readOnly = true;
      inp.setAttribute('aria-invalid', String(!ok));
      if (ok) inp.classList.add('is-correct');
    }
    el('act').innerHTML = '<button class="btn btn--primary btn--lg btn--block" id="next">' + (sess.idx + 1 >= sess.t.questions.length ? 'Xem tổng kết' : 'Câu tiếp →') + '</button>';
    el('next').onclick = function () { sess.idx++; question(); };
    el('next').focus();
    // Đề dài: cuộn để thấy kết quả đúng/sai
    var box = out.getBoundingClientRect && out.getBoundingClientRect();
    if (box && box.top > window.innerHeight - 160) window.scrollBy(0, box.top - window.innerHeight / 2);
  }

  function summary() {
    var t = sess.t, s = store.topicStats(t.id), next = sess.ch.topics[sess.ch.topics.indexOf(t) + 1];
    render('<div class="card center"><div class="mute">' + t.name + '</div><h1>Hoàn thành dạng này 🎉</h1>' +
      '<div class="bigscore">' + s.correct + '/' + t.questions.length + '</div><div>câu đúng</div>' + bar(Math.round(100 * s.correct / t.questions.length)) + '</div>' +
      '<div class="row">' + (next ? '<a class="btn btn--primary btn--lg" href="#/t/' + next.id + '">Dạng tiếp theo →</a>' : '') +
      '<button class="btn btn--secondary btn--lg" id="redo">Làm lại dạng này</button>' +
      '<a class="btn btn--tertiary btn--lg" href="#/c/' + sess.ch.id + '">Chọn dạng khác</a></div>');
    el('redo').onclick = function () { start({ t: t, ch: sess.ch }, true); };
  }

  function route() {
    var h = location.hash.replace(/^#/, '') || '/', m, auto = autostart;
    autostart = null;
    if (/^\/de(\/|$)/.test(h) && window.ExamUI) ExamUI.route(h);
    else if ((m = /^\/c\/(\d+)$/.exec(h))) chapterView(+m[1]);
    else if ((m = /^\/t\/(\w+)$/.exec(h))) {
      var f = auto === m[1] && findTopic(m[1]);
      if (f) start(f, false); else topicView(m[1]);
    }
    else home();
  }
  window.addEventListener('hashchange', route);
  route();
})();
