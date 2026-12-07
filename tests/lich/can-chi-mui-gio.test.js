import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  canChiNgay, canChiGio, canChiNam, canChiThang, canChiCuaNam, chiGio, phutToiRanhCanhGio,
} from '../../lib/lich/can-chi.js';
import { offsetLichSu } from '../../lib/lich/mui-gio.js';
import { gioMatTroiThuc } from '../../lib/lich/gio-mat-troi.js';
import { jdnTuNgay, jdTuUT, jdTuMs } from '../../lib/lich/thien-van.js';
import { timDiaDanh, DIA_DANH } from '../../lib/lich/dia-danh.js';

test('Can chi ngày: mốc trong Wikipedia "Sexagenary cycle"', () => {
  // 18/02/1912 và 01/10/1949 là ngày Giáp Tý; 31/12/1592 là ngày Giáp Thân (lịch Gregory).
  assert.equal(canChiNgay(jdnTuNgay(1912, 2, 18)).ten, 'Giáp Tý');
  assert.equal(canChiNgay(jdnTuNgay(1949, 10, 1)).ten, 'Giáp Tý');
  assert.equal(canChiNgay(jdnTuNgay(1592, 12, 31)).ten, 'Giáp Thân');
  // Chu kỳ 60 ngày
  assert.equal(canChiNgay(jdnTuNgay(1949, 10, 1) + 60).ten, 'Giáp Tý');
  assert.equal(canChiNgay(jdnTuNgay(1949, 10, 2)).ten, 'Ất Sửu');
});

test('Can chi năm theo Lập Xuân 2024 (08:27 UT)', () => {
  assert.equal(canChiNam(jdTuUT(2024, 2, 4, 8, 20)).ten, 'Quý Mão');
  assert.equal(canChiNam(jdTuUT(2024, 2, 4, 8, 35)).ten, 'Giáp Thìn');
  assert.equal(canChiThang(jdTuUT(2024, 2, 4, 8, 20)).ten, 'Ất Sửu');
  assert.equal(canChiThang(jdTuUT(2024, 2, 4, 8, 35)).ten, 'Bính Dần');
  // Đầu tháng 1 dương lịch vẫn thuộc năm can chi trước
  assert.equal(canChiNam(jdTuUT(2024, 1, 10)).ten, 'Quý Mão');
  assert.equal(canChiCuaNam(1984).ten, 'Giáp Tý');
});

test('Ngũ hổ độn: năm Giáp khởi tháng Bính Dần, năm Ất khởi Mậu Dần', () => {
  assert.equal(canChiThang(jdTuUT(2024, 2, 20)).ten, 'Bính Dần'); // Giáp Thìn
  assert.equal(canChiThang(jdTuUT(2025, 2, 20)).ten, 'Mậu Dần'); // Ất Tỵ
  assert.equal(canChiThang(jdTuUT(2024, 12, 20)).ten, 'Bính Tý');
});

test('Ngũ thử độn và ranh canh giờ', () => {
  assert.equal(canChiGio(30, 0).ten, 'Giáp Tý'); // ngày Giáp, 00:30
  assert.equal(canChiGio(23 * 60 + 10, 5).ten, 'Giáp Tý'); // ngày Kỷ
  assert.equal(canChiGio(12 * 60, 1).ten, 'Nhâm Ngọ'); // ngày Ất, 12:00
  assert.equal(chiGio(59), 0);
  assert.equal(chiGio(60), 1);
  assert.equal(chiGio(22 * 60 + 59), 11);
  assert.equal(chiGio(23 * 60), 0);
  assert.equal(phutToiRanhCanhGio(8 * 60 + 5), 55);
  assert.equal(phutToiRanhCanhGio(9 * 60 - 3), 3);
});

test('Múi giờ lịch sử 15/06/1970 00:30: Hà Nội +07:00, Sài Gòn +08:00 (tzdata)', () => {
  const hn = offsetLichSu({ nam: 1970, thang: 6, ngay: 15, gio: 0, phut: 30 }, 'bac');
  const sg = offsetLichSu({ nam: 1970, thang: 6, ngay: 15, gio: 0, phut: 30 }, 'nam');
  assert.equal(hn.offset, '+07:00');
  assert.equal(sg.offset, '+08:00');
  assert.equal(hn.chua_chac, false);
  assert.equal(new Date(sg.msUTC).toISOString(), '1970-06-14T16:30:00.000Z');
});

test('Múi giờ: miền Nam về +07:00 sau 13/06/1975; trước 1955 gắn cờ chưa chắc; offset cố định', () => {
  assert.equal(offsetLichSu({ nam: 1975, thang: 7, ngay: 1, gio: 12 }, 'nam').offset, '+07:00');
  const cu = offsetLichSu({ nam: 1950, thang: 1, ngay: 1, gio: 12 }, 'bac');
  assert.equal(cu.chua_chac, true);
  const cd = offsetLichSu({ nam: 2000, thang: 1, ngay: 1, gio: 12 }, 7);
  assert.equal(cd.offset, '+07:00');
  assert.equal(new Date(cd.msUTC).toISOString(), '2000-01-01T05:00:00.000Z');
});

test('Giờ mặt trời thực = UT + kinh độ/15 + phương trình thời gian', () => {
  const jd = jdTuMs(Date.UTC(2024, 10, 3, 5, 0, 0)); // đầu tháng 11, E gần cực đại (+16 phút)
  const kq = gioMatTroiThuc(jd, 105);
  assert.equal(kq.gioTrungBinhDiaPhuong.gio, 12);
  assert.equal(kq.gioTrungBinhDiaPhuong.phut, 0);
  assert.ok(kq.phuongTrinhThoiGianPhut > 16 && kq.phuongTrinhThoiGianPhut < 16.6);
  assert.equal(kq.gioMatTroiThuc.gio, 12);
  assert.equal(kq.gioMatTroiThuc.phut, 16);
});

test('Địa danh: đủ 63 tỉnh cũ và 34 tỉnh mới, tìm không dấu, trùng tên trả danh sách', () => {
  assert.equal(DIA_DANH.filter((d) => d.cu).length, 63);
  assert.equal(DIA_DANH.filter((d) => d.moi).length, 34);
  assert.equal(timDiaDanh('ha noi').ketQua.id, 'ha-noi');
  assert.equal(timDiaDanh('TP HCM').ketQua.id, 'tp-ho-chi-minh');
  assert.equal(timDiaDanh('Thừa Thiên Huế').ketQua.id, 'hue');
  const lc = timDiaDanh('Lào Cai');
  assert.equal(lc.ketQua, null);
  assert.equal(lc.ungVien.length, 2);
  assert.equal(timDiaDanh('Lào Cai (mới)').ketQua.trung_tam, 'Yên Bái');
  assert.equal(timDiaDanh('lao cai cu').ketQua.trung_tam, 'Lào Cai');
  assert.equal(timDiaDanh('Vĩnh Linh').ketQua.vung, 'bac');
  assert.equal(timDiaDanh('Quảng Trị (cũ)').ketQua.vung, 'nam');
  assert.equal(timDiaDanh('Quảng Bình').ketQua.vung, 'bac');
  assert.equal(timDiaDanh('Huế').ketQua.vung, 'nam');
  assert.equal(timDiaDanh('khong co tinh nay').ungVien.length, 0);
  for (const d of DIA_DANH) {
    assert.ok(d.kinh_do > 102 && d.kinh_do < 110, d.id);
    assert.ok(d.vi_do > 8 && d.vi_do < 24, d.id);
    assert.ok(d.vung === 'bac' || d.vung === 'nam');
  }
});
