// Ca lập quẻ, phân tích Lục Hào. Nguồn kỳ vọng ghi ở từng ca.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lapQue } from '../../lib/kinh-dich/index.js';

const cc = (thang, ngay) => ({
  thang: { can: thang[0], chi: thang[1] },
  ngay: { can: ngay[0], chi: ngay[1] },
});
const lucHao = (hao, thang, ngay, them = {}) => lapQue({ phuong_phap: 'luc-hao', hao, can_chi: cc(thang, ngay), ...them });
const THUAN_CAN = ['duong', 'duong', 'duong', 'duong', 'duong', 'duong'];

// Ca 1, theo anh cung cấp ngày 07/12/2026, đã kiểm theo Tăng San Bốc Dịch.
// Mai Hoa theo thời gian 10/02/2024 12h: năm Giáp Thìn, tháng 1, ngày 1 âm lịch, giờ Ngọ, ngày Giáp Thìn.
// Nguyệt kiến Bính Dần: 10/02/2024 sau Lập Xuân 04/02/2024 (docs/01_thiet-ke-he-thong.md, bộ test lịch).
const maiHoaMong = () => lapQue({
  phuong_phap: 'mai-hoa-thoi-gian',
  can_chi: { nam: { can: 'Giáp', chi: 'Thìn' }, thang: { can: 'Bính', chi: 'Dần' }, ngay: { can: 'Giáp', chi: 'Thìn' } },
  am_lich: { nam_chi: 'Thìn', thang: 1, ngay: 1 },
  gio_chi: 'Ngọ',
  loai_cau_hoi: 'cau-tai',
});

test('Ca Tăng San 1: Mai Hoa 10/02/2024 ra Sơn Thủy Mông động hào 2 biến Sơn Địa Bác', () => {
  const r = maiHoaMong();
  // Cập nhật 08/12/2026: schema nâng lên kinh-dich/2 (thêm trường, giữ mọi trường cũ; docs/05_kinh-dich-hoi-dong.md mục 2).
  assert.equal(r.schema_version, 'kinh-dich/2');
  assert.equal(r.que_chu.ten, 'Sơn Thủy Mông');
  assert.deepEqual(r.hao_dong, [2]);
  assert.equal(r.que_bien.ten, 'Sơn Địa Bác');
  assert.equal(r.que_chu.cung, 'Ly');
  assert.equal(r.que_chu.the, 4);
  assert.equal(r.que_chu.ung, 1);
  assert.deepEqual(r.hao.map((h) => h.chi), ['Dần', 'Thìn', 'Ngọ', 'Tuất', 'Tý', 'Dần']);
  assert.equal(r.phuc_than.length, 1);
  assert.equal(r.phuc_than[0].luc_than, 'Thê Tài');
  assert.equal(r.phuc_than[0].chi, 'Dậu');
  assert.equal(r.phuc_than[0].duoi_hao, 4);
  assert.ok(r.tuan_khong.includes('Dần'));
  assert.equal(r.hao[0].tuan_khong, true);
  assert.equal(r.hao[5].tuan_khong, true);
  assert.equal(r.hao[0].the_ung, 'Ứng');
  assert.equal(r.hao[3].the_ung, 'Thế');
});

// Ca 2, theo anh cung cấp ngày 07/12/2026, đã kiểm theo Tăng San Bốc Dịch.
test('Ca Tăng San 2: Thiên Hỏa Đồng Nhân động hào 2 biến Càn, ngày Quý Mùi tháng Kỷ Mão', () => {
  const r = lucHao(['duong', 'am-dong', 'duong', 'duong', 'duong', 'duong'], ['Kỷ', 'Mão'], ['Quý', 'Mùi']);
  assert.equal(r.que_chu.ten, 'Thiên Hỏa Đồng Nhân');
  assert.equal(r.que_bien.ten, 'Bát Thuần Càn');
  assert.equal(r.que_chu.the, 3);
  assert.deepEqual(r.tuan_khong, ['Thân', 'Dậu']);
  assert.equal(r.hao[4].chi, 'Thân');
  assert.equal(r.hao[4].tuan_khong, true);
});

