import { test } from 'node:test';
import assert from 'node:assert/strict';
import { duongSangAm, amSangDuong, thangNhuan, soNgayThangAm, tzLichAm } from '../../lib/lich/am-lich.js';
import { jdnTuNgay, ngayTuJdn } from '../../lib/lich/thien-van.js';

const tet = (nam, tz) => amSangDuong(nam, 1, 1, false, tz);

test('Tết Ất Sửu 1985: VN 21/01/1985, TQ 20/02/1985 (Wikipedia "Vietnamese calendar")', () => {
  assert.deepEqual(tet(1985, 7), { nam: 1985, thang: 1, ngay: 21 });
  assert.deepEqual(tet(1985, 8), { nam: 1985, thang: 2, ngay: 20 });
});

test('Tết Đinh Hợi 2007: VN 17/02/2007, TQ 18/02/2007 (RFA 07/02/2007; Nhân Dân)', () => {
  assert.deepEqual(tet(2007, 7), { nam: 2007, thang: 2, ngay: 17 });
  assert.deepEqual(tet(2007, 8), { nam: 2007, thang: 2, ngay: 18 });
});

test('Tết Mậu Thân 1968 miền Bắc (UTC+7): 29/01/1968 (Wikipedia)', () => {
  assert.equal(tzLichAm(1968, 'bac').tz, 7);
  assert.deepEqual(tet(1968, 7), { nam: 1968, thang: 1, ngay: 29 });
});

test('Tết 2030 và 2053: VN sớm hơn TQ 1 ngày (Nhân Dân)', () => {
  for (const nam of [2030, 2053]) {
    const vn = jdnTuNgay(...Object.values(tet(nam, 7)));
    const tq = jdnTuNgay(...Object.values(tet(nam, 8)));
    assert.equal(tq - vn, 1, `năm ${nam}`);
  }
});

test('Năm 1987: VN nhuận tháng 7, TQ nhuận tháng 6 (so thuật toán HND tz 7 với tz 8)', () => {
  assert.equal(thangNhuan(1987, 7), 7);
  assert.equal(thangNhuan(1987, 8), 6);
  assert.ok(amSangDuong(1987, 7, 1, true, 7));
  assert.equal(amSangDuong(1987, 6, 1, true, 7), null);
});

test('Năm 2004 nhuận tháng 2 (ví dụ trong bài "Thuật toán tính âm lịch" của Hồ Ngọc Đức)', () => {
  assert.equal(thangNhuan(2004, 7), 2);
});

test('duongSangAm và amSangDuong khớp nhau ở mùng 1 Tết', () => {
  assert.deepEqual(duongSangAm(2024, 2, 10, 7), { ngay: 1, thang: 1, nam: 2024, nhuan: false, tz: 7 });
  assert.deepEqual(duongSangAm(1985, 1, 21, 7), { ngay: 1, thang: 1, nam: 1985, nhuan: false, tz: 7 });
});

test('Ngày âm không tồn tại trả null, ngày dương không tồn tại ném lỗi', () => {
  assert.equal(amSangDuong(2024, 2, 1, true, 7), null); // 2024 không nhuận
  assert.equal(amSangDuong(2024, 13, 1, false, 7), null);
  // Tháng thiếu không có ngày 30
  for (let thang = 1; thang <= 12; thang++) {
    const so = soNgayThangAm(2024, thang, false, 7);
    assert.ok(so === 29 || so === 30);
    if (so === 29) assert.equal(amSangDuong(2024, thang, 30, false, 7), null);
  }
  assert.throws(() => duongSangAm(2023, 2, 29, 7), RangeError);
});

test('Quy tắc chọn tz: trước 1968 là 8, từ 1968 là 7; miền Nam 1968 đến 1975 có cảnh báo', () => {
  assert.equal(tzLichAm(1967, 'bac').tz, 8);
  assert.equal(tzLichAm(1967, 'nam').tz, 8);
  assert.equal(tzLichAm(1968, 'bac').tz, 7);
  assert.equal(tzLichAm(1968, 'bac').canhBao.length, 0);
  const nam = tzLichAm(1970, 'nam');
  assert.equal(nam.tz, 7);
  assert.equal(nam.canhBao[0].ma, 'lich_am_mien_nam_1968_1975');
  assert.equal(tzLichAm(1976, 'nam').canhBao.length, 0);
});

// Bộ sinh số giả ngẫu nhiên có hạt giống cố định để test lặp lại được (mulberry32).
function mulberry32(a) {
  return function rand() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

test('Khứ hồi dương sang âm sang dương: 1000 ngày ngẫu nhiên 1900 đến 2100, tz 7 và tz 8', () => {
  const rand = mulberry32(20261207);
  const dau = jdnTuNgay(1900, 1, 1);
  const cuoi = jdnTuNgay(2100, 12, 31);
  for (let i = 0; i < 1000; i++) {
    const jdn = dau + Math.floor(rand() * (cuoi - dau + 1));
    const g = ngayTuJdn(jdn);
    for (const tz of [7, 8]) {
      const am = duongSangAm(g.nam, g.thang, g.ngay, tz);
      assert.ok(am.ngay >= 1 && am.ngay <= 30);
      const lai = amSangDuong(am.nam, am.thang, am.ngay, am.nhuan, tz);
      assert.deepEqual(lai, g, `tz ${tz}: ${JSON.stringify(g)} -> ${JSON.stringify(am)} -> ${JSON.stringify(lai)}`);
    }
  }
});

test('Mỗi năm âm 1900 đến 2100 có 12 hoặc 13 tháng, mỗi tháng 29 hoặc 30 ngày (tz 7)', () => {
  for (let nam = 1901; nam <= 2100; nam++) {
    const nhuan = thangNhuan(nam, 7);
    let tong = 0;
    for (let thang = 1; thang <= 12; thang++) {
      const so = soNgayThangAm(nam, thang, false, 7);
      assert.ok(so === 29 || so === 30, `${nam}/${thang}`);
      tong += so;
      if (thang === nhuan) tong += soNgayThangAm(nam, thang, true, 7);
    }
    const tetNay = jdnTuNgay(...Object.values(amSangDuong(nam, 1, 1, false, 7)));
    const tetSau = jdnTuNgay(...Object.values(amSangDuong(nam + 1, 1, 1, false, 7)));
    assert.equal(tetSau - tetNay, tong, `năm ${nam}`);
  }
});
