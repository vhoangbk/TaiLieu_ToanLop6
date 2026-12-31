const test = require('node:test'); const assert = require('node:assert');
const { createStore, pickNext } = require('../web/js/store.js');
const mem = () => { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = v; }, m }; };
test('record and stats', () => {
  const st = createStore(mem());
  st.record('c1d1', 'q1', true); st.record('c1d1', 'q2', false);
  assert.deepEqual(st.topicStats('c1d1'), { done: 2, correct: 1 });
  assert.deepEqual(st.doneIds('c1d1').sort(), ['q1', 'q2']);
});
test('re-record latest wins, no double count', () => {
  const st = createStore(mem());
  st.record('t', 'q1', false); st.record('t', 'q1', true);
  assert.deepEqual(st.topicStats('t'), { done: 1, correct: 1 });
});
test('persists across stores', () => {
  const s = mem(); createStore(s).record('t', 'q1', true);
  assert.deepEqual(createStore(s).topicStats('t'), { done: 1, correct: 1 });
});
test('throwing storage does not crash', () => {
  const bad = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } };
  const st = createStore(bad); st.record('t', 'q1', true);
  assert.deepEqual(st.topicStats('zz'), { done: 0, correct: 0 });
});
test('corrupt JSON -> zero', () => {
  const s = mem(); s.setItem('toan6.progress.v1', '{oops');
  assert.deepEqual(createStore(s).topicStats('t'), { done: 0, correct: 0 });
});
test('reset', () => {
  const st = createStore(mem()); st.record('t', 'q1', true); st.reset();
  assert.deepEqual(st.topicStats('t'), { done: 0, correct: 0 });
});

const CHS = [
  { id: 1, topics: [{ id: 'a', questions: [{ id: 'a1' }, { id: 'a2' }] }, { id: 'b', questions: [{ id: 'b1' }] }] },
  { id: 2, topics: [{ id: 'c', questions: [{ id: 'c1' }] }] }
];
const next = st => { const r = pickNext(CHS, st); return r && [r.ch.id, r.t.id, r.label]; };
test('results trả bản sao đúng/sai từng câu', () => {
  const st = createStore(mem()); st.record('a', 'a1', true); st.record('a', 'a2', false);
  const r = st.results('a'); assert.deepEqual(r, { a1: true, a2: false });
  r.a1 = false; assert.equal(st.results('a').a1, true);
  assert.deepEqual(st.results('zz'), {});
});
test('dạng gần nhất lưu ở khóa riêng', () => {
  const s = mem(); const st = createStore(s);
  assert.equal(st.getLast(), null); st.setLast('b');
  assert.equal(createStore(s).getLast(), 'b');
  assert.equal(s.m['toan6.last.v1'], 'b');
  assert.equal(s.m['toan6.progress.v1'], undefined);
});
test('storage ném lỗi: getLast vẫn chạy', () => {
  const bad = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } };
  const st = createStore(bad); assert.equal(st.getLast(), null); st.setLast('b'); assert.equal(st.getLast(), 'b');
});
test('pickNext: chưa học gì thì bắt đầu từ dạng đầu', () => {
  assert.deepEqual(next(createStore(mem())), [1, 'a', 'Bắt đầu học']);
});
test('pickNext: tiến độ bản cũ, chưa có dạng gần nhất', () => {
  const s = mem(); s.setItem('toan6.progress.v1', JSON.stringify({ a: { a1: true, a2: false } }));
  assert.deepEqual(next(createStore(s)), [1, 'b', 'Học tiếp']);
});
test('pickNext: dạng gần nhất còn câu chưa làm', () => {
  const st = createStore(mem()); st.record('c', 'x', true); st.setLast('b');
  assert.deepEqual(next(st), [1, 'b', 'Học tiếp']);
});
test('pickNext: dạng gần nhất đã hết thì đi tiếp, rồi vòng lại', () => {
  const st = createStore(mem()); st.record('b', 'b1', true); st.setLast('b');
  assert.deepEqual(next(st), [2, 'c', 'Học tiếp']);
  st.record('c', 'c1', true); st.setLast('c');
  assert.deepEqual(next(st), [1, 'a', 'Học tiếp']);
});
test('pickNext: dạng gần nhất không còn tồn tại', () => {
  const st = createStore(mem()); st.record('a', 'a1', true); st.setLast('gone');
  assert.deepEqual(next(st), [1, 'a', 'Học tiếp']);
});
test('pickNext: làm hết thì null', () => {
  const st = createStore(mem());
  [['a', 'a1'], ['a', 'a2'], ['b', 'b1'], ['c', 'c1']].forEach(([t, q]) => st.record(t, q, false));
  assert.equal(pickNext(CHS, st), null);
});
