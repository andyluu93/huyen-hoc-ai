// CLI Kinh Dịch với quy ước lịch mới (docs/05_kinh-dich-hoi-dong.md mục 1) và các cờ mới của kinh-dich/2.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const CLI = fileURLToPath(new URL('../../cli/kinh-dich.js', import.meta.url));

function chayTho(...args) {
  try {
    return { ma: 0, out: execFileSync(process.execPath, [CLI, ...args], { encoding: 'utf8' }) };
  } catch (e) {
    return { ma: e.status, out: e.stdout };
  }
}
function chay(...args) {
  const r = chayTho(...args);
  return { ...r, json: JSON.parse(r.out) };
}
const LUC_HAO = ['--phuong-phap', 'luc-hao', '--hao', 'duong,am,duong-dong,am,am-dong,duong'];
const ten = (x) => `${x.can} ${x.chi}`;

test('không cần nơi gieo; JSON có khối quy_uoc với mặc định mới', () => {
  const { ma, json } = chay(...LUC_HAO, '--date', '2026-02-10', '--time', '10:00');
  assert.equal(ma, 0);
  assert.equal(json.schema_version, 'kinh-dich/2');
  const { gio, doi_ngay, thang, nam_mai_hoa, noi_gieo } = json.quy_uoc;
  assert.deepEqual({ gio, doi_ngay, thang, nam_mai_hoa, noi_gieo }, { gio: 'dong-ho', doi_ngay: '23:00', thang: 'tiet-khi', nam_mai_hoa: 'lap-xuan', noi_gieo: 'mac-dinh-viet-nam' });
  // 10/02/2026 sau Lập Xuân: nguyệt kiến Canh Dần dù âm lịch còn là tháng Chạp năm Ất Tỵ.
  assert.deepEqual(json.nguyet_kien, { can: 'Canh', chi: 'Dần', ngu_hanh: 'Mộc' });
  assert.equal(json.lich.am_lich.thang, 12);
  assert.equal(json.lich.dia_diem.mac_dinh, true);
  assert.equal(json.lich.gio_mat_troi_thuc, null);
  assert.equal(json.lich.khau_kinh.gio_tinh_tru, 'dong-ho');
});

test('07/12/2026 23:30: đổi ngày 23:00 (mặc định) ra Bính Thìn, --doi-ngay 00 ra Ất Mão', () => {
  const a = chay(...LUC_HAO, '--date', '2026-12-07', '--time', '23:30').json;
  assert.equal(ten(a.nhat_than), 'Bính Thìn');
  assert.equal(a.quy_uoc.ngay_lap_que, '2026-12-08');
  const b = chay(...LUC_HAO, '--date', '2026-12-07', '--time', '23:30', '--doi-ngay', '00').json;
  assert.equal(ten(b.nhat_than), 'Ất Mão');
  assert.equal(b.quy_uoc.doi_ngay, '00:00');
  // Mai Hoa: số ngày là ngày âm của hôm sau (30) khi đổi ngày 23:00, của hôm đó (29) khi đổi ngày 00:00.
  const m23 = chay('--phuong-phap', 'mai-hoa-thoi-gian', '--date', '2026-12-07', '--time', '23:30').json;
  assert.equal(m23.dau_vao.am_lich.ngay, 30);
  assert.equal(m23.cach_lap.phep_tinh.ngay_am, 30);
  const m00 = chay('--phuong-phap', 'mai-hoa-thoi-gian', '--date', '2026-12-07', '--time', '23:30', '--doi-ngay', '00').json;
  assert.equal(m00.dau_vao.am_lich.ngay, 29);
});

test('Mai Hoa theo thời gian 10/02/2026: tháng tiết khí 1, --thang am-lich ra tháng 12, --nam am-lich ra chi Tỵ', () => {
  const co = ['--phuong-phap', 'mai-hoa-thoi-gian', '--date', '2026-02-10', '--time', '10:00'];
  const a = chay(...co).json;
  assert.deepEqual(a.dau_vao.mai_hoa, { so_thang: 1, thang_theo: 'tiet-khi', nam_chi: 'Ngọ', nam_theo: 'lap-xuan' });
  assert.deepEqual(a.dau_vao.am_lich, { nam_chi: 'Tỵ', thang: 12, ngay: 23, thang_nhuan: false });
  assert.equal(a.que_chu.ten, 'Sơn Phong Cổ');
  const b = chay(...co, '--thang', 'am-lich').json;
  assert.equal(b.dau_vao.mai_hoa.so_thang, 12);
  assert.equal(ten(b.nguyet_kien), 'Kỷ Sửu');
  assert.equal(b.quy_uoc.thang, 'am-lich');
  const c = chay(...co, '--thang', 'am-lich', '--nam', 'am-lich').json;
  assert.equal(c.dau_vao.mai_hoa.nam_chi, 'Tỵ');
  assert.equal(ten(c.dau_vao.can_chi.nam), 'Ất Tỵ');
  assert.equal(c.que_chu.ten, 'Thiên Sơn Độn');
  assert.equal(chay(...co, '--thang', 'duong').json.loi.ma, 'doi_so_khong_hop_le');
  assert.equal(chay(...co, '--nam', 'duong').json.loi.ma, 'doi_so_khong_hop_le');
});

