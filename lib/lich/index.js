// Lớp lịch dùng chung: ghép các module thành một kết quả JSON "lich/1".
// Hàm thuần: cùng đầu vào luôn ra cùng đầu ra; không đọc đồng hồ máy, không gọi mạng.

import { jdTuMs, msTuJd, jdnTuNgay, ngayTuJdn } from './thien-van.js';
import { duongSangAm, amSangDuong, tzLichAm } from './am-lich.js';
import { tietKhiQuanh, tietLenhQuanh } from './tiet-khi.js';
import { offsetLichSu, isoDiaPhuong, phanGiaiMuiGio } from './mui-gio.js';
import { gioMatTroiThuc, gioDongHo } from './gio-mat-troi.js';
import {
  canChiNam, canChiThang, canChiNgay, canChiGio, canChiCuaNam, chiGio, phutToiRanhCanhGio, CHI,
} from './can-chi.js';
import { timDiaDanh, moTaNgan, tinhCuGopThanh } from './dia-danh.js';

export * from './thien-van.js';
export * from './am-lich.js';
export * from './tiet-khi.js';
export * from './mui-gio.js';
export * from './gio-mat-troi.js';
export * from './can-chi.js';
export * from './dia-danh.js';

export const SCHEMA_VERSION = 'lich/1';
export const NGUONG_CANH_BAO_PHUT = 15;

export class LoiLich extends Error {
  constructor(ma, noiDung, chiTiet = undefined) {
    super(noiDung);
    this.ma = ma;
    this.chiTiet = chiTiet;
  }
}

const THU = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const p2 = (n) => String(n).padStart(2, '0');
const lam1 = (x) => Math.round(x * 10) / 10;
const chuoiNgay = (t) => `${String(t.nam).padStart(4, '0')}-${p2(t.thang)}-${p2(t.ngay)}`;
const chuoiGio = (t) => `${p2(t.gio)}:${p2(t.phut)}:${p2(t.giay)}`;
const isoUT = (jd) => new Date(msTuJd(jd)).toISOString().replace(/\.\d{3}Z$/, 'Z');

function moTaTietKhi(tk, jdUT, muiGio) {
  return {
    ten: tk.ten,
    kinh_do_mat_troi: tk.kinhDo,
    tiet_lenh: tk.tietLenh,
    ut: isoUT(tk.jdUT),
    gio_dia_phuong: isoDiaPhuong(msTuJd(tk.jdUT), muiGio),
    cach_phut: lam1((tk.jdUT - jdUT) * 1440),
  };
}

