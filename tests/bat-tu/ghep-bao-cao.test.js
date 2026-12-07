// Kiểm thử script ghép báo cáo HTML của skill bat-tu (skills/bat-tu/mau/ghep-bao-cao.js).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ghepBaoCao, taoMucLuc, timSection, LoiGhep } from '../../skills/bat-tu/mau/ghep-bao-cao.js';

const SCRIPT = fileURLToPath(new URL('../../skills/bat-tu/mau/ghep-bao-cao.js', import.meta.url));
const KHUNG = readFileSync(new URL('../../skills/bat-tu/mau/khung-bao-cao.html', import.meta.url), 'utf8');
const TUY_CHON = { tieuDe: 'Bát Tự thử', phuDe: 'Phụ đề thử' };
// Ký tự cấm tạo bằng mã để tệp kiểm thử không chứa chúng
const GACH_DAI = String.fromCharCode(0x2014);
const GACH_VUA = String.fromCharCode(0x2013);
const CHU_HAN = String.fromCharCode(0x4e2d);

function chayScript(...args) {
  try {
    return { ma: 0, out: execFileSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }), err: '' };
  } catch (e) {
    return { ma: e.status, out: e.stdout, err: e.stderr };
  }
}

test('Ký tự $ trong nội dung và tiêu đề được giữ nguyên (không bị hiểu là mẫu thay thế)', () => {
  const noiDung = '<section id="tien" data-muc="Tiền bạc"><h2>Tiền bạc</h2><p>Giá $& rồi $1, $$, $` và $\' giữ nguyên; {{TIEU_DE}} cũng không bị thay.</p></section>';
  const html = ghepBaoCao(KHUNG, noiDung, { tieuDe: 'Lá số $& $1 $$', phuDe: 'Phụ đề $`' });
  assert.ok(html.includes(noiDung));
  assert.ok(html.includes('<h1>Lá số $&amp; $1 $$</h1>'));
  assert.ok(html.includes('<p>Phụ đề $`</p>'));
  assert.ok(html.includes('<a href="#tien">Tiền bạc</a>'));
  // Ngoài đoạn người viết cố ý đưa vào, không còn chỗ giữ chỗ nào của khung
  assert.equal(html.split('{{').length - 1, 1);
  assert.ok(!html.includes('{{NOI_DUNG}}') && !html.includes('{{MUC_LUC}}'));
});

test('Mục lục: nhận <section> với thuộc tính theo thứ tự bất kỳ, có thuộc tính khác, nháy đơn hoặc nháy kép', () => {
  const noiDung = [
    '<section id="tom-tat" data-muc="Tóm tắt"><h2>Tóm tắt</h2></section>',
    '<section data-muc="Lá số" id="la-so"><h2>Lá số</h2></section>',
    '<section class="rong" data-muc="1. Tính cách" lang="vi" id="tinh-cach" data-x="a > b"><h2>Tính cách</h2></section>',
    "<SECTION\n  id='thoi-van'\n  data-muc='6. Thời vận'><h2>Thời vận</h2></SECTION>",
  ].join('\n');
  assert.deepEqual(timSection(noiDung), [
    { id: 'tom-tat', muc: 'Tóm tắt' },
    { id: 'la-so', muc: 'Lá số' },
    { id: 'tinh-cach', muc: '1. Tính cách' },
    { id: 'thoi-van', muc: '6. Thời vận' },
  ]);
  assert.equal(taoMucLuc(noiDung), '<a href="#tom-tat">Tóm tắt</a><a href="#la-so">Lá số</a><a href="#tinh-cach">1. Tính cách</a><a href="#thoi-van">6. Thời vận</a>');
  const html = ghepBaoCao(KHUNG, noiDung, TUY_CHON);
  assert.ok(html.includes('<nav aria-label="Mục lục"><a href="#tom-tat">Tóm tắt</a><a href="#la-so">Lá số</a>'));
});

test('Section thiếu id hoặc data-muc, trùng id, hoặc không có section nào: báo lỗi nêu rõ', () => {
  const thieu = '<section id="a" data-muc="A"></section>\n<section id="b"></section>\n<section class="x" data-muc="C"></section>\n<section></section>';
  assert.throws(() => timSection(thieu), (e) => {
    assert.ok(e instanceof LoiGhep);
    assert.ok(e.message.includes('Section thứ 2 thiếu data-muc: <section id="b">'));
    assert.ok(e.message.includes('Section thứ 3 thiếu id: <section class="x" data-muc="C">'));
    assert.ok(e.message.includes('Section thứ 4 thiếu id và data-muc'));
    return true;
  });
  assert.throws(() => timSection('<section id="a" data-muc="A"></section><section data-muc="B" id="a"></section>'), (e) => e instanceof LoiGhep && e.message.includes('trùng id "a"'));
  assert.throws(() => timSection('<div>không có mục nào</div>'), (e) => e instanceof LoiGhep && e.message.includes('Không tìm thấy'));
  assert.throws(() => timSection('<section id="" data-muc="A"></section>'), LoiGhep);
});