test('tuần không luôn đủ 2 chi (lỗi Set spread của repo cũ)', () => {
  const ca = [[['Giáp', 'Tý'], ['Tuất', 'Hợi']], [['Giáp', 'Thìn'], ['Dần', 'Mão']],
    [['Quý', 'Mùi'], ['Thân', 'Dậu']], [['Quý', 'Hợi'], ['Tý', 'Sửu']]];
  for (const [ngay, kv] of ca) assert.deepEqual(lucHao(THUAN_CAN, ['Bính', 'Dần'], ngay).tuan_khong, kv);
});

// Quẻ hỗ: hào 2-3-4 làm nội quái, hào 3-4-5 làm ngoại quái (định nghĩa phổ biến của Hỗ quái).
// Ký Tế hỗ Vị Tế, Càn hỗ Càn là các cặp thường dẫn trong sách Dịch; Mông hỗ Phục suy trực tiếp từ định nghĩa.
test('quẻ hỗ', () => {
  assert.equal(maiHoaMong().que_ho.ten, 'Địa Lôi Phục');
  assert.equal(lucHao(['duong', 'am', 'duong', 'am', 'duong', 'am'], ['Bính', 'Dần'], ['Giáp', 'Tý']).que_ho.ten, 'Hỏa Thủy Vị Tế');
  assert.equal(lucHao(THUAN_CAN, ['Bính', 'Dần'], ['Giáp', 'Tý']).que_ho.ten, 'Bát Thuần Càn');
});

test('hào biến: hóa không, hóa phá, hồi đầu khắc (Đồng Nhân hào 2 Sửu hóa Dần, ngày Giáp Thìn, tháng Thân)', () => {
  const r = lucHao(['duong', 'am-dong', 'duong', 'duong', 'duong', 'duong'], ['Nhâm', 'Thân'], ['Giáp', 'Thìn']);
  const b = r.hao[1].bien;
  assert.equal(b.chi, 'Dần');
  assert.equal(b.tuan_khong, true);
  assert.equal(b.hoa_khong, true);
  assert.equal(b.hoa_pha, true);
  assert.equal(b.nguyet_pha, true);
  assert.equal(b.hoi_dau, 'Hồi đầu khắc');
  assert.equal(b.hoa_tuyet, false);
});

test('hào biến: hóa tuyệt, hồi đầu sinh (Mông hào 2 Thìn Thổ hóa Tỵ; Thổ theo Thủy tuyệt tại Tỵ)', () => {
  const b = maiHoaMong().hao[1].bien;
  assert.equal(b.chi, 'Tỵ');
  assert.equal(b.hoa_tuyet, true);
  assert.equal(b.hoi_dau, 'Hồi đầu sinh');
  assert.equal(b.hoa_khong, false);
});

test('Trường Sinh 12 cung theo nhật thần (ngày Thìn)', () => {
  const r = maiHoaMong();
  assert.equal(r.hao[0].truong_sinh, 'Suy'); // Mộc sinh Hợi, đến Thìn là Suy
  assert.equal(r.hao[2].truong_sinh, 'Quan Đới'); // Hỏa sinh Dần, đến Thìn là Quan Đới
  assert.equal(r.hao[4].truong_sinh, 'Mộ'); // Thủy mộ tại Thìn
  assert.equal(r.hao[1].truong_sinh, 'Mộ'); // Thổ theo Thủy, mộ tại Thìn
});

