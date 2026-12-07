// Lá số Tử Vi trường phái Việt Nam: ghép lớp lịch (lib/lich) với lõi an sao (an-sao.js),
// trả JSON "tu-vi/1". Hàm thuần: không đọc đồng hồ máy, không gọi mạng.

import { lapLich, LoiLich, duongSangAm, tzLichAm, CHI } from '../lich/index.js';
import { anSao, anSaoLuuNien, canCuaNamAm, chiCuaNamAm, canCung, napAm, dichCung } from './an-sao.js';
import {
  SAO, SAO_THEO_MA, TEN_CHI, TEN_CAN, HANH, HANH_CUNG, TEN_CUNG_CHUC, TEN_NAP_AM, DO_SANG, TEN_DO_SANG,
  TEN_HOA, GHI_CHU_TIN_CAY,
} from './du-lieu.js';

export const SCHEMA_VERSION = 'tu-vi/1';
export { LoiLich };
export { anSao, anSaoLuuNien } from './an-sao.js';

export const CACH_TINH_THANG_NHUAN = {
  'chia-doi': 'Ngày 1 đến 15 của tháng nhuận tính như tháng trước (cùng số tháng), từ ngày 16 tính như tháng sau.',
  'thang-thuong': 'Tháng nhuận tính như tháng thường cùng số (cách lasotuvi làm).',
  'thang-sau': 'Cả tháng nhuận tính như tháng sau.',
};

const p2 = (n) => String(n).padStart(2, '0');

function thangTinhAnSao(am, cach) {
  if (!am.nhuan) return am.thang;
  const sau = am.thang === 12 ? 1 : am.thang + 1;
  if (cach === 'thang-thuong') return am.thang;
  if (cach === 'thang-sau') return sau;
  return am.ngay <= 15 ? am.thang : sau;
}

const doSangCua = (id, cung) => {
  const bang = DO_SANG[id];
  const k = bang ? bang[cung - 1] : null;
  return k ? TEN_DO_SANG[k] : null;
};

function moTaSao(sao, cung) {
  const o = { ten: sao.ten, ngu_hanh: HANH[sao.hanh] };
  const ds = doSangCua(sao.id, cung);
  if (ds) o.do_sang = ds;
  if (sao.do_tin_cay) {
    o.do_tin_cay = sao.do_tin_cay;
    o.ghi_chu = GHI_CHU_TIN_CAY[sao.ma];
  }
  return o;
}

function quanHeSinhKhac(hanhMenh, hanhCuc) {
  const sinh = { Kim: 'Thủy', Thủy: 'Mộc', Mộc: 'Hỏa', Hỏa: 'Thổ', Thổ: 'Kim' };
  const khac = { Kim: 'Mộc', Mộc: 'Thổ', Thổ: 'Thủy', Thủy: 'Hỏa', Hỏa: 'Kim' };
  if (hanhMenh === hanhCuc) return 'Cục hòa Bản Mệnh';
  if (sinh[hanhMenh] === hanhCuc) return 'Bản Mệnh sinh Cục';
  if (sinh[hanhCuc] === hanhMenh) return 'Cục sinh Bản Mệnh';
  if (khac[hanhMenh] === hanhCuc) return 'Bản Mệnh khắc Cục';
  return 'Cục khắc Bản Mệnh';
}

/**
 * Lá số từ các số đã chuẩn hóa (không qua lớp lịch). Dùng cho test và cho lapLaSoTuVi.
 * dv: { namAm, thangAm, ngayAm, nhuan?, gio (1..12, 1 = Tý), gioiTinh 'nam'|'nu', truongPhai?, thangNhuan?, namXem? }
 */
