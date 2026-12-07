#!/usr/bin/env node
// Ghép phần nội dung (các thẻ <section id="..." data-muc="...">) vào khung báo cáo HTML.
// Dùng: node ghep-bao-cao.js --noi-dung <tệp fragment .html> --out <tệp .html>
//        --tieu-de "..." --phu-de "..." [--nhan "..."] [--chan-trang "..."] [--ghi-de]
// Mục lục sinh tự động từ thuộc tính data-muc của từng <section>. Không ghi đè tệp đã có trừ khi thêm --ghi-de.
import { readFileSync, writeFileSync, existsSync, mkdirSync, realpathSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const NHAN_MAC_DINH = 'Bát Tự Manh Phái · Bản đời sống';
const CHAN_TRANG_MAC_DINH = 'Bản luận dựa trên lá số lập bằng thuật toán và quy tắc Manh Phái của engine, mang tính tham khảo. Kết quả không thay cho tư vấn y tế, pháp lý hay tài chính.';
// Ký tự cấm viết bằng escape để chính tệp này không chứa chúng.
const GACH_DAI = /[\u2013\u2014]/;
const CHU_HAN = /[\u2e80-\u2fff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;

export class LoiGhep extends Error {}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Đọc thuộc tính của một thẻ mở (chuỗi nằm giữa tên thẻ và dấu >). Nhận nháy kép hoặc nháy đơn, thứ tự bất kỳ. */
function docThuocTinh(chuoi) {
  const out = {};
  for (const m of chuoi.matchAll(/([^\s"'=<>/]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
    const ten = m[1].toLowerCase();
    if (!(ten in out)) out[ten] = m[2] ?? m[3];
  }
  return out;
}

/**
 * Liệt kê các <section> trong nội dung. Thuộc tính id và data-muc được phép đứng theo thứ tự bất kỳ, xen thuộc tính khác.
 * Section thiếu id hoặc data-muc, hoặc trùng id, thì ném LoiGhep nêu rõ section nào.
 */
export function timSection(noiDung) {
  const ds = [];
  const loi = [];
  const daCo = new Set();
  let thuTu = 0;
  for (const m of noiDung.matchAll(/<section\b((?:[^>"']|"[^"]*"|'[^']*')*)>/gi)) {
    thuTu += 1;
    const tt = docThuocTinh(m[1]);
    const thieu = ['id', 'data-muc'].filter((k) => !tt[k] || !tt[k].trim());
    const the = m[0].length > 90 ? `${m[0].slice(0, 90)}...` : m[0];
    if (thieu.length) {
      loi.push(`Section thứ ${thuTu} thiếu ${thieu.join(' và ')}: ${the}`);
      continue;
    }
    if (daCo.has(tt.id)) loi.push(`Section thứ ${thuTu} trùng id "${tt.id}" với section trước: ${the}`);
    daCo.add(tt.id);
    ds.push({ id: tt.id, muc: tt['data-muc'] });
  }
  if (loi.length) throw new LoiGhep(`${loi.join('\n')}\nMỗi <section> cần đủ id="..." và data-muc="Tên ngắn" (id không trùng nhau).`);
  if (!ds.length) throw new LoiGhep('Không tìm thấy thẻ <section id="..." data-muc="..."> nào trong nội dung.');
  return ds;
}

export function taoMucLuc(noiDung) {
  return timSection(noiDung).map((s) => `<a href="#${s.id}">${s.muc}</a>`).join('');
}

/**
 * Ghép nội dung vào khung. Mọi phép thay dùng hàm thay thế trong một lượt quét,
 * nên ký tự $ trong nội dung hay tiêu đề được giữ nguyên và phần đã chèn không bị quét lại.
 * @param {string} khung nội dung tệp khung-bao-cao.html
 * @param {string} noiDung fragment gồm các thẻ <section>
 * @param {{tieuDe: string, phuDe: string, nhan?: string, chanTrang?: string}} tuyChon
 */
export function ghepBaoCao(khung, noiDung, tuyChon) {
  if (GACH_DAI.test(noiDung)) throw new LoiGhep('Nội dung còn ký tự gạch dài (U+2013 hoặc U+2014). Sửa rồi chạy lại.');
  if (CHU_HAN.test(noiDung)) throw new LoiGhep('Nội dung còn chữ Hán. Sửa rồi chạy lại.');
  const giaTri = {
    TIEU_DE: esc(tuyChon.tieuDe),
    PHU_DE: esc(tuyChon.phuDe),
    NHAN: esc(tuyChon.nhan || NHAN_MAC_DINH),
    CHAN_TRANG: esc(tuyChon.chanTrang || CHAN_TRANG_MAC_DINH),
    MUC_LUC: taoMucLuc(noiDung),
    NOI_DUNG: noiDung,
  };
  return khung.replace(/\{\{(TIEU_DE|PHU_DE|NHAN|CHAN_TRANG|MUC_LUC|NOI_DUNG)\}\}/g, (_, khoa) => giaTri[khoa]);
}

function chay(argv) {
  const opt = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) throw new LoiGhep(`Đối số lạ: ${a}`);
    const k = a.slice(2);
    if (k === 'ghi-de') { opt[k] = true; continue; }
    if (argv[i + 1] === undefined) throw new LoiGhep(`Thiếu giá trị cho --${k}`);
    opt[k] = argv[++i];
  }
  for (const k of ['noi-dung', 'out', 'tieu-de', 'phu-de']) {
    if (!opt[k]) throw new LoiGhep(`Thiếu --${k}`);
  }
  const here = dirname(realpathSync(fileURLToPath(import.meta.url)));
  const khung = readFileSync(join(here, 'khung-bao-cao.html'), 'utf8');
  const noiDung = readFileSync(resolve(opt['noi-dung']), 'utf8');
  const html = ghepBaoCao(khung, noiDung, { tieuDe: opt['tieu-de'], phuDe: opt['phu-de'], nhan: opt.nhan, chanTrang: opt['chan-trang'] });
  const out = resolve(opt.out);
  if (existsSync(out) && !opt['ghi-de']) throw new LoiGhep(`Tệp đã có: ${out}. Đổi tên (số tiếp theo) hoặc thêm --ghi-de.`);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html, 'utf8');
  console.log(out);
}

// Chỉ chạy khi được gọi trực tiếp (kể cả qua junction), không chạy khi được import để kiểm thử.
const laTepChinh = (() => {
  try {
    return !!process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
})();
if (laTepChinh) {
  try {
    chay(process.argv.slice(2));
  } catch (e) {
    console.error(e instanceof LoiGhep ? e.message : `Lỗi không mong đợi: ${e && e.message ? e.message : e}`);
    process.exit(2);
  }
}