test('Tướng Tinh theo tam hợp của chi ngày', () => {
  const tt = (ngay) => lucHao(THUAN_CAN, ['Bính', 'Dần'], ngay).than_sat.find((t) => t.ten === 'Tướng Tinh').chi[0];
  assert.equal(tt(['Giáp', 'Thìn']), 'Tý');
  assert.equal(tt(['Giáp', 'Ngọ']), 'Ngọ');
  assert.equal(tt(['Kỷ', 'Sửu']), 'Dậu');
  assert.equal(tt(['Quý', 'Mùi']), 'Mão');
});

test('ám động chỉ áp cho hào tĩnh', () => {
  // Càn tĩnh, ngày Canh Ngọ xung hào 1 Tý; tháng Hợi đồng hành nên hào vượng: ám động.
  const tinh = lucHao(THUAN_CAN, ['Tân', 'Hợi'], ['Canh', 'Ngọ']);
  assert.equal(tinh.hao[0].am_dong, true);
  // Tháng Tuất khắc Thủy, hào suy: nhật phá.
  const pha = lucHao(THUAN_CAN, ['Giáp', 'Tuất'], ['Canh', 'Ngọ']);
  assert.equal(pha.hao[0].am_dong, false);
  assert.equal(pha.hao[0].nhat_pha, true);
  // Đồng Nhân hào 2 Sửu động, ngày Quý Mùi xung: không gọi là ám động.
  const dong = lucHao(['duong', 'am-dong', 'duong', 'duong', 'duong', 'duong'], ['Kỷ', 'Mão'], ['Quý', 'Mùi']);
  assert.equal(dong.hao[1].nhat_xung, true);
  assert.equal(dong.hao[1].am_dong, false);
  assert.ok(dong.hao[1].vuong_suy.trang_thai.includes('Nhật xung hào động'));
});

test('vượng suy: cùng hành với nguyệt kiến dù khác chi vẫn được tính', () => {
  // Sơn Thủy Mông, hào 1 Dần Mộc, tháng Mão (Mộc): khác chi, cùng hành.
  const vs = lucHao(['am', 'duong', 'am', 'am', 'am', 'duong'], ['Kỷ', 'Mão'], ['Giáp', 'Thìn']);
  assert.equal(vs.que_chu.ten, 'Sơn Thủy Mông');
  assert.ok(vs.hao[0].vuong_suy.chi_tiet.includes('Đồng hành với nguyệt kiến +3'));
  // Thìn gặp tháng Tuất: cùng Thổ nhưng xung, chỉ tính nguyệt phá, không cộng đồng hành.
  const pha = lucHao(['am', 'duong', 'am', 'am', 'am', 'duong'], ['Giáp', 'Tuất'], ['Giáp', 'Tý']);
  assert.equal(pha.hao[1].nguyet_pha, true);
  assert.ok(!pha.hao[1].vuong_suy.chi_tiet.some((x) => x.startsWith('Đồng hành với nguyệt')));
});

test('tam hợp cục chỉ tính khi có hào động tham gia', () => {
  // Càn có Tý, Thìn, Thân; ngày Giáp Ngọ, tháng Dần không góp chi nào của Thủy cục.
  const tinh = lucHao(THUAN_CAN, ['Bính', 'Dần'], ['Giáp', 'Ngọ']);
  assert.equal(tinh.tam_hop_cuc.length, 0);
  const dong = lucHao(['duong-dong', 'duong', 'duong', 'duong', 'duong', 'duong'], ['Bính', 'Dần'], ['Giáp', 'Ngọ']);
  assert.equal(dong.tam_hop_cuc.length, 1);
  assert.equal(dong.tam_hop_cuc[0].ngu_hanh, 'Thủy');
});

