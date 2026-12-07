// Phần bổ sung của schema kinh-dich/2 (docs/05_kinh-dich-hoi-dong.md mục 2): 6 hào quẻ biến, tam hình, lục hại,
// lục hợp và lục xung giữa các hào, Vượng Tướng Hưu Tù Tử theo nguyệt lệnh, dãy số, số 0 trong Mai Hoa theo số.
// Nguồn kỳ vọng ghi ở từng nhóm ca.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lapQue } from '../../lib/kinh-dich/index.js';
import { nguyetLenh } from '../../lib/kinh-dich/phan-tich.js';

const docJson = (ten) => JSON.parse(readFileSync(new URL(`./fixtures/${ten}`, import.meta.url), 'utf8'));
const batCung = docJson('bat-cung-ichingshifa.json');
const cu = docJson('engine-cu-dd29def.json');

const tach = (s) => { const [can, chi] = s.replace(/Tị/g, 'Tỵ').split(' '); return { can, chi }; };
const ty = (s) => s.replace(/Tị/g, 'Tỵ');
const cc = (thang, ngay) => ({ thang: tach(thang), ngay: tach(ngay) });
const lucHao = (hao, thang, ngay, them = {}) => lapQue({ phuong_phap: 'luc-hao', hao, can_chi: cc(thang, ngay), ...them });

// ----- 6 hào quẻ biến -----
// Can, chi, ngũ hành, Thế Ứng của quẻ biến so với bảng tĩnh ichingshifa (cùng fixture với bat-cung.test.js).
// Lục thân tính theo cung quẻ chủ: kiểm bằng bảng sinh khắc viết lại độc lập ngay trong test.
const SINH = { Mộc: 'Hỏa', Hỏa: 'Thổ', Thổ: 'Kim', Kim: 'Thủy', Thủy: 'Mộc' };
const KHAC = { Mộc: 'Thổ', Thổ: 'Thủy', Thủy: 'Hỏa', Hỏa: 'Kim', Kim: 'Mộc' };
function lucThanKyVong(hanhHao, hanhCung) {
  if (hanhHao === hanhCung) return 'Huynh Đệ';
  if (SINH[hanhHao] === hanhCung) return 'Phụ Mẫu';
  if (SINH[hanhCung] === hanhHao) return 'Tử Tôn';
  if (KHAC[hanhCung] === hanhHao) return 'Thê Tài';
  return 'Quan Quỷ';
}
const haoTuMa = (ma, dong) => ma.split('').map((c, i) => `${c === '1' ? 'duong' : 'am'}${dong.includes(i + 1) ? '-dong' : ''}`);
const lat = (ma, dong) => ma.split('').map((c, i) => (dong.includes(i + 1) ? (c === '1' ? '0' : '1') : c)).join('');

test('que_bien.hao đủ 6 hào, khớp bảng bát cung ở 64 quẻ với mọi cách động một hào và vài cách động nhiều hào', () => {
  let dem = 0;
  const cachDong = [[1], [2], [3], [4], [5], [6], [1, 4], [2, 3, 6], [1, 2, 3, 4, 5, 6]];
  for (const ma of Object.keys(batCung.que)) {
    for (const dong of cachDong) {
      const r = lucHao(haoTuMa(ma, dong), 'Bính Dần', 'Giáp Tý');
      const kv = batCung.que[lat(ma, dong)];
      const hanhCungChu = batCung.que[ma].ngu_hanh_cung;
      assert.equal(r.que_bien.hao.length, 6);
      r.que_bien.hao.forEach((h, i) => {
        assert.equal(h.vi_tri, i + 1);
        assert.equal(h.am_duong, lat(ma, dong)[i] === '1' ? 'dương' : 'âm');
        assert.equal(h.can, kv.hao[i].can);
        assert.equal(h.chi, kv.hao[i].chi);
        assert.equal(h.ngu_hanh, kv.hao[i].ngu_hanh);
        assert.equal(h.luc_than, lucThanKyVong(kv.hao[i].ngu_hanh, hanhCungChu), `${ma} động ${dong}: lục thân hào ${i + 1} theo cung quẻ chủ`);
        // Tứ thế: bảng ichingshifa ghi Ứng 6, quy tắc Ứng cách Thế 3 hào cho Ứng 1 (xem bat-cung.test.js).
        const ung = kv.the_he === 'Tứ thế' ? 1 : kv.ung;
        assert.equal(h.the_ung, i + 1 === kv.the ? 'Thế' : i + 1 === ung ? 'Ứng' : null);
        assert.equal(h.tu_hao_dong, dong.includes(i + 1));
        if (dong.includes(i + 1)) assert.equal(r.hao[i].bien.chi, h.chi);
      });
      dem++;
    }
  }
  assert.equal(dem, 64 * 9);
  assert.equal(lucHao(haoTuMa('111111', []), 'Bính Dần', 'Giáp Tý').que_bien, null);
});

