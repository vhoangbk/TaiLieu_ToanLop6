(function (root) {
  var KEY = 'toan6.examhist.v2', OLD = 'toan6.exams.v1', MAX = 30;
  // Lịch sử các lần thi: { "<mãĐề>": { total, base, runs: [...] } }
  //  total = tổng số lần đã thi; base = điểm cao nhất của dữ liệu cũ (v1) và các lần đã bị xóa khỏi runs.
  function createHistory(storage) {
    var mem = null;
    function readJSON(k) {
      try { var o = JSON.parse(storage.getItem(k)); return o && typeof o === 'object' && !Array.isArray(o) ? o : null; } catch (e) { return null; }
    }
    function save() { try { storage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} }
    function load() {
      if (mem) return mem;
      mem = readJSON(KEY);
      if (!mem) {
        mem = {};
        var old = readJSON(OLD) || {};
        Object.keys(old).forEach(function (id) {
          var r = old[id];
          if (r && typeof r === 'object') mem[id] = { total: +r.count || 0, base: +r.best || 0, runs: [] };
        });
        if (Object.keys(mem).length) save();
      }
      return mem;
    }
    function rec(id) { var d = load(); return d[id] || (d[id] = { total: 0, base: 0, runs: [] }); }
    return {
      add: function (id, run) {
        var r = rec(id); r.runs.push(run); r.total++;
        while (r.runs.length > MAX) r.base = Math.max(r.base, r.runs.shift().total);
        save(); return r.runs.length - 1;
      },
      update: function (id, idx, patch) {
        var x = rec(id).runs[idx]; if (!x) return;
        for (var k in patch) x[k] = patch[k];
        save();
      },
      runs: function (id) { var d = load()[id]; return d ? d.runs.slice() : []; },
      summary: function (id) {
        var d = load()[id]; if (!d || !d.total) return null;
        var best = d.runs.reduce(function (m, x) { return Math.max(m, x.total); }, d.base);
        return { count: d.total, best: best, last: d.runs.length ? d.runs[d.runs.length - 1].total : null };
      },
      clear: function (id) { var d = load(); delete d[id]; save(); }
    };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { createHistory: createHistory, MAX: MAX };
  else root.createHistory = createHistory;
})(typeof window !== 'undefined' ? window : this);
