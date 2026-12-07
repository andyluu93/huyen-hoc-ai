// Đối chiếu toàn bộ vị trí sao, độ sáng, cung Mệnh, Thân, Cục, Bản Mệnh, đại hạn, tiểu hạn, Tuần, Triệt
// với lasotuvi. Kỳ vọng sinh bằng tests/tu-vi/fixtures/tao-ky-vong-lasotuvi.py
// (lasotuvi commit ace8379a3ea033674e8a9096f5b98a9e2041eace, chạy Python 3.12 ngày 07/12/2026).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { anSao, canCuaNamAm, chiCuaNamAm } from '../../lib/tu-vi/an-sao.js';
import { lapLaSoTuSo } from '../../lib/tu-vi/index.js';
import { SAO, TEN_CHI, DO_SANG } from '../../lib/tu-vi/du-lieu.js';

const KY_VONG = JSON.parse(readFileSync(new URL('./fixtures/ky-vong-lasotuvi.json', import.meta.url), 'utf8'));
const ID_THEO_MA = Object.fromEntries(SAO.map((s) => [s.ma, s.id]));
// lasotuvi viết "Đ" trong tên nạp âm bằng ký tự U+00D0; chuẩn hóa về U+0110 rồi so không phân biệt hoa thường.
const chuan = (s) => s.replace(/Ð/g, 'Đ').toLocaleLowerCase('vi');

test('Có ít nhất 10 lá số kỳ vọng từ lasotuvi', () => {
  assert.ok(KY_VONG.cac_ca.length >= 10);
});

for (const ca of KY_VONG.cac_ca) {
  const { nam_am: namAm, thang_am: thang, ngay_am: ngay, gio, gioi_tinh: gioiTinh } = ca.dau_vao;
  const ten = `${ngay}/${thang}/${namAm} giờ ${TEN_CHI[gio]} ${gioiTinh === 1 ? 'nam' : 'nữ'}`;

  test(`lasotuvi ${ten}: vị trí toàn bộ sao, Tứ Hóa, Tuần, Triệt`, () => {
    const r = anSao({ canNam: canCuaNamAm(namAm), chiNam: chiCuaNamAm(namAm), thang, ngay, gio, gioiTinh });
    assert.equal(r.cungMenh, ca.cung_menh, 'cung Mệnh');
    assert.equal(r.cungThan, ca.cung_than, 'cung Thân');
    const viTriJs = {};
    for (const [ma, c] of Object.entries(r.viTri)) viTriJs[String(ID_THEO_MA[ma])] = c;
    assert.deepEqual(Object.keys(viTriJs).sort(), Object.keys(ca.sao).sort(), 'cùng danh mục sao');
    // Khác biệt có chủ ý: lasotuvi an Thai (49) ở Tràng Sinh lùi 1 cung và Dưỡng (50) lùi 2 cung, ngược thứ tự
    // vòng Tràng Sinh (... Tuyệt, Thai, Dưỡng, Tràng Sinh). Ta theo thứ tự chuẩn, khớp iztro; ở đây kiểm là đúng phép đổi chỗ.
    for (const [id, c] of Object.entries(ca.sao)) {
      const idSo = id === '49' ? '50' : id === '50' ? '49' : id;
      assert.equal(viTriJs[idSo], c, `sao id ${id}`);
    }
    for (let c = 1; c <= 12; c++) {
      const k = ca.cung[String(c)];
      assert.equal(r.tuan.includes(c), k.tuan, `Tuần cung ${c}`);
      assert.equal(r.triet.includes(c), k.triet, `Triệt cung ${c}`);
      assert.equal(r.daiHan[c], k.dai_han, `đại hạn cung ${c}`);
      assert.equal(TEN_CHI[r.tieuHan[c]], k.tieu_han, `tiểu hạn cung ${c}`);
    }
    // Độ sáng: mọi sao có độ sáng trong lasotuvi phải khớp bảng của ta
    for (const [id, ds] of Object.entries(ca.do_sang)) {
      assert.equal(DO_SANG[id][viTriJs[id] - 1], ds, `độ sáng sao id ${id}`);
    }
    // và ngược lại: sao nào ta gán độ sáng thì lasotuvi cũng gán đúng giá trị đó
    for (const [id, c] of Object.entries(viTriJs)) {
      const ds = DO_SANG[id]?.[c - 1];
      if (ds) assert.equal(ca.do_sang[id], ds, `độ sáng sao id ${id} phía lasotuvi`);
    }
  });

  test(`lasotuvi ${ten}: Cục, Bản Mệnh, tên cung chức`, () => {
    const { laSo } = lapLaSoTuSo({ namAm, thangAm: thang, ngayAm: ngay, gio, gioiTinh: gioiTinh === 1 ? 'nam' : 'nu' });
    assert.equal(chuan(laSo.cuc.ten), chuan(ca.ten_cuc));
    assert.equal(chuan(laSo.ban_menh.nap_am), chuan(ca.ban_menh));
    for (let c = 1; c <= 12; c++) {
      assert.equal(chuan(laSo.cung[c - 1].ten_cung), chuan(ca.cung[String(c)].ten_cung), `tên cung ${c}`);
    }
  });
}
