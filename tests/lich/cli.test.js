import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const CLI = fileURLToPath(new URL('../../cli/lich.js', import.meta.url));

function chay(...args) {
  try {
    const out = execFileSync(process.execPath, [CLI, ...args], { encoding: 'utf8' });
    return { ma: 0, json: JSON.parse(out) };
  } catch (e) {
    return { ma: e.status, json: JSON.parse(e.stdout) };
  }
}

const coCanhBao = (j, ma) => j.canh_bao.some((c) => c.ma === ma);

test('Sinh 04/02/2024 15:40 Hà Nội: năm Giáp Thìn, tháng Bính Dần, cảnh báo gần tiết lệnh', () => {
  const { ma, json } = chay('--date', '2024-02-04', '--time', '15:40', '--city', 'Hà Nội');
  assert.equal(ma, 0);
  assert.equal(json.schema_version, 'lich/1');
  assert.equal(json.tu_tru.nam.ten, 'Giáp Thìn');
  assert.equal(json.tu_tru.thang.ten, 'Bính Dần');
  assert.equal(json.tiet_khi.tiet_lenh_truoc.ten, 'Lập Xuân');
  assert.equal(json.tiet_khi.tiet_lenh_truoc.ut.slice(0, 16), '2024-02-04T08:27');
  assert.ok(coCanhBao(json, 'gan_tiet_lenh'));
  assert.equal(json.mui_gio.offset, '+07:00');
});

test('Sinh 15/06/1970 00:30: Hà Nội +07:00, Sài Gòn +08:00', () => {
  const hn = chay('--date', '1970-06-15', '--time', '0:30', '--city', 'Hà Nội').json;
  const sg = chay('--date', '1970-06-15', '--time', '0:30', '--city', 'Sài Gòn').json;
  assert.equal(hn.mui_gio.offset, '+07:00');
  assert.equal(sg.mui_gio.offset, '+08:00');
  assert.equal(hn.thoi_diem_ut.iso, '1970-06-14T17:30:00Z');
  assert.equal(sg.thoi_diem_ut.iso, '1970-06-14T16:30:00Z');
  assert.ok(coCanhBao(sg, 'lich_am_mien_nam_1968_1975'));
  assert.ok(coCanhBao(hn, 'khau_kinh_gio_ty'));
});

test('Ngày 1 chữ số, nhập âm lịch, tháng nhuận', () => {
  const a = chay('--date', '2024-2-4', '--time', '9:05', '--city', 'ha noi').json;
  assert.equal(a.duong_lich.ngay, '2024-02-04');
  const b = chay('--date', '1985-1-1', '--lunar', '--time', '12:00', '--city', 'Hà Nội').json;
  assert.equal(b.duong_lich.ngay, '1985-01-21');
  assert.equal(b.am_lich.ngay, 1);
  const c = chay('--date', '1987-7-1', '--lunar', '--leap', '--time', '12:00', '--city', 'Hà Nội').json;
  assert.equal(c.am_lich.thang, 7);
  assert.equal(c.am_lich.nhuan, true);
  const d = chay('--date', '2024-2-1', '--lunar', '--leap', '--time', '12:00', '--city', 'Hà Nội');
  assert.equal(d.ma, 2);
  assert.equal(d.json.loi.ma, 'ngay_am_khong_ton_tai');
});

test('Khẩu kính đổi ngày 23:00 làm trụ ngày sang hôm sau', () => {
  const a = chay('--date', '2024-03-10', '--time', '23:30', '--city', 'Hà Nội', '--gio', 'dong-ho', '--doi-ngay', '00').json;
  const b = chay('--date', '2024-03-10', '--time', '23:30', '--city', 'Hà Nội', '--gio', 'dong-ho', '--doi-ngay', '23').json;
  assert.notEqual(a.tu_tru.ngay.ten, b.tu_tru.ngay.ten);
  assert.equal(a.tu_tru.gio.ten, b.tu_tru.gio.ten); // dạ Tý: can giờ theo ngày hôm sau ở cả hai khẩu kính
  assert.equal(b.khau_kinh.ngay_tinh_tru_ngay, '2024-03-11');
  assert.ok(coCanhBao(a, 'khau_kinh_gio_ty'));
});

test('Giờ mặt trời và giờ đồng hồ: cảnh báo khi khác canh giờ', () => {
  // Sài Gòn 1970 (+08:00): giờ mặt trời chậm hơn đồng hồ khoảng 53 phút
  const { json } = chay('--date', '1970-06-15', '--time', '13:20', '--city', 'Sài Gòn');
  assert.ok(json.gio_mat_troi_thuc.lech_so_voi_dong_ho_phut < -50);
  assert.ok(coCanhBao(json, 'canh_gio_dong_ho_khac_mat_troi'));
  assert.equal(json.tu_tru.gio.chi, 'Ngọ');
});

