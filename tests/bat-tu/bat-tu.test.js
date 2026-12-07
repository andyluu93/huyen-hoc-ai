// Ca kiểm thử Bát Tự qua CLI. Nguồn kỳ vọng ghi ở từng ca.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { kiemTraKhongChuHan, dichTenCauTruc, THAN_SAT, NAP_AM } from '../../lib/bat-tu/tu-dien.js';
import { QUY_TAC_THAN_SAT } from '../../lib/bat-tu/zhenyi.js';
import { createRequire } from 'node:module';

const CLI = fileURLToPath(new URL('../../cli/bat-tu.js', import.meta.url));
const require = createRequire(import.meta.url);

function chay(...args) {
  try {
    const out = execFileSync(process.execPath, [CLI, ...args], { encoding: 'utf8' });
    return { ma: 0, out, json: JSON.parse(out) };
  } catch (e) {
    return { ma: e.status, out: e.stdout, json: JSON.parse(e.stdout) };
  }
}
const coCanhBao = (j, ma) => j.canh_bao.some((c) => c.ma === ma);
const CHU_HAN = /[⺀-⿿　-〿㐀-䶿一-鿿豈-﫿＀-￯]/;

test('Lập Xuân 2024: sinh 04/02/2024 15:40 Hà Nội là năm Giáp Thìn, tháng Bính Dần', () => {
  // Lập Xuân 2024 lúc 16:27 HKT = 15:27 giờ Việt Nam (HKO, tests/lich/du-lieu/hko-tiet-khi.json); 15:40 đã sau Lập Xuân.
  const { ma, json } = chay('--date', '2024-02-04', '--time', '15:40', '--city', 'Hà Nội', '--gender', 'nam');
  assert.equal(ma, 0);
  assert.equal(json.schema_version, 'bat-tu/1');
  assert.equal(json.tu_tru.nam.ten, 'Giáp Thìn');
  assert.equal(json.tu_tru.thang.ten, 'Bính Dần');
  assert.ok(coCanhBao(json, 'gan_tiet_lenh'));
});

test('Âm lịch mùng 1 Tết Ất Sửu 1985 (lịch Việt Nam) là 21/01/1985, trước Lập Xuân nên trụ năm vẫn Giáp Tý', () => {
  // 21/01/1985: Wikipedia "Vietnamese calendar" (bảng thiết kế docs/01). Lập Xuân 1985 rơi vào 04/02 nên trụ năm theo tiết khí là Giáp Tý.
  const { ma, json } = chay('--date', '1985-1-1', '--lunar', '--time', '12:00', '--city', 'Hà Nội', '--gender', 'nu');
  assert.equal(ma, 0);
  assert.equal(json.lich.duong_lich.ngay, '1985-01-21');
  assert.equal(json.lich.am_lich.can_chi_nam_am, 'Ất Sửu');
  assert.equal(json.tu_tru.nam.ten, 'Giáp Tý');
  assert.ok(coCanhBao(json, 'sinh_truoc_lap_xuan_nam_duong'));
});

test('Hà Nội 15/06/1970 00:30 (UTC+7): trụ ngày Bính Dần, giờ Mậu Tý, có phương án giờ Tý', () => {
  // Mốc độc lập: 01/10/1949 là ngày Giáp Tý (Wikipedia "Sexagenary cycle"). Từ 01/10/1949 tới 15/06/1970 là 7562 ngày,
  // 7562 mod 60 = 2, nên 15/06/1970 là Bính Dần (14/06 là Ất Sửu). Giờ mặt trời thực khoảng 00:33 vẫn thuộc ngày 15/06.
  // Giờ Tý của ngày Bính: ngũ thử độn khởi Mậu Tý.
  const ngay = (Date.UTC(1970, 5, 15) - Date.UTC(1949, 9, 1)) / 864e5;
  assert.equal(ngay, 7562);
  const { ma, json } = chay('--date', '1970-06-15', '--time', '0:30', '--city', 'Hà Nội', '--gender', 'nam');
  assert.equal(ma, 0);
  assert.equal(json.lich.mui_gio.offset, '+07:00');
  assert.equal(json.tu_tru.ngay.ten, 'Bính Dần');
  assert.equal(json.tu_tru.gio.ten, 'Mậu Tý');
  assert.ok(json.phuong_an_phu.doi_ngay_23);
  assert.equal(json.phuong_an_phu.doi_ngay_23.khac_mac_dinh, false); // 00:00 đến 00:59: hai khẩu kính trùng nhau
});

