const test = require('node:test'); const assert = require('node:assert');
const fs = require('fs'), path = require('path'), vm = require('vm');
const read = (f) => fs.readFileSync(path.join(__dirname, '../web', f), 'utf8');

// Chạy app.js với DOM giả; nút đáp án được dựng lại từ data-i trong HTML
function load(progress) {
  const els = {}, mem = {}, on = {};
  if (progress) mem['toan6.progress.v1'] = JSON.stringify(progress);
  const el = () => {
    const attrs = {}, cls = new Set();
    return { innerHTML: '', value: '', attrs, cls, textContent: '', focus() {},
      classList: { add: c => cls.add(c), toggle: (c, on_) => on_ ? cls.add(c) : cls.delete(c) },
      setAttribute: (k, v) => { attrs[k] = v; }, getAttribute: k => attrs[k] };
  };
  const get = (id) => els[id] || (els[id] = el());
  let html = '', buttons = null;
  const app = els.app = el();
  Object.defineProperty(app, 'innerHTML', { get: () => html, set: (v) => { html = v; buttons = null; } });
  app.querySelectorAll = (sel) => {
    if (!sel.includes('.choices')) return [];
    return buttons || (buttons = [...html.matchAll(/data-i="(\d+)"/g)].map((m) => {
      const b = el(), key = el(); b.attrs['data-i'] = m[1]; b.querySelector = () => key; b.key = key; return b;
    }));
  };
  const ctx = {
    document: { getElementById: get }, location: { hash: '' }, scrollTo() {}, scrollBy() {},
    addEventListener: (n, f) => { on[n] = f; },
    localStorage: { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = v; } },
    ExamUI: { summary: () => '10 đề · thi thử có giờ', route() {} }, CHAPTERS: []
  };
  ctx.window = ctx; vm.createContext(ctx);
  const files = ['js/checker.js', 'js/store.js', 'data/manifest.js', 'data/helpers.js'];
  for (let i = 1; i <= 10; i++) files.push('data/chuong' + String(i).padStart(2, '0') + '.js');
  files.concat('js/app.js').forEach(f => vm.runInContext(read(f), ctx));
  const go = (h) => { ctx.location.hash = h; on.hashchange(); };
  return { ctx, app, get, mem, go };
}
const topic = (ctx, id) => ctx.CHAPTERS.flatMap(c => c.topics).find(t => t.id === id);
const doneAll = (id, n) => ({ [id]: Object.fromEntries(Array.from({ length: n }, (_, i) => [id + 'q' + (i + 1), true])) });

test('trang chủ mới: thẻ bắt đầu học, thẻ đề thi, 10 ô chương', () => {
  const { app } = load();
  assert.match(app.innerHTML, /class="hero" id="resume" href="#\/t\/c1d1"/);
  assert.equal(app.innerHTML.match(/Bắt đầu học/g).length, 1);
  assert.match(app.innerHTML, /href="#\/de"/);
  assert.equal(app.innerHTML.match(/card--tile /g).length, 10);
  assert.match(app.innerHTML, /Chưa học/);
});
test('có tiến độ cũ thì hiện Học tiếp và phần trăm', () => {
  const { app } = load(doneAll('c1d1', 2));
  assert.match(app.innerHTML, /Học tiếp/);
  assert.match(app.innerHTML, /\d+% câu đúng/);
});
test('làm hết mọi câu thì thẻ lớn trỏ sang đề thi', () => {
  const probe = load();
  const all = Object.assign({}, ...probe.ctx.CHAPTERS.flatMap(c => c.topics).map(t => doneAll(t.id, t.questions.length)));
  assert.match(load(all).app.innerHTML, /class="hero" href="#\/de"/);
});
test('bấm thẻ Học tiếp vào thẳng câu hỏi', () => {
  const p = load(); p.get('resume').onclick(); p.go('#/t/c1d1');
  assert.match(p.app.innerHTML, /id="chk"/);
});
test('trang dạng: nút luyện đứng trước Phương pháp', () => {
  const p = load(); p.go('#/t/c1d1');
  const h = p.app.innerHTML;
  assert.ok(h.indexOf('id="go"') > 0 && h.indexOf('id="go"') < h.indexOf('Phương pháp'));
});
test('làm đúng câu nhập: đoạn tiến độ xanh, có nút Câu tiếp, nhớ dạng', () => {
  const p = load(); p.go('#/t/c1d1'); p.get('go').onclick();
  assert.match(p.app.innerHTML, /seg cur/);
  p.get('ans').value = '{5;6;7;8;9}';
  let stopped = false;
  p.get('ans').onkeydown({ key: 'Enter', preventDefault: () => { stopped = true; } });
  assert.ok(stopped);
  assert.match(p.get('segs').innerHTML, /seg ok/);
  assert.match(p.get('out').innerHTML, /res ok/);
  assert.match(p.get('act').innerHTML, /id="next"/);
  assert.equal(p.mem['toan6.last.v1'], 'c1d1');
});
test('để trống: báo lỗi tại ô, không ghi tiến độ', () => {
  const p = load(); p.go('#/t/c1d1'); p.get('go').onclick(); p.get('chk').onclick();
  assert.equal(p.get('ans').attrs['aria-invalid'], 'true');
  assert.match(p.get('out').innerHTML, /field__error/);
  assert.equal(p.mem['toan6.progress.v1'], undefined);
});
test('trắc nghiệm chọn sai: tô đúng và sai kèm ký hiệu', () => {
  const p = load(doneAll('c1d1', 5)); p.go('#/t/c1d1'); p.get('go').onclick();
  const b = p.app.querySelectorAll('.choices button');
  b[0].onclick(); p.get('chk').onclick();
  assert.ok(b[0].cls.has('is-wrong')); assert.equal(b[0].key.textContent, '✗');
  assert.ok(b[1].cls.has('is-correct')); assert.equal(b[1].key.textContent, '✓');
  assert.ok(b.every(x => x.disabled));
});
test('nút thoát đưa về trang dạng', () => {
  const p = load(); p.go('#/t/c1d1'); p.get('go').onclick(); p.get('quit').onclick();
  assert.match(p.app.innerHTML, /Phương pháp/);
});
test('làm lại từ đầu: thanh trắng, tiến độ đã lưu còn nguyên', () => {
  const p = load(doneAll('c1d1', 3)), before = p.mem['toan6.progress.v1'];
  p.go('#/t/c1d1'); p.get('again').onclick();
  assert.match(p.app.innerHTML, /class="segs"/);
  assert.doesNotMatch(p.app.innerHTML, /seg ok/);
  assert.equal(p.mem['toan6.progress.v1'], before);
});
test('tổng kết có Dạng tiếp theo, trừ dạng cuối chương', () => {
  const probe = load(), ts = probe.ctx.CHAPTERS[0].topics;
  const finish = (id) => {
    const t = topic(probe.ctx, id), p = load(doneAll(id, t.questions.length - 1)), q = t.questions[t.questions.length - 1];
    p.go('#/t/' + id); p.get('go').onclick();
    if (q.type === 'choice') p.app.querySelectorAll('.choices button')[+q.answer - 1].onclick();
    else p.get('ans').value = q.answer;
    p.get('chk').onclick(); p.get('next').onclick();
    return p.app.innerHTML;
  };
  assert.match(finish('c1d1'), /href="#\/t\/c1d2">Dạng tiếp theo/);
  assert.doesNotMatch(finish(ts[ts.length - 1].id), /Dạng tiếp theo/);
});