test('Từ chối nội dung còn gạch dài hoặc chữ Hán', () => {
  const mau = (chen) => `<section id="a" data-muc="A"><p>Chữ ${chen} thử</p></section>`;
  assert.throws(() => ghepBaoCao(KHUNG, mau(GACH_DAI), TUY_CHON), (e) => e instanceof LoiGhep && e.message.includes('gạch dài'));
  assert.throws(() => ghepBaoCao(KHUNG, mau(GACH_VUA), TUY_CHON), (e) => e instanceof LoiGhep && e.message.includes('gạch dài'));
  assert.throws(() => ghepBaoCao(KHUNG, mau(CHU_HAN), TUY_CHON), (e) => e instanceof LoiGhep && e.message.includes('chữ Hán'));
  assert.ok(ghepBaoCao(KHUNG, mau('thường'), TUY_CHON).includes('Chữ thường thử'));
});

test('Tệp script và tệp khung không chứa ký tự gạch dài; khung chỉ định kiểu cho thẻ con trực tiếp', () => {
  const cam = new RegExp(`[${GACH_VUA}${GACH_DAI}]`);
  assert.ok(!cam.test(readFileSync(SCRIPT, 'utf8')));
  assert.ok(!cam.test(KHUNG));
  assert.ok(KHUNG.includes('.tru > div{'));
  assert.ok(!/\.tru div\{/.test(KHUNG));
});

test('Chạy qua dòng lệnh: ghép ra tệp, không ghi đè khi thiếu --ghi-de, báo lỗi khi thiếu cờ', () => {
  // Thư mục và tên tệp cố định trong thư mục tạm của hệ thống: mỗi lần chạy ghi đè đúng hai tệp này, không tạo thêm.
  const thuMuc = join(tmpdir(), 'huyen-hoc-ai-kiem-thu');
  mkdirSync(thuMuc, { recursive: true });
  const fragment = join(thuMuc, 'fragment-ghep-bao-cao.html');
  const out = join(thuMuc, 'ket-qua-ghep-bao-cao.html');
  const noiDung = '<section data-muc="Lá số" id="la-so" class="x">\n  <h2>Lá số</h2>\n  <div class="tru"><div><span class="ten">Năm</span><div class="cc">Canh Ngọ</div></div></div>\n  <p>Chi phí $100, mẫu $& giữ nguyên.</p>\n</section>\n';
  writeFileSync(fragment, noiDung, 'utf8');

  const lan1 = chayScript('--noi-dung', fragment, '--out', out, '--tieu-de', 'Bát Tự của A & B', '--phu-de', 'Nữ, 08/09/1988', '--ghi-de');
  assert.equal(lan1.ma, 0, lan1.err);
  const html = readFileSync(out, 'utf8');
  assert.ok(html.includes(noiDung));
  assert.ok(html.includes('<title>Bát Tự của A &amp; B</title>'));
  assert.ok(html.includes('<a href="#la-so">Lá số</a>'));
  assert.ok(!/\{\{[A-Z_]+\}\}/.test(html));

  const lan2 = chayScript('--noi-dung', fragment, '--out', out, '--tieu-de', 'Khác', '--phu-de', 'Khác');
  assert.equal(lan2.ma, 2);
  assert.ok(lan2.err.includes('Tệp đã có'));
  assert.equal(readFileSync(out, 'utf8'), html);

  const thieuCo = chayScript('--noi-dung', fragment, '--out', out, '--tieu-de', 'X');
  assert.equal(thieuCo.ma, 2);
  assert.ok(thieuCo.err.includes('Thiếu --phu-de'));

  writeFileSync(fragment, '<section id="a"><h2>A</h2></section>', 'utf8');
  const thieuMuc = chayScript('--noi-dung', fragment, '--out', out, '--tieu-de', 'X', '--phu-de', 'Y', '--ghi-de');
  assert.equal(thieuMuc.ma, 2);
  assert.ok(thieuMuc.err.includes('Section thứ 1 thiếu data-muc'));
  assert.equal(readFileSync(out, 'utf8'), html);
});
