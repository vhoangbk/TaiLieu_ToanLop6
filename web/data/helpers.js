window.Author = {
  q: function (level, prompt, type, answer, steps, verify, extra) {
    var o = { level: level, prompt: prompt, type: type, answer: String(answer), steps: steps };
    if (verify !== undefined && verify !== null) o.verify = verify;
    if (extra) for (var k in extra) o[k] = extra[k];
    return o;
  },
  topic: function (ch, n, name, level, signs, method, tips, mistakes, qs) {
    qs.forEach(function (q, i) { q.id = 'c' + ch + 'd' + n + 'q' + (i + 1); });
    return { id: 'c' + ch + 'd' + n, name: name, level: level, signs: signs, method: method, tips: tips, mistakes: mistakes, questions: qs };
  }
};
