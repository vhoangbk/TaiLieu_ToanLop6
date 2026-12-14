# Website luyện tập Toán 6 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Website tĩnh để một học sinh lớp 6 tự luyện 91 dạng bài (10 chương), ~8 câu/dạng, chấm ngay, xem lời giải, lưu tiến độ.

**Architecture:** Thư mục `web/` trong `TaiLieu_ToanLop6/`. Logic thuần (chấm đáp án, lưu tiến độ) tách thành module nhỏ, kiểm thử bằng Node. Mỗi chương là một file dữ liệu `web/data/chuongNN.js`; một script kiểm tra cấu trúc và tự tính lại đáp án. UI là HTML/CSS/JS thuần, không bước build.

**Tech Stack:** HTML/CSS/JS thuần (ES modules không dùng, để mở được bằng `file://`), KaTeX 0.16.9 từ cdnjs, Node ≥18 (`node --test`) chỉ để kiểm thử.

**Spec:** `docs/superpowers/specs/2026-12-14-web-luyen-tap-toan6-design.md`

## Global Constraints

- Giao diện và nội dung bằng tiếng Việt; chữ lớn, dùng được trên điện thoại/máy tính bảng.
- Không đăng nhập, không máy chủ; tiến độ lưu bằng `localStorage` (bọc try/catch, trang vẫn chạy khi không lưu được).
- 91 dạng bài lấy đúng từ `04_TongHop/*DangBai*.md` (Chương 1: 9, 2: 11, 3: 9, 4: 10, 5: 9, 6: 9, 7: 8, 8: 9, 9: 8, 10: 9); tên dạng, dấu hiệu, phương pháp, lỗi thường gặp, mẹo copy từ các file đó.
- Mỗi dạng ≥ 8 câu, độ khó tăng dần, nhãn mức độ theo file dạng bài (Nhận biết / Thông hiểu / Vận dụng).
- Công thức bằng KaTeX (`$...$`).
- Không framework, không bước build.
- Đáp án sai là lỗi nặng nhất: mọi câu tính được phải có trường `verify` để script tính lại.
- Thư mục không phải git repo: bỏ bước commit; đánh dấu tiến độ bằng checkbox.
- Lệch nhỏ so với spec (quyết định của người lập kế hoạch): dữ liệu là file `.js` bọc JSON (gán vào `window.CHAPTERS`) thay vì `.json`, vì `fetch` không chạy trên `file://`.

## Review Focus

- Học sinh nhập `1,5` (dấu phẩy) hoặc `1.5`, có khoảng trắng thừa: đều coi là đúng nếu bằng đáp án.
- Phân số: `2/4` khi đáp án `1/2` — với dạng yêu cầu "rút gọn" thì phải sai, dạng khác thì đúng (cờ `exactForm`).
- Tập hợp `{12;21;30}`: nhập khác thứ tự, thiếu/thừa dấu cách hoặc dùng `,` thay `;` vẫn đúng; thiếu phần tử thì sai.
- Ô trống hoặc chữ vô nghĩa: báo "chưa trả lời", không tính đúng/sai, không crash.
- `localStorage` bị chặn/dữ liệu hỏng: trang vẫn mở, tiến độ về 0.

---

## File Structure

```
web/
  index.html            khung trang + nạp KaTeX và script
  css/style.css         giao diện
  js/checker.js         chấm đáp án (thuần, không DOM)
  js/store.js           lưu/đọc tiến độ (thuần, nhận storage làm tham số)
  js/app.js             điều hướng + hiển thị (DOM)
  data/chuong01.js ...  chuong10.js   nội dung từng chương
  data/manifest.js      danh sách chương (id, tên) để vẽ trang chủ
tools/
  validate.js           kiểm tra cấu trúc + tự tính lại đáp án
tests/
  checker.test.js  store.test.js  validate.test.js
```

Lược đồ dữ liệu một chương (`window.CHAPTERS.push(chapter)`):

```
Chapter { id: number, title: string, topics: Topic[] }
Topic   { id: string /* "c1d3" */, name: string, level: string,
          signs: string, method: string, tips: string, mistakes: string,
          questions: Question[] }
Question{ id: string /* "c1d3q5" */, level: "NB"|"TH"|"VD", prompt: string,
          type: "number"|"fraction"|"set"|"text"|"choice",
          choices?: string[], answer: string, exactForm?: boolean,
          steps: string[], mistake?: string, verify?: string }
```

`verify` là biểu thức JavaScript (chuỗi) cho ra đáp án dạng số; script chạy nó và so với `answer`.

### Task 1: Module chấm đáp án

**Files:**
- Create: `web/js/checker.js`
- Test: `tests/checker.test.js`

**Interfaces:**
- Produces: `check(question, input: string) -> { status: "empty"|"correct"|"wrong" }` (module dạng `module.exports` khi có Node, và gán `window.Checker` trên trình duyệt).

