// Bảng gợi ý dụng thần 18 loại (V10 mục VI), hệ Dụng Nguyên Kỵ Cừu Nhàn (V10 mục IX, XXVIII) và khối văn bản xuatVanBan.
// Kỳ vọng của bảng 18 loại chép tay từ V10 mục VI của repo luan-que-kinh-dich
// (src/ai/reasoning-protocol.ts, commit dd29def), không đọc lại từ lib.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  lapQue, xuatVanBan, BANG_DUNG_THAN, BI_DANH_CAU_HOI, LOAI_CAU_HOI_18, traCauHoi, chuanDungThan,
} from '../../lib/kinh-dich/index.js';

const cc = (thang, ngay) => ({ thang: { can: thang[0], chi: thang[1] }, ngay: { can: ngay[0], chi: ngay[1] } });
const lucHao = (hao, thang, ngay, them = {}) => lapQue({ phuong_phap: 'luc-hao', hao, can_chi: cc(thang, ngay), ...them });
const THUAN_CAN = ['duong', 'duong', 'duong', 'duong', 'duong', 'duong'];
// Sơn Thủy Mông động hào 2 (ca Tăng San 1 của lap-que.test.js): cung Ly, không có Thê Tài, Thê Tài Dậu phục dưới hào 4.
const mong = (them = {}) => lucHao(['am', 'duong-dong', 'am', 'am', 'am', 'duong'], ['Bính', 'Dần'], ['Giáp', 'Thìn'], them);

// 18 loại theo thứ tự V10 mục VI; giá trị: dụng thần chính, hoặc null khi V10 ghi dụng thần tùy giới, vật, mục tiêu, người.
const KY_VONG_18 = [
  ['cong-viec', 'Quan Quỷ'], ['tim-viec', 'Quan Quỷ'], ['luong-thuong', 'Thê Tài'], ['kinh-doanh', 'Thê Tài'],
  ['tinh-cam', null], ['hon-nhan', null], ['tien-bac', 'Thê Tài'], ['no-nan', 'Thê Tài'], ['thi-cu', null],
  ['giay-to', 'Phụ Mẫu'], ['benh-tat', null], ['kien-tung', 'Quan Quỷ'], ['tim-do', 'Thê Tài'], ['nha-dat', null],
  ['xuat-hanh', null], ['hop-tac', null], ['tin-tuc', null], ['nhieu-muc-tieu', null],
];
const KY_VONG_NHANH = {
  'tinh-cam-nam': 'Thê Tài', 'tinh-cam-nu': 'Quan Quỷ', 'hon-nhan-nam': 'Thê Tài', 'hon-nhan-nu': 'Quan Quỷ',
  'thi-cu-bai-vo': 'Phụ Mẫu', 'thi-cu-do-dat': 'Quan Quỷ', 'benh-nang-khong': 'Quan Quỷ', 'chua-khoi-khong': 'Tử Tôn',
  'tim-do-giay-to': 'Phụ Mẫu', 'tim-do-xe': 'Phụ Mẫu', 'tim-do-thu-cung': 'Tử Tôn',
  'nha-dat-giay-to': 'Phụ Mẫu', 'nha-dat-mua-ban': 'Thê Tài', 'nha-dat-noi-o': 'Phụ Mẫu',
  'xuat-hanh-cong-viec': 'Quan Quỷ', 'xuat-hanh-kiem-tien': 'Thê Tài', 'xuat-hanh-hoc-giay-to': 'Phụ Mẫu', 'xuat-hanh-an-toan': 'Thế',
  'hop-tac-kiem-tien': 'Thê Tài', 'hop-tac-hop-dong': 'Phụ Mẫu', 'hop-tac-cong-viec': 'Quan Quỷ',
  'tin-tuc-cha-me': 'Phụ Mẫu', 'tin-tuc-anh-em': 'Huynh Đệ', 'tin-tuc-con-cai': 'Tử Tôn', 'tin-tuc-chong': 'Quan Quỷ', 'tin-tuc-vo': 'Thê Tài',
};
// 13 khóa của bảng kinh-dich/1: dụng thần đầu tiên phải giữ nghĩa cũ, trừ chỗ V10 nói khác (ghi ở README).
const KHOA_CU = {
  'cau-tai': 'Thê Tài', 'cong-danh': 'Quan Quỷ', 'thi-cu': 'Phụ Mẫu', 'van-thu': 'Phụ Mẫu', 'cha-me': 'Phụ Mẫu',
  'con-cai': 'Tử Tôn', 'anh-em': 'Huynh Đệ', 'hon-nhan-nam': 'Thê Tài', 'hon-nhan-nu': 'Quan Quỷ',
  'benh-tat': 'Quan Quỷ', 'kien-tung': 'Quan Quỷ', 'tim-do-mat': 'Thê Tài', 'ban-than': 'Thế',
};

