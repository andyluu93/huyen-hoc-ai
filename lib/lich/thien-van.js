// Thiên văn cơ bản cho lớp lịch: Julian Day, ΔT, kinh độ biểu kiến Mặt Trời, phương trình thời gian.
//
// Nguồn thuật toán:
// - Jean Meeus, "Astronomical Algorithms", 2nd ed. (1998): ch. 7 (Julian Day), ch. 22 (nutation, obliquity),
//   ch. 25 (vị trí Mặt Trời, phương pháp độ chính xác cao), ch. 28 (phương trình thời gian),
//   Appendix III (chuỗi VSOP87 rút gọn cho Trái Đất, Bretagnon & Francou 1988).
// - ΔT: đa thức của Espenak & Meeus (NASA Five Millennium Canon of Solar Eclipses, 2006).
// Không phụ thuộc gói ngoài; mọi hàm là hàm thuần.

const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;

export function chuanHoaDo(x) {
  x %= 360;
  return x < 0 ? x + 360 : x;
}

// --- Julian Day -------------------------------------------------------------

// Số ngày Julian (JDN, số nguyên) của một ngày dương lịch Gregory (Meeus ch. 7, dạng số nguyên).
export function jdnTuNgay(y, m, d) {
  const a = Math.floor((14 - m) / 12);
  const yy = y + 4800 - a;
  const mm = m + 12 * a - 3;
  return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4)
    - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
}

// Ngày dương lịch Gregory từ JDN.
export function ngayTuJdn(jdn) {
  const a = jdn + 32044;
  const b = Math.floor((4 * a + 3) / 146097);
  const c = a - Math.floor((b * 146097) / 4);
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);
  return {
    nam: b * 100 + d - 4800 + Math.floor(m / 10),
    thang: m + 3 - 12 * Math.floor(m / 10),
    ngay: e - Math.floor((153 * m + 2) / 5) + 1,
  };
}

// JD (số thực) của thời điểm UT: y-m-d h:mi:s.
export function jdTuUT(y, m, d, h = 0, mi = 0, s = 0) {
  return jdnTuNgay(y, m, d) - 0.5 + (h + mi / 60 + s / 3600) / 24;
}

export function jdTuMs(ms) {
  return ms / 86400000 + 2440587.5;
}

export function msTuJd(jd) {
  return Math.round((jd - 2440587.5) * 86400000);
}

// --- ΔT = TT - UT (giây), Espenak & Meeus 2006 --------------------------------

export function deltaT(namThapPhan) {
  const y = namThapPhan;
  let t, u;
  if (y < 1900) {
    if (y >= 1860) {
      t = y - 1860;
      return 7.62 + 0.5737 * t - 0.251754 * t ** 2 + 0.01680668 * t ** 3 - 0.0004473624 * t ** 4 + t ** 5 / 233174;
    }
    if (y >= 1800) {
      t = y - 1800;
      return 13.72 - 0.332447 * t + 0.0068612 * t ** 2 + 0.0041116 * t ** 3 - 0.00037436 * t ** 4
        + 0.0000121272 * t ** 5 - 0.0000001699 * t ** 6 + 0.000000000875 * t ** 7;
    }
    u = (y - 1820) / 100;
    return -20 + 32 * u * u; // ngoài phạm vi thiết kế, chỉ để không lỗi
  }
  if (y < 1920) {
    t = y - 1900;
    return -2.79 + 1.494119 * t - 0.0598939 * t ** 2 + 0.0061966 * t ** 3 - 0.000197 * t ** 4;
  }
  if (y < 1941) {
    t = y - 1920;
    return 21.2 + 0.84493 * t - 0.0761 * t ** 2 + 0.0020936 * t ** 3;
  }
  if (y < 1961) {
    t = y - 1950;
    return 29.07 + 0.407 * t - t ** 2 / 233 + t ** 3 / 2547;
  }
  if (y < 1986) {
    t = y - 1975;
    return 45.45 + 1.067 * t - t ** 2 / 260 - t ** 3 / 718;
  }
  if (y < 2005) {
    t = y - 2000;
    return 63.86 + 0.3345 * t - 0.060374 * t ** 2 + 0.0017275 * t ** 3 + 0.000651814 * t ** 4 + 0.00002373599 * t ** 5;
  }
  if (y < 2050) {
    t = y - 2000;
    return 62.92 + 0.32217 * t + 0.005589 * t ** 2;
  }
  if (y < 2150) {
    return -20 + 32 * ((y - 1820) / 100) ** 2 - 0.5628 * (2150 - y);
  }
  u = (y - 1820) / 100;
  return -20 + 32 * u * u;
}