export function lapLaSoTuSo(dv) {
  const canhBao = [];
  const truongPhai = dv.truongPhai ?? 'viet';
  const cachNhuan = dv.thangNhuan ?? 'chia-doi';
  if (!['viet', 'trung-chau'].includes(truongPhai)) throw new LoiLich('truong_phai_khong_hop_le', 'truongPhai phải là viet hoặc trung-chau.');
  if (!(cachNhuan in CACH_TINH_THANG_NHUAN)) throw new LoiLich('thang_nhuan_khong_hop_le', 'thangNhuan phải là chia-doi, thang-thuong hoặc thang-sau.');
  if (!['nam', 'nu'].includes(dv.gioiTinh)) throw new LoiLich('thieu_gioi_tinh', 'Giới tính phải là nam hoặc nu.');
  const { namAm, thangAm, ngayAm, gio } = dv;
  if (![namAm, thangAm, ngayAm, gio].every(Number.isInteger) || thangAm < 1 || thangAm > 12 || ngayAm < 1 || ngayAm > 30 || gio < 1 || gio > 12) {
    throw new LoiLich('dau_vao_khong_hop_le', 'Năm, tháng, ngày âm và giờ (1..12) phải là số nguyên hợp lệ.');
  }
  const am = { nam: namAm, thang: thangAm, ngay: ngayAm, nhuan: !!dv.nhuan };
  const thang = thangTinhAnSao(am, cachNhuan);
  if (am.nhuan) {
    canhBao.push({
      ma: 'thang_nhuan',
      noi_dung: `Sinh tháng ${am.thang} nhuận. Đang dùng cách "${cachNhuan}": ${CACH_TINH_THANG_NHUAN[cachNhuan]} Tháng dùng an sao là tháng ${thang}. Các sách và phần mềm không thống nhất; xem phương án phụ.`,
    });
    if (am.thang === 12 && thang === 1) {
      canhBao.push({ ma: 'thang_nhuan_12', noi_dung: 'Tháng 12 nhuận tính sang tháng Giêng: năm sinh (can chi) vẫn giữ năm âm cũ; cần chuyên gia xác nhận.' });
    }
  }

  const canNam = canCuaNamAm(namAm);
  const chiNam = chiCuaNamAm(namAm);
  const gioiTinhSo = dv.gioiTinh === 'nam' ? 1 : -1;
  const r = anSao({ canNam, chiNam, thang, ngay: ngayAm, gio, gioiTinh: gioiTinhSo, truongPhai });

  // Gom sao theo cung
  const cungChuc = {};
  for (let i = 0; i < 12; i++) cungChuc[dichCung(r.cungMenh, i)] = TEN_CUNG_CHUC[i];
  const cung = [];
  for (let c = 1; c <= 12; c++) {
    const canC = canCung(c, canNam);
    cung.push({
      dia_chi: TEN_CHI[c],
      can: TEN_CAN[canC],
      can_chi: `${TEN_CAN[canC]} ${TEN_CHI[c]}`,
      hanh_cung: HANH_CUNG[c],
      ten_cung: cungChuc[c],
      la_cung_than: c === r.cungThan,
      chinh_tinh: [],
      phu_tinh: [],
      tu_hoa: [],
      trang_sinh: null,
      bac_si: null,
      thai_tue: null,
      tuan: r.tuan.includes(c),
      triet: r.triet.includes(c),
      dai_han: { tu: r.daiHan[c], den: r.daiHan[c] + 9 },
      tieu_han_nam: TEN_CHI[r.tieuHan[c]],
    });
  }
  for (const sao of SAO) {
    const c = r.viTri[sao.ma];
    if (c == null || sao.nhom === 'tu_hoa') continue;
    const o = cung[c - 1];
    const mt = moTaSao(sao, c);
    if (sao.nhom === 'chinh_tinh') o.chinh_tinh.push(mt);
    else if (sao.nhom === 'phu_tinh') o.phu_tinh.push(mt);
    else if (sao.nhom === 'trang_sinh') o.trang_sinh = sao.ten;
    else if (sao.nhom === 'bac_si') o.bac_si = mt.do_sang ? { ten: sao.ten, do_sang: mt.do_sang } : { ten: sao.ten };
    else if (sao.nhom === 'thai_tue') o.thai_tue = sao.ten;
  }
  const tuHoa = r.tuHoa.map((h, i) => {
    const o = { ten: TEN_HOA[i], sao: SAO_THEO_MA[h.maSao].ten, dia_chi: TEN_CHI[h.cung], ten_cung: cungChuc[h.cung] };
    const ds = doSangCua(SAO_THEO_MA[h.maHoa].id, h.cung);
    if (ds) o.do_sang = ds;
    const trongCung = { ten: o.ten, sao: o.sao, ...(ds ? { do_sang: ds } : {}) };
    cung[h.cung - 1].tu_hoa.push(trongCung);
    return o;
  });

  const hanhNapAm = napAm(chiNam, canNam);
  const hanhMenh = HANH[hanhNapAm[0]];
  const amDuong = r.amDuongNamSinh === 1 ? 'Dương' : 'Âm';

  const kq = {
    nam_am: { nam: namAm, can_chi: `${TEN_CAN[canNam]} ${TEN_CHI[chiNam]}`, am_duong: amDuong },
    thang_am: am.thang,
    thang_nhuan: am.nhuan,
    thang_tinh_an_sao: thang,
    cach_tinh_thang_nhuan: am.nhuan ? cachNhuan : null,
    ngay_am: ngayAm,
    gio_sinh: { chi: TEN_CHI[gio], thu_tu: gio },
    gioi_tinh: dv.gioiTinh === 'nam' ? 'Nam' : 'Nữ',
    am_duong_nam_nu: `${amDuong} ${dv.gioiTinh === 'nam' ? 'Nam' : 'Nữ'}`,
    truong_phai: truongPhai,
    ban_menh: { nap_am: TEN_NAP_AM[hanhNapAm], hanh: hanhMenh },
    cuc: { ten: r.cuc.ten, so: r.cuc.so, hanh: r.cuc.hanh, quan_he_voi_ban_menh: quanHeSinhKhac(hanhMenh, r.cuc.hanh) },
    cung_menh: { dia_chi: TEN_CHI[r.cungMenh], can_chi: cung[r.cungMenh - 1].can_chi },
    cung_than: { dia_chi: TEN_CHI[r.cungThan], cu_tai: cungChuc[r.cungThan] },
    chieu_dai_han: r.chieuDaiHan === 1 ? 'thuận' : 'nghịch',
    chieu_tieu_han: gioiTinhSo === 1 ? 'thuận' : 'nghịch',
    tu_hoa: tuHoa,
    tuan: r.tuan.map((c) => TEN_CHI[c]),
    triet: r.triet.map((c) => TEN_CHI[c]),
    cung,
    luu_nien: null,
  };

  if (dv.namXem != null) {
    kq.luu_nien = lapLuuNien(dv.namXem, namAm, r, cungChuc, truongPhai, canhBao);
  }
  return { laSo: kq, raw: r, canhBao };
}

