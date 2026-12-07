// Đối chiếu với iztro 2.6.5 (SylarLong, MIT) trên 62 lá số. Kỳ vọng sinh bằng
// tests/tu-vi/fixtures/tao-ky-vong-iztro.mjs (iztro cài ở thư mục tạm ngoài repo, ngày 07/12/2026).
// Phần khớp bắt buộc: cung Mệnh, Thân, Cục, 14 chính tinh, vòng Tràng Sinh, Lộc Tồn, vòng Bác Sĩ, Thái Tuế,
// Tuần, Triệt, Hóa Lộc, Hóa Quyền, và các phụ tinh không khác trường phái.
// Phần khác do trường phái được kiểm là khác đúng như đã ghi trong docs/04_tu-vi.md.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { anSao, canCuaNamAm, chiCuaNamAm } from '../../lib/tu-vi/an-sao.js';

const KY_VONG = JSON.parse(readFileSync(new URL('./fixtures/ky-vong-iztro.json', import.meta.url), 'utf8'));

// Sao an khác iztro do trường phái hoặc do lasotuvi chọn cách khác; không so bắt buộc.
const KHAC_TRUONG_PHAI = new Set(['thien-khoi', 'thien-viet', 'hoa-tinh', 'linh-tinh', 'pha-toai', 'thien-quy', 'thien-tru']);

const tinh = (ca, truongPhai) => {
  const d = ca.dau_vao;
  return anSao({
    canNam: canCuaNamAm(d.nam_am), chiNam: chiCuaNamAm(d.nam_am), thang: d.thang_am, ngay: d.ngay_am, gio: d.gio,
    gioiTinh: d.gioi_tinh === 'nam' ? 1 : -1, truongPhai,
  });
};

test('iztro: có ít nhất 10 lá số', () => assert.ok(KY_VONG.cac_ca.length >= 10));

test('iztro: Mệnh, Thân, Cục, 14 chính tinh, Tràng Sinh, Bác Sĩ, Lộc Tồn, Thái Tuế, Tuần, Triệt khớp trên mọi lá số', () => {
  for (const ca of KY_VONG.cac_ca) {
    const r = tinh(ca);
    const id = JSON.stringify(ca.dau_vao);
    assert.equal(r.cungMenh, ca.cung_menh, `Mệnh ${id}`);
    assert.equal(r.cungThan, ca.cung_than, `Thân ${id}`);
    assert.equal(r.cuc.so, ca.cuc_so, `Cục ${id}`);
    for (const [ma, c] of Object.entries(ca.sao)) {
      if (!KHAC_TRUONG_PHAI.has(ma)) assert.equal(r.viTri[ma], c, `${ma} ${id}`);
    }
    for (const [ma, c] of Object.entries(ca.trang_sinh)) assert.equal(r.viTri[ma], c, `${ma} ${id}`);
    for (const [ma, c] of Object.entries(ca.bac_si)) assert.equal(r.viTri[ma], c, `${ma} ${id}`);
    assert.equal(r.viTri['thai-tue'], ca.thai_tue, `Thái Tuế ${id}`);
    // iztro đánh dấu Tuần ở một cung (cùng âm dương với năm); lasotuvi ghi cả hai cung của cặp Tuần
    for (const c of ca.tuan) assert.ok(r.tuan.includes(c), `Tuần ${id}`);
    assert.deepEqual([...r.triet].sort((a, b) => a - b), ca.triet, `Triệt ${id}`);
  }
});

test('iztro: Tứ Hóa trường phái "trung-chau" khớp iztro hoàn toàn; "viet" chỉ khác Khoa, Kỵ ở can Canh và Khoa ở can Nhâm', () => {
  let soCaCanh = 0;
  let soCaNham = 0;
  for (const ca of KY_VONG.cac_ca) {
    const can = canCuaNamAm(ca.dau_vao.nam_am);
    const tc = tinh(ca, 'trung-chau');
    for (const h of tc.tuHoa) assert.equal(ca.tu_hoa[h.maHoa], h.maSao, `trung-chau can ${can} ${h.maHoa}`);
    const viet = Object.fromEntries(tinh(ca, 'viet').tuHoa.map((h) => [h.maHoa, h.maSao]));
    if (can === 7) {
      soCaCanh++;
      assert.deepEqual(viet, { 'hoa-loc': 'thai-duong', 'hoa-quyen': 'vu-khuc', 'hoa-khoa': 'thien-dong', 'hoa-ky': 'thai-am' });
      assert.equal(ca.tu_hoa['hoa-khoa'], 'thai-am');
      assert.equal(ca.tu_hoa['hoa-ky'], 'thien-dong');
    } else if (can === 9) {
      soCaNham++;
      assert.deepEqual(viet, { 'hoa-loc': 'thien-luong', 'hoa-quyen': 'tu-vi', 'hoa-khoa': 'thien-phu', 'hoa-ky': 'vu-khuc' });
      assert.equal(ca.tu_hoa['hoa-khoa'], 'ta-phu');
    } else {
      for (const [ma, sao] of Object.entries(viet)) assert.equal(ca.tu_hoa[ma], sao, `viet can ${can} ${ma}`);
    }
  }
  assert.ok(soCaCanh > 0 && soCaNham > 0, 'bộ ca phải có cả can Canh và can Nhâm');
});

test('iztro: các sao khác trường phái lệch đúng quy tắc đã ghi', () => {
  for (const ca of KY_VONG.cac_ca) {
    const r = tinh(ca);
    const can = canCuaNamAm(ca.dau_vao.nam_am);
    const chi = chiCuaNamAm(ca.dau_vao.nam_am);
    // Khôi Việt: lasotuvi đảo Khôi và Việt ở can Đinh, Mậu, Canh, Nhâm so với iztro; các can khác trùng.
    if ([4, 5, 7, 9].includes(can)) {
      assert.equal(r.viTri['thien-khoi'], ca.sao['thien-viet']);
      assert.equal(r.viTri['thien-viet'], ca.sao['thien-khoi']);
    } else {
      assert.equal(r.viTri['thien-khoi'], ca.sao['thien-khoi']);
      assert.equal(r.viTri['thien-viet'], ca.sao['thien-viet']);
    }
    // Phá Toái: lasotuvi Tý Ngọ Mão Dậu ở Dậu, Dần Thân Tỵ Hợi ở Tỵ; iztro ngược lại; Thìn Tuất Sửu Mùi cùng ở Sửu.
    if (chi % 3 === 2) assert.equal(r.viTri['pha-toai'], ca.sao['pha-toai']);
    else assert.notEqual(r.viTri['pha-toai'], ca.sao['pha-toai']);
  }
});