test('Sinh 23:30 có phương án đổi ngày 23:00 với trụ ngày hôm sau và chủ công tóm tắt', () => {
  const { json } = chay('--date', '2024-03-10', '--time', '23:30', '--city', 'Hà Nội', '--gender', 'nam', '--gio', 'dong-ho');
  const pa = json.phuong_an_phu.doi_ngay_23;
  assert.ok(pa);
  assert.equal(pa.khac_mac_dinh, true);
  assert.equal(pa.ngay_tinh_tru_ngay, '2024-03-11');
  assert.notEqual(pa.tu_tru.ngay.ten, json.tu_tru.ngay.ten);
  assert.equal(pa.tu_tru.gio.ten, json.tu_tru.gio.ten); // dạ Tý: can giờ theo ngày hôm sau ở cả hai khẩu kính
  assert.ok(pa.chu_cong && pa.chu_cong.ten);
  assert.ok(coCanhBao(json, 'khau_kinh_gio_ty'));
});

test('Giờ đồng hồ và giờ mặt trời khác canh giờ: có phuong_an_phu.gio_dong_ho', () => {
  // Hà Nội 12:50 ngày 03/11 giờ đồng hồ: kinh độ khoảng 105,85 độ Đông cho giờ trung bình địa phương nhanh khoảng 3 phút,
  // phương trình thời gian đầu tháng 11 khoảng +16 phút (Meeus ch. 28), nên giờ mặt trời thực khoảng 13:10, đã sang giờ Mùi.
  const { json } = chay('--date', '2024-11-03', '--time', '12:50', '--city', 'Hà Nội', '--gender', 'nu');
  assert.equal(json.lich.gio_mat_troi_thuc.gio_mat_troi_thuc.slice(11, 13), '13');
  assert.equal(json.tu_tru.gio.chi, 'Mùi');
  const pa = json.phuong_an_phu.gio_dong_ho;
  assert.ok(pa);
  assert.equal(pa.tu_tru.gio.chi, 'Ngọ');
  assert.equal(pa.khau_kinh.gio_tinh_tru, 'dong-ho');
});

test('Nhập tứ trụ: Canh Ngọ, Nhâm Ngọ, Tân Hợi, Ất Mùi, năm 1990, hư tuế khởi vận 7', () => {
  // Nam, năm Canh (dương): đại vận thuận từ trụ tháng Nhâm Ngọ, vận đầu là Quý Mùi.
  // Năm khởi vận = năm sinh + hư tuế - 1 = 1990 + 7 - 1 = 1996 (LocalChartAdapter.buildDirectInfo của engine).
  const { ma, json } = chay('--pillars', 'Canh Ngọ, Nhâm Ngọ, Tân Hợi, Ất Mùi', '--birth-year', '1990', '--gender', 'nam', '--tuoi-khoi-van', '7', '--nam-xem', '2026');
  assert.equal(ma, 0);
  assert.equal(json.dau_vao.che_do, 'tu_tru');
  assert.equal(json.lich, null);
  assert.deepEqual(['nam', 'thang', 'ngay', 'gio'].map((k) => json.tu_tru[k].ten), ['Canh Ngọ', 'Nhâm Ngọ', 'Tân Hợi', 'Ất Mùi']);
  assert.equal(json.tu_tru.ngay.thap_than_can, 'Nhật Chủ');
  assert.equal(json.dai_van[0].can_chi, 'Quý Mùi');
  assert.equal(json.dai_van[0].nam_bat_dau, 1996);
  assert.equal(json.dai_van[0].tuoi_mu_bat_dau, 7);
  assert.equal(json.luu_nien.can_chi, 'Bính Ngọ');
  assert.equal(json.luu_nien.tuoi_mu, 37); // 2026 - 1990 + 1
  assert.ok(json.phan_ban.tue_van);
  assert.ok(coCanhBao(json, 'nhap_tu_tru'));
});