// ----- Tam hình, lục hại -----
// Kỳ vọng: engine cũ (commit dd29def) trên 500 quẻ Lục Hào, lưu ở fixtures/engine-cu-dd29def.json.
// Bản cũ chỉ xét 6 hào quẻ chủ, nhật thần, nguyệt kiến: so với trường khong_tinh_hao_bien.
test('tam hình và lục hại khớp engine cũ trên 500 ca (phạm vi không tính hào biến)', () => {
  assert.equal(cu.luc_hao.length, 500);
  let coTamHinh = 0;
  let coLucHai = 0;
  for (const c of cu.luc_hao) {
    const r = lucHao(c.hao, c.thang, c.ngay);
    const moi = r.tam_hinh.filter((t) => t.khong_tinh_hao_bien)
      .map((t) => `${t.ten}|${t.khong_tinh_hao_bien.thanh_phan.join(',')}|${t.khong_tinh_hao_bien.du_bo}`).sort();
    const kv = c.tam_hinh.map(([ten, chi, du]) => `${ty(ten)}|${chi.map(ty).join(',')}|${du}`).sort();
    assert.deepEqual(moi, kv, `${c.id} tam hình`);
    const haiMoi = r.luc_hai.filter((h) => h.khong_tinh_hao_bien).map((h) => h.cap.split(' ').sort().join('-')).sort();
    const haiKv = c.luc_hai.map((p) => ty(p).split('-').sort().join('-')).sort();
    assert.deepEqual(haiMoi, haiKv, `${c.id} lục hại`);
    if (kv.length) coTamHinh++;
    if (haiKv.length) coLucHai++;
  }
  assert.ok(coTamHinh > 100 && coLucHai > 100, `số ca có tam hình ${coTamHinh}, có lục hại ${coLucHai}`);
});

// Sơn Hỏa Bí (Mão, Sửu, Hợi, Tuất, Tý, Dần), hào 3 Hợi hóa Thìn, hào 5 Tý hóa Tỵ; ngày Bính Thìn, tháng Canh Tý.
// Kỳ vọng suy trực tiếp từ bảng nhóm hình, hại, hợp, xung.
const bi = () => lucHao(['duong', 'am', 'duong-dong', 'am', 'am-dong', 'duong'], 'Canh Tý', 'Bính Thìn');

test('tam hình, lục hại tính thêm hào biến và ghi nguồn từng chi', () => {
  const r = bi();
  assert.equal(r.que_chu.ten, 'Sơn Hỏa Bí');
  const th = Object.fromEntries(r.tam_hinh.map((t) => [t.nhom, t]));
  assert.deepEqual(Object.keys(th).sort(), ['Dần Tỵ Thân', 'Sửu Mùi Tuất', 'Thìn', 'Tý Mão'].sort());
  assert.deepEqual(th['Dần Tỵ Thân'].thanh_phan, [{ chi: 'Dần', nguon: ['Hào 6'] }, { chi: 'Tỵ', nguon: ['Hào biến 5'] }]);
  assert.equal(th['Dần Tỵ Thân'].loai, 'Tam hình');
  assert.equal(th['Dần Tỵ Thân'].du_bo, false);
  assert.equal(th['Dần Tỵ Thân'].khong_tinh_hao_bien, null);
  assert.equal(th['Dần Tỵ Thân'].co_hao_dong, true);
  assert.deepEqual(th['Sửu Mùi Tuất'].khong_tinh_hao_bien, { thanh_phan: ['Sửu', 'Tuất'], du_bo: false });
  assert.equal(th['Sửu Mùi Tuất'].co_hao_dong, false);
  assert.equal(th['Tý Mão'].loai, 'Tương hình');
  assert.deepEqual(th['Tý Mão'].thanh_phan, [{ chi: 'Tý', nguon: ['Hào 5', 'Nguyệt kiến'] }, { chi: 'Mão', nguon: ['Hào 1'] }]);
  assert.equal(th['Thìn'].loai, 'Tự hình');
  assert.deepEqual(th['Thìn'].thanh_phan, [{ chi: 'Thìn', nguon: ['Hào biến 3', 'Nhật thần'] }]);
  assert.equal(th['Thìn'].khong_tinh_hao_bien, null);
  assert.deepEqual(r.luc_hai.map((h) => [h.cap, h.khong_tinh_hao_bien]), [['Dần Tỵ', false], ['Mão Thìn', true]]);
  assert.deepEqual(r.luc_hai[1].thanh_phan, [{ chi: 'Mão', nguon: ['Hào 1'] }, { chi: 'Thìn', nguon: ['Hào biến 3', 'Nhật thần'] }]);
});

