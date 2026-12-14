const test = require('node:test'); const assert = require('node:assert');
const { createStore } = require('../web/js/store.js');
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