function xacDinhDiaDiem(dv, canhBao) {
  if (dv.thanhPho != null) {
    const { ketQua, ungVien, cachKhop, loc } = timDiaDanh(dv.thanhPho);
    if (!ketQua) {
      if (ungVien.length === 0) throw new LoiLich('dia_danh_khong_tim_thay', `Không tìm thấy địa danh "${dv.thanhPho}". Dùng --lon kèm --vung hoặc --tz.`);
      throw new LoiLich('dia_danh_mo_ho', `Địa danh "${dv.thanhPho}" khớp nhiều mục; chọn lại bằng id hoặc thêm "(cũ)"/"(mới)".`, ungVien.map(moTaNgan));
    }
    if (cachKhop === 'gan_dung') {
      canhBao.push({ ma: 'dia_danh_khop_gan_dung', noi_dung: `"${dv.thanhPho}" được hiểu là ${ketQua.ten} (${moTaNgan(ketQua).nhan}); kiểm tra lại nếu không đúng.` });
    }
    if (ketQua.ghi_chu && (ketQua.id === 'quang-tri-moi' || ketQua.id === 'quang-tri-cu')) {
      canhBao.push({ ma: 'dia_danh_vung_hon_hop', noi_dung: ketQua.ghi_chu });
    }
    // Tỉnh, thành mới (từ 07/2025) gộp từ nhiều tỉnh cũ: tọa độ lấy theo trung tâm mới, có thể lệch nơi sinh thật.
    // Người dùng đã ghi rõ "(cũ)" thì không cảnh báo.
    const tinhCu = tinhCuGopThanh(ketQua);
    if (tinhCu.length && loc !== 'cu') {
      canhBao.push({
        ma: 'dia_danh_tinh_moi_gop',
        noi_dung: `${ketQua.ten} (đơn vị mới từ 07/2025) gộp từ ${tinhCu.length} tỉnh, thành cũ: ${tinhCu.join(', ')}. Đang dùng tọa độ trung tâm ${ketQua.trung_tam}. Hỏi lại nơi sinh thuộc tỉnh cũ nào rồi chạy lại với --city "<tên tỉnh cũ> (cũ)".`,
        tinh_cu: tinhCu,
      });
    }
    return {
      dia_diem: { ...moTaNgan(ketQua), ...(ketQua.ghi_chu ? { ghi_chu: ketQua.ghi_chu } : {}) },
      kinhDo: ketQua.kinh_do,
      muiGio: ketQua.vung,
      vung: ketQua.vung,
    };
  }
  if (dv.kinhDo == null) throw new LoiLich('thieu_dia_diem', 'Cần --city hoặc --lon.');
  if (dv.vung == null && dv.tz == null) throw new LoiLich('thieu_mui_gio', 'Dùng --lon thì phải kèm --tz hoặc --vung.');
  let muiGio;
  let vung = dv.vung ?? null;
  if (dv.tz != null) {
    try {
      phanGiaiMuiGio(dv.tz);
      muiGio = dv.tz;
    } catch {
      throw new LoiLich('mui_gio_khong_hop_le', `Múi giờ không hợp lệ: ${dv.tz}`);
    }
    if (vung == null) vung = dv.tz === 'Asia/Ho_Chi_Minh' || dv.tz === 'Asia/Saigon' ? 'nam' : 'bac';
  } else {
    muiGio = dv.vung;
  }
  return {
    dia_diem: { id: null, ten: null, kinh_do: dv.kinhDo, vi_do: dv.viDo ?? null, vung },
    kinhDo: dv.kinhDo,
    muiGio,
    vung,
  };
}

// Trụ ngày và trụ giờ trên một thang giờ (coSo: {jdn, phutTrongNgay}) theo khẩu kính đổi ngày.
// Khoảng 23:00 đến 23:59 là dạ Tý: can giờ khởi theo ngày hôm sau ở cả hai khẩu kính.
function truNgayGio(coSo, doiNgay) {
  const laDaTy = coSo.phutTrongNgay >= 23 * 60;
  const jdnTruNgay = coSo.jdn + (doiNgay === '23' && laDaTy ? 1 : 0);
  const truNgay = canChiNgay(jdnTruNgay);
  const canNgayKhoiGio = laDaTy ? canChiNgay(coSo.jdn + 1).chiSoCan : truNgay.chiSoCan;
  const truGio = canChiGio(coSo.phutTrongNgay, canNgayKhoiGio);
  return { jdnTruNgay, truNgay, truGio };
}

const goiTru = (tru) => ({ can: tru.can, chi: tru.chi, ten: tru.ten });

/**
 * Lập kết quả lịch cho một thời điểm sinh.
 * dv: {
 *   nam, thang, ngay, gio, phut,
 *   amLich?: boolean, nhuan?: boolean,      // ngày nhập là âm lịch (Việt Nam)
 *   thanhPho?: string | kinhDo?: number, viDo?: number, tz?: string|number, vung?: 'bac'|'nam',
 *   doiNgay?: '00' | '23',                   // khẩu kính đổi ngày
 *   thangGio?: 'mat-troi' | 'dong-ho',      // giờ dùng tính trụ ngày và trụ giờ
 * }
 */