test('tùy chọn cũ vẫn chạy: --gio mat-troi, --doi-ngay 00, --city, --lon', () => {
  const a = chay(...LUC_HAO, '--date', '2026-12-07', '--time', '23:30', '--gio', 'mat-troi', '--doi-ngay', '00', '--city', 'Hà Nội');
  assert.equal(a.ma, 0);
  assert.deepEqual([a.json.quy_uoc.gio, a.json.quy_uoc.doi_ngay, a.json.quy_uoc.noi_gieo], ['mat-troi', '00:00', 'da-nhap']);
  assert.equal(a.json.lich.dia_diem.ten, 'Hà Nội');
  assert.ok(a.json.lich.gio_mat_troi_thuc);
  const b = chay(...LUC_HAO, '--date', '2026-12-07', '--time', '23:30', '--lon', '106.7', '--vung', 'nam');
  assert.equal(b.ma, 0);
  assert.equal(b.json.quy_uoc.noi_gieo, 'da-nhap');
  const c = chay(...LUC_HAO, '--date', '2026-12-07', '--time', '23:30', '--gio', 'mat-troi');
  assert.equal(c.ma, 2);
  assert.equal(c.json.loi.ma, 'thieu_dia_diem');
  // Ngày âm lịch nhập bằng --lunar: 30/10 năm Bính Ngọ là 08/12/2026, ngày Bính Thìn.
  const d = chay(...LUC_HAO, '--lunar', '--date', '2026-10-30', '--time', '9:00').json;
  assert.equal(ten(d.nhat_than), 'Bính Thìn');
});

test('day-so, số 0 trong mai-hoa-so, --dung-than, nhánh --cau-hoi', () => {
  const a = chay('--phuong-phap', 'day-so', '--day-so', '0912.345 678', '--date', '2026-12-08', '--time', '9:30').json;
  // "0912345678": nửa đầu "09123" tổng 15, chia 8 dư 7 (Cấn); nửa sau "45678" tổng 30, chia 8 dư 6 (Khảm); 45 chia 6 dư 3.
  assert.equal(a.dau_vao.day_so, '0912345678');
  assert.equal(a.que_chu.ten, 'Sơn Thủy Mông');
  assert.deepEqual(a.hao_dong, [3]);
  assert.equal(chay('--phuong-phap', 'day-so', '--date', '2026-12-08', '--time', '9:30').json.loi.ma, 'thieu_day_so');
  assert.equal(chay('--phuong-phap', 'day-so', '--day-so', '12ab', '--date', '2026-12-08', '--time', '9:30').json.loi.ma, 'dau_vao_que_khong_hop_le');
  assert.equal(chay(...LUC_HAO, '--day-so', '123', '--date', '2026-12-08', '--time', '9:30').json.loi.ma, 'doi_so_khong_hop_le');
  const b = chay('--phuong-phap', 'mai-hoa-so', '--so', '0,5', '--date', '2026-12-08', '--time', '9:30');
  assert.equal(b.ma, 0);
  assert.equal(b.json.cach_lap.thuong_quai, 'Khôn');
  const c = chay(...LUC_HAO, '--date', '2026-12-08', '--time', '9:30', '--dung-than', 'Quan Quỷ').json;
  assert.equal(c.he_dung_than.can_cu, 'dung-than');
  assert.equal(c.he_dung_than.dung_than.luc_than, 'Quan Quỷ');
  const d = chay(...LUC_HAO, '--date', '2026-12-08', '--time', '9:30', '--cau-hoi', 'chua-khoi-khong').json;
  assert.equal(d.he_dung_than.dung_than.luc_than, 'Tử Tôn');
  assert.equal(d.goi_y_dung_than.de_xuat.stt, 11);
  assert.equal(chay(...LUC_HAO, '--date', '2026-12-08', '--time', '9:30', '--dung-than', 'abc').json.loi.ma, 'dau_vao_que_khong_hop_le');
});

