const test = require('node:test'); const assert = require('node:assert');
const { createHistory, MAX } = require('../web/js/exam-history.js');
function fake(init) { const m = Object.assign({}, init); return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = v; }, m }; }
const run = (total) => ({ at: 1, sec: 60, total, tn: total, tl: 0, answers: {}, marks: {} });

test('chưa thi thì summary = null', () => assert.equal(createHistory(fake()).summary(1), null));
test('lưu từng lần, đọc lại sau khi tải lại trang', () => {
  const st = fake(), h = createHistory(st);
  h.add(1, run(5)); h.add(1, run(8)); h.add(1, run(6));
  assert.deepEqual(h.summary(1), { count: 3, best: 8, last: 6 });
  const h2 = createHistory(st);
  assert.equal(h2.runs(1).length, 3);
  assert.deepEqual(h2.summary(1), { count: 3, best: 8, last: 6 });
});
test('update sửa đúng lần thi, điểm cao nhất tính lại', () => {
  const h = createHistory(fake()); const i = h.add(2, run(5)); h.add(2, run(7));
  h.update(2, i, { total: 9 });
  assert.equal(h.summary(2).best, 9);
  h.update(2, 99, { total: 1 }); // chỉ số sai: bỏ qua
  assert.equal(h.summary(2).count, 2);
});
test('chuyển dữ liệu v1 sang v2', () => {
  const st = fake({ 'toan6.exams.v1': JSON.stringify({ 3: { best: 7.5, last: 6, count: 4 } }) });
  const h = createHistory(st);
  assert.deepEqual(h.summary(3), { count: 4, best: 7.5, last: null });
  h.add(3, run(6));
  assert.deepEqual(h.summary(3), { count: 5, best: 7.5, last: 6 });
  assert.ok(st.m['toan6.exams.v1']); // không xóa khóa cũ
});
test(`chỉ giữ ${MAX} lần gần nhất, điểm cao nhất không mất`, () => {
  const h = createHistory(fake()); h.add(4, run(10));
  for (let i = 0; i < MAX + 5; i++) h.add(4, run(3));
  assert.equal(h.runs(4).length, MAX);
  assert.deepEqual(h.summary(4), { count: MAX + 6, best: 10, last: 3 });
});
test('clear xóa lịch sử một đề, kể cả dữ liệu cũ', () => {
  const st = fake({ 'toan6.exams.v1': JSON.stringify({ 1: { best: 9, last: 9, count: 1 } }) });
  const h = createHistory(st); h.clear(1);
  assert.equal(createHistory(st).summary(1), null);
});
test('storage hỏng hoặc null không làm sập', () => {
  const h = createHistory({ getItem: () => '{xấu', setItem: () => { throw new Error('đầy'); } });
  h.add(1, run(2)); assert.equal(h.summary(1).count, 1);
  const n = createHistory(null); n.add(1, run(2)); assert.equal(n.summary(1).best, 2);
});