export function lapLich(dv) {
  const canhBao = [];
  const doiNgay = dv.doiNgay ?? '00';
  const thangGio = dv.thangGio ?? 'mat-troi';
  if (!['00', '23'].includes(doiNgay)) throw new LoiLich('doi_ngay_khong_hop_le', 'doiNgay phải là 00 hoặc 23');
  if (!['mat-troi', 'dong-ho'].includes(thangGio)) throw new LoiLich('gio_khong_hop_le', 'thangGio phải là mat-troi hoặc dong-ho');
  const { gio = 0, phut = 0 } = dv;
  if (!Number.isInteger(gio) || gio < 0 || gio > 23 || !Number.isInteger(phut) || phut < 0 || phut > 59) {
    throw new LoiLich('gio_khong_hop_le', `Giờ không hợp lệ: ${gio}:${phut}`);
  }

  const dd = xacDinhDiaDiem(dv, canhBao);

  // 1. Ngày dương lịch
  let duong;
  let amNhap = null;
  if (dv.amLich) {
    const { tz, canhBao: cb } = tzLichAm(dv.nam, dd.vung);
    let kq = amSangDuong(dv.nam, dv.thang, dv.ngay, !!dv.nhuan, tz);
    // Tháng 11, 12 âm có thể rơi sang năm dương sau: chọn tz theo năm dương thực tế
    if (kq) {
      const tz2 = tzLichAm(kq.nam, dd.vung);
      if (tz2.tz !== tz) kq = amSangDuong(dv.nam, dv.thang, dv.ngay, !!dv.nhuan, tz2.tz);
    }
    if (!kq) throw new LoiLich('ngay_am_khong_ton_tai', `Ngày âm lịch không tồn tại: ${dv.ngay}/${dv.thang}${dv.nhuan ? ' nhuận' : ''}/${dv.nam} (tz ${tz}).`);
    canhBao.push(...cb.filter((c) => !canhBao.some((x) => x.ma === c.ma)));
    duong = kq;
    amNhap = { nam: dv.nam, thang: dv.thang, ngay: dv.ngay, nhuan: !!dv.nhuan };
  } else {
    duong = { nam: dv.nam, thang: dv.thang, ngay: dv.ngay };
    const g = ngayTuJdn(jdnTuNgay(duong.nam, duong.thang, duong.ngay));
    if (g.nam !== duong.nam || g.thang !== duong.thang || g.ngay !== duong.ngay) {
      throw new LoiLich('ngay_khong_hop_le', `Ngày dương lịch không tồn tại: ${dv.nam}-${dv.thang}-${dv.ngay}`);
    }
  }
  if (duong.nam < 1900 || duong.nam > 2100) {
    canhBao.push({ ma: 'ngoai_pham_vi_kiem_chung', noi_dung: 'Năm nằm ngoài khoảng 1900 đến 2100 đã kiểm chứng; độ chính xác tiết khí và âm lịch chưa được bảo đảm.' });
  }

  // 2. Giờ đồng hồ sang UT
  const mg = offsetLichSu({ ...duong, gio, phut }, dd.muiGio);
  if (mg.chua_chac) {
    canhBao.push({ ma: 'mui_gio_chua_chac', noi_dung: `Offset ${mg.offset} (${mg.iana ?? 'cố định'}) chưa chắc: ${mg.ghi_chu.join(' ')}` });
  }
  const jdUT = jdTuMs(mg.msUTC);

  // 3. Âm lịch của ngày dân dụng (theo giờ đồng hồ)
  const tzAm = tzLichAm(duong.nam, dd.vung);
  for (const c of tzAm.canhBao) if (!canhBao.some((x) => x.ma === c.ma)) canhBao.push(c);
  const am = duongSangAm(duong.nam, duong.thang, duong.ngay, tzAm.tz);

  // 4. Giờ mặt trời thực
  const mt = gioMatTroiThuc(jdUT, dd.kinhDo);
  const dongHo = gioDongHo(jdUT, mg.offsetGiay);

  // 5. Thang giờ tính trụ ngày, trụ giờ
  const coSo = thangGio === 'mat-troi' ? mt.gioMatTroiThuc : dongHo;
  const phutCoSo = coSo.phutTrongNgay;
  const { jdnTruNgay, truNgay, truGio } = truNgayGio(coSo, doiNgay);
  const truNam = canChiNam(jdUT);
  const truThang = canChiThang(jdUT);

  // 6. Tiết khí quanh thời điểm sinh
  const tk = tietKhiQuanh(jdUT);
  const tl = tietLenhQuanh(jdUT);

  // 7. Khoảng cách và cảnh báo
  const ranhCanhGio = phutToiRanhCanhGio(phutCoSo);
  // Khoảng cách tới mốc đổi ngày của khẩu kính đang dùng (00:00 hoặc 23:00), đo vòng qua nửa đêm.
  const mocDoiNgay = doiNgay === '00' ? 0 : 23 * 60;
  const quaMoc = ((phutCoSo - mocDoiNgay) % 1440 + 1440) % 1440; // số phút đã trôi qua kể từ mốc
  const sauMoc = quaMoc < 720;
  const ranhDoiNgay = sauMoc ? quaMoc : 1440 - quaMoc;
  const tenMoc = doiNgay === '00' ? '00:00' : '23:00';
  const tenThangGio = thangGio === 'mat-troi' ? 'giờ mặt trời thực' : 'giờ đồng hồ';
  const phutTietLenh = Math.min(Math.abs(tl.truoc.jdUT - jdUT), Math.abs(tl.sau.jdUT - jdUT)) * 1440;
  const phutTietKhi = Math.min(Math.abs(tk.truoc.jdUT - jdUT), Math.abs(tk.sau.jdUT - jdUT)) * 1440;
  if (ranhCanhGio < NGUONG_CANH_BAO_PHUT) {
    canhBao.push({ ma: 'gan_ranh_canh_gio', noi_dung: `Giờ sinh (${thangGio === 'mat-troi' ? 'giờ mặt trời thực' : 'giờ đồng hồ'}) cách ranh canh giờ ${lam1(ranhCanhGio)} phút; trụ giờ có thể đổi nếu giờ sinh lệch vài phút.` });
  }
  if (ranhDoiNgay < NGUONG_CANH_BAO_PHUT) {
    canhBao.push({ ma: 'gan_ranh_doi_ngay', noi_dung: `Giờ dùng tính trụ (${tenThangGio} ${p2(coSo.gio)}:${p2(coSo.phut)}) ${sauMoc ? 'vừa qua' : 'còn cách'} mốc đổi ngày ${tenMoc} ${lam1(ranhDoiNgay)} phút; trụ ngày có thể đổi nếu giờ sinh lệch vài phút. Lá số nếu rơi sang ngày kề: phuong_an_phu.ngay_ke.` });
  }
  const chiDongHo = chiGio(dongHo.phutTrongNgay);
  const chiMatTroi = chiGio(mt.gioMatTroiThuc.phutTrongNgay);
  if (chiDongHo !== chiMatTroi) {
    canhBao.push({ ma: 'canh_gio_dong_ho_khac_mat_troi', noi_dung: `Theo giờ đồng hồ là giờ ${CHI[chiDongHo]}, theo giờ mặt trời thực là giờ ${CHI[chiMatTroi]}; đang dùng ${thangGio === 'mat-troi' ? 'giờ mặt trời thực' : 'giờ đồng hồ'}.` });
  }
  if (thangGio === 'mat-troi' && mt.gioMatTroiThuc.jdn !== dongHo.jdn) {
    canhBao.push({ ma: 'ngay_mat_troi_khac_ngay_dong_ho', noi_dung: `Ngày theo giờ mặt trời thực (${chuoiNgay(mt.gioMatTroiThuc)}) khác ngày theo đồng hồ (${chuoiNgay(dongHo)}); trụ ngày tính theo giờ mặt trời thực.` });
  }
  if (phutTietLenh < NGUONG_CANH_BAO_PHUT) {
    canhBao.push({ ma: 'gan_tiet_lenh', noi_dung: `Thời điểm sinh cách tiết lệnh gần nhất ${lam1(phutTietLenh)} phút; trụ tháng (và trụ năm nếu là Lập Xuân) có thể đổi.` });
  } else if (phutTietKhi < NGUONG_CANH_BAO_PHUT) {
    canhBao.push({ ma: 'gan_trung_khi', noi_dung: `Thời điểm sinh cách trung khí gần nhất ${lam1(phutTietKhi)} phút (không đổi trụ tháng, có thể ảnh hưởng các phép tính dùng trung khí).` });
  }
  if (phutCoSo >= 23 * 60 || phutCoSo < 60) {
    canhBao.push({
      ma: 'khau_kinh_gio_ty',
      noi_dung: doiNgay === '00'
        ? 'Sinh trong giờ Tý (23:00 đến 00:59). Khẩu kính đổi ngày 00:00: từ 23:00 đến 23:59 giữ trụ ngày hôm đó, can giờ khởi theo ngày hôm sau (dạ Tý). Khẩu kính 23:00 sẽ cho trụ ngày khác.'
        : 'Sinh trong giờ Tý (23:00 đến 00:59). Khẩu kính đổi ngày 23:00: từ 23:00 đã tính sang ngày hôm sau. Khẩu kính 00:00 sẽ cho trụ ngày khác.',
    });
  }

  // 8. Phương án phụ theo quyết định đã chốt (docs/01_thiet-ke-he-thong.md, mục "Quyết định đã chốt")
  const phuongAnPhu = {};
  const truThangTen = { can: truThang.can, chi: truThang.chi, ten: truThang.ten };
  if (phutCoSo >= 23 * 60 || phutCoSo < 60) {
    const khac = doiNgay === '00' ? '23' : '00';
    const pa = truNgayGio(coSo, khac);
    phuongAnPhu[khac === '23' ? 'doi_ngay_23' : 'doi_ngay_00'] = {
      khau_kinh: { doi_ngay: khac === '23' ? '23:00' : '00:00', gio_tinh_tru: thangGio },
      ngay_tinh_tru_ngay: chuoiNgay(ngayTuJdn(pa.jdnTruNgay)),
      tu_tru: { nam: goiTru(truNam), thang: truThangTen, ngay: goiTru(pa.truNgay), gio: goiTru(pa.truGio) },
      khac_mac_dinh: pa.truNgay.ten !== truNgay.ten || pa.truGio.ten !== truGio.ten,
      ghi_chu: 'Sinh trong giờ Tý: in thêm khẩu kính đổi ngày còn lại để đối chiếu sự kiện quá khứ rồi chốt. Từ 00:00 đến 00:59 hai khẩu kính cho cùng trụ ngày.',
    };
  }
  {
    const thangKhac = thangGio === 'mat-troi' ? 'dong-ho' : 'mat-troi';
    const coSoKhac = thangKhac === 'mat-troi' ? mt.gioMatTroiThuc : dongHo;
    const pa = truNgayGio(coSoKhac, doiNgay);
    const khacCanhGio = chiDongHo !== chiMatTroi;
    if (khacCanhGio || pa.truNgay.ten !== truNgay.ten || pa.truGio.ten !== truGio.ten) {
      phuongAnPhu[thangKhac === 'dong-ho' ? 'gio_dong_ho' : 'gio_mat_troi'] = {
        khau_kinh: { doi_ngay: doiNgay === '00' ? '00:00' : '23:00', gio_tinh_tru: thangKhac },
        gio_dung_tinh: `${chuoiNgay(coSoKhac)} ${chuoiGio(coSoKhac)}`,
        ngay_tinh_tru_ngay: chuoiNgay(ngayTuJdn(pa.jdnTruNgay)),
        tu_tru: { nam: goiTru(truNam), thang: truThangTen, ngay: goiTru(pa.truNgay), gio: goiTru(pa.truGio) },
        khac_mac_dinh: pa.truNgay.ten !== truNgay.ten || pa.truGio.ten !== truGio.ten,
        ghi_chu: 'Giờ đồng hồ và giờ mặt trời thực rơi vào hai canh giờ (hoặc hai ngày) khác nhau: in cả hai phương án để đối chiếu rồi chốt.',
      };
    }
  }

  if (ranhDoiNgay < NGUONG_CANH_BAO_PHUT) {
    // Giờ giả định ở bên kia mốc đổi ngày: đúng mốc (khi đang ở trước mốc) hoặc 1 phút trước mốc (khi đang ở sau mốc).
    const coSoKe = sauMoc
      ? (mocDoiNgay === 0 ? { jdn: coSo.jdn - 1, phutTrongNgay: 1439 } : { jdn: coSo.jdn, phutTrongNgay: mocDoiNgay - 1 })
      : (mocDoiNgay === 0 ? { jdn: coSo.jdn + 1, phutTrongNgay: 0 } : { jdn: coSo.jdn, phutTrongNgay: mocDoiNgay });
    const pa = truNgayGio(coSoKe, doiNgay);
    // Số phút lệch tối thiểu để sang bên kia mốc: đang sau mốc thì phải lùi quá khoảng cách, đang trước mốc thì tới đúng mốc là đủ.
    const lechToiThieu = sauMoc ? Math.floor(ranhDoiNgay) + 1 : Math.ceil(ranhDoiNgay);
    // Giờ đồng hồ gợi ý để lập lá số ngày kề: lệch tối thiểu cộng dư 1 phút.
    const lechPhut = (sauMoc ? -1 : 1) * (lechToiThieu + 1);
    const goiY = isoDiaPhuong(mg.msUTC + lechPhut * 60000, dd.muiGio);
    phuongAnPhu.ngay_ke = {
      khau_kinh: { doi_ngay: tenMoc, gio_tinh_tru: thangGio },
      gia_dinh: `Giờ sinh thật ${sauMoc ? 'sớm' : 'muộn'} hơn giờ đã nhập từ ${lechToiThieu} phút trở lên, nên rơi sang ${sauMoc ? 'trước' : 'sau'} mốc đổi ngày ${tenMoc} (${tenThangGio}).`,
      gio_dong_ho_goi_y: `${goiY.slice(0, 10)} ${goiY.slice(11, 16)}`,
      ngay_tinh_tru_ngay: chuoiNgay(ngayTuJdn(pa.jdnTruNgay)),
      tu_tru: { nam: goiTru(truNam), thang: truThangTen, ngay: goiTru(pa.truNgay), gio: goiTru(pa.truGio) },
      khac_mac_dinh: pa.truNgay.ten !== truNgay.ten || pa.truGio.ten !== truGio.ten,
      ghi_chu: 'Giờ dùng tính trụ cách mốc đổi ngày dưới 15 phút: in thêm lá số của ngày kề để đối chiếu sự kiện quá khứ rồi chốt. Trụ năm, trụ tháng giữ theo thời điểm đã nhập. Lập đầy đủ: chạy lại với ngày giờ ở gio_dong_ho_goi_y (dương lịch).',
    };
  }

  return {
    schema_version: SCHEMA_VERSION,
    dau_vao: {
      ngay: `${dv.nam}-${p2(dv.thang)}-${p2(dv.ngay)}`,
      gio: `${p2(gio)}:${p2(phut)}`,
      loai_ngay: dv.amLich ? 'am_lich' : 'duong_lich',
      ...(dv.amLich ? { nhuan: !!dv.nhuan } : {}),
      ...(dv.thanhPho != null ? { thanh_pho: dv.thanhPho } : { kinh_do: dv.kinhDo, ...(dv.tz != null ? { tz: dv.tz } : {}), ...(dv.vung != null ? { vung: dv.vung } : {}) }),
    },
    khau_kinh: {
      doi_ngay: doiNgay === '00' ? '00:00' : '23:00',
      gio_tinh_tru: thangGio,
      ngay_tinh_tru_ngay: chuoiNgay(ngayTuJdn(jdnTruNgay)),
      tz_lich_am: tzAm.tz,
      nam_thang_theo: 'tiet_khi_so_tren_UT',
    },
    dia_diem: dd.dia_diem,
    duong_lich: {
      ngay: chuoiNgay(duong),
      gio: `${p2(gio)}:${p2(phut)}`,
      thu: THU[(jdnTuNgay(duong.nam, duong.thang, duong.ngay) + 1) % 7],
    },
    am_lich: {
      ngay: am.ngay,
      thang: am.thang,
      nam: am.nam,
      nhuan: am.nhuan,
      tz: am.tz,
      can_chi_nam_am: canChiCuaNam(am.nam).ten,
      chuoi: `${am.ngay}/${am.thang}${am.nhuan ? ' nhuận' : ''}/${am.nam} (${canChiCuaNam(am.nam).ten})`,
      ...(amNhap ? { ngay_am_da_nhap: amNhap } : {}),
    },
    mui_gio: {
      iana: mg.iana,
      offset: mg.offset,
      offset_phut: mg.offsetGiay / 60,
      chua_chac: mg.chua_chac,
      ghi_chu: mg.ghi_chu,
    },
    thoi_diem_ut: { iso: isoUT(jdUT), jd: Math.round(jdUT * 1e6) / 1e6 },
    gio_mat_troi_thuc: {
      kinh_do: dd.kinhDo,
      gio_trung_binh_dia_phuong: `${chuoiNgay(mt.gioTrungBinhDiaPhuong)} ${chuoiGio(mt.gioTrungBinhDiaPhuong)}`,
      phuong_trinh_thoi_gian_phut: lam1(mt.phuongTrinhThoiGianPhut),
      gio_mat_troi_thuc: `${chuoiNgay(mt.gioMatTroiThuc)} ${chuoiGio(mt.gioMatTroiThuc)}`,
      lech_so_voi_dong_ho_phut: lam1((mt.gioMatTroiThuc.jdn - dongHo.jdn) * 1440 + mt.gioMatTroiThuc.phutTrongNgay - dongHo.phutTrongNgay),
    },
    tu_tru: {
      nam: { can: truNam.can, chi: truNam.chi, ten: truNam.ten },
      thang: { can: truThang.can, chi: truThang.chi, ten: truThang.ten, thu_tu_thang_tiet_khi: truThang.thuTuThang },
      ngay: { can: truNgay.can, chi: truNgay.chi, ten: truNgay.ten },
      gio: { can: truGio.can, chi: truGio.chi, ten: truGio.ten },
    },
    tiet_khi: {
      kinh_do_mat_troi_luc_sinh: Math.round(tk.kinhDoMatTroi * 1e4) / 1e4,
      truoc: moTaTietKhi(tk.truoc, jdUT, dd.muiGio),
      sau: moTaTietKhi(tk.sau, jdUT, dd.muiGio),
      tiet_lenh_truoc: moTaTietKhi(tl.truoc, jdUT, dd.muiGio),
      tiet_lenh_sau: moTaTietKhi(tl.sau, jdUT, dd.muiGio),
    },
    khoang_cach: {
      ranh_canh_gio_phut: lam1(ranhCanhGio),
      ranh_doi_ngay_phut: lam1(ranhDoiNgay),
      tiet_khi_gan_nhat_phut: lam1(phutTietKhi),
      tiet_lenh_gan_nhat_phut: lam1(phutTietLenh),
    },
    canh_bao: canhBao,
    phuong_an_phu: phuongAnPhu,
  };
}