test('bảng dụng thần đủ 18 loại theo thứ tự V10 mục VI', () => {
  assert.deepEqual(LOAI_CAU_HOI_18, KY_VONG_18.map(([k]) => k));
  KY_VONG_18.forEach(([khoa, chinh], i) => {
    const d = BANG_DUNG_THAN[khoa];
    assert.equal(d.stt, i + 1, khoa);
    assert.ok(d.mo_ta && Array.isArray(d.phu_tro), khoa);
    if (chinh) {
      assert.deepEqual(d.dung_than, [chinh], khoa);
      assert.ok(!d.can_chon_nhanh, khoa);
    } else {
      assert.equal(d.can_chon_nhanh, true, khoa);
      assert.ok(d.ghi_chu, `${khoa} cần ghi chú phân nhánh`);
    }
  });
});

test('các nhánh: bệnh tật, nhà đất, xuất hành, hợp tác, tin tức, tình cảm, hôn nhân, thi cử, tìm đồ', () => {
  for (const [khoa, chinh] of Object.entries(KY_VONG_NHANH)) {
    const d = BANG_DUNG_THAN[khoa];
    assert.ok(d, `thiếu nhánh ${khoa}`);
    assert.deepEqual(d.dung_than, [chinh], khoa);
    assert.ok(d.thuoc && BANG_DUNG_THAN[d.thuoc].nhanh.includes(khoa), `${khoa} phải nằm trong nhanh của ${d.thuoc}`);
    assert.equal(d.stt, BANG_DUNG_THAN[d.thuoc].stt);
  }
  // Mọi khóa nhánh khai báo ở loại chính đều tồn tại và đã có kỳ vọng ở trên.
  for (const khoa of LOAI_CAU_HOI_18) for (const n of BANG_DUNG_THAN[khoa].nhanh ?? []) assert.ok(n in KY_VONG_NHANH, `nhánh ${n} chưa có kỳ vọng`);
  assert.deepEqual(BANG_DUNG_THAN['benh-tat'].nhanh, ['benh-nang-khong', 'chua-khoi-khong']);
  assert.deepEqual(BANG_DUNG_THAN['chua-khoi-khong'].phu_tro.map((p) => p.than), ['Thế', 'Quan Quỷ']);
  assert.deepEqual(BANG_DUNG_THAN['xuat-hanh-an-toan'].phu_tro.map((p) => p.than), ['Ứng', 'Phụ Mẫu', 'Quan Quỷ']);
  assert.deepEqual(BANG_DUNG_THAN['nha-dat-noi-o'].phu_tro.map((p) => p.than), ['Thế', 'Hào 2', 'Hào 4']);
});

test('13 khóa cũ vẫn dùng được (bí danh hoặc giữ nguyên)', () => {
  assert.deepEqual(BI_DANH_CAU_HOI, { 'cau-tai': 'tien-bac', 'cong-danh': 'cong-viec', 'van-thu': 'giay-to', 'tim-do-mat': 'tim-do' });
  for (const [khoa, dung] of Object.entries(KHOA_CU)) {
    assert.ok(traCauHoi(khoa), khoa);
    const r = lucHao(THUAN_CAN, ['Bính', 'Dần'], ['Giáp', 'Tý'], { loai_cau_hoi: khoa });
    const dx = r.goi_y_dung_than.de_xuat;
    assert.equal(dx.loai_cau_hoi, khoa);
    assert.equal(dx.khoa_chuan, BI_DANH_CAU_HOI[khoa] ?? khoa);
    assert.equal(dx.lua_chon[0].dung_than, dung, khoa);
    assert.ok(!r.canh_bao.some((x) => x.includes('không có trong bảng tra')), khoa);
  }
  assert.equal(traCauHoi('khong-co'), null);
  const la = lucHao(THUAN_CAN, ['Bính', 'Dần'], ['Giáp', 'Tý'], { loai_cau_hoi: 'khong-co' });
  assert.equal(la.goi_y_dung_than.de_xuat, null);
  assert.equal(la.he_dung_than, null);
  assert.ok(la.canh_bao.some((x) => x.includes('không có trong bảng tra')));
});

