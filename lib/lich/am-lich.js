// Âm lịch Việt Nam theo thuật toán của Hồ Ngọc Đức.
//
// Ghi công: thuật toán và các công thức NewMoon, SunLongitude dưới đây là bản viết lại (ESM, tên tiếng Việt)
// từ mô tả công khai của tác giả Hồ Ngọc Đức, "Thuật toán tính âm lịch"
// (https://www.informatik.uni-leipzig.de/~duc/amlich/calrules.html và amlich.js cùng trang).
// Hai công thức thiên văn rút gọn trong đó lấy từ Jean Meeus, "Astronomical Algorithms" (1998).
// Giữ nguyên các hằng số của tác giả để kết quả khớp với lịch Việt Nam đang lưu hành.
//
// Tham số `tz`: múi giờ (giờ) của kinh tuyến lập lịch. Việt Nam dùng 7 từ năm 1968; trước đó dùng 8
// (như lịch Trung Quốc). Hàm `tzLichAm` chọn tz theo quy tắc này.

import { jdnTuNgay, ngayTuJdn } from './thien-van.js';

const PI = Math.PI;
const INT = Math.floor;

// Thời điểm sóc (trăng mới) thứ k tính từ sóc 1/1/1900, JD theo giờ UT (công thức của tác giả HND).
function soc(k) {
  const T = k / 1236.85;
  const T2 = T * T;
  const T3 = T2 * T;
  const dr = PI / 180;
  let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
  Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
  const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
  let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
  C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
  C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
  C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
  C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
  C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
  C1 = C1 + 0.001 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
  let deltat;
  if (T < -11) {
    deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
  } else {
    deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
  }
  return Jd1 + C1 - deltat;
}

// Kinh độ Mặt Trời (rad, 0..2π) tại JD (công thức rút gọn của tác giả HND).
function kinhDoMatTroiRad(jdn) {
  const T = (jdn - 2451545.0) / 36525;
  const T2 = T * T;
  const dr = PI / 180;
  const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
  const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
  let DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
  DL = DL + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.00029 * Math.sin(dr * 3 * M);
  let L = (L0 + DL) * dr;
  L = L - PI * 2 * INT(L / (PI * 2));
  return L;
}

// Ngày (JDN) chứa điểm sóc thứ k theo giờ địa phương tz.
function ngaySoc(k, tz) {
  return INT(soc(k) + 0.5 + tz / 24);
}

// Cung kinh độ Mặt Trời (0..11, mỗi cung 30°) lúc 0h ngày jdn theo giờ địa phương tz.
function cungMatTroi(jdn, tz) {
  return INT((kinhDoMatTroiRad(jdn - 0.5 - tz / 24) / PI) * 6);
}

// JDN của ngày mùng 1 tháng 11 âm lịch (tháng chứa Đông Chí) của năm dương `nam`.
function thang11(nam, tz) {
  const off = jdnTuNgay(nam, 12, 31) - 2415021;
  const k = INT(off / 29.530588853);
  let nm = ngaySoc(k, tz);
  if (cungMatTroi(nm, tz) >= 9) nm = ngaySoc(k - 1, tz);
  return nm;
}

// Vị trí tháng nhuận (tính từ tháng 11 âm năm trước) trong năm âm có 13 tháng.
function viTriThangNhuan(a11, tz) {
  const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
  let last;
  let i = 1;
  let arc = cungMatTroi(ngaySoc(k + i, tz), tz);
  do {
    last = arc;
    i++;
    arc = cungMatTroi(ngaySoc(k + i, tz), tz);
  } while (arc !== last && i < 14);
  return i - 1;
}

function kiemTraNgayDuong(y, m, d) {
  if (![y, m, d].every(Number.isInteger)) throw new TypeError('Ngày dương lịch phải là số nguyên');
  const g = ngayTuJdn(jdnTuNgay(y, m, d));
  if (g.nam !== y || g.thang !== m || g.ngay !== d) throw new RangeError(`Ngày dương lịch không tồn tại: ${y}-${m}-${d}`);
}

