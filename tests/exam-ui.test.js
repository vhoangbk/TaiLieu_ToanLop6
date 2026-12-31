const test = require('node:test'); const assert = require('node:assert');
const fs = require('fs'), path = require('path'), vm = require('vm');
const read = (f) => fs.readFileSync(path.join(__dirname, '../web', f), 'utf8');

// Chạy exam.js với DOM tối giản, chỉ để đọc HTML được dựng ra
function load() {
  const els = {};
  const el = () => ({ innerHTML: '', classList: { toggle() {} }, setAttribute() {}, querySelector: () => ({ setAttribute() {} }), querySelectorAll: () => [] });
  const get = (id) => els[id] || (els[id] = el());
  const ctx = { document: { getElementById: get }, setInterval: () => 1, clearInterval() {}, location: { hash: '' } };
  ctx.window = ctx; ctx.scrollTo = () => {}; ctx.addEventListener = () => {}; ctx.confirm = () => true;
  vm.createContext(ctx);
  ['js/checker.js', 'js/exam-score.js', 'js/exam-history.js', 'data/dethi.js', 'js/exam.js'].forEach(f => vm.runInContext(read(f), ctx));
  return { ui: ctx.ExamUI, app: get('app'), get };
}
function screens(id) {
  const { ui, app, get } = load(), out = {};
  ui.route('/de/' + id); out.intro = app.innerHTML;
  get('start').onclick(); out.doing = app.innerHTML;
  get('submit').onclick(); out.result = app.innerHTML + get('scorebox').innerHTML;
  ui.route('/de/' + id + '/lich-su'); out.history = app.innerHTML;
  return out;
}

test('đề toàn tự luận không hiện phần trắc nghiệm', () => {
  const s = screens(10);
  for (const [name, html] of Object.entries(s)) assert.doesNotMatch(html, /[Tt]rắc nghiệm|TN |Phần II/, name);
  assert.match(s.intro, /6 bài tự luận \(10 điểm\)/);
  assert.match(s.doing, /<h2>Tự luận \(10 điểm\)<\/h2>/);
  assert.match(s.result, /Tự luận: <b>0\/10<\/b>/);
  assert.match(s.history, /TL 0\/10/);
});
test('đề có trắc nghiệm vẫn hiện đủ hai phần', () => {
  const s = screens(1);
  assert.match(s.intro, /10 câu trắc nghiệm \(4 điểm\) và /);
  assert.match(s.doing, /Phần I\. Trắc nghiệm \(4 điểm\)/);
  assert.match(s.doing, /Phần II\. Tự luận \(6 điểm\)/);
  assert.match(s.result, /Trắc nghiệm: <b>0\/4<\/b>/);
  assert.match(s.history, /TN 0\/4/);
});

test('trạng thái ô số câu khi đang làm', () => {
  const { ui } = load();
  const two = { id: 'tl1', subs: [{ type: 'number' }, { type: 'number' }] };
  assert.equal(ui.itemState(two, {}), 'none');
  assert.equal(ui.itemState(two, { 'tl1:0': '5', 'tl1:1': '  ' }), 'part');
  assert.equal(ui.itemState(two, { 'tl1:0': '5', 'tl1:1': '0' }), 'full');
  assert.equal(ui.itemState({ id: 'tl2', subs: [{ type: 'self' }] }, {}), 'self');
  assert.equal(ui.itemState({ id: 'tl3', subs: [{ type: 'number' }, { type: 'self' }] }, { 'tl3:0': '1' }), 'full');
});
test('trạng thái ô số câu ở màn kết quả', () => {
  const { ui } = load(), item = (...subs) => ({ subs: subs.map(([status, earned, points]) => ({ status, earned, points })) });
  assert.equal(ui.resultState(item(['correct', 1, 1], ['correct', 0.5, 0.5])), 'ok');
  assert.equal(ui.resultState(item(['correct', 1, 1], ['wrong', 0, 1])), 'part');
  assert.equal(ui.resultState(item(['wrong', 0, 1], ['empty', 0, 1])), 'bad');
  assert.equal(ui.resultState(item(['pending', 0, 1])), 'part');
});
test('màn đang thi có bảng số câu bằng nút, không dùng link', () => {
  const mixed = screens(1), essay = screens(10);
  assert.match(mixed.doing, /data-go="tn1"/);
  assert.match(mixed.doing, /id="q-tn1"/);
  assert.match(mixed.doing, /Đã làm 0\/\d+/);
  assert.match(mixed.doing, /qnav__label">Trắc nghiệm</);
  assert.doesNotMatch(essay.doing, /qnav__label/);
  assert.doesNotMatch(mixed.doing + essay.doing, /href="#q-/);
  assert.match(mixed.result, /data-go="tn1"/);
});