export function namThapPhanTuJd(jd) {
  return 2000 + (jd - 2451545.0) / 365.25;
}

export function deltaTNgay(jdUT) {
  return deltaT(namThapPhanTuJd(jdUT)) / 86400;
}

// --- VSOP87 rút gọn cho Trái Đất (Meeus Appendix III) -------------------------
// Mỗi hạng: [A, B, C]  giá trị = A * cos(B + C*tau), đơn vị 1e-8 rad (L, B) hoặc 1e-8 AU (R).

const L0 = [
  [175347046, 0, 0], [3341656, 4.6692568, 6283.07585], [34894, 4.6261, 12566.1517],
  [3497, 2.7441, 5753.3849], [3418, 2.8289, 3.5231], [3136, 3.6277, 77713.7715],
  [2676, 4.4181, 7860.4194], [2343, 6.1352, 3930.2097], [1324, 0.7425, 11506.7698],
  [1273, 2.0371, 529.691], [1199, 1.1096, 1577.3435], [990, 5.233, 5884.927],
  [902, 2.045, 26.298], [857, 3.508, 398.149], [780, 1.179, 5223.694],
  [753, 2.533, 5507.553], [505, 4.583, 18849.228], [492, 4.205, 775.523],
  [357, 2.92, 0.067], [317, 5.849, 11790.629], [284, 1.899, 796.298],
  [271, 0.315, 10977.079], [243, 0.345, 5486.778], [206, 4.806, 2544.314],
  [205, 1.869, 5573.143], [202, 2.458, 6069.777], [156, 0.833, 213.299],
  [132, 3.411, 2942.463], [126, 1.083, 20.775], [115, 0.645, 0.98],
  [103, 0.636, 4694.003], [102, 0.976, 15720.839], [102, 4.267, 7.114],
  [99, 6.21, 2146.17], [98, 0.68, 155.42], [86, 5.98, 161000.69],
  [85, 1.3, 6275.96], [85, 3.67, 71430.7], [80, 1.81, 17260.15],
  [79, 3.04, 12036.46], [75, 1.76, 5088.63], [74, 3.5, 3154.69],
  [74, 4.68, 801.82], [70, 0.83, 9437.76], [62, 3.98, 8827.39],
  [61, 1.82, 7084.9], [57, 2.78, 6286.6], [56, 4.39, 14143.5],
  [56, 3.47, 6279.55], [52, 0.19, 12139.55], [52, 1.33, 1748.02],
  [51, 0.28, 5856.48], [49, 0.49, 1194.45], [41, 5.37, 8429.24],
  [41, 2.4, 19651.05], [39, 6.17, 10447.39], [37, 6.04, 10213.29],
  [37, 2.57, 1059.38], [36, 1.71, 2352.87], [36, 1.78, 6812.77],
  [33, 0.59, 17789.85], [30, 0.44, 83996.85], [30, 2.74, 1349.87],
  [25, 3.16, 4690.48],
];
const L1 = [
  [628331966747, 0, 0], [206059, 2.678235, 6283.07585], [4303, 2.6351, 12566.1517],
  [425, 1.59, 3.523], [119, 5.796, 26.298], [109, 2.966, 1577.344],
  [93, 2.59, 18849.23], [72, 1.14, 529.69], [68, 1.87, 398.15],
  [67, 4.41, 5507.55], [59, 2.89, 5223.69], [56, 2.17, 155.42],
  [45, 0.4, 796.3], [36, 0.47, 775.52], [29, 2.65, 7.11],
  [21, 5.34, 0.98], [19, 1.85, 5486.78], [19, 4.97, 213.3],
  [17, 2.99, 6275.96], [16, 0.03, 2544.31], [16, 1.43, 2146.17],
  [15, 1.21, 10977.08], [12, 2.83, 1748.02], [12, 3.26, 5088.63],
  [12, 5.27, 1194.45], [12, 2.08, 4694], [11, 0.77, 553.57],
  [10, 1.3, 6286.6], [10, 4.24, 1349.87], [9, 2.7, 242.73],
  [9, 5.64, 951.72], [8, 5.3, 2352.87], [6, 2.65, 9437.76],
  [6, 4.67, 4690.48],
];
const L2 = [
  [52919, 0, 0], [8720, 1.0721, 6283.0758], [309, 0.867, 12566.152],
  [27, 0.05, 3.52], [16, 5.19, 26.3], [16, 3.68, 155.42],
  [10, 0.76, 18849.23], [9, 2.06, 77713.77], [7, 0.83, 775.52],
  [5, 4.66, 1577.34], [4, 1.03, 7.11], [4, 3.44, 5573.14],
  [3, 5.14, 796.3], [3, 6.05, 5507.55], [3, 1.19, 242.73],
  [3, 6.12, 529.69], [3, 0.31, 398.15], [3, 2.28, 553.57],
  [2, 4.38, 5223.69], [2, 3.75, 0.98],
];
const L3 = [
  [289, 5.844, 6283.076], [35, 0, 0], [17, 5.49, 12566.15],
  [3, 5.2, 155.42], [1, 4.72, 3.52], [1, 5.3, 18849.23], [1, 5.97, 242.73],
];
const L4 = [[114, 3.142, 0], [8, 4.13, 6283.08], [1, 3.84, 12566.15]];
const L5 = [[1, 3.14, 0]];