test('đủ bộ tam hình và tự hình do hai hào cùng chi', () => {
  // Thiên Trạch Lý (Tỵ, Mão, Sửu, Ngọ, Thân, Tuất), ngày Bính Tuất, tháng Tân Mùi: ca LH001 của fixture.
  const r = lucHao(['duong', 'duong', 'am', 'duong', 'duong', 'duong'], 'Tân Mùi', 'Bính Tuất');
  const smt = r.tam_hinh.find((t) => t.nhom === 'Sửu Mùi Tuất');
  assert.equal(smt.du_bo, true);
  assert.deepEqual(smt.thanh_phan.map((x) => x.chi), ['Sửu', 'Mùi', 'Tuất']);
  // Bát Thuần Càn có Thìn (hào 3) và ngày Thìn: tự hình; Ngọ chỉ có một hào, không trùng nhật nguyệt: không tự hình.
  const can = lucHao(['duong', 'duong', 'duong', 'duong', 'duong', 'duong'], 'Bính Dần', 'Giáp Thìn');
  assert.deepEqual(can.tam_hinh.filter((t) => t.loai === 'Tự hình').map((t) => t.nhom), ['Thìn']);
});

test('hop_xung_hao: lục hợp, lục xung giữa các hào, kể cả với hào biến', () => {
  const r = bi();
  assert.deepEqual(r.hop_xung_hao.map((x) => [x.loai, x.cap, x.hao, x.thanh_phan.map((t) => t.ten), x.co_hao_dong]), [
    ['Lục hợp', 'Mão Tuất', [1, 4], ['Hào 1', 'Hào 4'], false],
    ['Lục hợp', 'Sửu Tý', [2, 5], ['Hào 2', 'Hào 5'], true],
    ['Lục hợp', 'Hợi Dần', [3, 6], ['Hào 3', 'Hào 6'], true],
    ['Lục xung', 'Hợi Tỵ', [3, 5], ['Hào 3', 'Hào biến 5'], true],
    ['Lục xung', 'Tuất Thìn', [3, 4], ['Hào 4', 'Hào biến 3'], true],
  ]);
  // Quẻ lục xung tĩnh (Bát Thuần Càn): đúng ba cặp 1-4, 2-5, 3-6, không cặp nào có hào động.
  const can = lucHao(['duong', 'duong', 'duong', 'duong', 'duong', 'duong'], 'Bính Dần', 'Giáp Tý');
  assert.deepEqual(can.hop_xung_hao.map((x) => [x.loai, x.hao, x.co_hao_dong]), [
    ['Lục xung', [1, 4], false], ['Lục xung', [2, 5], false], ['Lục xung', [3, 6], false]]);
});

