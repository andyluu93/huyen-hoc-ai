#!/usr/bin/env node
// Ghép phần nội dung (các thẻ <section id="..." data-muc="...">) vào khung báo cáo HTML.
// Dùng: node ghep-bao-cao.js --noi-dung <tệp fragment .html> --out <tệp .html>
//        --tieu-de "..." --phu-de "..." [--nhan "..."] [--chan-trang "..."]
// Mục lục sinh tự động từ thuộc tính data-muc của từng <section>. Không ghi đè tệp đã có trừ khi thêm --ghi-de.
import { readFileSync, writeFileSync, existsSync, mkdirSync, realpathSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const opt = {};
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (!a.startsWith('--')) { console.error(`Đối số lạ: ${a}`); process.exit(2); }
  const k = a.slice(2);
  if (k === 'ghi-de') { opt[k] = true; continue; }
  opt[k] = args[++i];
}
for (const k of ['noi-dung', 'out', 'tieu-de', 'phu-de']) {
  if (!opt[k]) { console.error(`Thiếu --${k}`); process.exit(2); }
}
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const here = dirname(realpathSync(fileURLToPath(import.meta.url)));
const khung = readFileSync(join(here, 'khung-bao-cao.html'), 'utf8');
const noiDung = readFileSync(resolve(opt['noi-dung']), 'utf8');

const mucLuc = [...noiDung.matchAll(/<section\s+id="([^"]+)"\s+data-muc="([^"]+)"/g)]
  .map((m) => `<a href="#${m[1]}">${m[2]}</a>`).join('');
if (!mucLuc) { console.error('Không tìm thấy <section id="..." data-muc="..."> nào trong nội dung.'); process.exit(2); }
if (/[–—]/.test(noiDung)) { console.error('Nội dung còn ký tự gạch dài (– hoặc —). Sửa rồi chạy lại.'); process.exit(2); }
if (/[一-鿿]/.test(noiDung)) { console.error('Nội dung còn chữ Hán. Sửa rồi chạy lại.'); process.exit(2); }

const out = resolve(opt.out);
if (existsSync(out) && !opt['ghi-de']) { console.error(`Tệp đã có: ${out}. Đổi tên (số tiếp theo) hoặc thêm --ghi-de.`); process.exit(2); }
mkdirSync(dirname(out), { recursive: true });
const html = khung
  .replaceAll('{{TIEU_DE}}', esc(opt['tieu-de']))
  .replaceAll('{{PHU_DE}}', esc(opt['phu-de']))
  .replaceAll('{{NHAN}}', esc(opt.nhan || 'Bát Tự Manh Phái · Bản đời sống'))
  .replaceAll('{{CHAN_TRANG}}', esc(opt['chan-trang'] || 'Bản luận dựa trên lá số lập bằng thuật toán và quy tắc Manh Phái của engine, mang tính tham khảo. Kết quả không thay cho tư vấn y tế, pháp lý hay tài chính.'))
  .replace('{{MUC_LUC}}', mucLuc)
  .replace('{{NOI_DUNG}}', noiDung);
writeFileSync(out, html, 'utf8');
console.log(out);