- [ ] **Step 1: Viết test lỗi** trong `tests/checker.test.js` (`node:test`), các ca: `number` — `"1,5"`, `" 1.5 "` đều đúng với `answer:"1.5"`, `"2"` sai; `fraction` — `"2/4"` đúng với `"1/2"` khi `exactForm` không đặt, sai khi `exactForm:true`; `set` — `"{21; 12;30}"`, `"21,12,30"` đúng với `"{12;21;30}"`, `"{12;21}"` sai; `choice` — so khớp chỉ số lựa chọn (`"2"`); `""` và `"   "` trả `empty` cho mọi kiểu; `"abc"` với kiểu `number` trả `wrong` (không ném lỗi).
- [ ] **Step 2: Chạy** `node --test tests/checker.test.js` → FAIL (module chưa có).
- [ ] **Step 3: Cài `check`** trong `web/js/checker.js`. Chuẩn hóa: bỏ khoảng trắng, đổi `,` thập phân thành `.` (chỉ cho kiểu `number`), phân số so bằng tích chéo (số nguyên, mẫu ≠ 0) trừ khi `exactForm` thì so chuỗi sau chuẩn hóa; `set` tách theo `;` hoặc `,`, bỏ `{}`, so sánh như tập hợp; `text` so chuỗi không phân biệt hoa/thường.
- [ ] **Step 4: Chạy lại** → PASS toàn bộ.

### Task 2: Module lưu tiến độ

**Files:**
- Create: `web/js/store.js`
- Test: `tests/store.test.js`

**Interfaces:**
- Produces: `createStore(storage) -> { record(topicId: string, questionId: string, correct: boolean): void, topicStats(topicId: string): {done:number, correct:number}, doneIds(topicId: string): string[], reset(): void }`; `storage` có `getItem/setItem` (có thể ném lỗi hoặc `null`). Trên trình duyệt gán `window.createStore`.

- [ ] **Step 1: Viết test lỗi**: ghi đúng/sai rồi đọc `topicStats`; ghi lại cùng câu thì lần mới nhất thắng và không đếm đôi; `storage` ném lỗi ở `getItem`/`setItem` → không crash, thống kê về 0; JSON hỏng trong storage → về 0; `reset` xóa hết.
- [ ] **Step 2: Chạy** `node --test tests/store.test.js` → FAIL.
- [ ] **Step 3: Cài `createStore`** trong `web/js/store.js`, khóa lưu `"toan6.progress.v1"`, mọi truy cập storage bọc try/catch.
- [ ] **Step 4: Chạy lại** → PASS.

### Task 3: Script kiểm tra dữ liệu

**Files:**
- Create: `tools/validate.js`, `web/data/manifest.js`
- Test: `tests/validate.test.js`

**Interfaces:**
- Consumes: `check` từ Task 1.
- Produces: `validateChapter(chapter, expectedTopicCount: number) -> string[]` (danh sách lỗi, rỗng nếu ổn). CLI `node tools/validate.js` nạp mọi `web/data/chuong*.js` có mặt và in lỗi, thoát mã ≠ 0 nếu có lỗi. `manifest.js` gán `window.MANIFEST = [{id, title, topics}]` cho 10 chương với số dạng 9,11,9,10,9,9,8,9,8,9.

- [ ] **Step 1: Viết test lỗi**: chương hợp lệ → `[]`; báo lỗi khi: thiếu trường bắt buộc, số dạng ≠ kỳ vọng, dạng có < 8 câu, `id` trùng, `type:"choice"` thiếu `choices` hoặc `answer` không phải chỉ số hợp lệ, `steps` rỗng, `verify` cho kết quả khác `answer` (so bằng `check` của Task 1), `prompt` có `$` lẻ (số dấu `$` lẻ).
- [ ] **Step 2: Chạy** `node --test tests/validate.test.js` → FAIL.
- [ ] **Step 3: Cài `validateChapter` và CLI** trong `tools/validate.js`; `verify` chạy bằng `new Function("return (" + expr + ")")()`, chuyển kết quả thành chuỗi trước khi so.
- [ ] **Step 4: Chạy lại** → PASS; viết `web/data/manifest.js`.

### Task 4: Giao diện

**Files:**
- Create: `web/index.html`, `web/css/style.css`, `web/js/app.js`

**Interfaces:**
- Consumes: `window.Checker.check`, `window.createStore`, `window.CHAPTERS`, `window.MANIFEST`.
- Produces: không có API công khai; hash router `#/`, `#/c/<chapterId>`, `#/t/<topicId>`.