// ----- Vượng Tướng Hưu Tù Tử theo nguyệt lệnh -----
// Bảng mùa viết tay: đương lệnh Vượng, lệnh sinh Tướng, sinh lệnh Hưu, khắc lệnh Tù, lệnh khắc Tử;
// tháng Thìn, Tuất, Sửu, Mùi lấy lệnh Thổ (README mục Quy ước).
const BANG_NGUYET_LENH = {
  Mộc: { thang: ['Dần', 'Mão'], Mộc: 'Vượng', Hỏa: 'Tướng', Thủy: 'Hưu', Kim: 'Tù', Thổ: 'Tử' },
  Hỏa: { thang: ['Tỵ', 'Ngọ'], Hỏa: 'Vượng', Thổ: 'Tướng', Mộc: 'Hưu', Thủy: 'Tù', Kim: 'Tử' },
  Kim: { thang: ['Thân', 'Dậu'], Kim: 'Vượng', Thủy: 'Tướng', Thổ: 'Hưu', Hỏa: 'Tù', Mộc: 'Tử' },
  Thủy: { thang: ['Hợi', 'Tý'], Thủy: 'Vượng', Mộc: 'Tướng', Kim: 'Hưu', Thổ: 'Tù', Hỏa: 'Tử' },
  Thổ: { thang: ['Thìn', 'Tuất', 'Sửu', 'Mùi'], Thổ: 'Vượng', Kim: 'Tướng', Hỏa: 'Hưu', Mộc: 'Tù', Thủy: 'Tử' },
};

test('nguyet_lenh: bảng 12 tháng x 5 hành', () => {
  let dem = 0;
  for (const dong of Object.values(BANG_NGUYET_LENH)) {
    for (const thang of dong.thang) {
      for (const hanh of ['Kim', 'Mộc', 'Thủy', 'Hỏa', 'Thổ']) {
        assert.equal(nguyetLenh(hanh, thang), dong[hanh], `tháng ${thang}, hành ${hanh}`);
        dem++;
      }
    }
  }
  assert.equal(dem, 60);
});

test('hao[].nguyet_lenh, bien.nguyet_lenh, phuc_than[].nguyet_lenh', () => {
  const r = bi(); // tháng Tý, lệnh Thủy
  assert.deepEqual(r.hao.map((h) => h.nguyet_lenh), ['Tướng', 'Tù', 'Vượng', 'Tù', 'Vượng', 'Tướng']);
  assert.equal(r.hao[2].bien.nguyet_lenh, 'Tù'); // Thìn Thổ
  assert.equal(r.hao[4].bien.nguyet_lenh, 'Tử'); // Tỵ Hỏa
  assert.deepEqual(r.phuc_than.map((p) => [p.luc_than, p.chi, p.nguyet_lenh]), [['Phụ Mẫu', 'Ngọ', 'Tử'], ['Tử Tôn', 'Thân', 'Hưu']]);
});

// ----- Mai Hoa: dãy số, hai số, theo thời gian so với engine cũ -----
const ccCu = (c) => ({ ...cc(c.thang, c.ngay) });

test('day-so khớp engine cũ (layQueSoNgauNhien) trên 50 ca', () => {
  assert.equal(cu.day_so.length, 50);
  for (const c of cu.day_so) {
    const r = lapQue({ phuong_phap: 'day-so', day_so: c.day_so, can_chi: ccCu(c), gio_chi: ty(c.gio_chi) });
    assert.equal(r.que_chu.ten, c.que_chu, c.id);
    assert.deepEqual(r.hao_dong, c.hao_dong, c.id);
    assert.equal(r.que_bien.ten, c.que_bien, c.id);
  }
});

test('day-so: chia đôi, tổng bằng 0 quy thành 8, không cộng giờ, kiểm đầu vào', () => {
  // "12345": nửa đầu "12" tổng 3 (Ly), nửa sau "345" tổng 12, chia 8 dư 4 (Chấn); hào động 15 chia 6 dư 3.
  const r = lapQue({ phuong_phap: 'day-so', day_so: '12345', can_chi: cc('Bính Dần', 'Giáp Tý'), gio_chi: 'Ngọ' });
  assert.equal(r.cach_lap.phuong_phap, 'Mai Hoa theo dãy số');
  assert.equal(r.cach_lap.thuong_quai, 'Ly');
  assert.equal(r.cach_lap.ha_quai, 'Chấn');
  assert.deepEqual(r.hao_dong, [3]);
  assert.deepEqual([r.cach_lap.phep_tinh.nua_dau, r.cach_lap.phep_tinh.nua_sau, r.cach_lap.phep_tinh.tong_dau, r.cach_lap.phep_tinh.tong_sau], ['12', '345', 3, 12]);
  assert.equal(r.dau_vao.day_so, '12345');
  // "00": cả hai nửa tổng 0, lấy 8 (Khôn trên Khôn), hào động 0 chia 6 dư 0 lấy 6.
  const k = lapQue({ phuong_phap: 'day-so', day_so: '00', can_chi: cc('Bính Dần', 'Giáp Tý') });
  assert.equal(k.que_chu.ten, 'Bát Thuần Khôn');
  assert.deepEqual(k.hao_dong, [6]);
  assert.ok(k.canh_bao.some((x) => x.includes('bằng 0')));
  for (const sai of ['5', '', '12a', 123, undefined]) {
    assert.throws(() => lapQue({ phuong_phap: 'day-so', day_so: sai, can_chi: cc('Bính Dần', 'Giáp Tý') }), /Dãy số/);
  }
});

