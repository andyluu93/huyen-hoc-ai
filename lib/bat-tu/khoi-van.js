// Khởi đại vận tính lại theo chuẩn, không dùng tiết khí giờ Bắc Kinh của engine.
// Thuận nghịch: nam can năm dương, nữ can năm âm đi thuận (đếm tới tiết lệnh sau); ngược lại đi nghịch (đếm về tiết lệnh trước).
// Khoảng cách đo trên thời điểm tuyệt đối (UT). Quy đổi: 3 ngày = 1 năm, 1 ngày = 4 tháng, 12 phút = 1 ngày.

import { tietLenhQuanh, gioMatTroiThuc, isoDiaPhuong, msTuJd, ngayTuJdn, jdnTuNgay } from '../lich/index.js';

const p2 = (n) => String(n).padStart(2, '0');
const chuoiNgay = (t) => `${String(t.nam).padStart(4, '0')}-${p2(t.thang)}-${p2(t.ngay)}`;
const isoUT = (jd) => new Date(msTuJd(jd)).toISOString().replace(/\.\d{3}Z$/, 'Z');

/** Hư tuế khởi vận theo quy tắc Manh Phái mà engine Zhenyi dùng (LocalPaipan.computeBlindQiyun):
 *  số ngày lịch giữa ngày sinh và ngày tiết lệnh; thương số chia 3, dư 1 bỏ, dư 2 làm tròn lên; kẹp trong 1..10. */
export function tuoiMuKhoiVanManhPhai(soNgayLich) {
  const q = Math.floor(soNgayLich / 3);
  const r = soNgayLich % 3;
  const tho = q + (r >= 2 ? 1 : 0);
  return { tuoi: Math.max(1, Math.min(10, tho)), tho };
}

/** Cộng năm, tháng, ngày lên một ngày dương lịch (lịch Gregory). */
function congNgay(ngay, nam, thang, soNgay) {
  let y = ngay.nam + nam;
  let m = ngay.thang + thang;
  y += Math.floor((m - 1) / 12);
  m = ((m - 1) % 12) + 1;
  const soNgayThang = ngayTuJdn(jdnTuNgay(m === 12 ? y + 1 : y, m === 12 ? 1 : m + 1, 1) - 1).ngay;
  const d = Math.min(ngay.ngay, soNgayThang);
  return ngayTuJdn(jdnTuNgay(y, m, d) + soNgay);
}

/**
 * @param {object} lich kết quả lapLich ("lich/1")
 * @param {'male'|'female'} gioiTinh
 * @param {string} muiGio vùng múi giờ dùng in giờ địa phương ('bac', 'nam', IANA hoặc số)
 */
export function tinhKhoiVan(lich, gioiTinh, muiGio) {
  const jd = lich.thoi_diem_ut.jd;
  const canNam = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'].indexOf(lich.tu_tru.nam.can);
  const duong = canNam % 2 === 0;
  const thuan = (gioiTinh === 'male' && duong) || (gioiTinh === 'female' && !duong);
  const tl = tietLenhQuanh(jd);
  const moc = thuan ? tl.sau : tl.truoc;
  const soNgay = Math.abs(moc.jdUT - jd);

  // Tử Bình: quy đổi chính xác
  let phut = soNgay * 1440;
  const nam = Math.floor(phut / 4320);
  phut -= nam * 4320;
  const thang = Math.floor(phut / 360);
  phut -= thang * 360;
  const ngay = Math.floor(phut / 12);
  const [ny, nm, nd] = lich.duong_lich.ngay.split('-').map(Number);
  const ngayKhoiVan = congNgay({ nam: ny, thang: nm, ngay: nd }, nam, thang, ngay);

  // Manh Phái (để đưa vào engine): đếm ngày lịch trên cùng thang giờ với trụ ngày
  const gioTinh = lich.khau_kinh.gio_tinh_tru;
  let jdnSinh;
  let jdnMoc;
  if (gioTinh === 'mat-troi') {
    const kd = lich.gio_mat_troi_thuc.kinh_do;
    jdnSinh = gioMatTroiThuc(jd, kd).gioMatTroiThuc.jdn;
    jdnMoc = gioMatTroiThuc(moc.jdUT, kd).gioMatTroiThuc.jdn;
  } else {
    const [y1, m1, d1] = lich.duong_lich.ngay.split('-').map(Number);
    jdnSinh = jdnTuNgay(y1, m1, d1);
    const [y2, m2, d2] = isoDiaPhuong(msTuJd(moc.jdUT), muiGio).slice(0, 10).split('-').map(Number);
    jdnMoc = jdnTuNgay(y2, m2, d2);
  }
  const soNgayLich = Math.abs(jdnMoc - jdnSinh);
  const mp = tuoiMuKhoiVanManhPhai(soNgayLich);

  return {
    huong: thuan ? 'thuận' : 'nghịch',
    ly_do: `${gioiTinh === 'male' ? 'Nam' : 'Nữ'}, can năm ${lich.tu_tru.nam.can} là can ${duong ? 'dương' : 'âm'}: đi ${thuan ? 'thuận, đếm tới tiết lệnh sau' : 'nghịch, đếm về tiết lệnh trước'}.`,
    tiet_lenh_moc: { ten: moc.ten, ut: isoUT(moc.jdUT), gio_dia_phuong: isoDiaPhuong(msTuJd(moc.jdUT), muiGio) },
    khoang_cach_ngay: Math.round(soNgay * 1e4) / 1e4,
    tu_binh: {
      nam, thang, ngay,
      so_nam_thap_phan: Math.round((soNgay / 3) * 1000) / 1000,
      ngay_khoi_van_uoc_tinh: chuoiNgay(ngayKhoiVan),
      cong_thuc: 'Khoảng cách UT tới tiết lệnh mốc; 3 ngày = 1 năm, 1 ngày = 4 tháng, 12 phút = 1 ngày. Ngày ước tính = ngày sinh cộng số năm, tháng, ngày.',
    },
    manh_phai: {
      tuoi_mu: mp.tuoi,
      so_ngay_lich: soNgayLich,
      thang_gio_dem_ngay: gioTinh,
      quy_tac: 'Số ngày lịch tới ngày tiết lệnh mốc chia 3, dư 1 bỏ, dư 2 làm tròn lên, kẹp 1 đến 10 (quy tắc của engine; tiết lệnh theo lớp lịch Việt Nam).',
      bi_kep: mp.tho !== mp.tuoi,
    },
  };
}
