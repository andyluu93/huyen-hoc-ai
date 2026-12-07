// CLI Kinh Dịch: nối lớp lịch với lapQue.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const CLI = fileURLToPath(new URL('../../cli/kinh-dich.js', import.meta.url));

function chay(...args) {
  try {
    const out = execFileSync(process.execPath, [CLI, ...args], { encoding: 'utf8' });
    return { ma: 0, out, json: JSON.parse(out) };
  } catch (e) {
    return { ma: e.status, out: e.stdout, json: JSON.parse(e.stdout) };
  }
}

test('Ca Mông: Mai Hoa theo thời gian 10/02/2024 12:00 Hà Nội ra Sơn Thủy Mông động hào 2 biến Sơn Địa Bác', () => {
  // Ca 1 trong tests/kinh-dich/lap-que.test.js (theo anh cung cấp ngày 07/12/2026, đã kiểm theo Tăng San Bốc Dịch):
  // âm lịch mùng 1 tháng Giêng năm Giáp Thìn, giờ Ngọ, ngày Giáp Thìn, nguyệt kiến Bính Dần. Ở đây các giá trị đó do lớp lịch tính.
  const { ma, json } = chay('--phuong-phap', 'mai-hoa-thoi-gian', '--date', '2024-02-10', '--time', '12:00', '--city', 'Hà Nội', '--cau-hoi', 'cau-tai');
  assert.equal(ma, 0);
  // Cập nhật 08/12/2026: schema nâng lên kinh-dich/2. Mặc định mới của CLI là giờ đồng hồ, đổi ngày 23:00
  // (docs/05_kinh-dich-hoi-dong.md mục 1); ca 12:00 này không đổi kết quả. dau_vao.am_lich vẫn là âm lịch thật của ngày lập quẻ;
  // số tháng và chi năm dùng để tính nằm ở dau_vao.mai_hoa (ở đây tháng tiết khí 1 trùng tháng âm 1).
  assert.equal(json.schema_version, 'kinh-dich/2');
  assert.deepEqual(json.dau_vao.am_lich, { nam_chi: 'Thìn', thang: 1, ngay: 1, thang_nhuan: false });
  assert.equal(json.dau_vao.gio_chi, 'Ngọ');
  assert.deepEqual(json.nguyet_kien, { can: 'Bính', chi: 'Dần', ngu_hanh: 'Mộc' });
  assert.equal(json.nhat_than.can + ' ' + json.nhat_than.chi, 'Giáp Thìn');
  assert.equal(json.que_chu.ten, 'Sơn Thủy Mông');
  assert.deepEqual(json.hao_dong, [2]);
  assert.equal(json.que_bien.ten, 'Sơn Địa Bác');
  assert.equal(json.goi_y_dung_than.de_xuat.loai_cau_hoi, 'cau-tai');
  assert.equal(json.lich.am_lich.can_chi_nam_am, 'Giáp Thìn');
});

test('Lục Hào và Mai Hoa theo số qua CLI', () => {
  const a = chay('--phuong-phap', 'luc-hao', '--hao', 'duong,am,duong-dong,am,am,duong', '--date', '2024-02-10', '--time', '12:00', '--city', 'Hà Nội');
  assert.equal(a.ma, 0);
  assert.deepEqual(a.json.hao_dong, [3]);
  assert.equal(a.json.nguyet_kien.chi, 'Dần');
  // 12 chia 8 dư 4 (Chấn) thượng quái, 35 chia 8 dư 3 (Ly) hạ quái; hào động (12 + 35 + 7 giờ Ngọ) = 54 chia 6 dư 6
  const b = chay('--phuong-phap', 'mai-hoa-so', '--so', '12,35', '--date', '2024-02-10', '--time', '12:00', '--city', 'Hà Nội');
  assert.equal(b.json.cach_lap.thuong_quai, 'Chấn');
  assert.equal(b.json.cach_lap.ha_quai, 'Ly');
  assert.deepEqual(b.json.hao_dong, [6]);
});

test('Bắt buộc nhập thời điểm gieo; báo lỗi đầu vào; tất định, không chữ Hán', () => {
  assert.equal(chay('--phuong-phap', 'mai-hoa-thoi-gian').json.loi.ma, 'thieu_ngay');
  assert.equal(chay('--phuong-phap', 'mai-hoa-thoi-gian', '--date', '2024-02-10', '--city', 'Hà Nội').json.loi.ma, 'thieu_gio');
  assert.equal(chay('--phuong-phap', 'luc-hao', '--date', '2024-02-10', '--time', '12:00', '--city', 'Hà Nội').json.loi.ma, 'thieu_hao');
  assert.equal(chay('--phuong-phap', 'luc-hao', '--hao', 'duong,am', '--date', '2024-02-10', '--time', '12:00', '--city', 'Hà Nội').json.loi.ma, 'dau_vao_que_khong_hop_le');
  assert.equal(chay('--phuong-phap', 'boi', '--date', '2024-02-10', '--time', '12:00', '--city', 'Hà Nội').json.loi.ma, 'doi_so_khong_hop_le');
  const args = ['--phuong-phap', 'mai-hoa-so', '--so', '7,9,13', '--date', '2024-02-10', '--time', '12:00', '--city', 'Hà Nội'];
  const x = chay(...args);
  assert.equal(x.out, chay(...args).out);
  assert.ok(!/[一-鿿]/.test(x.out));
});