test('mai-hoa-so hai số cộng giờ khớp engine cũ (layQueBocTam) trên 50 ca', () => {
  assert.equal(cu.mai_hoa_so.length, 50);
  for (const c of cu.mai_hoa_so) {
    const r = lapQue({ phuong_phap: 'mai-hoa-so', so: c.so, can_chi: ccCu(c), gio_chi: ty(c.gio_chi) });
    assert.equal(r.que_chu.ten, c.que_chu, c.id);
    assert.deepEqual(r.hao_dong, c.hao_dong, c.id);
    assert.equal(r.que_bien.ten, c.que_bien, c.id);
  }
});

test('mai-hoa-so nhận số 0 theo cách bản cũ (dư 0 lấy 8, hào dư 0 lấy 6)', () => {
  // Bản cũ: parseInt(so) % 8, bằng 0 thì lấy 8; hào động (số giờ + a + b) % 6, bằng 0 thì lấy 6.
  const a = lapQue({ phuong_phap: 'mai-hoa-so', so: [0, 3], gio_chi: 'Mão', can_chi: cc('Bính Dần', 'Giáp Tý') });
  assert.equal(a.cach_lap.thuong_quai, 'Khôn');
  assert.equal(a.cach_lap.ha_quai, 'Ly');
  assert.deepEqual(a.hao_dong, [1]); // 0 + 3 + 4 (giờ Mão) = 7, chia 6 dư 1
  assert.ok(a.canh_bao.some((x) => x.startsWith('so[0] bằng 0')));
  const b = lapQue({ phuong_phap: 'mai-hoa-so', so: [0, 0, 0], can_chi: cc('Bính Dần', 'Giáp Tý') });
  assert.equal(b.que_chu.ten, 'Bát Thuần Khôn');
  assert.deepEqual(b.hao_dong, [6]);
  assert.throws(() => lapQue({ phuong_phap: 'mai-hoa-so', so: [-1, 3], can_chi: cc('Bính Dần', 'Giáp Tý') }));
  assert.throws(() => lapQue({ phuong_phap: 'mai-hoa-so', so: [1.5, 3], can_chi: cc('Bính Dần', 'Giáp Tý') }));
});

test('mai-hoa-thoi-gian với số tháng âm, năm âm khớp engine cũ (tinhQueMaiHoa) trên 100 ca', () => {
  assert.equal(cu.mai_hoa_thoi_gian.length, 100);
  for (const c of cu.mai_hoa_thoi_gian) {
    const am = { ...c.am_lich, nam_chi: ty(c.am_lich.nam_chi) };
    const r = lapQue({ phuong_phap: 'mai-hoa-thoi-gian', am_lich: am, can_chi: ccCu(c), gio_chi: ty(c.gio_chi) });
    assert.equal(r.que_chu.ten, c.que_chu, c.id);
    assert.deepEqual(r.hao_dong, c.hao_dong, c.id);
    assert.equal(r.que_bien.ten, c.que_bien, c.id);
    assert.deepEqual(r.dau_vao.mai_hoa, { so_thang: am.thang, thang_theo: 'am-lich', nam_chi: am.nam_chi, nam_theo: 'am-lich' });
  }
});