test('Nhập tứ trụ sai: năm sinh không khớp trụ năm, trụ không thuộc lục thập hoa giáp, thiếu giới tính', () => {
  assert.equal(chay('--pillars', 'Canh Ngọ, Nhâm Ngọ, Tân Hợi, Ất Mùi', '--birth-year', '1991', '--gender', 'nam').json.loi.ma, 'nam_sinh_khong_khop');
  assert.equal(chay('--pillars', 'Canh Sửu, Nhâm Ngọ, Tân Hợi, Ất Mùi', '--gender', 'nam').json.loi.ma, 'tru_khong_hop_le');
  assert.equal(chay('--pillars', 'Canh Ngọ, Giáp Ngọ, Tân Hợi, Ất Mùi', '--gender', 'nam').json.loi.ma, 'engine_tu_choi');
  assert.equal(chay('--date', '1990-06-15', '--time', '8:05', '--city', 'Hà Nội').json.loi.ma, 'thieu_gioi_tinh');
  assert.equal(chay('--date', '1990-06-15', '--city', 'Hà Nội', '--gender', 'nam').json.loi.ma, 'thieu_gio');
});

test('Tất định: chạy hai lần cùng đầu vào ra cùng JSON; không có trường thời gian chạy', () => {
  const args = ['--date', '1990-06-15', '--time', '08:05', '--city', 'TP. Hồ Chí Minh', '--gender', 'nam', '--nam-xem', '2027'];
  const a = chay(...args);
  const b = chay(...args);
  assert.equal(a.out, b.out);
  assert.ok(!/generated_at|thoi_gian_chay/.test(a.out));
  assert.ok(Buffer.byteLength(a.out) < 30000, `kích thước ${Buffer.byteLength(a.out)} byte`);
  const c = chay(...args, '--json-day-du');
  assert.ok(c.json.dai_van[0].luu_nien.length === 10);
  assert.ok(!/generated_at/.test(c.out));
});

test('Không còn chữ Hán ở bản gọn và bản đầy đủ; bộ kiểm tra chặn chữ Hán', () => {
  for (const extra of [[], ['--json-day-du']]) {
    const { out } = chay('--date', '1978-09-02', '--time', '03:20', '--city', 'TP. Hồ Chí Minh', '--gender', 'nu', '--nam-xem', '2026', ...extra);
    assert.ok(!CHU_HAN.test(out));
  }
  assert.throws(() => kiemTraKhongChuHan({ a: ['ok', { b: '食伤泄秀' }] }), (e) => e.ma === 'con_chu_han' && e.chiTiet[0].startsWith('$.a[1].b'));
  // Từ điển phủ đủ 59 tên thần sát của bộ quy tắc và 30 nạp âm của engine
  for (const r of QUY_TAC_THAN_SAT) assert.ok(THAN_SAT[r.name], r.name);
  for (const row of Object.values(require('../../vendor/zhenyi-bazi/dist/data/nayin.json'))) assert.ok(NAP_AM[row[0]], row[0]);
  // Ghép tên cấu trúc
  assert.equal(dichTenCauTruc('食伤制杀 → 杀印相生'), 'Thực Thương chế Sát → Sát Ấn tương sinh');
  assert.equal(dichTenCauTruc('象法辅助 · 土、金成势'), 'Tượng pháp bổ trợ: Thổ, Kim thành thế');
  assert.equal(dichTenCauTruc('正财入辰库候选'), 'Chính Tài nhập khố Thìn (ứng viên)');
  assert.equal(dichTenCauTruc('劫财制正官'), 'Kiếp Tài chế Chính Quan');
  assert.equal(dichTenCauTruc('金、水成势制印'), 'Kim, Thủy thành thế chế Ấn');
});

