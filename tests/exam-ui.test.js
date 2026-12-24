const test = require('node:test'); const assert = require('node:assert');
const fs = require('fs'), path = require('path'), vm = require('vm');
const read = (f) => fs.readFileSync(path.join(__dirname, '../web', f), 'utf8');

// Chạy exam.js với DOM tối giản, chỉ để đọc HTML được dựng ra
function load() {
  const els = {};
  const el = () => ({ innerHTML: '', classList: { toggle() {} }, parentNode: { parentNode: { classList: { toggle() {} } } }, querySelector: () => ({}), querySelectorAll: () => [] });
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