test('de_xuat ghi vị trí dụng thần chính và phụ trợ', () => {
  const dx = mong({ loai_cau_hoi: 'kinh-doanh' }).goi_y_dung_than.de_xuat;
  assert.equal(dx.stt, 4);
  assert.equal(dx.can_chon_nhanh, false);
  assert.deepEqual(dx.lua_chon.map((x) => [x.dung_than, x.hao, x.phuc_than]), [['Thê Tài', [], [{ chi: 'Dậu', duoi_hao: 4 }]]]);
  // Mông cung Ly (Hỏa): Dần Mộc Phụ Mẫu (hào 1, 6), Thìn Tuất Thổ Tử Tôn (hào 2, 4), Ngọ Hỏa Huynh Đệ (hào 3), Tý Thủy Quan Quỷ (hào 5).
  assert.deepEqual(dx.phu_tro.map((p) => [p.than, p.hao]), [['Tử Tôn', [2, 4]], ['Huynh Đệ', [3]], ['Phụ Mẫu', [1, 6]], ['Quan Quỷ', [5]]]);
  const noiO = mong({ loai_cau_hoi: 'nha-dat-noi-o' }).goi_y_dung_than.de_xuat;
  assert.deepEqual(noiO.phu_tro.map((p) => [p.than, p.hao]), [['Thế', [4]], ['Hào 2', [2]], ['Hào 4', [4]]]);
});

test('he_dung_than theo loại câu hỏi: dụng thần phục, đủ năm vai', () => {
  const he = mong({ loai_cau_hoi: 'cau-tai' }).he_dung_than;
  assert.equal(he.can_cu, 'cau-hoi');
  assert.equal(he.loai_cau_hoi, 'tien-bac');
  assert.deepEqual([he.dung_than.luc_than, he.dung_than.ngu_hanh, he.dung_than.hao], ['Thê Tài', 'Kim', []]);
  assert.deepEqual(he.dung_than.phuc.map((p) => [p.chi, p.duoi_hao]), [['Dậu', 4]]);
  assert.ok(['Phục hữu dụng', 'Phục vô dụng'].includes(he.dung_than.phuc[0].muc));
  // Vòng sinh: Phụ Mẫu, Huynh Đệ, Tử Tôn, Thê Tài, Quan Quỷ. Dụng Thê Tài: nguyên Tử Tôn, kỵ Huynh Đệ, cừu Phụ Mẫu, nhàn Quan Quỷ.
  assert.deepEqual([he.nguyen_than.luc_than, he.nguyen_than.ngu_hanh, he.nguyen_than.hao, he.nguyen_than.hao_dong, he.nguyen_than.phuc], ['Tử Tôn', 'Thổ', [2, 4], [2], null]);
  assert.deepEqual([he.ky_than.luc_than, he.ky_than.ngu_hanh, he.ky_than.hao], ['Huynh Đệ', 'Hỏa', [3]]);
  // Hào 2 Thìn động hóa Tỵ Hỏa: Huynh Đệ (kỵ thần) xuất hiện ở hào biến.
  assert.deepEqual(he.ky_than.hao_bien, [2]);
  assert.deepEqual([he.cuu_than.luc_than, he.cuu_than.ngu_hanh, he.cuu_than.hao], ['Phụ Mẫu', 'Mộc', [1, 6]]);
  assert.deepEqual([he.nhan_than.luc_than, he.nhan_than.ngu_hanh, he.nhan_than.hao], ['Quan Quỷ', 'Thủy', [5]]);
  assert.match(he.ghi_chu, /gợi ý/);
});