test('--van-ban in khối dữ liệu quẻ thay cho JSON; lỗi vẫn là JSON; --help liệt kê 18 loại', () => {
  const co = [...LUC_HAO, '--date', '2026-12-07', '--time', '23:30', '--cau-hoi', 'cau-tai', '--van-ban'];
  const r = chayTho(...co);
  assert.equal(r.ma, 0);
  assert.ok(r.out.startsWith('=== DỮ LIỆU QUẺ ===\n\nQUẺ GỐC: Sơn Hỏa Bí\n'));
  for (const t of ['HÀO ĐỘNG: Hào 3, Hào 5', 'Nhật Thần: Bính Thìn', 'QUY ƯỚC LỊCH:', '  Thời điểm gieo: 2026-12-07 23:30 (Thứ Hai), dương lịch',
    '  Đổi ngày: Từ 23:00 tính sang ngày hôm sau', '  Ngày lập quẻ: 2026-12-08 dương lịch; âm lịch ngày 30 tháng 10 năm Bính Ngọ',
    '  Nơi gieo: Không nhập nơi gieo: dùng múi giờ Việt Nam UTC+7.', 'HỆ DỤNG NGUYÊN KỴ CỪU NHÀN:', 'CẢNH BÁO:', '=== HẾT DỮ LIỆU QUẺ ===']) {
    assert.ok(r.out.includes(t), `thiếu "${t}"`);
  }
  assert.doesNotMatch(r.out, /[\u3400-\u9fff]/);
  assert.doesNotMatch(r.out, /[\u2013\u2014]/);
  assert.equal(r.out, chayTho(...co).out);
  const loi = chay('--phuong-phap', 'luc-hao', '--van-ban', '--date', '2026-12-07', '--time', '23:30');
  assert.equal(loi.ma, 2);
  assert.equal(loi.json.loi.ma, 'thieu_hao');
  const help = chayTho('--help').out;
  for (const k of ['cong-viec', 'nha-dat', 'xuat-hanh', 'hop-tac', 'tin-tuc', 'benh-nang-khong', 'chua-khoi-khong', '--van-ban', '--thang', '--nam', '--dung-than', 'day-so']) {
    assert.ok(help.includes(k), `--help thiếu ${k}`);
  }
  assert.doesNotMatch(help, /[\u2013\u2014]/);
});

test('thang_tiet_khi_sap_toi: 14 tháng từ tháng đang diễn ra, khớp nguyệt kiến và tiết lệnh của lớp lịch', () => {
  const { json } = chay(...LUC_HAO, '--date', '2026-12-08', '--time', '9:30');
  const ds = json.thang_tiet_khi_sap_toi;
  assert.equal(ds.length, 14);
  assert.equal(ds[0].thang, ten(json.nguyet_kien));
  assert.equal(ds[0].dang_dien_ra, true);
  assert.equal(ds[0].tiet_lenh, json.lich.tiet_lenh_truoc.ten);
  assert.equal(ds[1].tiet_lenh, json.lich.tiet_lenh_sau.ten);
  // Mốc đầu tháng sau trùng tiết lệnh sau của lớp lịch (làm tròn tới phút).
  const sau = new Date(Date.parse(json.lich.tiet_lenh_sau.ut) + 7 * 3600000 + 30000).toISOString().slice(0, 16).replace('T', ' ');
  assert.equal(ds[1].bat_dau, sau);
  assert.deepEqual(ds.map((t) => t.chi), ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi', 'Tý', 'Sửu']);
  assert.equal(ds[2].thang, 'Nhâm Dần'); // năm Đinh Mùi 2027 khởi tháng Dần là Nhâm Dần
  assert.equal(ds[2].bat_dau.slice(0, 10), '2027-02-04');
  for (let i = 1; i < ds.length; i++) assert.ok(ds[i].bat_dau > ds[i - 1].bat_dau);
});

test('thang_tiet_khi_sap_toi: null khi --thang am-lich; khối văn bản có mục LỊCH THÁNG TIẾT KHÍ ở mặc định', () => {
  assert.equal(chay(...LUC_HAO, '--date', '2026-12-08', '--time', '9:30', '--thang', 'am-lich').json.thang_tiet_khi_sap_toi, null);
  const vb = chayTho(...LUC_HAO, '--date', '2026-12-08', '--time', '9:30', '--van-ban').out;
  assert.match(vb, /LỊCH THÁNG TIẾT KHÍ[^\n]*:\n  Tháng Canh Tý: từ 2026-12-07 09:52 \(Đại Tuyết\), đến trước 2027-01-05 21:10 \[tháng đang diễn ra\]/);
  const vbAm = chayTho(...LUC_HAO, '--date', '2026-12-08', '--time', '9:30', '--thang', 'am-lich', '--van-ban').out;
  assert.doesNotMatch(vbAm, /LỊCH THÁNG TIẾT KHÍ/);
});
