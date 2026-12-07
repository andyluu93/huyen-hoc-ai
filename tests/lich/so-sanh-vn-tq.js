#!/usr/bin/env node
// Liệt kê các tháng âm lịch Việt Nam (thuật toán Hồ Ngọc Đức, tz 7) khác lịch tính theo tz 8
// (cùng thuật toán, kinh tuyến 120° Đông, xấp xỉ lịch Trung Quốc) từ năm 1968 tới 2100.
// Chạy: node tests/lich/so-sanh-vn-tq.js  (ghi đè docs/02_thang-am-lich-vn-khac-tq.md)

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { duongSangAm, amSangDuong, thangNhuan } from '../../lib/lich/am-lich.js';
import { jdnTuNgay, ngayTuJdn } from '../../lib/lich/thien-van.js';
import { canChiCuaNam } from '../../lib/lich/can-chi.js';

const NAM_DAU = 1968;
const NAM_CUOI = 2100;
const p2 = (n) => String(n).padStart(2, '0');
const chuoiNgay = (g) => (g ? `${p2(g.ngay)}/${p2(g.thang)}/${g.nam}` : 'không có');

// Tất cả các tháng âm (theo tz) bắt đầu trong khoảng năm dương [NAM_DAU, NAM_CUOI].
function cacThang(tz) {
  const ds = [];
  const dau = jdnTuNgay(NAM_DAU, 1, 1);
  const cuoi = jdnTuNgay(NAM_CUOI, 12, 31);
  for (let jdn = dau; jdn <= cuoi; jdn++) {
    const g = ngayTuJdn(jdn);
    const am = duongSangAm(g.nam, g.thang, g.ngay, tz);
    if (am.ngay === 1) ds.push({ khoa: `${am.nam}-${am.thang}-${am.nhuan ? 'n' : ''}`, am, jdn });
  }
  return ds;
}

const vn = cacThang(7);
const tq = new Map(cacThang(8).map((x) => [x.khoa, x]));

const hang = [];
for (const t of vn) {
  const t8 = tq.get(t.khoa) ?? null;
  // Tháng tz 8 có thể bắt đầu trước 1968 hoặc sau 2100: tính trực tiếp
  const batDau8 = t8 ? ngayTuJdn(t8.jdn) : amSangDuong(t.am.nam, t.am.thang, 1, t.am.nhuan, 8);
  const batDau7 = ngayTuJdn(t.jdn);
  const khac = !batDau8 || jdnTuNgay(batDau8.nam, batDau8.thang, batDau8.ngay) !== t.jdn;
  if (khac) {
    const lech = batDau8 ? t.jdn - jdnTuNgay(batDau8.nam, batDau8.thang, batDau8.ngay) : null;
    hang.push({ am: t.am, batDau7, batDau8, lech });
  }
}
// Tháng nhuận chỉ có ở tz 8
const thangChiTQ = [];
for (const [khoa, t8] of tq) {
  if (!vn.some((x) => x.khoa === khoa)) thangChiTQ.push(t8);
}

const namNhuanKhac = [];
for (let nam = NAM_DAU; nam <= NAM_CUOI; nam++) {
  const a = thangNhuan(nam, 7);
  const b = thangNhuan(nam, 8);
  if (a !== b) namNhuanKhac.push({ nam, vn: a, tq: b });
}

const tenThang = (am) => `${am.thang}${am.nhuan ? ' nhuận' : ''}/${am.nam} (${canChiCuaNam(am.nam).ten})`;
const dongBang = hang.map((h) => `| ${tenThang(h.am)} | ${chuoiNgay(h.batDau7)} | ${chuoiNgay(h.batDau8)} | ${h.lech === null ? 'tháng không có ở tz 8' : (h.lech > 0 ? '+' : '') + h.lech} |`);
const tetKhac = hang.filter((h) => h.am.thang === 1 && !h.am.nhuan);

const md = `# Các tháng âm lịch Việt Nam khác lịch tz 8 (1968 đến 2100)

Sinh tự động bằng \`node tests/lich/so-sanh-vn-tq.js\`; không sửa tay.

## Phạm vi và cách so

- Lịch Việt Nam: thuật toán Hồ Ngọc Đức, múi giờ lập lịch UTC+7 (kinh tuyến 105° Đông), áp dụng từ năm 1968.
- Lịch so sánh: cùng thuật toán, múi giờ UTC+8 (kinh tuyến 120° Đông). Đây là bản xấp xỉ lịch Trung Quốc; lịch chính thức của Trung Quốc dùng lịch thiên văn chính xác hơn nên có thể lệch ở vài tháng sát ranh. Chưa có nguồn độc lập đối chiếu toàn bộ bảng này.
- Một tháng được liệt kê khi ngày mùng 1 theo tz 7 khác ngày mùng 1 của tháng cùng tên theo tz 8, hoặc tháng đó không tồn tại ở tz 8 (khác tháng nhuận).
- Cột "Lệch (ngày)": ngày mùng 1 tz 7 trừ ngày mùng 1 tz 8; số âm nghĩa là lịch Việt Nam sớm hơn.

## Tóm tắt

- Số tháng khác nhau: ${hang.length}.
- Số năm có mùng 1 Tết khác nhau: ${tetKhac.length} (${tetKhac.map((h) => h.am.nam).join(', ') || 'không có'}).
- Số năm có tháng nhuận khác nhau: ${namNhuanKhac.length}.
- Số tháng chỉ có ở tz 8 (tháng nhuận riêng): ${thangChiTQ.length}.

## Năm có tháng nhuận khác nhau

| Năm âm | Nhuận theo tz 7 (Việt Nam) | Nhuận theo tz 8 |
|---|---|---|
${namNhuanKhac.map((x) => `| ${x.nam} (${canChiCuaNam(x.nam).ten}) | ${x.vn || 'không nhuận'} | ${x.tq || 'không nhuận'} |`).join('\n')}

## Danh sách tháng khác nhau

| Tháng âm (theo tz 7) | Mùng 1 theo tz 7 | Mùng 1 cùng tên theo tz 8 | Lệch (ngày) |
|---|---|---|---|
${dongBang.join('\n')}
`;

const dich = fileURLToPath(new URL('../../docs/02_thang-am-lich-vn-khac-tq.md', import.meta.url));
writeFileSync(dich, md);
process.stdout.write(`Đã ghi ${dich}: ${hang.length} tháng khác, ${tetKhac.length} năm Tết khác, ${namNhuanKhac.length} năm nhuận khác.\n`);