test('he_dung_than theo dung_than người luận chọn; Thế, Ứng lập theo lục thân của hào đó', () => {
  const a = mong({ dung_than: 'quan-quy' });
  assert.equal(a.dau_vao.dung_than, 'Quan Quỷ');
  assert.equal(a.he_dung_than.can_cu, 'dung-than');
  assert.deepEqual([a.he_dung_than.dung_than.luc_than, a.he_dung_than.dung_than.hao], ['Quan Quỷ', [5]]);
  assert.equal(a.he_dung_than.nguyen_than.luc_than, 'Thê Tài');
  assert.equal(a.he_dung_than.ky_than.luc_than, 'Tử Tôn');
  assert.equal(a.he_dung_than.cuu_than.luc_than, 'Huynh Đệ');
  assert.equal(a.he_dung_than.nhan_than.luc_than, 'Phụ Mẫu');
  // dung_than ưu tiên hơn loại câu hỏi.
  const b = mong({ loai_cau_hoi: 'cau-tai', dung_than: 'Phụ Mẫu' });
  assert.equal(b.he_dung_than.dung_than.luc_than, 'Phụ Mẫu');
  assert.equal(b.goi_y_dung_than.de_xuat.lua_chon[0].dung_than, 'Thê Tài');
  // Thế của Mông ở hào 4 (Tuất Thổ, Tử Tôn); cùng lục thân còn ở hào 2.
  const t = mong({ dung_than: 'Thế' }).he_dung_than;
  assert.deepEqual([t.dung_than.theo_hao, t.dung_than.luc_than, t.dung_than.hao, t.dung_than.cung_luc_than_o_hao], ['Thế', 'Tử Tôn', [4], [2]]);
  assert.equal(t.nguyen_than.luc_than, 'Huynh Đệ');
  const u = mong({ loai_cau_hoi: 'ban-than' }).he_dung_than;
  assert.equal(u.dung_than.theo_hao, 'Thế');
  assert.deepEqual(mong({ dung_than: 'ung' }).he_dung_than.dung_than.hao, [1]);
  assert.equal(chuanDungThan('the-tai'), 'Thê Tài');
  assert.throws(() => mong({ dung_than: 'Tài Bạch' }), /dung_than không hợp lệ/);
});

test('he_dung_than là null khi không có căn cứ hoặc loại câu hỏi cần chọn nhánh', () => {
  assert.equal(mong().he_dung_than, null);
  for (const khoa of ['benh-tat', 'nha-dat', 'xuat-hanh', 'hop-tac', 'tin-tuc', 'tinh-cam', 'hon-nhan', 'thi-cu', 'nhieu-muc-tieu']) {
    const r = mong({ loai_cau_hoi: khoa });
    assert.equal(r.he_dung_than, null, khoa);
    assert.ok(r.canh_bao.some((x) => x.includes('không lập he_dung_than')), khoa);
    assert.equal(r.goi_y_dung_than.de_xuat.can_chon_nhanh, true, khoa);
  }
  assert.equal(mong({ loai_cau_hoi: 'benh-nang-khong' }).he_dung_than.dung_than.luc_than, 'Quan Quỷ');
  assert.equal(mong({ loai_cau_hoi: 'chua-khoi-khong' }).he_dung_than.dung_than.luc_than, 'Tử Tôn');
});

// ----- xuatVanBan -----
const TIEU_DE = ['=== DỮ LIỆU QUẺ ===', 'QUẺ GỐC:', 'Cung quẻ:', 'Loại quẻ:', 'QUẺ BIẾN:', 'HÀO ĐỘNG:', 'THỜI GIAN:', 'Nhật Thần:', 'Nguyệt Kiến:',
  'Tuần Không:', 'Tam Hợp Cục:', 'Tam Hình:', 'Lục Hại:', 'Thần Sát:', 'VƯỢNG SUY THEO HÀO:', 'NỘI QUÁI, NGOẠI QUÁI:', 'QUẺ HỖ:',
  'HÀO BIẾN (HỒI ĐẦU, TIẾN THOÁI, HÓA KHÔNG, PHÁ, MỘ, TUYỆT):', 'TRƯỜNG SINH THEO NHẬT THẦN', 'VƯỢNG TƯỚNG HƯU TÙ TỬ THEO NGUYỆT LỆNH',
  'LỤC HỢP, LỤC XUNG GIỮA CÁC HÀO:', 'HỆ DỤNG NGUYÊN KỴ CỪU NHÀN:', 'CÁCH LẬP QUẺ:', 'QUY ƯỚC LỊCH:', 'CẢNH BÁO:', 'CHÚ GIẢI:',
  '=== HẾT DỮ LIỆU QUẺ ==='];

test('xuatVanBan: đủ tiêu đề khối theo đúng thứ tự, không chữ Hán, không gạch dài, tất định', () => {
  const q = lucHao(['duong', 'am', 'duong-dong', 'am', 'am-dong', 'duong'], ['Canh', 'Tý'], ['Bính', 'Thìn'], { loai_cau_hoi: 'cau-tai' });
  const s = xuatVanBan(q);
  let viTri = -1;
  for (const t of TIEU_DE) {
    const i = s.indexOf(t, viTri + 1);
    assert.ok(i > viTri, `thiếu hoặc sai thứ tự tiêu đề "${t}"`);
    viTri = i;
  }
  assert.ok(s.startsWith('=== DỮ LIỆU QUẺ ===\n\nQUẺ GỐC: Sơn Hỏa Bí\n'));
  assert.doesNotMatch(s, /[\u3400-\u9fff\uf900-\ufaff]/);
  assert.doesNotMatch(s, /[\u2013\u2014]/);
  assert.equal(s, xuatVanBan(q));
  assert.ok(s.includes('GỢI Ý DỤNG THẦN THEO LOẠI CÂU HỎI:'));
});

