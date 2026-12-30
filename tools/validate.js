const fs = require('fs'), path = require('path');
const { check } = require('../web/js/checker.js');
const REQ_T = ['id', 'name', 'level', 'signs', 'method', 'tips', 'mistakes', 'questions'];
const REQ_Q = ['id', 'level', 'prompt', 'type', 'answer', 'steps'];
const TYPES = ['number', 'fraction', 'set', 'text', 'choice'];
const EXPECTED = [10, 12, 10, 11, 10, 10, 9, 10, 9, 10];
function validateChapter(ch, expected) {
  const e = [], ids = new Set();
  if (!ch || !Array.isArray(ch.topics)) return ['chương thiếu topics'];
  if (ch.topics.length !== expected) e.push(`chương ${ch.id}: số dạng ${ch.topics.length} ≠ ${expected}`);
  for (const t of ch.topics) {
    for (const f of REQ_T) if (t[f] === undefined || t[f] === '') e.push(`${t.id}: thiếu ${f}`);
    const qs = t.questions || [];
    if (qs.length < 8) e.push(`${t.id}: chỉ có ${qs.length} câu (< 8)`);
    for (const q of qs) {
      const w = (m) => e.push(`${q.id}: ${m}`);
      for (const f of REQ_Q) if (q[f] === undefined || q[f] === '') w(`thiếu ${f}`);
      if (ids.has(q.id)) w('id trùng'); ids.add(q.id);
      if (!TYPES.includes(q.type)) w('type không hợp lệ');
      if (!Array.isArray(q.steps) || q.steps.length === 0) w('steps rỗng');
      if (!['NB', 'TH', 'VD'].includes(q.level)) w('level không hợp lệ');
      if (typeof q.prompt === 'string' && (q.prompt.match(/\$/g) || []).length % 2) w('số dấu $ lẻ');
      if (q.type === 'choice') {
        if (!Array.isArray(q.choices) || q.choices.length < 2) w('thiếu choices');
        else if (!/^\d+$/.test(q.answer) || +q.answer < 1 || +q.answer > q.choices.length) w('answer không phải chỉ số hợp lệ (1..n)');
      }
      if (q.verify !== undefined) {
        try {
          const v = String(new Function('return (' + q.verify + ')')());
          if (check(q, v).status !== 'correct') w(`verify cho ${v} ≠ answer ${q.answer}`);
        } catch (x) { w('verify lỗi: ' + x.message); }
      } else if (['number', 'fraction'].includes(q.type)) w('(cảnh báo) thiếu verify');
    }
  }
  return e;
}
function validateExams(exams) {
  const e = [], ids = new Set(), T = ['number', 'fraction', 'set', 'list', 'text', 'choice', 'self'];
  const odd = (x) => typeof x === 'string' && (x.match(/\$/g) || []).length % 2;
  for (const ex of exams) {
    let tn = 0, tot = 0;
    for (const it of ex.items) {
      const w = (m) => e.push(`đề ${ex.id} ${it.id}: ${m}`);
      if (ids.has(ex.id + it.id)) w('id trùng'); ids.add(ex.id + it.id);
      if (odd(it.prompt)) w('số dấu $ lẻ ở prompt');
      if (!it.subs || !it.subs.length) w('không có ý nào');
      (it.subs || []).forEach((s, i) => {
        const x = (m) => w(`ý ${i}: ${m}`);
        tot += Math.round(s.points * 100); if (it.part === 'tn') tn += Math.round(s.points * 100);
        if (!T.includes(s.type)) x('type không hợp lệ');
        if (!Array.isArray(s.steps) || !s.steps.length) x('steps rỗng');
        for (const t of [s.q, ...(s.steps || []), ...(s.choices || [])]) if (odd(t)) x('số dấu $ lẻ');
        if (s.type === 'choice') {
          if (!Array.isArray(s.choices) || s.choices.length !== 4) x('cần đúng 4 lựa chọn');
          else if (!/^[1-4]$/.test(s.answer)) x('answer không hợp lệ');
        }
        if (s.verify === undefined) { if (s.type !== 'choice') x('thiếu verify'); return; }
        try {
          const v = new Function('return (' + s.verify + ')')();
          if (s.type === 'self') { if (v !== true) x('verify câu tự đối chiếu sai'); }
          else if (check({ type: s.type, answer: s.answer }, String(v)).status !== 'correct') x(`verify cho ${v} ≠ answer ${s.answer}`);
        } catch (err) { x('verify lỗi: ' + err.message); }
      });
    }
    if (tot !== 1000) e.push(`đề ${ex.id}: tổng điểm ${tot / 100} ≠ 10`);
    if (tn !== 0 && (tn < 100 || tn > 500)) e.push(`đề ${ex.id}: điểm trắc nghiệm ${tn / 100} ngoài khoảng 1–5`);
  }
  return e;
}
if (require.main === module) {
  const dir = path.join(__dirname, '../web/data'); let bad = 0, n = 0, tp = 0;
  global.window = { CHAPTERS: [] };
  new Function('window', fs.readFileSync(path.join(dir, 'helpers.js'), 'utf8'))(global.window);
  global.Author = global.window.Author;
  for (const f of fs.readdirSync(dir).filter(f => /^chuong\d+\.js$/.test(f)).sort()) {
    new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(global.window);
  }
  for (const ch of global.window.CHAPTERS) {
    const errs = validateChapter(ch, EXPECTED[ch.id - 1]); errs.forEach(x => console.log('LỖI', x));
    bad += errs.length; tp += ch.topics.length; n += ch.topics.reduce((a, t) => a + t.questions.length, 0);
  }
  new Function('window', fs.readFileSync(path.join(dir, 'dethi.js'), 'utf8'))(global.window);
  const ee = validateExams(global.window.EXAMS); ee.forEach(x => console.log('LỖI', x)); bad += ee.length;
  console.log(`${global.window.EXAMS.length} đề thi`);
  console.log(`${global.window.CHAPTERS.length} chương, ${tp} dạng, ${n} câu, ${bad} lỗi`);
  process.exit(bad ? 1 : 0);
}
module.exports = { validateChapter, validateExams, EXPECTED };