const R0 = [
  [100013989, 0, 0], [1670700, 3.0984635, 6283.07585], [13956, 3.05525, 12566.1517],
  [3084, 5.1985, 77713.7715], [1628, 1.1739, 5753.3849], [1576, 2.8469, 7860.4194],
  [925, 5.453, 11506.77], [542, 4.564, 3930.21], [472, 3.661, 5884.927],
  [346, 0.964, 5507.553], [329, 5.9, 5223.694], [307, 0.299, 5573.143],
  [243, 4.273, 11790.629], [212, 5.847, 1577.344], [186, 5.022, 10977.079],
  [175, 3.012, 18849.228], [110, 5.055, 5486.778], [98, 0.89, 6069.78],
  [86, 5.69, 15720.84], [86, 1.27, 161000.69], [65, 0.27, 17260.15],
  [63, 0.92, 529.69], [57, 2.01, 83996.85], [56, 5.24, 71430.7],
  [49, 3.25, 2544.31], [47, 2.58, 775.52], [45, 5.54, 9437.76],
  [43, 6.01, 6275.96], [39, 5.36, 4694], [38, 2.39, 8827.39],
  [37, 0.83, 19651.05], [37, 4.9, 12139.55], [36, 1.67, 12036.46],
  [35, 1.84, 2942.46], [33, 0.24, 7084.9], [32, 0.18, 5088.63],
  [32, 1.78, 398.15], [28, 1.21, 6286.6], [28, 1.9, 6279.55],
  [26, 4.59, 10447.39],
];
const R1 = [
  [103019, 1.10749, 6283.07585], [1721, 1.0644, 12566.1517], [702, 3.142, 0],
  [32, 1.02, 18849.23], [31, 2.84, 5507.55], [25, 1.32, 5223.69],
  [18, 1.42, 1577.34], [10, 5.91, 10977.08], [9, 1.42, 6275.96], [9, 0.27, 5486.78],
];
const R2 = [
  [4359, 5.7846, 6283.0758], [124, 5.579, 12566.152], [12, 3.14, 0],
  [9, 3.63, 77713.77], [6, 1.87, 5573.14], [3, 5.47, 18849.23],
];
const R3 = [[145, 4.273, 6283.076], [7, 3.92, 12566.15]];
const R4 = [[4, 2.56, 6283.08]];

function chuoi(bang, tau) {
  let s = 0;
  for (const [a, b, c] of bang) s += a * Math.cos(b + c * tau);
  return s;
}

function daThuc(cacChuoi, tau) {
  let tong = 0;
  let luyThua = 1;
  for (const bang of cacChuoi) {
    tong += chuoi(bang, tau) * luyThua;
    luyThua *= tau;
  }
  return tong / 1e8;
}

// Kinh độ nhật tâm của Trái Đất (rad) và khoảng cách R (AU), hệ động lực học của ngày (VSOP87D).
function traiDatNhatTam(jde) {
  const tau = (jde - 2451545.0) / 365250;
  const L = daThuc([L0, L1, L2, L3, L4, L5], tau);
  const R = daThuc([R0, R1, R2, R3, R4], tau);
  return { L, R };
}

