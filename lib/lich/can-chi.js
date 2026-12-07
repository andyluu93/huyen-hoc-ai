// Can chi năm, tháng, ngày, giờ.
// Năm và tháng: theo tiết khí, so trên thời điểm tuyệt đối (UT). Năm đổi tại Lập Xuân (kinh độ Mặt Trời 315°),
// tháng đổi tại 12 tiết lệnh (315°, 345°, 15°, ...). Ngày: theo số ngày Julius (JDN) của ngày dùng để tính trụ ngày.
// Giờ: 12 canh giờ, canh Tý từ 23:00 đến 00:59 trên thang giờ đã chọn.

import { kinhDoMatTroiUT, chuanHoaDo, ngayTuJdn } from './thien-van.js';
import { thoiDiemTietKhi } from './tiet-khi.js';

export const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
export const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];

const mod = (a, n) => ((a % n) + n) % n;

export function tenCanChi(can, chi) {
  return { can: CAN[can], chi: CHI[chi], ten: `${CAN[can]} ${CHI[chi]}`, chiSoCan: can, chiSoChi: chi };
}

// Can chi của năm can chi `namCanChi` (năm tính theo Lập Xuân).
export function canChiCuaNam(namCanChi) {
  return tenCanChi(mod(namCanChi - 4, 10), mod(namCanChi - 4, 12));
}

// Năm can chi (theo Lập Xuân) chứa thời điểm jdUT.
export function namTheoLapXuan(jdUT) {
  const y = ngayTuJdn(Math.floor(jdUT + 0.5)).nam; // năm dương lịch theo UT
  const lapXuan = thoiDiemTietKhi(y, 2);
  return jdUT >= lapXuan ? y : y - 1;
}

export function canChiNam(jdUT) {
  const nam = namTheoLapXuan(jdUT);
  return { ...canChiCuaNam(nam), namCanChi: nam };
}

// Tháng can chi: chỉ số 0 = tháng Dần (từ Lập Xuân), 1 = Mão (từ Kinh Trập), ..., 11 = Sửu (từ Tiểu Hàn).
export function canChiThang(jdUT) {
  const lam = kinhDoMatTroiUT(jdUT);
  const thang = Math.floor(chuanHoaDo(lam - 315) / 30);
  const canNam = mod(namTheoLapXuan(jdUT) - 4, 10);
  // Ngũ hổ độn: năm Giáp/Kỷ khởi tháng Dần là Bính Dần.
  const can = mod(canNam * 2 + 2 + thang, 10);
  const chi = mod(2 + thang, 12);
  return { ...tenCanChi(can, chi), thuTuThang: thang + 1, kinhDoMatTroi: lam };
}

// Can chi ngày theo JDN. Công thức (JDN + 9) mod 10 và (JDN + 1) mod 12 (Hồ Ngọc Đức, "Thuật toán tính âm lịch").
export function canChiNgay(jdn) {
  return tenCanChi(mod(jdn + 9, 10), mod(jdn + 1, 12));
}

// Chỉ số chi giờ (0 = Tý) từ số phút trong ngày (0..1439.99).
export function chiGio(phutTrongNgay) {
  return mod(Math.floor((phutTrongNgay + 60) / 120), 12);
}

// Can chi giờ. canNgay: chỉ số can của ngày dùng để khởi can giờ (Ngũ thử độn: ngày Giáp/Kỷ khởi Giáp Tý).
export function canChiGio(phutTrongNgay, canNgay) {
  const chi = chiGio(phutTrongNgay);
  const can = mod(canNgay * 2 + chi, 10);
  return tenCanChi(can, chi);
}

// Khoảng cách (phút) tới ranh canh giờ gần nhất (các giờ lẻ 1:00, 3:00, ..., 23:00).
export function phutToiRanhCanhGio(phutTrongNgay) {
  const r = mod(phutTrongNgay - 60, 120);
  return Math.min(r, 120 - r);
}

