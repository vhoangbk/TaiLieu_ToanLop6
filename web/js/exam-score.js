(function (root) {
  var Chk = (typeof module !== 'undefined' && module.exports && typeof require === 'function') ? require('./checker.js') : root.Checker;

  function keyOf(item, si) { return item.id + ':' + si; }

  // answers: { 'tn1:0': '3', 'tl1:0': '6', ... }  marks: { 'tl5:0': true|false } (câu tự đối chiếu)
  function scoreExam(exam, answers, marks) {
    answers = answers || {}; marks = marks || {};
    var cents = 0, tn = 0, tl = 0, items = [];
    exam.items.forEach(function (it) {
      var got = 0, subs = it.subs.map(function (s, si) {
        var k = keyOf(it, si), status, pts = Math.round(s.points * 100);
        if (s.type === 'self') {
          status = marks[k] === true ? 'correct' : (marks[k] === false ? 'wrong' : 'pending');
        } else {
          status = Chk.check({ type: s.type, answer: s.answer }, answers[k]).status;
        }
        var earned = status === 'correct' ? pts : 0;
        got += earned;
        return { key: k, status: status, earned: earned / 100, points: s.points };
      });
      cents += got;
      if (it.part === 'tn') tn += got; else tl += got;
      items.push({ id: it.id, earned: got / 100, subs: subs });
    });
    return { total: cents / 100, tn: tn / 100, tl: tl / 100, items: items };
  }

  function maxScore(exam) {
    var c = 0;
    exam.items.forEach(function (it) { it.subs.forEach(function (s) { c += Math.round(s.points * 100); }); });
    return c / 100;
  }

  // Điểm tối đa từng phần: { tn, tl } (đề 1–6: 4 và 6; đề 7: 3 và 7)
  function partMax(exam) {
    var r = { tn: 0, tl: 0 };
    exam.items.forEach(function (it) { it.subs.forEach(function (s) { r[it.part] += Math.round(s.points * 100); }); });
    return { tn: r.tn / 100, tl: r.tl / 100 };
  }

  function fmt(n) { return String(Math.round(n * 100) / 100).replace('.', ','); }

  var api = { scoreExam: scoreExam, maxScore: maxScore, partMax: partMax, fmt: fmt, keyOf: keyOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ExamScore = api;
})(typeof window !== 'undefined' ? window : this);
