// Quy ước lịch riêng của Kinh Dịch (docs/05_kinh-dich-hoi-dong.md mục 1): lichChoQue nối lớp lịch với lapQue.
// Căn cứ quy ước: trả lời của P (người luận quẻ anh tham vấn) 07/12/2026; anh chốt 08/12/2026.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lichChoQue, tomTatLich, MAC_DINH_LICH } from '../../lib/kinh-dich/quy-uoc-lich.js';
import { lapQue } from '../../lib/kinh-dich/index.js';

const cu = JSON.parse(readFileSync(new URL('./fixtures/engine-cu-dd29def.json', import.meta.url), 'utf8'));
const ten = (x) => `${x.can} ${x.chi}`;
const ty = (s) => s.replace(/Tị/g, 'Tỵ');
const luc = (nam, thang, ngay, gio, phut, them = {}) => ({ nam, thang, ngay, gio, phut, ...them });

test('mặc định: giờ đồng hồ, đổi ngày 23:00, tháng tiết khí, năm Lập Xuân, nơi gieo mặc định Việt Nam', () => {
  assert.deepEqual(MAC_DINH_LICH, { gio: 'dong-ho', doi_ngay: '23', thang: 'tiet-khi', nam: 'lap-xuan' });
  const r = lichChoQue(luc(2026, 12, 8, 9, 30));
  const { giai_thich, ngay_lap_que, am_lich_lap_que, thang_tiet_khi, ...namKhoa } = r.quy_uoc;
  assert.deepEqual(am_lich_lap_que, { ngay: 30, thang: 10, nam: 2026, nhuan: false, can_chi_nam: 'Bính Ngọ' });
  assert.deepEqual(thang_tiet_khi, { thu_tu: 11, chi: 'Tý' });
  assert.deepEqual(namKhoa, { gio: 'dong-ho', doi_ngay: '23:00', thang: 'tiet-khi', nam_mai_hoa: 'lap-xuan', noi_gieo: 'mac-dinh-viet-nam' });
  assert.equal(ngay_lap_que, '2026-12-08');
  assert.ok(giai_thich.noi_gieo.includes('UTC+7'));
  assert.equal(r.lich.khau_kinh.gio_tinh_tru, 'dong-ho');
  assert.equal(r.lich.khau_kinh.doi_ngay, '23:00');
  assert.equal(r.lich.mui_gio.offset_phut, 420);
  const tt = tomTatLich(r.lich, r.noi_mac_dinh);
  assert.equal(tt.dia_diem.mac_dinh, true);
  assert.equal(tt.gio_mat_troi_thuc, null);
  assert.ok(!tt.canh_bao.some((c) => c.ma === 'canh_gio_dong_ho_khac_mat_troi'));
});

// 10/02/2026: sau Lập Xuân 04/02/2026, trước Tết Bính Ngọ 17/02/2026 (âm lịch còn là 23 tháng Chạp năm Ất Tỵ).
test('10/02/2026: nguyệt kiến theo tiết khí là Canh Dần dù âm lịch còn tháng Chạp', () => {
  const r = lichChoQue(luc(2026, 2, 10, 10, 0));
  assert.equal(ten(r.can_chi.thang), 'Canh Dần');
  assert.equal(ten(r.can_chi.nam), 'Bính Ngọ');
  assert.equal(ten(r.can_chi.ngay), 'Ất Mão');
  assert.deepEqual(r.am_lich, { nam_chi: 'Tỵ', thang: 12, ngay: 23, thang_nhuan: false });
  assert.deepEqual(r.mai_hoa, { so_thang: 1, thang_theo: 'tiet-khi', nam_chi: 'Ngọ', nam_theo: 'lap-xuan' });
  assert.deepEqual(r.quy_uoc.thang_tiet_khi, { thu_tu: 1, chi: 'Dần' });
});

