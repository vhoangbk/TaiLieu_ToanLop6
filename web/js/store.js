(function (root) {
  var KEY = 'toan6.progress.v1';
  function createStore(storage) {
    var mem = null;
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
      reset: function () { mem = {}; save(); }
    };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { createStore: createStore };
  else root.createStore = createStore;
})(typeof window !== 'undefined' ? window : this);