function lapLuuNien(namXem, namAm, r, cungChuc, truongPhai, canhBao) {
  if (!Number.isInteger(namXem)) throw new LoiLich('nam_xem_khong_hop_le', 'Năm xem phải là số nguyên.');
  if (namXem < namAm) throw new LoiLich('nam_xem_khong_hop_le', `Năm xem ${namXem} trước năm sinh âm lịch ${namAm}.`);
  const canX = canCuaNamAm(namXem);
  const chiX = chiCuaNamAm(namXem);
  const tuoi = namXem - namAm + 1;
  let daiHan = null;
  for (let c = 1; c <= 12; c++) {
    if (tuoi >= r.daiHan[c] && tuoi <= r.daiHan[c] + 9) daiHan = { dia_chi: TEN_CHI[c], ten_cung: cungChuc[c], tu: r.daiHan[c], den: r.daiHan[c] + 9 };
  }
  if (!daiHan) {
    const dau = Math.min(...Object.values(r.daiHan));
    canhBao.push({ ma: 'chua_vao_dai_han', noi_dung: `Tuổi âm ${tuoi} ${tuoi < dau ? `chưa tới đại hạn đầu (bắt đầu từ ${dau} tuổi)` : 'vượt quá 12 đại hạn'}.` });
  }
  let cungTieuHan = null;
  for (let c = 1; c <= 12; c++) if (r.tieuHan[c] === chiX) cungTieuHan = c;
  const luu = anSaoLuuNien(canX, chiX, truongPhai);
  const TEN_LUU = {
    'luu-thai-tue': 'Lưu Thái Tuế', 'luu-tang-mon': 'Lưu Tang Môn', 'luu-bach-ho': 'Lưu Bạch Hổ',
    'luu-thien-khoc': 'Lưu Thiên Khốc', 'luu-thien-hu': 'Lưu Thiên Hư', 'luu-loc-ton': 'Lưu Lộc Tồn',
    'luu-kinh-duong': 'Lưu Kình Dương', 'luu-da-la': 'Lưu Đà La', 'luu-thien-ma': 'Lưu Thiên Mã',
  };
  return {
    nam: namXem,
    can_chi: `${TEN_CAN[canX]} ${TEN_CHI[chiX]}`,
    tuoi_am: tuoi,
    dai_han: daiHan,
    tieu_han: { dia_chi: TEN_CHI[cungTieuHan], ten_cung: cungChuc[cungTieuHan] },
    sao_luu: Object.entries(luu.viTri).map(([ma, c]) => ({ ten: TEN_LUU[ma], dia_chi: TEN_CHI[c], ten_cung: cungChuc[c] })),
    tu_hoa_luu: luu.tuHoa.map((h, i) => {
      const c = r.viTri[h.maSao];
      return { ten: `Lưu ${TEN_HOA[i]}`, sao: SAO_THEO_MA[h.maSao].ten, dia_chi: TEN_CHI[c], ten_cung: cungChuc[c] };
    }),
    do_tin_cay: 'trung_binh',
    ghi_chu: 'lasotuvi không an sao lưu. Sao lưu ở đây an theo cùng quy tắc với sao gốc, thay can chi năm sinh bằng can chi năm xem; cần chuyên gia xác nhận danh sách và cách an.',
  };
}

