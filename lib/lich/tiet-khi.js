// 24 tiết khí: thời điểm Mặt Trời đạt kinh độ biểu kiến 285°, 300°, ..., 270° trong một năm dương lịch.
// Trả Julian Day theo UT. Thuật toán thiên văn ở `thien-van.js`.

import { jdTuUT, kinhDoMatTroiUT, timThoiDiemKinhDo, chuanHoaDo } from './thien-van.js';

// Chỉ số 0..23 theo thứ tự xuất hiện trong năm dương lịch, bắt đầu từ Tiểu Hàn (285°).
// Chỉ số chẵn là "tiết" (tiết lệnh, mốc đổi tháng can chi), chỉ số lẻ là "khí" (trung khí).
export const TEN_TIET_KHI = [
  'Tiểu Hàn', 'Đại Hàn', 'Lập Xuân', 'Vũ Thủy', 'Kinh Trập', 'Xuân Phân',
  'Thanh Minh', 'Cốc Vũ', 'Lập Hạ', 'Tiểu Mãn', 'Mang Chủng', 'Hạ Chí',
  'Tiểu Thử', 'Đại Thử', 'Lập Thu', 'Xử Thử', 'Bạch Lộ', 'Thu Phân',
  'Hàn Lộ', 'Sương Giáng', 'Lập Đông', 'Tiểu Tuyết', 'Đại Tuyết', 'Đông Chí',
];

export function kinhDoCuaTietKhi(chiSo) {
  return chuanHoaDo(285 + 15 * chiSo);
}

// Thời điểm (JD UT) của tiết khí `chiSo` (0..23) trong năm dương lịch `nam`.
export function thoiDiemTietKhi(nam, chiSo) {
  if (!Number.isInteger(chiSo) || chiSo < 0 || chiSo > 23) throw new RangeError('chiSo phải từ 0 đến 23');
  // Tiểu Hàn rơi khoảng 5-6/1; mỗi tiết khí cách nhau trung bình 15,22 ngày.
  const doan = jdTuUT(nam, 1, 6) + chiSo * 365.24219 / 24;
  return timThoiDiemKinhDo(kinhDoCuaTietKhi(chiSo), doan);
}

export function danhSachTietKhi(nam) {
  return TEN_TIET_KHI.map((ten, chiSo) => ({
    chiSo,
    ten,
    kinhDo: kinhDoCuaTietKhi(chiSo),
    tietLenh: chiSo % 2 === 0,
    jdUT: thoiDiemTietKhi(nam, chiSo),
  }));
}

function moTa(chiSo, jdUT) {
  return { chiSo, ten: TEN_TIET_KHI[chiSo], kinhDo: kinhDoCuaTietKhi(chiSo), tietLenh: chiSo % 2 === 0, jdUT };
}

// Tiết khí ngay trước (hoặc đúng bằng) và ngay sau thời điểm jdUT.
export function tietKhiQuanh(jdUT) {
  const lam = kinhDoMatTroiUT(jdUT);
  const k = Math.floor(chuanHoaDo(lam - 285) / 15); // chỉ số tiết khí đã qua gần nhất
  const lamTruoc = kinhDoCuaTietKhi(k);
  const lui = chuanHoaDo(lam - lamTruoc);
  let truoc = timThoiDiemKinhDo(lamTruoc, jdUT - lui * 365.24219 / 360);
  let sau = timThoiDiemKinhDo(kinhDoCuaTietKhi((k + 1) % 24), truoc + 15.2);
  // Phòng sai số làm tròn khi jdUT trùng gần đúng mốc
  if (truoc > jdUT) {
    const kk = (k + 23) % 24;
    sau = truoc;
    truoc = timThoiDiemKinhDo(kinhDoCuaTietKhi(kk), truoc - 15.2);
    return { kinhDoMatTroi: lam, truoc: moTa(kk, truoc), sau: moTa(k, sau) };
  }
  return { kinhDoMatTroi: lam, truoc: moTa(k, truoc), sau: moTa((k + 1) % 24, sau) };
}

// Tiết lệnh (tiết chẵn, mốc đổi tháng) ngay trước và ngay sau jdUT.
export function tietLenhQuanh(jdUT) {
  const q = tietKhiQuanh(jdUT);
  let truoc = q.truoc;
  let sau = q.sau;
  if (!truoc.tietLenh) {
    const kk = (truoc.chiSo + 23) % 24;
    truoc = moTa(kk, timThoiDiemKinhDo(kinhDoCuaTietKhi(kk), truoc.jdUT - 15.2));
  }
  if (!sau.tietLenh) {
    const kk = (sau.chiSo + 1) % 24;
    sau = moTa(kk, timThoiDiemKinhDo(kinhDoCuaTietKhi(kk), sau.jdUT + 15.2));
  }
  return { truoc, sau };
}
