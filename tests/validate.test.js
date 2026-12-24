const test = require('node:test'); const assert = require('node:assert');
const { validateChapter } = require('../tools/validate.js');
const q = (i, o = {}) => Object.assign({ id: 'c1d1q' + i, level: 'NB', prompt: 'Tính $1+1$', type: 'number', answer: '2', steps: ['1+1=2'], verify: '1+1' }, o);
const topic = (n = 8, o = {}) => Object.assign({ id: 'c1d1', name: 'D', level: 'NB', signs: 's', method: 'm', tips: 't', mistakes: 'x', questions: Array.from({ length: n }, (_, i) => q(i + 1)) }, o);
const ch = (t) => ({ id: 1, title: 'C', topics: t });
test('valid', () => assert.deepEqual(validateChapter(ch([topic()]), 1), []));
const bad = (name, c, n, re) => test(name, () => { const e = validateChapter(c, n); assert.ok(e.some(x => re.test(x)), JSON.stringify(e)); });
bad('count', ch([topic()]), 2, /số dạng/);
bad('few questions', ch([topic(7)]), 1, /< 8|ít/);
bad('dup id', ch([topic(8, { questions: Array.from({ length: 8 }, () => q(1)) })]), 1, /trùng/);
bad('missing field', ch([topic(8, { method: undefined })]), 1, /method/);
bad('choice no choices', ch([topic(8, { questions: Array.from({ length: 8 }, (_, i) => q(i + 1, { type: 'choice', verify: undefined })) })]), 1, /choices/);
bad('choice bad idx', ch([topic(8, { questions: Array.from({ length: 8 }, (_, i) => q(i + 1, { type: 'choice', choices: ['a', 'b'], answer: '5', verify: undefined })) })]), 1, /chỉ số/);
bad('empty steps', ch([topic(8, { questions: Array.from({ length: 8 }, (_, i) => q(i + 1, { steps: [] })) })]), 1, /steps/);
bad('verify mismatch', ch([topic(8, { questions: Array.from({ length: 8 }, (_, i) => q(i + 1, { verify: '1+2' })) })]), 1, /verify/);
bad('odd dollars', ch([topic(8, { questions: Array.from({ length: 8 }, (_, i) => q(i + 1, { prompt: 'Tính $1+1' })) })]), 1, /\$/);

const { validateExams } = require('../tools/validate.js');
const sub = (points, o = {}) => Object.assign({ label: '', type: 'number', answer: '2', points, steps: ['s'], verify: '1+1' }, o);
const exam = (items) => ({ id: 99, items });
const item = (id, part, subs) => ({ id, part, prompt: '', subs });
test('đề toàn tự luận là hợp lệ', () => assert.deepEqual(validateExams([exam([item('tl1', 'tl', [sub(10)])])]), []));
test('có trắc nghiệm nhưng dưới 1 điểm thì báo lỗi', () => {
  const tn = item('tn1', 'tn', [sub(0.5, { type: 'choice', choices: ['a', 'b', 'c', 'd'], verify: undefined })]);
  const e = validateExams([exam([tn, item('tl1', 'tl', [sub(9.5)])])]);
  assert.ok(e.some(x => /trắc nghiệm/.test(x)), JSON.stringify(e));
});
test('kiểu list được chấp nhận', () => assert.deepEqual(
  validateExams([exam([item('tl1', 'tl', [sub(10, { type: 'list', answer: '1;2', verify: '"1;2"' })])])]), []));
