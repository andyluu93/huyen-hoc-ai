import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { lapLaSoTuSo } from '../../lib/tu-vi/index.js';

const CLI = fileURLToPath(new URL('../../cli/tu-vi.js', import.meta.url));

function chay(...args) {
  try {
    const out = execFileSync(process.execPath, [CLI, ...args], { encoding: 'utf8' });
    return { ma: 0, json: JSON.parse(out), raw: out };
  } catch (e) {
    return { ma: e.status, json: JSON.parse(e.stdout), raw: e.stdout };
  }
}
const coCanhBao = (j, ma) => j.canh_bao.some((c) => c.ma === ma);
const cungTheoChi = (j, chi) => j.cung.find((c) => c.dia_chi === chi);
const chinhTinh = (j) => Object.fromEntries(j.cung.map((c) => [c.dia_chi, c.chinh_tinh.map((s) => s.ten).sort()]));

test('Sinh 25/01/1985: năm âm theo lịch Việt Nam là Ất Sửu tháng Giêng (VN Tết 21/01/1985), không phải Giáp Tý tháng Chạp như lịch Trung Quốc', () => {
  // Nguồn: Tết Ất Sửu 21/01/1985 theo lịch VN, 20/02/1985 theo lịch TQ (docs/01_thiet-ke-he-thong.md, Wikipedia "Vietnamese calendar").
  // iztro 2.6.5 (lịch TQ) đổi 25/01/1985 thành ngày 5 tháng Chạp năm Giáp Tý (chạy ngày 07/12/2026).
  const { ma, json } = chay('--date', '1985-01-25', '--time', '08:00', '--city', 'Hà Nội', '--gender', 'nam');
  assert.equal(ma, 0);
  assert.equal(json.nam_am.can_chi, 'Ất Sửu');
  assert.equal(json.thang_am, 1);
  assert.equal(json.ngay_am, 5);
  assert.equal(json.gio_sinh.chi, 'Thìn');
  assert.equal(json.cuc.ten, 'Thổ ngũ cục'); // Mệnh Tuất, can Bính (năm Ất): Bính Tuất nạp âm Ốc Thượng Thổ
  assert.equal(json.cung_menh.dia_chi, 'Tuất');
  // Lá số theo ngày âm của lịch TQ (5 tháng 12 năm 1984, Giáp Tý) khác hẳn
  const tq = lapLaSoTuSo({ namAm: 1984, thangAm: 12, ngayAm: 5, gio: 5, gioiTinh: 'nam' }).laSo;
  assert.equal(tq.nam_am.can_chi, 'Giáp Tý');
  assert.notEqual(tq.cung_menh.dia_chi, json.cung_menh.dia_chi);
});

test('Tháng nhuận: 20 tháng 2 nhuận năm 2023, mặc định chia đôi tính như tháng 3, khớp iztro (fixLeap) và có phương án phụ', () => {
  // iztro 2.6.5 byLunar('2023-2-20', giờ Thìn, nữ, nhuận, fixLeap = true): Mệnh Tý, Thân Thân, Kim tứ cục,
  // Ngọ Tử Vi, Dần Vũ Khúc Thiên Tướng, Tuất Liêm Trinh Thiên Phủ (chạy ngày 07/12/2026).
  const { ma, json } = chay('--date', '2023-02-20', '--lunar', '--leap', '--time', '08:00', '--city', 'Hà Nội', '--gender', 'nu');
  assert.equal(ma, 0);
  assert.equal(json.lich.duong_lich.ngay, '2023-04-10');
  assert.equal(json.thang_nhuan, true);
  assert.equal(json.thang_am, 2);
  assert.equal(json.thang_tinh_an_sao, 3);
  assert.equal(json.cach_tinh_thang_nhuan, 'chia-doi');
  assert.ok(coCanhBao(json, 'thang_nhuan'));
  assert.equal(json.cung_menh.dia_chi, 'Tý');
  assert.equal(json.cung_than.dia_chi, 'Thân');
  assert.equal(json.cuc.ten, 'Kim tứ cục');
  assert.deepEqual(cungTheoChi(json, 'Ngọ').chinh_tinh.map((s) => s.ten), ['Tử Vi']);
  assert.deepEqual(chinhTinh(json)['Dần'], ['Thiên Tướng', 'Vũ Khúc']);
  assert.deepEqual(chinhTinh(json)['Tuất'], ['Liêm Trinh', 'Thiên Phủ']);
  const pa = json.phuong_an_phu.find((p) => p.khau_kinh.thang_nhuan === 'thang-thuong');
  assert.ok(pa, 'có phương án tính như tháng thường');
  assert.equal(pa.thang_tinh_an_sao, 2);
  assert.equal(pa.cung_menh.dia_chi, 'Hợi');
  // Chọn cách khác bằng cờ
  const tt = chay('--date', '2023-02-20', '--lunar', '--leap', '--time', '08:00', '--city', 'Hà Nội', '--gender', 'nu', '--thang-nhuan', 'thang-thuong').json;
  assert.equal(tt.thang_tinh_an_sao, 2);
  assert.equal(tt.cung_menh.dia_chi, 'Hợi');
});

test('Ngày 10 tháng 2 nhuận 2023: chia đôi vẫn tính tháng 2, khớp iztro (Mệnh Hợi, Thân Mùi, Thủy nhị cục)', () => {
  const { json } = chay('--date', '2023-02-10', '--lunar', '--leap', '--time', '08:00', '--city', 'Hà Nội', '--gender', 'nu');
  assert.equal(json.thang_tinh_an_sao, 2);
  assert.equal(json.cung_menh.dia_chi, 'Hợi');
  assert.equal(json.cung_than.dia_chi, 'Mùi');
  assert.equal(json.cuc.ten, 'Thủy nhị cục');
});