// --- Nutation và độ nghiêng hoàng đạo (Meeus ch. 22) --------------------------
// Dùng các hạng chính của IAU 1980 (sai số Δψ cỡ 0.5", tương đương khoảng 12 giây thời gian
// với kinh độ Mặt Trời), đủ cho mục tiêu dưới 2 phút.

export function chuongDong(jde) {
  const T = (jde - 2451545.0) / 36525;
  const omega = (125.04452 - 1934.136261 * T + 0.0020708 * T * T + T ** 3 / 450000) * D2R;
  const Ls = (280.4665 + 36000.7698 * T) * D2R; // kinh độ trung bình Mặt Trời
  const Lm = (218.3165 + 481267.8813 * T) * D2R; // kinh độ trung bình Mặt Trăng
  const dPsi = -17.2 * Math.sin(omega) - 1.32 * Math.sin(2 * Ls) - 0.23 * Math.sin(2 * Lm) + 0.21 * Math.sin(2 * omega);
  const dEps = 9.2 * Math.cos(omega) + 0.57 * Math.cos(2 * Ls) + 0.1 * Math.cos(2 * Lm) - 0.09 * Math.cos(2 * omega);
  const eps0 = 23 + 26 / 60 + 21.448 / 3600
    - (46.815 * T + 0.00059 * T * T - 0.001813 * T ** 3) / 3600;
  return { dPsiGiay: dPsi, dEpsGiay: dEps, eps0Do: eps0, epsDo: eps0 + dEps / 3600 };
}

// Kinh độ hoàng đạo biểu kiến của Mặt Trời (độ, 0..360) tại thời điểm JDE (thang thời gian TT).
// Gồm: VSOP87 rút gọn, chuyển sang FK5 (-0.09033"), nutation, quang sai (-20.4898"/R).
export function kinhDoMatTroiBieuKien(jde) {
  const { L, R } = traiDatNhatTam(jde);
  const theta = chuanHoaDo(L * R2D + 180);
  const { dPsiGiay } = chuongDong(jde);
  const lambda = theta - 0.09033 / 3600 + dPsiGiay / 3600 - 20.4898 / R / 3600;
  return chuanHoaDo(lambda);
}

// Kinh độ biểu kiến tại thời điểm UT (JD UT).
export function kinhDoMatTroiUT(jdUT) {
  return kinhDoMatTroiBieuKien(jdUT + deltaTNgay(jdUT));
}

// Tìm thời điểm (JD UT) Mặt Trời đạt kinh độ biểu kiến `mucTieuDo`, gần `jdDoan`.
export function timThoiDiemKinhDo(mucTieuDo, jdDoan) {
  let jde = jdDoan + deltaTNgay(jdDoan);
  for (let i = 0; i < 20; i++) {
    const lam = kinhDoMatTroiBieuKien(jde);
    let lech = mucTieuDo - lam;
    lech = ((lech + 540) % 360) - 180; // về khoảng [-180, 180)
    const buoc = lech * 365.24219 / 360;
    jde += buoc;
    if (Math.abs(buoc) < 1e-7) break; // khoảng 0.01 giây
  }
  // Chuyển TT sang UT (lặp một lần vì ΔT phụ thuộc thời điểm)
  let jdUT = jde - deltaTNgay(jde);
  jdUT = jde - deltaTNgay(jdUT);
  return jdUT;
}

// --- Phương trình thời gian (Meeus ch. 28, công thức 28.3 của Smart) -----------
// Trả số phút: giờ mặt trời thực = giờ mặt trời trung bình + E.
export function phuongTrinhThoiGian(jdUT) {
  const jde = jdUT + deltaTNgay(jdUT);
  const T = (jde - 2451545.0) / 36525;
  const L0r = chuanHoaDo(280.46646 + 36000.76983 * T + 0.0003032 * T * T) * D2R;
  const M = chuanHoaDo(357.52911 + 35999.05029 * T - 0.0001537 * T * T) * D2R;
  const e = 0.016708634 - 0.000042037 * T - 0.0000001267 * T * T;
  const { epsDo } = chuongDong(jde);
  const y = Math.tan((epsDo * D2R) / 2) ** 2;
  const E = y * Math.sin(2 * L0r) - 2 * e * Math.sin(M) + 4 * e * y * Math.sin(M) * Math.cos(2 * L0r)
    - 0.5 * y * y * Math.sin(4 * L0r) - 1.25 * e * e * Math.sin(2 * M);
  return (E * R2D) * 4; // 1 độ = 4 phút
}
