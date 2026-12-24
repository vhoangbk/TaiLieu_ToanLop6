const test = require('node:test'); const assert = require('node:assert');
const fs = require('fs'), path = require('path');
const { scoreExam, maxScore, fmt } = require('../web/js/exam-score.js');
const { validateExams } = require('../tools/validate.js');
const win = { };
new Function('window', fs.readFileSync(path.join(__dirname, '../web/data/dethi.js'), 'utf8'))(win);
const [d1, d2] = win.EXAMS;
const KEY1 = [3, 3, 1, 2, 2, 4, 1, 3, 4, 2], KEY2 = [2, 2, 3, 4, 2, 1, 3, 2, 2, 2];
function perfect(ex, key) {
  const a = {}, m = {};
  key.forEach((v, i) => { a['tn' + (i + 1) + ':0'] = String(v); });
  ex.items.filter(i => i.part === 'tl').forEach(it => it.subs.forEach((s, si) => {
    if (s.type === 'self') m[it.id + ':' + si] = true; else a[it.id + ':' + si] = s.answer;
  }));
  return { a, m };
}
test('dữ liệu đề hợp lệ, tổng 10 điểm', () => {
  assert.deepEqual(validateExams(win.EXAMS), []);
  assert.equal(maxScore(d1), 10); assert.equal(maxScore(d2), 10);
});
test('đáp án TN khớp đáp án trong đề gốc', () => {
  assert.deepEqual(d1.items.slice(0, 10).map(i => +i.subs[0].answer), KEY1);
  assert.deepEqual(d2.items.slice(0, 10).map(i => +i.subs[0].answer), KEY2);
});
test('làm đúng hết = 10 điểm', () => {
  for (const [ex, key] of [[d1, KEY1], [d2, KEY2]]) { const { a, m } = perfect(ex, key); assert.equal(scoreExam(ex, a, m).total, 10); }
});
test('bỏ trống = 0 điểm; câu tự đối chiếu chưa chọn = 0', () => {
  assert.equal(scoreExam(d1, {}, {}).total, 0);
  const { a } = perfect(d1, KEY1); assert.equal(scoreExam(d1, a, {}).total, 9.5);
});
test('chỉ đúng trắc nghiệm = 4 điểm', () => {
  const a = {}; KEY2.forEach((v, i) => { a['tn' + (i + 1) + ':0'] = String(v); });
  const r = scoreExam(d2, a, {}); assert.equal(r.total, 4); assert.equal(r.tn, 4); assert.equal(r.tl, 0);
});
test('một ý sai trừ đúng điểm của ý đó', () => {
  const { a, m } = perfect(d1, KEY1); a['tl1:0'] = '7';
  assert.equal(scoreExam(d1, a, m).total, 9.5);
});
test('định dạng điểm', () => { assert.equal(fmt(7.5), '7,5'); assert.equal(fmt(10), '10'); });
test('điểm từng phần tính từ dữ liệu đề (đề 1: 4+6, đề 7: 3+7)', () => {
  const { partMax } = require('../web/js/exam-score.js');
  assert.deepEqual(partMax(d1), { tn: 4, tl: 6 });
  const d7 = win.EXAMS.find(e => e.id === 7);
  assert.deepEqual(partMax(d7), { tn: 3, tl: 7 });
  assert.equal(maxScore(d7), 10);
  const KEY7 = [2, 4, 1, 3, 4, 1, 4, 4, 1, 3, 2, 4], a = {}, m = {};
  KEY7.forEach((v, i) => { a['tn' + (i + 1) + ':0'] = String(v); });
  d7.items.filter(i => i.part === 'tl').forEach(it => it.subs.forEach((s, si) => { if (s.type === 'self') m[it.id + ':' + si] = true; else a[it.id + ':' + si] = s.answer; }));
  assert.equal(scoreExam(d7, a, m).total, 10);
});
test('đề 8: 2 + 8 điểm, đáp án TN khớp (Câu 8 theo lời giải: D)', () => {
  const { partMax } = require('../web/js/exam-score.js');
  const d8 = win.EXAMS.find(e => e.id === 8);
  assert.deepEqual(partMax(d8), { tn: 2, tl: 8 });
  assert.deepEqual(d8.items.slice(0, 8).map(i => +i.subs[0].answer), [3, 4, 2, 2, 1, 3, 1, 4]);
  const a = {}, m = {};
  d8.items.forEach(it => it.subs.forEach((s, si) => { if (s.type === 'self') m[it.id + ':' + si] = true; else a[it.id + ':' + si] = s.answer; }));
  assert.equal(scoreExam(d8, a, m).total, 10);
});
test('đề 9 (Quang Trung): 5 + 5 điểm, đáp án TN khớp bảng đáp án A,B,A,B,B,D,C,B,C,B', () => {
  const { partMax } = require('../web/js/exam-score.js');
  const d9 = win.EXAMS.find(e => e.id === 9);
  assert.deepEqual(partMax(d9), { tn: 5, tl: 5 });
  assert.deepEqual(d9.items.slice(0, 10).map(i => +i.subs[0].answer), [1, 2, 1, 2, 2, 4, 3, 2, 3, 2]);
  const a = {}, m = {};
  d9.items.forEach(it => it.subs.forEach((s, si) => { if (s.type === 'self') m[it.id + ':' + si] = true; else a[it.id + ':' + si] = s.answer; }));
  assert.equal(scoreExam(d9, a, m).total, 10);
});
test('đề 10 (Hoàng Hoa Thám): toàn tự luận, điểm và đáp án theo đáp án gốc', () => {
  const { partMax } = require('../web/js/exam-score.js');
  const d10 = win.EXAMS.find(e => e.id === 10);
  assert.deepEqual(partMax(d10), { tn: 0, tl: 10 });
  assert.deepEqual(d10.items.map(it => it.subs.map(s => [s.answer, s.points])), [
    [['2300', 1], ['50', 1], ['101', 1]],
    [['19', 0.75], ['20', 0.75]],
    [['20', 1]],
    [['120', 1.5]],
    [['399', 1], ['92', 0.5]],
    [['60;35;50;45;40;80', 0.75], ['Thứ Bảy', 0.25], ['Thứ Ba', 0.25], ['310', 0.25]]
  ]);
  const a = {};
  d10.items.forEach(it => it.subs.forEach((s, si) => { a[it.id + ':' + si] = s.answer; }));
  assert.equal(scoreExam(d10, a, {}).total, 10);
});
