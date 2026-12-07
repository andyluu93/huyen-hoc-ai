// Lõi an sao Tử Vi: hàm thuần, nhận số đã chuẩn hóa, trả vị trí từng sao trên địa bàn.
// Quy tắc chuyển từ lasotuvi (doanguyen, MIT), tệp App.py (hàm lapDiaBan), AmDuong.py, DiaBan.py.
// Cung đánh số 1 = Tý ... 12 = Hợi; can 1 = Giáp ... 10 = Quý; giờ 1 = Tý ... 12 = Hợi.

import {
  AM_DUONG_CAN, LOC_TON_THEO_CAN, MA_TRAN_NAP_AM, CUC, THIEN_KHOI, THIEN_QUAN, THIEN_PHUC,
  LUU_HA, THIEN_TRU, TRIET, BANG_TU_HOA, MA_HOA,
} from './du-lieu.js';

// dichCung của lasotuvi: cộng dồn rồi đưa về 1..12.
export function dichCung(goc, ...buoc) {
  let c = goc;
  for (const b of buoc) c += b;
  const r = ((c % 12) + 12) % 12;
  return r === 0 ? 12 : r;
}

// Khoảng cách thuận (chieu 1) hoặc nghịch (chieu -1) từ cung2 tới cung1 (khoangCachCung).
function khoangCach(cung1, cung2, chieu) {
  return chieu === 1 ? (((cung1 - cung2) % 12) + 12) % 12 : (((cung2 - cung1) % 12) + 12) % 12;
}

export const canCuaNamAm = (namAm) => ((namAm + 6) % 10) + 1;
export const chiCuaNamAm = (namAm) => ((namAm + 8) % 12) + 1;

// Can của cung theo Ngũ hổ độn (can tháng Giêng ở Dần), như timCuc trong AmDuong.py.
export function canCung(cung, canNam) {
  const canGieng = (canNam * 2 + 1) % 10;
  const c = (((cung - 3) % 12 + 12) % 12 + canGieng) % 10;
  return c === 0 ? 10 : c;
}

export function napAm(chi, can) {
  const k = MA_TRAN_NAP_AM[chi][can];
  if (!k) throw new Error(`Tổ hợp can ${can} chi ${chi} không tồn tại`);
  return k;
}

function timTuVi(cucSo, ngay) {
  let cungDan = 3;
  let cuc = cucSo;
  while (cuc < ngay) {
    cuc += cucSo;
    cungDan += 1;
  }
  let saiLech = cuc - ngay;
  if (saiLech % 2 === 1) saiLech = -saiLech;
  return dichCung(cungDan, saiLech);
}

function timTrangSinh(cucSo) {
  return { 6: 3, 4: 6, 2: 9, 5: 9, 3: 12 }[cucSo];
}

function timHoaLinh(chiNam, gio, amDuongNamNu) {
  let hoa;
  let linh;
  if ([3, 7, 11].includes(chiNam)) [hoa, linh] = [2, 4];
  else if ([1, 5, 9].includes(chiNam)) [hoa, linh] = [3, 11];
  else if ([6, 10, 2].includes(chiNam)) [hoa, linh] = [11, 4];
  else [hoa, linh] = [10, 11];
  if (amDuongNamNu === -1) return [dichCung(hoa + 1, -gio), dichCung(linh - 1, gio)];
  return [dichCung(hoa - 1, gio), dichCung(linh + 1, -gio)];
}

function timCoThan(chiNam) {
  if ([12, 1, 2].includes(chiNam)) return 3;
  if ([3, 4, 5].includes(chiNam)) return 6;
  if ([6, 7, 8].includes(chiNam)) return 9;
  return 12;
}

const timThienMa = (chiNam) => ({ 1: 3, 2: 12, 3: 9, 0: 6 })[chiNam % 4];
const timPhaToai = (chiNam) => ({ 0: 6, 1: 10, 2: 2 })[chiNam % 3];

/**
 * An sao.
 * dv: { canNam 1..10, chiNam 1..12, thang 1..12 (tháng âm đã xử lý nhuận), ngay 1..30, gio 1..12,
 *       gioiTinh 1 (nam) | -1 (nữ), truongPhai 'viet' | 'trung-chau' }
 * Trả: { cungMenh, cungThan, cuc, viTri: {maSao: cung}, tuHoa: [{maHoa, maSao, cung}], tuan: [c,c], triet: [c,c],
 *        daiHan: {cung: tuoiBatDau}, tieuHan: {cung: chiNamHan}, amDuongNamNu, chieuDaiHan }
 */