function tomLuoc(laSo) {
  const theoCung = {};
  for (const c of laSo.cung) theoCung[c.dia_chi] = c.chinh_tinh.map((s) => s.ten);
  const menh = laSo.cung.find((c) => c.ten_cung === 'Mệnh');
  return {
    am_lich_dung: `${laSo.ngay_am}/${laSo.thang_am}${laSo.thang_nhuan ? ' nhuận' : ''}/${laSo.nam_am.nam} (${laSo.nam_am.can_chi})`,
    thang_tinh_an_sao: laSo.thang_tinh_an_sao,
    gio_sinh: laSo.gio_sinh.chi,
    cuc: laSo.cuc.ten,
    cung_menh: { dia_chi: menh.dia_chi, chinh_tinh: menh.chinh_tinh.map((s) => s.ten) },
    cung_than: laSo.cung_than,
    tu_hoa: laSo.tu_hoa.map((h) => `${h.ten} ${h.sao} (${h.dia_chi})`),
    chinh_tinh_theo_cung: theoCung,
  };
}

// Đầu vào an sao (âm lịch, chi giờ) rút từ kết quả lớp lịch.
function dauVaoTuLich(lich) {
  const [y, m, d] = lich.khau_kinh.ngay_tinh_tru_ngay.split('-').map(Number);
  const vung = lich.dia_diem?.vung === 'nam' ? 'nam' : 'bac';
  const { tz } = tzLichAm(y, vung);
  const am = duongSangAm(y, m, d, tz);
  const gio = CHI.indexOf(lich.tu_tru.gio.chi) + 1;
  if (gio < 1) throw new LoiLich('loi_khong_mong_doi', 'Không đọc được chi giờ từ lớp lịch.');
  return { am, gio, ngayDuong: `${y}-${p2(m)}-${p2(d)}`, tz };
}

/**
 * Lập lá số Tử Vi từ thời điểm sinh.
 * dv: các trường của lapLich (nam, thang, ngay, gio, phut, amLich, nhuan, thanhPho | kinhDo + tz/vung, doiNgay, thangGio)
 *     cộng { gioiTinh: 'nam'|'nu', namXem?: number, truongPhai?: 'viet'|'trung-chau', thangNhuan?: 'chia-doi'|'thang-thuong'|'thang-sau' }
 */
