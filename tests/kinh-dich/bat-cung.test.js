// Đối chiếu đủ 64 quẻ Bát cung (Kinh Phòng) với hai nguồn độc lập:
// 1. Bảng tĩnh của ichingshifa (kentang2017, MIT), trích vào fixtures/bat-cung-ichingshifa.json
//    bằng fixtures/tao-bang-ky-vong.py; commit 6526fe4, tra ngày 07/12/2026.
//    https://github.com/kentang2017/ichingshifa
// 2. Thuật toán "tầm thế quyết" và "nhận cung quyết" của najia (bopo, MIT), hàm set_shi_yao,
//    palace, attack, unite trong najia/utils.py, hằng CHONG, LIUHE trong najia/const.py;
//    commit 9cf1191, tra ngày 07/12/2026. https://github.com/bopo/najia
//    Phần dưới là bản chép lại logic đó sang JS để làm "trọng tài" thứ hai.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { thongTinQue, tatCaMaQue } from '../../lib/kinh-dich/bat-cung.js';

const fixture = JSON.parse(readFileSync(new URL('./fixtures/bat-cung-ichingshifa.json', import.meta.url), 'utf8'));

test('đủ 64 mã quẻ, không trùng', () => {
  const ma = tatCaMaQue();
  assert.equal(ma.length, 64);
  assert.equal(new Set(ma).size, 64);
  assert.equal(Object.keys(fixture.que).length, 64);
});

for (const [ma, kv] of Object.entries(fixture.que)) {
  test(`ichingshifa: ${ma} ${kv.thuong_quai}/${kv.ha_quai}`, () => {
    const q = thongTinQue(ma);
    assert.equal(q.thuong_quai, kv.thuong_quai);
    assert.equal(q.ha_quai, kv.ha_quai);
    assert.equal(q.cung, kv.cung);
    assert.equal(q.ngu_hanh_cung, kv.ngu_hanh_cung);
    assert.equal(q.the_he, kv.the_he);
    assert.equal(q.the, kv.the);
    // Bảng 世應排法 của ichingshifa ghi Tứ thế là Thế 4, Ứng 6, trái quy tắc Ứng cách Thế 3 hào
    // (najia: ying = shi - 3; Tăng San Bốc Dịch: Sơn Thủy Mông Thế 4 Ứng 1). Riêng Tứ thế so với quy tắc.
    if (kv.the_he === 'Tứ thế') assert.equal(q.ung, 1);
    else assert.equal(q.ung, kv.ung);
    q.hao.forEach((h, i) => {
      assert.equal(h.can, kv.hao[i].can, `hào ${i + 1} can`);
      assert.equal(h.chi, kv.hao[i].chi, `hào ${i + 1} chi`);
      assert.equal(h.ngu_hanh, kv.hao[i].ngu_hanh, `hào ${i + 1} ngũ hành`);
      assert.equal(h.luc_than, kv.hao[i].luc_than, `hào ${i + 1} lục thân`);
    });
  });
}

// ---- Trọng tài thứ hai: logic najia chép sang JS ----
const YAOS = ['111', '110', '101', '100', '011', '010', '001', '000'];
const GONG = ['Càn', 'Đoài', 'Ly', 'Chấn', 'Tốn', 'Khảm', 'Cấn', 'Khôn'];

function setShiYao(s) {
  const wai = s.slice(3);
  const nei = s.slice(0, 3);
  const shiy = (shi) => [shi, shi > 3 ? shi - 3 : shi + 3];
  if (wai[2] === nei[2]) { if (wai[1] !== nei[1] && wai[0] !== nei[0]) return shiy(2); }
  else if (wai[1] === nei[1] && wai[0] === nei[0]) return shiy(5);
  if (wai[1] === nei[1]) { if (wai[0] !== nei[0] && wai[2] !== nei[2]) return shiy(4); }
  else if (wai[0] === nei[0] && wai[2] === nei[2]) return shiy(3);
  if (wai[0] === nei[0]) { if (wai[1] !== nei[1] && wai[2] !== nei[2]) return shiy(4); }
  else if (wai[1] === nei[1] && wai[2] === nei[2]) return shiy(1);
  if (wai === nei) return shiy(6);
  return shiy(3);
}
function hon(s) {
  const wai = s.slice(3);
  const nei = s.slice(0, 3);
  if (wai[1] === nei[1]) return wai[0] !== nei[0] && wai[2] !== nei[2] ? 'Du hồn' : '';
  return wai[0] === nei[0] && wai[2] === nei[2] ? 'Quy hồn' : '';
}
function palace(s, shi) {
  const wai = s.slice(3);
  const nei = s.slice(0, 3);
  const h = hon(s);
  if (h === 'Quy hồn') return GONG[YAOS.indexOf(nei)];
  if ([1, 2, 3, 6].includes(shi)) return GONG[YAOS.indexOf(wai)];
  if ([4, 5].includes(shi) || h === 'Du hồn') {
    return GONG[YAOS.indexOf(nei.split('').map((c) => (c === '1' ? '0' : '1')).join(''))];
  }
  return null;
}
// najia CHONG: 8 quẻ thuần + Đại Tráng + Vô Vọng; LIUHE: Bĩ, Khốn, Lữ, Dự, Tiết, Bí, Phục, Thái.
const LUC_XUNG = ['Bát Thuần Càn', 'Bát Thuần Đoài', 'Bát Thuần Ly', 'Bát Thuần Chấn', 'Bát Thuần Tốn',
  'Bát Thuần Khảm', 'Bát Thuần Cấn', 'Bát Thuần Khôn', 'Lôi Thiên Đại Tráng', 'Thiên Lôi Vô Vọng'];
const LUC_HOP = ['Thiên Địa Bĩ', 'Trạch Thủy Khốn', 'Hỏa Sơn Lữ', 'Lôi Địa Dự', 'Thủy Trạch Tiết',
  'Sơn Hỏa Bí', 'Địa Lôi Phục', 'Địa Thiên Thái'];

test('najia: Thế, Ứng, cung, du hồn, quy hồn của 64 quẻ', () => {
  for (const ma of tatCaMaQue()) {
    const q = thongTinQue(ma);
    const [shi, ying] = setShiYao(ma);
    assert.equal(q.the, shi, `${q.ten} Thế`);
    assert.equal(q.ung, ying, `${q.ten} Ứng`);
    assert.equal(q.cung, palace(ma, shi), `${q.ten} cung`);
    const h = hon(ma);
    if (h) assert.equal(q.the_he, h, `${q.ten} thế hệ`);
  }
});

test('najia: danh sách quẻ lục xung, lục hợp', () => {
  const xung = [];
  const hop = [];
  for (const ma of tatCaMaQue()) {
    const q = thongTinQue(ma);
    if (q.loai.includes('Lục xung')) xung.push(q.ten);
    if (q.loai.includes('Lục hợp')) hop.push(q.ten);
  }
  assert.deepEqual(xung.sort(), [...LUC_XUNG].sort());
  assert.deepEqual(hop.sort(), [...LUC_HOP].sort());
});