test('Tuổi khởi vận, ca tự tính: sinh 10/02/2024 12:07 Hà Nội', () => {
  // Tự tính, không có nguồn độc lập về tuổi khởi vận. Đầu vào có nguồn: Kinh Trập 2024 lúc 05/03 10:23 HKT = 02:23 UT,
  // Lập Xuân 2024 lúc 04/02 16:27 HKT = 08:27 UT (HKO, tests/lich/du-lieu/hko-tiet-khi.json). Sinh 12:07 UTC+7 = 05:07 UT.
  // Nam, năm Giáp (dương): thuận, tới Kinh Trập. Khoảng cách = 24 ngày - 2 giờ 44 phút = 34396 phút.
  //   34396 = 7 x 4320 + 4156; 4156 = 11 x 360 + 196; 196 = 16 x 12 + 4 => 7 năm 11 tháng 16 ngày.
  //   Manh Phái: ngày lịch 10/02 tới 05/03 = 24 ngày, 24 / 3 = 8 dư 0 => hư tuế 8; năm khởi vận 2024 + 8 - 1 = 2031.
  // Nữ: nghịch, về Lập Xuân. Khoảng cách = 5 ngày 20 giờ 40 phút = 8440 phút.
  //   8440 = 1 x 4320 + 4120; 4120 = 11 x 360 + 160; 160 = 13 x 12 + 4 => 1 năm 11 tháng 13 ngày.
  //   Manh Phái: 04/02 tới 10/02 = 6 ngày => hư tuế 2.
  // HKO ghi tới phút; số dư 4 phút ở cả hai ca nên sai số một phút không đổi kết quả. Giờ 12:07 chọn để tránh sát bội 12 phút.
  const nam = chay('--date', '2024-02-10', '--time', '12:07', '--city', 'Hà Nội', '--gender', 'nam').json.khoi_van;
  assert.equal(nam.huong, 'thuận');
  assert.equal(nam.tiet_lenh_moc.ten, 'Kinh Trập');
  assert.deepEqual([nam.tu_binh.nam, nam.tu_binh.thang, nam.tu_binh.ngay], [7, 11, 16]);
  assert.equal(nam.manh_phai.so_ngay_lich, 24);
  assert.equal(nam.manh_phai.tuoi_mu, 8);
  assert.equal(nam.nam_khoi_van, 2031);
  const nu = chay('--date', '2024-02-10', '--time', '12:07', '--city', 'Hà Nội', '--gender', 'nu').json.khoi_van;
  assert.equal(nu.huong, 'nghịch');
  assert.equal(nu.tiet_lenh_moc.ten, 'Lập Xuân');
  assert.deepEqual([nu.tu_binh.nam, nu.tu_binh.thang, nu.tu_binh.ngay], [1, 11, 13]);
  assert.equal(nu.manh_phai.so_ngay_lich, 6);
  assert.equal(nu.manh_phai.tuoi_mu, 2);
});

test('Năm xem: lưu niên, tuế vận; không có năm xem thì không có phần tuế vận', () => {
  const co = chay('--date', '1990-06-15', '--time', '08:05', '--city', 'TP. Hồ Chí Minh', '--gender', 'nam', '--nam-xem', '2026').json;
  assert.equal(co.luu_nien.nam, 2026);
  assert.equal(co.luu_nien.can_chi, 'Bính Ngọ');
  assert.equal(co.phan_ban.tue_van.nam_xem, 2026);
  assert.ok(co.phan_ban.tue_van.tai_hien_trang_thai.giai_doan.length >= 1);
  const khong = chay('--date', '1990-06-15', '--time', '08:05', '--city', 'TP. Hồ Chí Minh', '--gender', 'nam').json;
  assert.equal(khong.luu_nien, null);
  assert.equal(khong.phan_ban.tue_van, null);
  assert.equal(chay('--date', '1990-06-15', '--time', '08:05', '--city', 'Hà Nội', '--gender', 'nam', '--nam-xem', 'abc').json.loi.ma, 'doi_so_khong_hop_le');
});