export function anSao(dv) {
  const { canNam, chiNam, thang: tt, ngay: nn, gio, gioiTinh } = dv;
  const truongPhai = dv.truongPhai ?? 'viet';
  const bangHoa = BANG_TU_HOA[truongPhai];
  if (!bangHoa) throw new Error(`Trường phái không hợp lệ: ${truongPhai}`);
  if (canNam % 2 !== chiNam % 2) throw new Error('Can và chi năm không cùng âm dương');
  const p = {};

  // Cung Mệnh, Thân (DiaBan.cungChu)
  const cungThan = dichCung(3, tt - 1, gio - 1);
  const cungMenh = dichCung(3, tt - 1, -gio + 1);
  const cungNoBoc = dichCung(cungMenh, 5);
  const cungTatAch = dichCung(cungMenh, 7);

  const amDuongNamSinh = AM_DUONG_CAN[canNam];
  const amDuongNamNu = gioiTinh * amDuongNamSinh;

  // Cục: nạp âm của can chi cung Mệnh
  const hanhCuc = napAm(cungMenh, canCung(cungMenh, canNam))[0];
  const cuc = CUC[hanhCuc];
  const cucSo = cuc.so;

  // Đại hạn: dương nam, âm nữ thuận; âm nam, dương nữ nghịch (App.py dùng âm dương chi năm, trùng âm dương can)
  const chieuDaiHan = amDuongNamNu;
  const daiHan = {};
  for (let c = 1; c <= 12; c++) daiHan[c] = cucSo + khoangCach(c, cungMenh, chieuDaiHan) * 10;

  // Tiểu hạn: khởi theo tam hợp chi năm, nam thuận nữ nghịch
  const khoiHan = dichCung(11, -3 * (chiNam - 1));
  const cungTy1 = dichCung(khoiHan, -gioiTinh * (chiNam - 1));
  const tieuHan = {};
  for (let c = 1; c <= 12; c++) tieuHan[c] = khoangCach(c, cungTy1, gioiTinh) + 1;

  // Tử Vi tinh hệ
  p['tu-vi'] = timTuVi(cucSo, nn);
  p['liem-trinh'] = dichCung(p['tu-vi'], 4);
  p['thien-dong'] = dichCung(p['tu-vi'], 7);
  p['vu-khuc'] = dichCung(p['tu-vi'], 8);
  p['thai-duong'] = dichCung(p['tu-vi'], 9);
  p['thien-co'] = dichCung(p['tu-vi'], 11);
  // Thiên Phủ tinh hệ
  p['thien-phu'] = dichCung(3, 3 - p['tu-vi']);
  p['thai-am'] = dichCung(p['thien-phu'], 1);
  p['tham-lang'] = dichCung(p['thien-phu'], 2);
  p['cu-mon'] = dichCung(p['thien-phu'], 3);
  p['thien-tuong'] = dichCung(p['thien-phu'], 4);
  p['thien-luong'] = dichCung(p['thien-phu'], 5);
  p['that-sat'] = dichCung(p['thien-phu'], 6);
  p['pha-quan'] = dichCung(p['thien-phu'], 10);

  // Vòng Lộc Tồn, Bác Sĩ
  const locTon = LOC_TON_THEO_CAN[canNam];
  p['loc-ton'] = locTon;
  const vongBacSi = ['bac-si', 'luc-si', 'thanh-long', 'tieu-hao', 'tuong-quan', 'tau-thu', 'phi-liem', 'hy-than',
    'benh-phu', 'dai-hao', 'phuc-binh', 'quan-phu-bac-si'];
  vongBacSi.forEach((ma, i) => { p[ma] = dichCung(locTon, i * amDuongNamNu); });

  // Vòng Thái Tuế
  const vongThaiTue = ['thai-tue', 'thieu-duong', 'tang-mon', 'thieu-am', 'quan-phu-thai-tue', 'tu-phu', 'tue-pha',
    'long-duc', 'bach-ho', 'phuc-duc', 'dieu-khach', 'truc-phu'];
  vongThaiTue.forEach((ma, i) => { p[ma] = dichCung(chiNam, i); });
  p['thien-khong'] = p['thieu-duong'];
  p['nguyet-duc'] = p['tu-phu'];
  p['thien-duc'] = p['phuc-duc'];

  // Vòng Tràng Sinh
  const trangSinh = timTrangSinh(cucSo);
  const vongTrangSinh = ['trang-sinh', 'moc-duc', 'quan-doi', 'lam-quan', 'de-vuong', 'suy', 'benh', 'tu', 'mo',
    'tuyet', 'thai', 'duong'];
  vongTrangSinh.forEach((ma, i) => { p[ma] = dichCung(trangSinh, amDuongNamNu * i); });

  // Lục sát
  p['da-la'] = dichCung(locTon, -1);
  p['kinh-duong'] = dichCung(locTon, 1);
  p['dia-kiep'] = dichCung(11, gio);
  p['dia-khong'] = dichCung(12, 12 - p['dia-kiep']);
  [p['hoa-tinh'], p['linh-tinh']] = timHoaLinh(chiNam, gio, amDuongNamNu);

  // Sao đôi
  p['long-tri'] = dichCung(5, chiNam - 1);
  p['phuong-cac'] = dichCung(2, 2 - p['long-tri']);
  p['giai-than'] = p['phuong-cac'];
  p['ta-phu'] = dichCung(5, tt - 1);
  p['huu-bat'] = dichCung(2, 2 - p['ta-phu']);
  p['van-khuc'] = dichCung(5, gio - 1);
  p['van-xuong'] = dichCung(2, 2 - p['van-khuc']);
  p['tam-thai'] = dichCung(5, tt + nn - 2);
  p['bat-toa'] = dichCung(2, 2 - p['tam-thai']);
  p['an-quang'] = dichCung(p['van-xuong'], nn - 2);
  p['thien-quy'] = dichCung(2, 2 - p['an-quang']);
  p['thien-khoi'] = THIEN_KHOI[canNam];
  p['thien-viet'] = dichCung(5, 5 - p['thien-khoi']);
  p['thien-hu'] = dichCung(7, chiNam - 1);
  p['thien-khoc'] = dichCung(7, -chiNam + 1);
  p['thien-tai'] = dichCung(cungMenh, chiNam - 1);
  p['thien-tho'] = dichCung(cungThan, chiNam - 1);
  p['hong-loan'] = dichCung(4, -chiNam + 1);
  p['thien-hy'] = dichCung(p['hong-loan'], 6);
  p['thien-quan'] = THIEN_QUAN[canNam];
  p['thien-phuc'] = THIEN_PHUC[canNam];
  p['thien-hinh'] = dichCung(10, tt - 1);
  p['thien-rieu'] = dichCung(p['thien-hinh'], 4);
  p['thien-y'] = p['thien-rieu'];
  p['co-than'] = timCoThan(chiNam);
  p['qua-tu'] = dichCung(p['co-than'], -4);
  p['van-tinh'] = dichCung(p['kinh-duong'], 2);
  p['duong-phu'] = dichCung(p['van-tinh'], 2);
  p['quoc-an'] = dichCung(p['duong-phu'], 3);
  p['thai-phu'] = dichCung(p['van-khuc'], 2);
  p['phong-cao'] = dichCung(p['van-khuc'], -2);
  p['thien-giai'] = dichCung(9, 2 * tt - 2);
  p['dia-giai'] = dichCung(p['ta-phu'], 3);
  p['thien-la'] = 5;
  p['dia-vong'] = 11;
  p['thien-thuong'] = cungNoBoc;
  p['thien-su'] = cungTatAch;
  p['thien-ma'] = timThienMa(chiNam);
  p['hoa-cai'] = dichCung(p['thien-ma'], 2);
  p['kiep-sat'] = dichCung(p['thien-ma'], 3);
  p['dao-hoa'] = dichCung(p['kiep-sat'], 4);
  p['pha-toai'] = timPhaToai(chiNam);
  p['dau-quan'] = dichCung(chiNam, -tt + gio);
  p['luu-ha'] = LUU_HA[canNam];
  p['thien-tru'] = THIEN_TRU[canNam];

  // Tứ Hóa
  const tuHoa = bangHoa[canNam].map((maSao, i) => ({ maHoa: MA_HOA[i], maSao, cung: p[maSao] }));
  for (const h of tuHoa) p[h.maHoa] = h.cung;

  // Tuần, Triệt
  const ketThucTuan = dichCung(chiNam, 10 - canNam);
  const tuan = [dichCung(ketThucTuan, 1), dichCung(ketThucTuan, 2)];
  const triet = [...TRIET[canNam]];

  return {
    cungMenh, cungThan, cuc, hanhCuc, viTri: p, tuHoa, tuan, triet, daiHan, tieuHan,
    amDuongNamSinh, amDuongNamNu, chieuDaiHan, khoiTieuHan: khoiHan,
  };
}

/**
 * Sao lưu niên cho năm xem (không có trong lasotuvi; quy tắc an như sao gốc, thay can chi năm sinh bằng can chi năm xem).
 * Trả { maSao: cung } và Tứ Hóa lưu.
 */
export function anSaoLuuNien(canXem, chiXem, truongPhai = 'viet') {
  const p = {};
  const locTon = LOC_TON_THEO_CAN[canXem];
  p['luu-thai-tue'] = chiXem;
  p['luu-tang-mon'] = dichCung(chiXem, 2);
  p['luu-bach-ho'] = dichCung(chiXem, 8);
  p['luu-thien-khoc'] = dichCung(7, -chiXem + 1);
  p['luu-thien-hu'] = dichCung(7, chiXem - 1);
  p['luu-loc-ton'] = locTon;
  p['luu-kinh-duong'] = dichCung(locTon, 1);
  p['luu-da-la'] = dichCung(locTon, -1);
  p['luu-thien-ma'] = timThienMa(chiXem);
  const tuHoa = BANG_TU_HOA[truongPhai][canXem].map((maSao, i) => ({ maHoa: MA_HOA[i], maSao }));
  return { viTri: p, tuHoa };
}