// Tên khối mà skill hội đồng gọi đích danh (skills/kinh-dich/hoi-dong/): phải có đúng chữ ở đầu dòng.
test('xuatVanBan: các tên khối skill gọi đích danh có mặt đúng chữ; khối NỘI QUÁI, NGOẠI QUÁI', () => {
  const q = lucHao(['duong', 'am', 'duong-dong', 'am', 'am-dong', 'duong'], ['Canh', 'Tý'], ['Bính', 'Thìn'], { loai_cau_hoi: 'cau-tai' });
  const s = xuatVanBan(q);
  const dong = s.split('\n');
  for (const ten of ['NỘI QUÁI, NGOẠI QUÁI', 'VƯỢNG SUY THEO HÀO', 'VƯỢNG TƯỚNG HƯU TÙ TỬ THEO NGUYỆT LỆNH', 'TRƯỜNG SINH THEO NHẬT THẦN',
    'HÀO BIẾN', 'LỤC HỢP, LỤC XUNG GIỮA CÁC HÀO', 'GỢI Ý DỤNG THẦN THEO LOẠI CÂU HỎI', 'HỆ DỤNG NGUYÊN KỴ CỪU NHÀN', 'QUY ƯỚC LỊCH',
    'CẢNH BÁO', 'CHÚ GIẢI', 'Tam Hợp Cục', 'Tam Hình', 'Lục Hại', 'Loại quẻ']) {
    assert.ok(dong.some((d) => d.startsWith(ten)), `thiếu khối "${ten}"`);
  }
  // Sơn Hỏa Bí: nội Ly (Hỏa), ngoại Cấn (Thổ); biến Phong Lôi Ích: nội Chấn (Mộc), ngoại Tốn (Mộc).
  const i = dong.indexOf('NỘI QUÁI, NGOẠI QUÁI:');
  assert.deepEqual(dong.slice(i + 1, i + 5), [
    '  Quẻ gốc (Sơn Hỏa Bí): nội quái Ly (Hỏa), ngoại quái Cấn (Thổ)',
    '  Quẻ biến (Phong Lôi Ích): nội quái Chấn (Mộc), ngoại quái Tốn (Mộc)',
    '  Quái có hào động: Hào 3 thuộc nội quái Ly, quái này hóa thành Chấn; Hào 5 thuộc ngoại quái Cấn, quái này hóa thành Tốn',
    '',
  ]);
  assert.ok(dong.includes('Loại quẻ: Lục hợp'));
  // Quẻ không thuộc loại nào vẫn có dòng Loại quẻ (Sơn Thủy Mông, Tứ thế cung Ly).
  assert.ok(xuatVanBan(mong()).includes('Loại quẻ: Không thuộc Lục xung, Lục hợp, Du hồn, Quy hồn\n'));
});