test('Dùng --lon bắt buộc kèm --tz hoặc --vung', () => {
  assert.equal(chay('--date', '2000-01-01', '--time', '12:00', '--lon', '105.8').json.loi.ma, 'thieu_mui_gio');
  const a = chay('--date', '2000-01-01', '--time', '12:00', '--lon', '105.8', '--vung', 'bac');
  assert.equal(a.ma, 0);
  assert.equal(a.json.mui_gio.iana, 'Asia/Bangkok');
  const b = chay('--date', '2000-01-01', '--time', '12:00', '--lon', '105.8', '--tz', '7');
  assert.equal(b.json.mui_gio.offset, '+07:00');
});

test('Cờ lạ, địa danh mơ hồ, ngày sai báo lỗi JSON', () => {
  const a = chay('--date', '2000-01-01', '--city', 'Hà Nội', '--foo');
  assert.equal(a.ma, 2);
  assert.equal(a.json.loi.ma, 'co_la');
  const b = chay('--date', '2000-01-01', '--time', '1:00', '--city', 'Lào Cai');
  assert.equal(b.json.loi.ma, 'dia_danh_mo_ho');
  assert.equal(b.json.loi.ung_vien.length, 2);
  assert.equal(chay('--date', '2023-02-29', '--city', 'Hà Nội').json.loi.ma, 'ngay_khong_hop_le');
  assert.equal(chay('--date', '2023/02/01', '--city', 'Hà Nội').json.loi.ma, 'ngay_khong_hop_le');
});

test('Không có trường thời gian chạy; cùng đầu vào cho cùng đầu ra', () => {
  const args = ['--date', '1990-06-15', '--time', '08:05', '--city', 'Hà Nội'];
  const a = chay(...args).json;
  const b = chay(...args).json;
  assert.deepEqual(a, b);
  const s = JSON.stringify(a);
  assert.ok(!/generated_at|thoi_gian_chay/.test(s));
  for (const k of ['duong_lich', 'am_lich', 'mui_gio', 'gio_mat_troi_thuc', 'tu_tru', 'tiet_khi', 'khoang_cach', 'canh_bao']) {
    assert.ok(k in a, k);
  }
  assert.ok(!/[一-鿿]/.test(s), 'không chứa chữ Hán');
});

test('Phương án phụ theo quyết định đã chốt: giờ Tý và giờ đồng hồ khác giờ mặt trời', () => {
  // Giờ Tý 23:30 (đồng hồ): mặc định đổi ngày 00:00, in thêm doi_ngay_23 với trụ ngày hôm sau.
  const a = chay('--date', '2024-03-10', '--time', '23:30', '--city', 'Hà Nội', '--gio', 'dong-ho').json;
  assert.equal(a.khau_kinh.doi_ngay, '00:00');
  assert.equal(a.phuong_an_phu.doi_ngay_23.khac_mac_dinh, true);
  assert.equal(a.phuong_an_phu.doi_ngay_23.ngay_tinh_tru_ngay, '2024-03-11');
  // Chọn --doi-ngay 23 thì phương án phụ là doi_ngay_00
  const a2 = chay('--date', '2024-03-10', '--time', '23:30', '--city', 'Hà Nội', '--gio', 'dong-ho', '--doi-ngay', '23').json;
  assert.equal(a2.phuong_an_phu.doi_ngay_00.tu_tru.ngay.ten, a.tu_tru.ngay.ten);
  // 00:30: hai khẩu kính trùng trụ ngày, vẫn in để AI xác nhận
  const b = chay('--date', '2024-03-10', '--time', '0:30', '--city', 'Hà Nội', '--gio', 'dong-ho').json;
  assert.equal(b.phuong_an_phu.doi_ngay_23.khac_mac_dinh, false);
  // Sài Gòn 1970 (+08:00) 13:20: đồng hồ là giờ Mùi, mặt trời thực là giờ Ngọ; mặc định mặt trời, in thêm gio_dong_ho
  const c = chay('--date', '1970-06-15', '--time', '13:20', '--city', 'Sài Gòn').json;
  assert.equal(c.khau_kinh.gio_tinh_tru, 'mat-troi');
  assert.equal(c.tu_tru.gio.chi, 'Ngọ');
  assert.equal(c.phuong_an_phu.gio_dong_ho.tu_tru.gio.chi, 'Mùi');
  // Chọn --gio dong-ho thì phương án phụ là gio_mat_troi
  const c2 = chay('--date', '1970-06-15', '--time', '13:20', '--city', 'Sài Gòn', '--gio', 'dong-ho').json;
  assert.equal(c2.phuong_an_phu.gio_mat_troi.tu_tru.gio.chi, 'Ngọ');
  // Giờ thường, cùng canh giờ: không có phương án phụ
  assert.deepEqual(chay('--date', '1990-06-15', '--time', '08:05', '--city', 'Hà Nội').json.phuong_an_phu, {});
});