test('--thang am-lich tái hiện số tháng âm và can tháng theo năm âm; --nam am-lich đổi năm ở mùng 1 Tết', () => {
  const a = lichChoQue(luc(2026, 2, 10, 10, 0), { thang: 'am-lich' });
  // Tháng 12 âm là tháng Sửu; năm âm Ất Tỵ khởi Mậu Dần nên tháng Sửu là Kỷ Sửu.
  assert.equal(ten(a.can_chi.thang), 'Kỷ Sửu');
  assert.equal(ten(a.can_chi.nam), 'Bính Ngọ');
  assert.deepEqual(a.mai_hoa, { so_thang: 12, thang_theo: 'am-lich', nam_chi: 'Ngọ', nam_theo: 'lap-xuan' });
  assert.equal(a.quy_uoc.thang, 'am-lich');
  assert.ok(a.canh_bao.some((x) => x.includes('--nam am-lich')));
  const b = lichChoQue(luc(2026, 2, 10, 10, 0), { thang: 'am-lich', nam: 'am-lich' });
  assert.equal(ten(b.can_chi.nam), 'Ất Tỵ');
  assert.deepEqual(b.mai_hoa, { so_thang: 12, thang_theo: 'am-lich', nam_chi: 'Tỵ', nam_theo: 'am-lich' });
  assert.equal(b.quy_uoc.nam_mai_hoa, 'am-lich');
  assert.deepEqual(b.canh_bao, []);
  const c = lichChoQue(luc(2026, 2, 10, 10, 0), { nam: 'am-lich' });
  assert.equal(ten(c.can_chi.thang), 'Canh Dần');
  assert.deepEqual(c.mai_hoa, { so_thang: 1, thang_theo: 'tiet-khi', nam_chi: 'Tỵ', nam_theo: 'am-lich' });
  assert.throws(() => lichChoQue(luc(2026, 2, 10, 10, 0), { thang: 'duong-lich' }));
});

test('Mai Hoa theo thời gian 10/02/2026 10:00: tháng tiết khí (1) khác tháng âm (12) cho quẻ khác nhau', () => {
  const que = (tc) => {
    const r = lichChoQue(luc(2026, 2, 10, 10, 0), tc);
    return lapQue({ phuong_phap: 'mai-hoa-thoi-gian', can_chi: r.can_chi, am_lich: r.am_lich, mai_hoa: r.mai_hoa });
  };
  // Tiết khí: (7 Ngọ + 1 + 23) = 31 chia 8 dư 7 (Cấn); 31 + 6 (giờ Tỵ) = 37 chia 8 dư 5 (Tốn); 37 chia 6 dư 1.
  const tk = que({});
  assert.equal(tk.que_chu.ten, 'Sơn Phong Cổ');
  assert.deepEqual(tk.hao_dong, [1]);
  assert.equal(tk.cach_lap.phep_tinh.thuong_quai, '(7 + 1 + 23) = 31, chia 8 dư 7');
  // Âm lịch cả tháng lẫn năm (như bản cũ): (6 Tỵ + 12 + 23) = 41 chia 8 dư 1 (Càn); 47 chia 8 dư 7 (Cấn); 47 chia 6 dư 5.
  const al = que({ thang: 'am-lich', nam: 'am-lich' });
  assert.equal(al.que_chu.ten, 'Thiên Sơn Độn');
  assert.deepEqual(al.hao_dong, [5]);
});

// 07/12/2026 là ngày Ất Mão, 08/12/2026 là ngày Bính Thìn (lớp lịch); âm lịch 29/10 và 30/10 năm Bính Ngọ.
test('07/12/2026 23:30: đổi ngày 23:00 ra ngày Bính Thìn và ngày âm của hôm sau; đổi ngày 00:00 ra Ất Mão', () => {
  const a = lichChoQue(luc(2026, 12, 7, 23, 30));
  assert.equal(ten(a.can_chi.ngay), 'Bính Thìn');
  assert.equal(a.can_chi.gio.chi, 'Tý');
  assert.equal(a.quy_uoc.ngay_lap_que, '2026-12-08');
  assert.deepEqual(a.am_lich, { nam_chi: 'Ngọ', thang: 10, ngay: 30, thang_nhuan: false });
  assert.equal(a.lich.am_lich.ngay, 29); // âm lịch của ngày trên đồng hồ vẫn là 29
  const b = lichChoQue(luc(2026, 12, 7, 23, 30, { doiNgay: '00' }));
  assert.equal(ten(b.can_chi.ngay), 'Ất Mão');
  assert.equal(b.quy_uoc.ngay_lap_que, '2026-12-07');
  assert.equal(b.quy_uoc.doi_ngay, '00:00');
  assert.deepEqual(b.am_lich, { nam_chi: 'Ngọ', thang: 10, ngay: 29, thang_nhuan: false });
  // 22:59 chưa đổi ngày; 00:30 hôm sau thì hai mốc cho cùng ngày.
  assert.equal(ten(lichChoQue(luc(2026, 12, 7, 22, 59)).can_chi.ngay), 'Ất Mão');
  assert.equal(ten(lichChoQue(luc(2026, 12, 8, 0, 30)).can_chi.ngay), 'Bính Thìn');
  assert.equal(ten(lichChoQue(luc(2026, 12, 8, 0, 30, { doiNgay: '00' })).can_chi.ngay), 'Bính Thìn');
});

