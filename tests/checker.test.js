const test = require('node:test'); const assert = require('node:assert');
const { check } = require('../web/js/checker.js');
const s = (r) => r.status;
test('number accepts comma/dot/spaces', () => {
  const q = { type: 'number', answer: '1.5' };
  assert.equal(s(check(q, '1,5')), 'correct');
  assert.equal(s(check(q, ' 1.5 ')), 'correct');
  assert.equal(s(check(q, '2')), 'wrong');
  assert.equal(s(check(q, 'abc')), 'wrong');
});
test('fraction equivalence vs exactForm', () => {
  assert.equal(s(check({ type: 'fraction', answer: '1/2' }, '2/4')), 'correct');
  assert.equal(s(check({ type: 'fraction', answer: '1/2', exactForm: true }, '2/4')), 'wrong');
  assert.equal(s(check({ type: 'fraction', answer: '1/2', exactForm: true }, ' 1/2 ')), 'correct');
  assert.equal(s(check({ type: 'fraction', answer: '3' }, '6/2')), 'correct');
  assert.equal(s(check({ type: 'fraction', answer: '1/2' }, '1/0')), 'wrong');
});
test('set order/separator insensitive', () => {
  const q = { type: 'set', answer: '{12;21;30}' };
  assert.equal(s(check(q, '{21; 12;30}')), 'correct');
  assert.equal(s(check(q, '21,12,30')), 'correct');
  assert.equal(s(check(q, '{12;21}')), 'wrong');
  assert.equal(s(check(q, '{12;21;30;5}')), 'wrong');
});
test('choice by index', () => {
  const q = { type: 'choice', choices: ['a', 'b', 'c'], answer: '2' };
  assert.equal(s(check(q, '2')), 'correct');
  assert.equal(s(check(q, '1')), 'wrong');
});
test('text case-insensitive', () => {
  assert.equal(s(check({ type: 'text', answer: 'XXIV' }, ' xxiv ')), 'correct');
});
test('empty', () => {
  for (const t of ['number', 'fraction', 'set', 'text', 'choice'])
    for (const i of ['', '   ', null, undefined]) assert.equal(s(check({ type: t, answer: '1' }, i)), 'empty');
});
