import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  thoiDiemTietKhi, danhSachTietKhi, tietKhiQuanh, tietLenhQuanh, TEN_TIET_KHI,
} from '../../lib/lich/tiet-khi.js';
import { jdTuUT, kinhDoMatTroiBieuKien, phuongTrinhThoiGian, deltaTNgay } from '../../lib/lich/thien-van.js';

const docJson = (ten) => JSON.parse(readFileSync(new URL(`./du-lieu/${ten}`, import.meta.url), 'utf8'));
const phutLech = (jd, ref) => (jd - ref) * 1440;

test('Lập Xuân 2024 = 04/02/2024 08:27 UT (15:27 giờ Việt Nam)', () => {
  // Nguồn 1: HKO 24SolarTerms_2024.xml ghi 04/02 16:27 HKT (UTC+8) = 08:27 UT.
  // Nguồn 2: bảng thiết kế (docs/01_thiet-ke-he-thong.md), 15:27 giờ Việt Nam.
  const jd = thoiDiemTietKhi(2024, 2);
  const ref = jdTuUT(2024, 2, 4, 8, 27);
  assert.ok(Math.abs(phutLech(jd, ref)) < 1, `lệch ${phutLech(jd, ref)} phút`);
});

test('Đối chiếu 240 tiết khí 2019 đến 2028 với Đài Thiên văn Hồng Kông: lệch dưới 2 phút', () => {
  const hko = docJson('hko-tiet-khi.json');
  let lonNhat = 0;
  for (const [nam, ds] of Object.entries(hko.nam)) {
    assert.equal(ds.length, 24);
    ds.forEach((s, i) => {
      const [, m, d, h, mi] = /^(\d+)-(\d+) (\d+):(\d+)$/.exec(s).map(Number);
      const ref = jdTuUT(+nam, m, d, h - 8, mi); // HKT = UTC+8
      const lech = phutLech(thoiDiemTietKhi(+nam, i), ref);
      lonNhat = Math.max(lonNhat, Math.abs(lech));
      assert.ok(Math.abs(lech) < 2, `${nam} ${TEN_TIET_KHI[i]}: lệch ${lech.toFixed(2)} phút`);
    });
  }
  // Nguồn chỉ ghi tới phút nên sai số thực của thuật toán nhỏ hơn đáng kể
  assert.ok(lonNhat < 1, `lệch lớn nhất ${lonNhat}`);
});

test('Đối chiếu phân chí (Xuân Phân, Hạ Chí, Thu Phân, Đông Chí) 1900 đến 2100 với USNO', () => {
  const usno = docJson('usno-phan-chi.json');
  const chiSo = [5, 11, 17, 23];
  for (const [nam, ds] of Object.entries(usno.nam)) {
    ds.forEach((s, i) => {
      const [, m, d, h, mi] = /^(\d+)-(\d+) (\d+):(\d+)$/.exec(s).map(Number);
      const lech = phutLech(thoiDiemTietKhi(+nam, chiSo[i]), jdTuUT(+nam, m, d, h, mi));
      // Sau 2050, ΔT là giá trị ngoại suy, mỗi nguồn dùng mô hình khác nhau: cho phép 3 phút.
      const nguong = +nam <= 2050 ? 2 : 3;
      assert.ok(Math.abs(lech) < nguong, `${nam} ${TEN_TIET_KHI[chiSo[i]]}: lệch ${lech.toFixed(2)} phút`);
    });
  }
});

test('Kinh độ biểu kiến Mặt Trời: ví dụ 25.b của Meeus (1992-10-13 0h TD) = 199°54\'21,818"', () => {
  // Jean Meeus, Astronomical Algorithms, 2nd ed., ví dụ 25.b (phương pháp VSOP87 đầy đủ).
  const lam = kinhDoMatTroiBieuKien(2448908.5);
  const ref = 199 + 54 / 60 + 21.818 / 3600;
  assert.ok(Math.abs(lam - ref) * 3600 < 1, `lệch ${(lam - ref) * 3600}"`);
});

test('Phương trình thời gian: ví dụ 28.a của Meeus (1992-10-13 0h TD) = +13 phút 42,6 giây', () => {
  const jdUT = 2448908.5 - deltaTNgay(2448908.5);
  const E = phuongTrinhThoiGian(jdUT);
  assert.ok(Math.abs(E - (13 + 42.6 / 60)) < 0.05, `E = ${E}`);
});

test('danhSachTietKhi trả 24 mục tăng dần, tiết lệnh ở chỉ số chẵn', () => {
  for (const nam of [1900, 1955, 2000, 2100]) {
    const ds = danhSachTietKhi(nam);
    assert.equal(ds.length, 24);
    for (let i = 1; i < 24; i++) {
      const cach = ds[i].jdUT - ds[i - 1].jdUT;
      assert.ok(cach > 14 && cach < 16.5, `${nam} ${ds[i].ten}: cách ${cach} ngày`);
    }
    assert.equal(ds[0].ten, 'Tiểu Hàn');
    assert.equal(ds[2].tietLenh, true);
    assert.equal(ds[3].tietLenh, false);
    // Tiểu Hàn luôn trong tháng 1 dương lịch, Đông Chí trong tháng 12
    assert.ok(ds[0].jdUT > jdTuUT(nam, 1, 1) && ds[0].jdUT < jdTuUT(nam, 2, 1));
    assert.ok(ds[23].jdUT > jdTuUT(nam, 12, 1) && ds[23].jdUT < jdTuUT(nam + 1, 1, 1));
  }
});

test('tietKhiQuanh và tietLenhQuanh bao đúng thời điểm', () => {
  const jd = jdTuUT(2024, 2, 4, 8, 40); // sau Lập Xuân 13 phút
  const q = tietKhiQuanh(jd);
  assert.equal(q.truoc.ten, 'Lập Xuân');
  assert.equal(q.sau.ten, 'Vũ Thủy');
  assert.ok(q.truoc.jdUT <= jd && jd < q.sau.jdUT);
  const l = tietLenhQuanh(jdTuUT(2024, 2, 25));
  assert.equal(l.truoc.ten, 'Lập Xuân');
  assert.equal(l.sau.ten, 'Kinh Trập');
  const l2 = tietLenhQuanh(jdTuUT(2024, 1, 1));
  assert.equal(l2.truoc.ten, 'Đại Tuyết');
  assert.equal(l2.sau.ten, 'Tiểu Hàn');
});