- [ ] **Step 1: Cài khung** `index.html` (viewport, KaTeX 0.16.9 CSS+JS+auto-render từ cdnjs, nạp `checker.js`, `store.js`, `manifest.js`, các `data/chuong*.js`, `app.js`). Chương chưa có dữ liệu hiện "Sắp có".
- [ ] **Step 2: Cài 4 màn hình** trong `app.js`: (a) Trang chủ — danh sách chương và % hoàn thành; (b) Chương — danh sách dạng, mỗi dạng hiện số câu đã làm/đúng; (c) Dạng — thẻ "Phương pháp" (dấu hiệu, phương pháp, mẹo) có thể thu gọn; (d) Luyện tập — hiện từng câu theo thứ tự, ô nhập hoặc 4 nút lựa chọn, nút "Kiểm tra", sau đó hiện đúng/sai, lời giải từng bước, và `mistake` + "Lỗi thường gặp" của dạng khi sai; nút "Câu tiếp"; hết dạng hiện tổng kết và nút "Làm lại dạng".
- [ ] **Step 3: Style** `style.css`: chữ ≥ 18px, nút lớn, bố cục một cột trên điện thoại, không cuộn ngang; màu đúng/sai không chỉ phân biệt bằng màu (kèm biểu tượng chữ).
- [ ] **Step 4: Kiểm tra bằng tay** với dữ liệu mẫu của Chương 1 (Task 5): mở `web/index.html` bằng `file://`, đi hết một dạng, đổi cỡ cửa sổ về ~375px, kiểm tra công thức KaTeX hiển thị, tải lại trang thấy tiến độ còn. Ô trống bấm "Kiểm tra" → báo "Hãy nhập đáp án".

### Task 5: Nội dung Chương 1 (9 dạng) — **điểm duyệt mẫu**

**Files:**
- Create: `web/data/chuong01.js`
- Source: `04_TongHop/02_DangBai_Chuong1.md`, `04_TongHop/01_KienThuc_Chuong1.md`

**Interfaces:**
- Produces: `window.CHAPTERS.push({id:1, ...})` theo lược đồ trên; id dạng `c1d1..c1d9`, id câu `c1dXqY`. Đây là mẫu cho Task 6–14.

- [ ] **Step 1: Soạn mỗi dạng** ≥ 8 câu: câu 1–2 mức NB, giữa TH, cuối VD (theo nhãn của dạng). Phần `signs/method/tips/mistakes` copy từ file dạng bài; câu ví dụ trong file được dùng lại làm câu đầu. `steps` là các bước ngắn, đúng, một ý mỗi bước. Câu tính được có `verify`.
- [ ] **Step 2: Chạy** `node tools/validate.js` → không lỗi.
- [ ] **Step 3: Rà soát lời giải** từng câu không có `verify` (tập hợp, chữ số La Mã, câu chữ) một lần nữa.
- [ ] **Step 4: Dừng lại cho người dùng duyệt mẫu** (mở web, làm thử một vài dạng). Chỉnh theo góp ý về độ khó, giọng văn, giao diện trước khi sang chương sau.

### Task 6–14: Nội dung Chương 2 đến Chương 10

Mỗi chương là một task riêng, cùng quy trình Task 5 (Step 1–3, không có điểm duyệt riêng; báo người dùng sau mỗi chương).

| Task | Chương | File dữ liệu | Nguồn | Số dạng |
|---|---|---|---|---|
| 6 | 2 | `chuong02.js` | `04_DangBai_Chuong2.md` + `03_KienThuc_Chuong2.md` | 11 |
| 7 | 3 | `chuong03.js` | `06_…` + `05_…` | 9 |
| 8 | 4 | `chuong04.js` | `08_…` + `07_…` | 10 |
| 9 | 5 | `chuong05.js` | `10_…` + `09_…` | 9 |
| 10 | 6 | `chuong06.js` | `12_…` + `11_…` | 9 |
| 11 | 7 | `chuong07.js` | `14_…` + `13_…` | 8 |
| 12 | 8 | `chuong08.js` | `16_…` + `15_…` | 9 |
| 13 | 9 | `chuong09.js` | `18_…` + `17_…` | 8 |
| 14 | 10 | `chuong10.js` | `20_…` + `19_…` | 9 |

Ghi chú theo chương: Chương 4 dùng `type:"fraction"` (đặt `exactForm:true` cho dạng "rút gọn", "quy đồng"); Chương 5 dùng `number` với dấu thập phân; Chương 6–8 cần hình: chèn SVG nội tuyến (chuỗi trong `prompt`), giữ đơn giản, hoặc chuyển câu thành mô tả bằng lời + trắc nghiệm nếu hình quá phức tạp; Chương 9–10 dùng bảng số liệu (bảng HTML nhỏ trong `prompt`) và trắc nghiệm.

### Task 15: Hoàn thiện và kiểm tra cuối

**Files:**
- Modify: `04_TongHop/00_MucLuc.md` (thêm dòng trỏ tới `web/`)

- [ ] **Step 1: Chạy** `node tools/validate.js` và `node --test tests/` → tất cả PASS; xác nhận tổng số dạng = 91 và mỗi dạng ≥ 8 câu.
- [ ] **Step 2: Kiểm tra trình duyệt**: mở `web/index.html`, duyệt trang chủ → từng chương → ít nhất một dạng mỗi chương (đặc biệt Chương 4, 6, 9), kiểm tra console không lỗi, hiển thị tốt ở ~375px.
- [ ] **Step 3: Ghi hướng dẫn** ngắn (cách mở, cách đưa lên hosting tĩnh) vào `web/README.md`.