test('mai-hoa-thoi-gian: mai_hoa đổi số tháng và chi năm, am_lich vẫn giữ âm lịch thật', () => {
  // 10/02/2026 10:00: âm lịch 23/12 năm Ất Tỵ; tháng tiết khí là Dần (1), năm theo Lập Xuân là Bính Ngọ.
  const chung = { phuong_phap: 'mai-hoa-thoi-gian', am_lich: { nam_chi: 'Tỵ', thang: 12, ngay: 23 }, gio_chi: 'Tỵ', can_chi: cc('Canh Dần', 'Ất Mão') };
  const tietKhi = lapQue({ ...chung, mai_hoa: { so_thang: 1, thang_theo: 'tiet-khi', nam_chi: 'Ngọ', nam_theo: 'lap-xuan' } });
  // (7 + 1 + 23) = 31 chia 8 dư 7 (Cấn); 31 + 6 = 37 chia 8 dư 5 (Tốn); 37 chia 6 dư 1.
  assert.equal(tietKhi.que_chu.ten, 'Sơn Phong Cổ');
  assert.deepEqual(tietKhi.hao_dong, [1]);
  const p = tietKhi.cach_lap.phep_tinh;
  assert.deepEqual([p.so_nam_chi, p.so_thang, p.thang_am, p.ngay_am, p.thang_theo, p.nam_theo], [7, 1, 12, 23, 'tiet-khi', 'lap-xuan']);
  assert.deepEqual(tietKhi.dau_vao.am_lich, { nam_chi: 'Tỵ', thang: 12, ngay: 23 });
  const amLich = lapQue(chung);
  // (6 + 12 + 23) = 41 chia 8 dư 1 (Càn); 41 + 6 = 47 chia 8 dư 7 (Cấn); 47 chia 6 dư 5.
  assert.equal(amLich.que_chu.ten, 'Thiên Sơn Độn');
  assert.deepEqual(amLich.hao_dong, [5]);
  assert.throws(() => lapQue({ ...chung, mai_hoa: { so_thang: 13 } }));
  assert.throws(() => lapQue({ ...chung, mai_hoa: { so_thang: 1, thang_theo: 'xyz' } }));
});

// ----- Tương thích ngược -----
test('giữ nguyên mọi trường của kinh-dich/1', () => {
  const r = lucHao(['duong', 'am-dong', 'duong', 'duong', 'duong', 'duong'], 'Kỷ Mão', 'Quý Mùi', { loai_cau_hoi: 'cau-tai' });
  const khoaCu = ['schema_version', 'dau_vao', 'cach_lap', 'nhat_than', 'nguyet_kien', 'tuan_khong', 'que_chu', 'que_bien', 'que_ho',
    'hao_dong', 'hao', 'phuc_than', 'tam_hop_cuc', 'phan_ngam', 'phuc_ngam', 'than_sat', 'goi_y_dung_than', 'canh_bao'];
  for (const k of khoaCu) assert.ok(k in r, `thiếu khóa ${k}`);
  for (const k of ['tam_hinh', 'luc_hai', 'hop_xung_hao', 'he_dung_than']) assert.ok(k in r, `thiếu khóa mới ${k}`);
  const khoaHao = ['vi_tri', 'am_duong', 'can', 'chi', 'ngu_hanh', 'luc_than', 'dong', 'the_ung', 'luc_than_thu', 'tuan_khong',
    'nguyet_pha', 'nhat_xung', 'am_dong', 'nhat_pha', 'nhap_mo', 'truong_sinh', 'vuong_suy', 'bien'];
  for (const k of khoaHao) assert.ok(k in r.hao[0], `thiếu hao[].${k}`);
  for (const k of ['ten', 'ma', 'thuong_quai', 'ha_quai', 'cung', 'ngu_hanh_cung', 'the_he', 'the', 'ung', 'loai', 'ghi_chu']) assert.ok(k in r.que_bien, `thiếu que_bien.${k}`);
  for (const k of ['phuong_phap', 'hao', 'so', 'can_chi', 'am_lich', 'gio_chi', 'loai_cau_hoi']) assert.ok(k in r.dau_vao, `thiếu dau_vao.${k}`);
  for (const k of ['ghi_chu', 'de_xuat', 'bang_tra']) assert.ok(k in r.goi_y_dung_than);
  const s = JSON.stringify(r);
  assert.doesNotMatch(s, /[\u3400-\u9fff]/);
  assert.doesNotMatch(s, /[\u2013\u2014]/);
  assert.equal(s, JSON.stringify(lucHao(['duong', 'am-dong', 'duong', 'duong', 'duong', 'duong'], 'Kỷ Mão', 'Quý Mùi', { loai_cau_hoi: 'cau-tai' })));
});