test('phản ngâm, phục ngâm', () => {
  // Nội Càn hóa Tốn: phản ngâm quái.
  const phan = lucHao(['duong-dong', 'duong', 'duong', 'duong', 'duong', 'duong'], ['Bính', 'Dần'], ['Giáp', 'Ngọ']);
  assert.deepEqual(phan.phan_ngam.map((x) => [x.cap, x.vi_tri]), [['quái', 'Nội quái']]);
  // Nội Càn hóa Chấn (hào 2, 3 động): nạp chi giữ nguyên, phục ngâm quái và hào.
  const phuc = lucHao(['duong', 'duong-dong', 'duong-dong', 'duong', 'duong', 'duong'], ['Bính', 'Dần'], ['Giáp', 'Ngọ']);
  assert.deepEqual(phuc.phuc_ngam.map((x) => [x.cap, x.vi_tri]), [['quái', 'Nội quái'], ['hào', 2], ['hào', 3]]);
});

test('Mai Hoa theo số (quy ước: hai số cộng số giờ cho hào động; số thứ ba nếu có là hào động)', () => {
  const a = lapQue({ phuong_phap: 'mai-hoa-so', so: [3, 5], gio_chi: 'Ngọ', can_chi: cc(['Bính', 'Dần'], ['Giáp', 'Tý']) });
  assert.equal(a.que_chu.ten, 'Hỏa Phong Đỉnh');
  assert.deepEqual(a.hao_dong, [3]);
  const b = lapQue({ phuong_phap: 'mai-hoa-so', so: [3, 5, 10], can_chi: cc(['Bính', 'Dần'], ['Giáp', 'Tý']) });
  assert.deepEqual(b.hao_dong, [4]);
});

test('gợi ý dụng thần cầu tài trỏ tới phục thần khi quẻ không có Thê Tài', () => {
  const g = maiHoaMong().goi_y_dung_than;
  const lc = g.de_xuat.lua_chon[0];
  assert.equal(lc.dung_than, 'Thê Tài');
  assert.equal(lc.nguyen_than, 'Tử Tôn');
  assert.equal(lc.ky_than, 'Huynh Đệ');
  assert.deepEqual(lc.hao, []);
  assert.deepEqual(lc.phuc_than, [{ chi: 'Dậu', duoi_hao: 4 }]);
  assert.match(g.ghi_chu, /nêu lý do/);
});

test('lục thần theo can ngày', () => {
  assert.equal(maiHoaMong().hao[0].luc_than_thu, 'Thanh Long');
  const r = lucHao(THUAN_CAN, ['Bính', 'Dần'], ['Kỷ', 'Tỵ']);
  assert.deepEqual(r.hao.map((h) => h.luc_than_thu), ['Đằng Xà', 'Bạch Hổ', 'Huyền Vũ', 'Thanh Long', 'Chu Tước', 'Câu Trần']);
});

test('đầu ra tất định, không chữ Hán, không gạch dài, không trường thời gian chạy', () => {
  const s1 = JSON.stringify(maiHoaMong());
  assert.equal(s1, JSON.stringify(maiHoaMong()));
  assert.doesNotMatch(s1, /[\u4e00-\u9fff]/);
  assert.doesNotMatch(s1, /[\u2013\u2014]/);
  assert.doesNotMatch(s1, /generated_at|thoi_gian_chay/);
});

test('kiểm đầu vào', () => {
  assert.throws(() => lapQue({ phuong_phap: 'xyz', can_chi: cc(['Bính', 'Dần'], ['Giáp', 'Tý']) }));
  assert.throws(() => lapQue({ phuong_phap: 'luc-hao', hao: ['duong'], can_chi: cc(['Bính', 'Dần'], ['Giáp', 'Tý']) }));
  assert.throws(() => lapQue({ phuong_phap: 'luc-hao', hao: THUAN_CAN, can_chi: { thang: { can: 'Bính', chi: 'Dần' } } }));
  assert.throws(() => lapQue({ phuong_phap: 'mai-hoa-thoi-gian', can_chi: cc(['Bính', 'Dần'], ['Giáp', 'Tý']), gio_chi: 'Ngọ' }));
  const r = lucHao(THUAN_CAN, ['Bính', 'Dần'], ['Kỷ', 'Tị']);
  assert.equal(r.nhat_than.chi, 'Tỵ');
});