test('tùy chọn cũ vẫn chạy: giờ mặt trời cần nơi gieo, --city, --lon kèm --vung hoặc --tz', () => {
  assert.throws(() => lichChoQue(luc(2026, 12, 7, 23, 30, { thangGio: 'mat-troi' })), (e) => e.ma === 'thieu_dia_diem');
  const a = lichChoQue(luc(2026, 12, 7, 23, 30, { thangGio: 'mat-troi', doiNgay: '00', thanhPho: 'Hà Nội' }));
  assert.equal(a.quy_uoc.gio, 'mat-troi');
  assert.equal(a.quy_uoc.noi_gieo, 'da-nhap');
  assert.equal(ten(a.can_chi.ngay), 'Ất Mão');
  assert.ok(tomTatLich(a.lich, a.noi_mac_dinh).gio_mat_troi_thuc);
  const b = lichChoQue(luc(2026, 12, 7, 23, 30, { kinhDo: 106.7, vung: 'nam' }));
  assert.equal(b.quy_uoc.noi_gieo, 'da-nhap');
  assert.equal(ten(b.can_chi.ngay), 'Bính Thìn');
  const c = lichChoQue(luc(2026, 12, 7, 23, 30, { kinhDo: 139.7, tz: 9 }));
  assert.equal(c.lich.mui_gio.offset_phut, 540);
  // Ngày nhập âm lịch: 30/10 năm Bính Ngọ là 08/12/2026.
  const d = lichChoQue(luc(2026, 10, 30, 9, 0, { amLich: true }));
  assert.equal(d.lich.duong_lich.ngay, '2026-12-08');
  assert.equal(ten(d.can_chi.ngay), 'Bính Thìn');
});

// Bản cũ (mặc định giao diện): đổi ngày lúc 23 giờ, tháng và năm theo âm lịch. Với --thang am-lich --nam am-lich,
// quy ước mới cho đúng nhật thần, nguyệt kiến, năm của bản cũ trên toàn bộ 700 ca của fixture.
test('--thang am-lich --nam am-lich tái hiện nhật thần, nguyệt kiến, năm của engine cũ trên 700 ca', () => {
  const ds = [...cu.luc_hao, ...cu.mai_hoa_thoi_gian, ...cu.mai_hoa_so, ...cu.day_so];
  assert.equal(ds.length, 700);
  let gio23 = 0;
  for (const c of ds) {
    const m = /^(\d+)-(\d+)-(\d+) (\d+):(\d+)$/.exec(c.thoi_diem).slice(1).map(Number);
    if (m[3] === 23) gio23++;
    const r = lichChoQue(luc(...m), { thang: 'am-lich', nam: 'am-lich' });
    assert.equal(ten(r.can_chi.ngay), ty(c.ngay), `${c.id} nhật thần`);
    assert.equal(ten(r.can_chi.thang), ty(c.thang), `${c.id} nguyệt kiến`);
    if (c.nam) assert.equal(ten(r.can_chi.nam), ty(c.nam), `${c.id} năm`);
    if (c.gio_chi) assert.equal(r.can_chi.gio.chi, ty(c.gio_chi), `${c.id} giờ`);
  }
  assert.ok(gio23 >= 10, `số ca gieo lúc 23 giờ: ${gio23}`);
});

test('tất định: cùng đầu vào cùng đầu ra', () => {
  const a = JSON.stringify(lichChoQue(luc(2026, 12, 7, 23, 30)));
  assert.equal(a, JSON.stringify(lichChoQue(luc(2026, 12, 7, 23, 30))));
});