test('xuatVanBan: dòng hào, phục thần, quẻ biến 6 hào, HÀO ĐỘNG đúng vị trí (bản cũ lệch một hào)', () => {
  const q = lucHao(['duong', 'am', 'duong-dong', 'am', 'am-dong', 'duong'], ['Canh', 'Tý'], ['Bính', 'Thìn'], { loai_cau_hoi: 'cau-tai' });
  const dong = xuatVanBan(q).split('\n');
  assert.ok(dong.includes('Hào Sơ: Dương (---) Mão Mộc Quan Quỷ Chu Tước T [Rất vượng]'));
  assert.ok(dong.includes('Hào 5: Âm (- -) Tý Thủy Thê Tài Huyền Vũ Động [Suy] (Tuần Không)'));
  assert.ok(dong.includes('Hào 4: Âm (- -) Tuất Thổ Huynh Đệ Bạch Hổ Ư [Vượng]'));
  assert.ok(dong.some((d) => d.startsWith('  → Phục Thần tại Hào 3: Tử-Thân [')));
  assert.ok(dong.includes('HÀO ĐỘNG: Hào 3, Hào 5'));
  const iBien = dong.indexOf('QUẺ BIẾN: Phong Lôi Ích');
  assert.equal(dong[iBien + 1], 'Cung và loại của quẻ biến: cung Tốn (Mộc), Tam thế; không thuộc Lục xung, Lục hợp, Du hồn, Quy hồn');
  assert.deepEqual(dong.slice(iBien + 2, iBien + 8), [
    'Hào Sơ: Dương (---) Tý Thủy Thê Tài',
    'Hào 2: Âm (- -) Dần Mộc Quan Quỷ',
    'Hào 3: Âm (- -) Thìn Thổ Huynh Đệ T (hào biến)',
    'Hào 4: Âm (- -) Mùi Thổ Huynh Đệ',
    'Hào 5: Dương (---) Tỵ Hỏa Phụ Mẫu (hào biến)',
    'Hào Thượng: Dương (---) Mão Mộc Quan Quỷ Ư',
  ]);
  assert.ok(dong.includes('Nhật Thần: Bính Thìn'));
  assert.ok(dong.includes('Nguyệt Kiến: Canh Tý'));
  assert.ok(dong.includes('Tuần Không: Tý, Sửu'));
  assert.ok(dong.includes('Lục Hại: Dần-Tỵ, Mão-Thìn'));
  assert.ok(dong.includes('  - Dần-Tỵ. Nguồn: Dần (Hào Thượng); Tỵ (hào biến của Hào 5). Chỉ thành khi tính cả hào biến'));
  assert.ok(dong.includes('  - Tý-Mão (Vô lễ hình) (Tý, Mão). Nguồn: Tý (Hào 5, Nguyệt kiến); Mão (Hào Sơ)'));
  assert.ok(dong.includes('  Hào 3: Hợi Thủy Thê Tài hóa Thìn Thổ Huynh Đệ: Hồi đầu khắc; Hóa Mộ'));
  assert.ok(dong.includes('  Hào 5: Tý Thủy: Vượng'));
  assert.ok(dong.includes('  - Lục xung: Hào 3 (Hợi, động) với Hào biến của Hào 5 (Tỵ)'));
  assert.ok(dong.includes('  Dụng Thần: Thê Tài (Thủy): hiện ở Hào 3, Hào 5 (lưỡng hiện); động: Hào 3, Hào 5'));
  assert.ok(dong.includes('  Nhàn Thần (được dụng thần sinh, tiết khí dụng thần): Quan Quỷ (Mộc): hiện ở Hào Sơ, Hào Thượng (lưỡng hiện)'));
  // Không qua CLI thì không có khối quy_uoc: ghi rõ.
  assert.ok(dong.includes('  Không có (quẻ lập trực tiếp từ can chi, không qua lớp lịch).'));
});

test('xuatVanBan: quẻ tĩnh, mục trống ghi "Không có", Mai Hoa in phép tính', () => {
  const tinh = xuatVanBan(lucHao(THUAN_CAN, ['Bính', 'Dần'], ['Giáp', 'Ngọ']));
  assert.ok(tinh.includes('(Quẻ tĩnh: không có hào động, không có quẻ biến)'));
  assert.ok(!tinh.includes('QUẺ BIẾN:'));
  assert.ok(!tinh.includes('HÀO ĐỘNG:'));
  assert.ok(tinh.includes('Tam Hợp Cục: Không có'));
  assert.ok(tinh.includes('Phản Ngâm, Phục Ngâm: Không có'));
  // Bát Thuần Càn là quẻ Lục xung; quẻ tĩnh nên khối nội ngoại quái ghi quẻ biến không có.
  assert.ok(tinh.includes('Loại quẻ: Lục xung\n'));
  assert.ok(tinh.includes('NỘI QUÁI, NGOẠI QUÁI:\n  Quẻ gốc (Bát Thuần Càn): nội quái Càn (Kim), ngoại quái Càn (Kim)\n  Quẻ biến: không có\n'));
  assert.ok(tinh.includes('  Không có hào động'));
  assert.ok(tinh.includes('  Chưa lập: chưa có dụng thần xác định'));
  const mh = xuatVanBan(lapQue({ phuong_phap: 'day-so', day_so: '12345', can_chi: cc(['Bính', 'Dần'], ['Giáp', 'Tý']) }));
  assert.ok(mh.includes('  Phương pháp: Mai Hoa theo dãy số'));
  assert.ok(mh.includes('  Hào động: 3 + 12 = 15, chia 6 dư 3'));
  assert.throws(() => xuatVanBan({}), /xuatVanBan cần kết quả của lapQue/);
});