test('Tất định: hai lần chạy cho cùng một chuỗi; không có trường thời gian chạy, không chữ Hán, không gạch dài', () => {
  const args = ['--date', '1990-06-15', '--time', '08:05', '--city', 'Hà Nội', '--gender', 'nu', '--nam-xem', '2026'];
  const a = chay(...args).raw;
  const b = chay(...args).raw;
  assert.equal(a, b);
  assert.ok(!/generated_at|thoi_gian_chay/.test(a));
  const coKyTuTrong = (s, tu, den) => [...s].some((k) => k.codePointAt(0) >= tu && k.codePointAt(0) <= den);
  assert.ok(!coKyTuTrong(a, 0x3400, 0x9fff), 'không chữ Hán');
  assert.ok(!coKyTuTrong(a, 0x2013, 0x2014), 'không gạch dài');
  const j = JSON.parse(a);
  assert.equal(j.schema_version, 'tu-vi/1');
  assert.equal(j.lich.schema_version, 'lich/1');
  assert.equal(j.cung.length, 12);
});

test('Năm xem: phải truyền mới có lưu niên; tiểu hạn và đại hạn nhất quán với 12 cung', () => {
  const khong = chay('--date', '1990-06-15', '--time', '08:05', '--city', 'Hà Nội', '--gender', 'nu').json;
  assert.equal(khong.luu_nien, null);
  assert.ok(coCanhBao(khong, 'thieu_nam_xem'));
  const j = chay('--date', '1990-06-15', '--time', '08:05', '--city', 'Hà Nội', '--gender', 'nu', '--nam-xem', '2026').json;
  assert.equal(j.nam_am.can_chi, 'Canh Ngọ');
  assert.equal(j.luu_nien.can_chi, 'Bính Ngọ');
  assert.equal(j.luu_nien.tuoi_am, 37);
  const th = cungTheoChi(j, j.luu_nien.tieu_han.dia_chi);
  assert.equal(th.tieu_han_nam, 'Ngọ');
  const dh = cungTheoChi(j, j.luu_nien.dai_han.dia_chi);
  assert.ok(dh.dai_han.tu <= 37 && 37 <= dh.dai_han.den);
  assert.equal(j.luu_nien.sao_luu.find((s) => s.ten === 'Lưu Thái Tuế').dia_chi, 'Ngọ');
  assert.equal(j.luu_nien.do_tin_cay, 'trung_binh');
});

test('Trường phái: can Canh, "viet" cho Thiên Đồng Hóa Khoa, Thái Âm Hóa Kỵ; "trung-chau" đổi ngược', () => {
  const viet = chay('--date', '1990-06-15', '--time', '08:05', '--city', 'Hà Nội', '--gender', 'nu').json;
  const tc = chay('--date', '1990-06-15', '--time', '08:05', '--city', 'Hà Nội', '--gender', 'nu', '--truong-phai', 'trung-chau').json;
  const hoa = (j) => Object.fromEntries(j.tu_hoa.map((h) => [h.ten, h.sao]));
  assert.deepEqual(hoa(viet), { 'Hóa Lộc': 'Thái Dương', 'Hóa Quyền': 'Vũ Khúc', 'Hóa Khoa': 'Thiên Đồng', 'Hóa Kỵ': 'Thái Âm' });
  assert.deepEqual(hoa(tc), { 'Hóa Lộc': 'Thái Dương', 'Hóa Quyền': 'Vũ Khúc', 'Hóa Khoa': 'Thái Âm', 'Hóa Kỵ': 'Thiên Đồng' });
  assert.ok(coCanhBao(tc, 'truong_phai_khac'));
});

test('Giờ Tý 23:40: mặc định đổi ngày 00:00 giữ ngày âm, phương án phụ đổi ngày 23:00 sang ngày hôm sau', () => {
  const j = chay('--date', '1985-01-25', '--time', '23:40', '--city', 'Hà Nội', '--gender', 'nam').json;
  assert.equal(j.ngay_am, 5);
  assert.equal(j.gio_sinh.chi, 'Tý');
  const pa = j.phuong_an_phu.find((p) => p.khau_kinh.doi_ngay === '23:00');
  assert.ok(pa);
  assert.equal(pa.am_lich_dung, '6/1/1985 (Ất Sửu)');
  assert.equal(pa.gio_sinh, 'Tý');
});

test('Sao độ tin cậy thấp được đánh dấu', () => {
  const j = chay('--date', '1990-06-15', '--time', '08:05', '--city', 'Hà Nội', '--gender', 'nu').json;
  const tatCa = j.cung.flatMap((c) => c.phu_tinh);
  for (const ten of ['Lưu Hà', 'Thiên Trù', 'Thiên Giải', 'Ân Quang', 'Thiên Quý']) {
    const s = tatCa.find((x) => x.ten === ten);
    assert.ok(s, ten);
    assert.equal(s.do_tin_cay, 'thap', ten);
  }
});

test('Lỗi đầu vào trả JSON có khóa loi và mã thoát 2', () => {
  assert.equal(chay('--date', '1990-06-15', '--time', '08:05', '--city', 'Hà Nội').json.loi.ma, 'thieu_gioi_tinh');
  assert.equal(chay('--date', '1990-06-15', '--city', 'Hà Nội', '--gender', 'nam').ma, 2);
  assert.equal(chay('--date', '1990-06-15', '--time', '08:05', '--city', 'Hà Nội', '--gender', 'nam', '--nam-xem', '1980').json.loi.ma, 'nam_xem_khong_hop_le');
  assert.equal(chay('--date', '2024-02-20', '--lunar', '--leap', '--time', '08:00', '--city', 'Hà Nội', '--gender', 'nam').json.loi.ma, 'ngay_am_khong_ton_tai');
});
