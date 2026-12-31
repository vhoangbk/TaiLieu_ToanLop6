(function (root) {
  var KEY = 'toan6.progress.v1';
  var LAST = 'toan6.last.v1';
  function createStore(storage) {
    var mem = null, last;
    function load() {
      if (mem) return mem;
      try {
        var raw = storage.getItem(KEY);
        var o = raw ? JSON.parse(raw) : {};
        mem = (o && typeof o === 'object' && !Array.isArray(o)) ? o : {};
      } catch (e) { mem = {}; }
      return mem;
    }
    function save() { try { storage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} }
    return {
      record: function (t, q, ok) { var d = load(); (d[t] = d[t] || {})[q] = !!ok; save(); },
      topicStats: function (t) {
        var o = load()[t] || {}, ids = Object.keys(o);
        return { done: ids.length, correct: ids.filter(function (k) { return o[k]; }).length };
      },
      doneIds: function (t) { return Object.keys(load()[t] || {}); },
      reset: function () { mem = {}; save(); },
      results: function (t) { var o = load()[t] || {}, r = {}; for (var k in o) r[k] = o[k]; return r; },
      setLast: function (t) { last = t; try { storage.setItem(LAST, t); } catch (e) {} },
      getLast: function () {
        if (last === undefined) { try { last = storage.getItem(LAST) || null; } catch (e) { last = null; } }
        return last;
      }
    };
  }
  // Dạng nên học tiếp: tìm từ dạng gần nhất, vòng lại, dạng đầu tiên còn câu chưa làm
  function pickNext(chapters, store) {
    var all = [], last = store.getLast(), from = 0, started = false;
    chapters.forEach(function (ch) {
      ch.topics.forEach(function (t) {
        if (t.id === last) from = all.length;
        if (store.doneIds(t.id).length) started = true;
        all.push({ ch: ch, t: t });
      });
    });
    for (var i = 0; i < all.length; i++) {
      var x = all[(from + i) % all.length], done = store.results(x.t.id);
      if (x.t.questions.some(function (q) { return !(q.id in done); })) return { ch: x.ch, t: x.t, label: started ? 'Học tiếp' : 'Bắt đầu học' };
    }
    return null;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { createStore: createStore, pickNext: pickNext };
  else { root.createStore = createStore; root.pickNext = pickNext; }
})(typeof window !== 'undefined' ? window : this);
