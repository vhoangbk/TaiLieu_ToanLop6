(function (root) {
  function clean(s) { return String(s).replace(/\s+/g, ''); }
  function parseFrac(s) {
    var m = /^(-?\d+)(?:\/(-?\d+))?$/.exec(s);
    if (!m) return null;
    var d = m[2] === undefined ? 1 : parseInt(m[2], 10);
    if (d === 0) return null;
    return [parseInt(m[1], 10), d];
  }
  function toSet(s) {
    return clean(s).replace(/[{}]/g, '').split(/[;,]/).filter(function (x) { return x !== ''; })
      .map(function (x) { return x.replace(/^\+/, ''); }).sort().join(';');
  }
  // Dãy có thứ tự: '60; 35, 50' → '60;35;50'
  function toList(s) { return clean(s).split(/[;,]/).filter(function (x) { return x !== ''; }).join(';'); }
  function toText(s) { return clean(s).normalize('NFC').toLowerCase(); }
  function check(q, input) {
    if (input === null || input === undefined || clean(input) === '') return { status: 'empty' };
    var a = clean(input), ok = false;
    switch (q.type) {
      case 'number': {
        var x = parseFloat(a.replace(',', '.')), y = parseFloat(String(q.answer).replace(',', '.'));
        ok = /^[-+]?\d*[.,]?\d+$/.test(a) && Math.abs(x - y) < 1e-9; break;
      }
      case 'fraction': {
        if (q.exactForm) { ok = a === clean(q.answer); break; }
        var p = parseFrac(a), r = parseFrac(clean(q.answer));
        ok = !!(p && r && p[0] * r[1] === r[0] * p[1]); break;
      }
      case 'set': ok = toSet(a) === toSet(q.answer); break;
      case 'list': ok = toList(a) === toList(q.answer); break;
      case 'choice': ok = a === clean(q.answer); break;
      default: ok = toText(a) === toText(q.answer);
    }
    return { status: ok ? 'correct' : 'wrong' };
  }
  var api = { check: check };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Checker = api;
})(typeof window !== 'undefined' ? window : this);