// Dương lịch sang âm lịch. Trả { ngay, thang, nam, nhuan (boolean), tz }.
export function duongSangAm(y, m, d, tz = 7) {
  kiemTraNgayDuong(y, m, d);
  const dayNumber = jdnTuNgay(y, m, d);
  const k = INT((dayNumber - 2415021.076998695) / 29.530588853);
  let monthStart = ngaySoc(k + 1, tz);
  if (monthStart > dayNumber) monthStart = ngaySoc(k, tz);
  let a11 = thang11(y, tz);
  let b11 = a11;
  let lunarYear;
  if (a11 >= monthStart) {
    lunarYear = y;
    a11 = thang11(y - 1, tz);
  } else {
    lunarYear = y + 1;
    b11 = thang11(y + 1, tz);
  }
  const lunarDay = dayNumber - monthStart + 1;
  const diff = INT((monthStart - a11) / 29);
  let lunarLeap = false;
  let lunarMonth = diff + 11;
  if (b11 - a11 > 365) {
    const leapMonthDiff = viTriThangNhuan(a11, tz);
    if (diff >= leapMonthDiff) {
      lunarMonth = diff + 10;
      if (diff === leapMonthDiff) lunarLeap = true;
    }
  }
  if (lunarMonth > 12) lunarMonth -= 12;
  if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
  return { ngay: lunarDay, thang: lunarMonth, nam: lunarYear, nhuan: lunarLeap, tz };
}

// Âm lịch sang dương lịch. Trả { nam, thang, ngay } hoặc null nếu ngày âm không tồn tại
// (tháng nhuận không có trong năm đó, hoặc ngày 30 của tháng thiếu).
export function amSangDuong(y, m, d, nhuan = false, tz = 7) {
  if (![y, m, d].every(Number.isInteger) || m < 1 || m > 12 || d < 1 || d > 30) return null;
  let a11;
  let b11;
  if (m < 11) {
    a11 = thang11(y - 1, tz);
    b11 = thang11(y, tz);
  } else {
    a11 = thang11(y, tz);
    b11 = thang11(y + 1, tz);
  }
  const k = INT(0.5 + (a11 - 2415021.076998695) / 29.530588853);
  let off = m - 11;
  if (off < 0) off += 12;
  if (b11 - a11 > 365) {
    const leapOff = viTriThangNhuan(a11, tz);
    let leapMonth = leapOff - 2;
    // Bản gốc HND dùng "< 0", khiến tháng 12 nhuận (leapOff = 2) thành 0; sửa thành "<= 0".
    if (leapMonth <= 0) leapMonth += 12;
    if (nhuan && m !== leapMonth) return null;
    if (nhuan || off >= leapOff) off += 1;
  } else if (nhuan) {
    return null;
  }
  const monthStart = ngaySoc(k + off, tz);
  const nextStart = ngaySoc(k + off + 1, tz);
  if (d > nextStart - monthStart) return null; // tháng thiếu không có ngày 30
  return ngayTuJdn(monthStart + d - 1);
}

// Tháng nhuận của năm âm `namAm` (1..12) hoặc 0 nếu không nhuận.
// Tháng 1..10 nhuận nằm giữa tháng 11 năm trước và tháng 11 năm nay; tháng 11, 12 nhuận
// nằm giữa tháng 11 năm nay và tháng 11 năm sau (ví dụ năm 2033 nhuận tháng 11).
export function thangNhuan(namAm, tz = 7) {
  const nhuanTrongKhoang = (namDau) => {
    const a11 = thang11(namDau, tz);
    const b11 = thang11(namDau + 1, tz);
    if (b11 - a11 <= 365) return 0;
    let leapMonth = viTriThangNhuan(a11, tz) - 2;
    if (leapMonth <= 0) leapMonth += 12;
    return leapMonth;
  };
  const truoc = nhuanTrongKhoang(namAm - 1);
  if (truoc >= 1 && truoc <= 10) return truoc;
  const sau = nhuanTrongKhoang(namAm);
  if (sau === 11 || sau === 12) return sau;
  return 0;
}

// Số ngày của tháng âm (29 hoặc 30), null nếu tháng không tồn tại.
export function soNgayThangAm(namAm, thang, nhuan = false, tz = 7) {
  const dau = amSangDuong(namAm, thang, 1, nhuan, tz);
  if (!dau) return null;
  return amSangDuong(namAm, thang, 30, nhuan, tz) ? 30 : 29;
}

// Chọn tz lập lịch âm theo năm dương lịch và vùng.
// Quy tắc: trước 1968 dùng 8 (lịch Việt Nam khi đó theo kinh tuyến 120° Đông); từ 1968 dùng 7.
// Vùng 'nam' giai đoạn 1968 đến 1975: chưa xác nhận chính quyền miền Nam dùng lịch nào; mặc định 7, có cảnh báo.
export function tzLichAm(namDuong, vung = 'bac') {
  const canhBao = [];
  let tz = namDuong < 1968 ? 8 : 7;
  if (vung === 'nam' && namDuong >= 1968 && namDuong <= 1975) {
    canhBao.push({
      ma: 'lich_am_mien_nam_1968_1975',
      noi_dung: 'Miền Nam giai đoạn 1968 đến 1975: chưa xác nhận lịch âm lưu hành dùng kinh tuyến 105° (tz 7) hay 120° (tz 8). Đang dùng tz 7.',
    });
    tz = 7;
  }
  return { tz, canhBao };
}
