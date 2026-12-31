const test = require('node:test'); const assert = require('node:assert');
const fs = require('fs'), path = require('path');
const css = fs.readFileSync(path.join(__dirname, '../web/css/tokens.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

const vars = (block) => Object.fromEntries([...block.matchAll(/(--color-[\w-]+):\s*([^;}]+)/g)].map(m => [m[1], m[2].trim()]));
const block = (re) => vars(re.exec(css)[1]);
const light = block(/:root\{([^}]*)\}/);
const darkAuto = block(/:root:not\(\[data-theme="light"\]\)\{([^}]*)\}/);
const darkManual = block(/:root\[data-theme="dark"\]\{([^}]*)\}/);

function hex(theme, name) {
  const v = theme['--color-' + name];
  assert.ok(v, 'thiếu token --color-' + name);
  const ref = /^var\(--color-([\w-]+)\)$/.exec(v);
  return ref ? hex(theme, ref[1]) : v;
}
function lum(h) {
  assert.match(h, /^#[0-9a-f]{6}$/i);
  const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
    .map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function ratio(a, b) { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); }

// Cặp [chữ, nền] theo WCAG AA: chữ thường 4.5:1
const TEXT = [
  ...['bg', 'surface', 'surface-muted', 'primary-bg', 'tile-1', 'tile-2', 'tile-3', 'tile-4'].map(b => ['text', b]),
  ...['bg', 'surface', 'surface-muted'].map(b => ['text-muted', b]),
  ['on-primary', 'primary'], ['on-primary', 'primary-hover'],
  ['primary-text', 'bg'], ['primary-text', 'surface'], ['primary-text', 'primary-bg'],
  ...['success', 'error', 'warning', 'info'].flatMap(s => [['on-' + s, s], [s + '-text', s + '-bg']])
];
// Viền, vòng focus, thanh tiến độ: 3:1 (WCAG 1.4.11)
const UI = [
  ...['border-strong', 'focus', 'primary', 'success', 'error', 'accent'].flatMap(f => [[f, 'bg'], [f, 'surface']]),
  ['primary', 'surface-muted'], ['success', 'surface-muted'], ['error', 'surface-muted']
];

for (const [name, theme] of [['sáng', light], ['tối', { ...light, ...darkManual }]]) {
  for (const [pairs, min] of [[TEXT, 4.5], [UI, 3]]) {
    test(`WCAG AA chế độ ${name}, tối thiểu ${min}:1`, () => {
      const bad = pairs.map(([f, b]) => [f, b, ratio(hex(theme, f), hex(theme, b))])
        .filter(p => p[2] < min).map(p => `${p[0]} trên ${p[1]} = ${p[2].toFixed(2)}`);
      assert.deepStrictEqual(bad, []);
    });
  }
}
test('hai khối chế độ tối giống hệt nhau', () => assert.deepStrictEqual(darkAuto, darkManual));