export function lapLaSoTuVi(dv) {
  if (!['nam', 'nu'].includes(dv.gioiTinh)) throw new LoiLich('thieu_gioi_tinh', 'Cần giới tính: nam hoặc nu.');
  const doiNgay = dv.doiNgay ?? '00';
  const thangGio = dv.thangGio ?? 'mat-troi';
  const truongPhai = dv.truongPhai ?? 'viet';
  const cachNhuan = dv.thangNhuan ?? 'chia-doi';
  const lich = lapLich({ ...dv, doiNgay, thangGio });
  const vao = dauVaoTuLich(lich);
  const chinh = lapLaSoTuSo({
    namAm: vao.am.nam, thangAm: vao.am.thang, ngayAm: vao.am.ngay, nhuan: vao.am.nhuan, gio: vao.gio,
    gioiTinh: dv.gioiTinh, truongPhai, thangNhuan: cachNhuan, namXem: dv.namXem,
  });

  const canhBao = [...lich.canh_bao];
  if (lich.am_lich && (lich.am_lich.ngay !== vao.am.ngay || lich.am_lich.thang !== vao.am.thang || lich.am_lich.nam !== vao.am.nam)) {
    canhBao.push({
      ma: 'ngay_am_an_sao_khac_ngay_dong_ho',
      noi_dung: `Ngày âm dùng an sao (${vao.am.ngay}/${vao.am.thang}${vao.am.nhuan ? ' nhuận' : ''}/${vao.am.nam}) lấy theo ngày tính trụ ngày ${vao.ngayDuong}, khác ngày âm của ngày trên đồng hồ (${lich.am_lich.chuoi}).`,
    });
  }
  canhBao.push(...chinh.canhBao);
  if (dv.namXem == null) {
    canhBao.push({ ma: 'thieu_nam_xem', noi_dung: 'Không truyền năm xem nên không có tiểu hạn năm và lưu niên. Truyền --nam-xem để tính.' });
  }
  if (truongPhai !== 'viet') {
    canhBao.push({ ma: 'truong_phai_khac', noi_dung: `Đang dùng bảng Tứ Hóa "${truongPhai}" (khác trường phái Việt ở can Canh và Nhâm).` });
  }

  // Phương án phụ: khẩu kính giờ Tý, giờ đồng hồ, cách tính tháng nhuận
  const phuongAnPhu = [];
  const khoaChinh = `${vao.am.nam}-${vao.am.thang}-${vao.am.nhuan}-${vao.am.ngay}-${vao.gio}-${chinh.laSo.thang_tinh_an_sao}`;
  const daCo = new Set([khoaChinh]);
  const themPhuongAn = (lyDo, khauKinh, dvLich, cachNhuanPA) => {
    let lichPA;
    try {
      lichPA = dvLich ? lapLich(dvLich) : lich;
    } catch {
      return;
    }
    const v = dauVaoTuLich(lichPA);
    const pa = lapLaSoTuSo({
      namAm: v.am.nam, thangAm: v.am.thang, ngayAm: v.am.ngay, nhuan: v.am.nhuan, gio: v.gio,
      gioiTinh: dv.gioiTinh, truongPhai, thangNhuan: cachNhuanPA,
    });
    const khoa = `${v.am.nam}-${v.am.thang}-${v.am.nhuan}-${v.am.ngay}-${v.gio}-${pa.laSo.thang_tinh_an_sao}`;
    if (khoa === khoaChinh) {
      phuongAnPhu.push({ ly_do: lyDo, khau_kinh: khauKinh, giong_la_so_chinh: true });
      return;
    }
    if (daCo.has(khoa)) return;
    daCo.add(khoa);
    phuongAnPhu.push({ ly_do: lyDo, khau_kinh: khauKinh, ...tomLuoc(pa.laSo) });
  };
  const coCB = (ma) => lich.canh_bao.some((c) => c.ma === ma);
  const doiNgayKhac = doiNgay === '00' ? '23' : '00';
  const gioKhac = thangGio === 'mat-troi' ? 'dong-ho' : 'mat-troi';
  const TEN_PA = { doi_ngay_23: 'Sinh giờ Tý: đổi ngày lúc 23:00', doi_ngay_00: 'Sinh giờ Tý: đổi ngày lúc 00:00', gio_dong_ho: 'Dùng giờ đồng hồ', gio_mat_troi: 'Dùng giờ mặt trời thực' };
  if (lich.phuong_an_phu && typeof lich.phuong_an_phu === 'object') {
    // Lớp lịch đã liệt kê phương án phụ: an thêm lá số theo đúng khẩu kính của từng phương án
    for (const [khoa, pa] of Object.entries(lich.phuong_an_phu)) {
      const dn = String(pa.khau_kinh?.doi_ngay ?? '').startsWith('23') ? '23' : '00';
      const tg = pa.khau_kinh?.gio_tinh_tru === 'dong-ho' ? 'dong-ho' : 'mat-troi';
      if (khoa === 'ngay_ke') {
        // Giờ sinh sát mốc đổi ngày: lớp lịch gợi ý một giờ đồng hồ (dương lịch) đã rơi sang ngày kề.
        // An lại lá số với đúng thời điểm đó, vì cùng khẩu kính với giờ đã nhập thì ra y lá số chính.
        const m = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2})$/.exec(pa.gio_dong_ho_goi_y ?? '');
        if (!m) continue;
        themPhuongAn(`Giờ sinh sát mốc đổi ngày: nếu sinh từ ${m[4]}:${m[5]} ngày ${m[3]}/${m[2]}/${m[1]} (giờ đồng hồ) trở đi`,
          { doi_ngay: `${dn}:00`, gio_tinh: tg, thang_nhuan: cachNhuan },
          { ...dv, amLich: false, nhuan: false, nam: +m[1], thang: +m[2], ngay: +m[3], gio: +m[4], phut: +m[5], doiNgay: dn, thangGio: tg }, cachNhuan);
        continue;
      }
      themPhuongAn(TEN_PA[khoa] ?? khoa, { doi_ngay: `${dn}:00`, gio_tinh: tg, thang_nhuan: cachNhuan },
        { ...dv, doiNgay: dn, thangGio: tg }, cachNhuan);
    }
    if (coCB('khau_kinh_gio_ty') && Object.keys(lich.phuong_an_phu).some((k) => k.startsWith('gio_'))) {
      themPhuongAn(`Dùng ${gioKhac === 'dong-ho' ? 'giờ đồng hồ' : 'giờ mặt trời thực'} và đổi ngày lúc ${doiNgayKhac}:00`,
        { doi_ngay: `${doiNgayKhac}:00`, gio_tinh: gioKhac, thang_nhuan: cachNhuan }, { ...dv, doiNgay: doiNgayKhac, thangGio: gioKhac }, cachNhuan);
    }
  } else {
    // Lớp lịch bản cũ không có phuong_an_phu: suy từ mã cảnh báo
    if (coCB('khau_kinh_gio_ty')) {
      themPhuongAn(`Sinh giờ Tý: đổi ngày lúc ${doiNgayKhac}:00`, { doi_ngay: `${doiNgayKhac}:00`, gio_tinh: thangGio, thang_nhuan: cachNhuan },
        { ...dv, doiNgay: doiNgayKhac, thangGio }, cachNhuan);
    }
    if (coCB('canh_gio_dong_ho_khac_mat_troi') || coCB('ngay_mat_troi_khac_ngay_dong_ho')) {
      themPhuongAn(`Dùng ${gioKhac === 'dong-ho' ? 'giờ đồng hồ' : 'giờ mặt trời thực'}`, { doi_ngay: `${doiNgay}:00`, gio_tinh: gioKhac, thang_nhuan: cachNhuan },
        { ...dv, doiNgay, thangGio: gioKhac }, cachNhuan);
      if (coCB('khau_kinh_gio_ty')) {
        themPhuongAn(`Dùng ${gioKhac === 'dong-ho' ? 'giờ đồng hồ' : 'giờ mặt trời thực'} và đổi ngày lúc ${doiNgayKhac}:00`,
          { doi_ngay: `${doiNgayKhac}:00`, gio_tinh: gioKhac, thang_nhuan: cachNhuan }, { ...dv, doiNgay: doiNgayKhac, thangGio: gioKhac }, cachNhuan);
      }
    }
  }
  if (vao.am.nhuan) {
    for (const cach of Object.keys(CACH_TINH_THANG_NHUAN)) {
      if (cach !== cachNhuan) {
        themPhuongAn(`Tháng nhuận tính theo cách "${cach}"`, { doi_ngay: `${doiNgay}:00`, gio_tinh: thangGio, thang_nhuan: cach }, null, cach);
      }
    }
  }

  const { canh_bao: _bo, ...lichGon } = lich;
  return {
    schema_version: SCHEMA_VERSION,
    dau_vao: {
      ...lich.dau_vao,
      gioi_tinh: dv.gioiTinh,
      nam_xem: dv.namXem ?? null,
      truong_phai: truongPhai,
      thang_nhuan: cachNhuan,
      doi_ngay: `${doiNgay}:00`,
      gio_tinh: thangGio,
    },
    lich: lichGon,
    dau_vao_an_sao: {
      ngay_duong_tinh: vao.ngayDuong,
      am_lich: `${vao.am.ngay}/${vao.am.thang}${vao.am.nhuan ? ' nhuận' : ''}/${vao.am.nam}`,
      tz_lich_am: vao.tz,
      gio_chi: TEN_CHI[vao.gio],
    },
    ...chinh.laSo,
    phuong_an_phu: phuongAnPhu,
    canh_bao: canhBao,
    nguon: {
      quy_tac_an_sao: 'lasotuvi (doanguyen, MIT), https://github.com/doanguyen/lasotuvi, commit ace8379; chuyển sang JavaScript',
      lich: 'lib/lich (âm lịch Việt Nam, thuật toán Hồ Ngọc Đức)',
    },
  };
}
