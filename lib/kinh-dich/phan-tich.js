// Các phép phân tích Lục Hào dựa trên nhật thần, nguyệt kiến, hào động, hào biến.

import {
  DIA_CHI, HANH_CUA_CHI, SINH, KHAC, TRUONG_SINH_12, TRUONG_SINH_KHOI, TAM_HOP, HOA_TIEN,
  THIEN_CAN, LUC_THAN,
} from './du-lieu.js';
import { chiXung, chiHop } from './bat-cung.js';

export const idx = (chi) => DIA_CHI.indexOf(chi);
export const hanhChi = (chi) => HANH_CUA_CHI[idx(chi)];
export const sinh = (a, b) => SINH[a] === b;
export const khac = (a, b) => KHAC[a] === b;

/** Hai chi tuần không theo can chi ngày. */
export function tuanKhong(canNgay, chiNgay) {
  const dau = (idx(chiNgay) - THIEN_CAN.indexOf(canNgay) + 12) % 12; // chi của ngày Giáp đầu tuần
  return [DIA_CHI[(dau + 10) % 12], DIA_CHI[(dau + 11) % 12]];
}

/** Cung Trường Sinh của một hành tại một chi (Thổ theo Thủy). */
export function truongSinh(hanh, chi) {
  return TRUONG_SINH_12[(idx(chi) - idx(TRUONG_SINH_KHOI[hanh]) + 12) % 12];
}
export const chiMo = (hanh) => DIA_CHI[(idx(TRUONG_SINH_KHOI[hanh]) + 8) % 12];
export const chiTuyet = (hanh) => DIA_CHI[(idx(TRUONG_SINH_KHOI[hanh]) + 9) % 12];

/** Quan hệ của chi hào biến với hào gốc (chỉ dùng cho hào động). */
export function quanHeBien(goc, bien, ctx) {
  const hGoc = hanhChi(goc);
  const hBien = hanhChi(bien);
  let hoi_dau = null;
  if (sinh(hBien, hGoc)) hoi_dau = 'Hồi đầu sinh';
  else if (khac(hBien, hGoc)) hoi_dau = 'Hồi đầu khắc';
  let hoa = null;
  if (HOA_TIEN[goc] === bien) hoa = 'Hóa tiến';
  else if (HOA_TIEN[bien] === goc) hoa = 'Hóa thoái';
  return {
    hoi_dau,
    hoa_tien_thoai: hoa,
    hoa_khong: ctx.tuanKhong.includes(bien),
    hoa_pha: chiXung(bien, ctx.chiThang),
    hoa_tuyet: chiTuyet(hGoc) === bien,
    hoa_mo: chiMo(hGoc) === bien,
    hoa_xung: chiXung(goc, bien),
    hoa_hop: chiHop(goc, bien),
  };
}

/**
 * Vượng suy của hào trong quẻ chủ theo nguyệt kiến, nhật thần, hào biến, hào động khác.
 * Điểm số là quy ước nội bộ kế thừa từ repo luan-que-kinh-dich (không có trong sách), chỉ để xếp mức.
 */
export function vuongSuyHao({ chi, dong, chiBien }, ctx, chiDongKhac) {
  const hanh = hanhChi(chi);
  const hThang = hanhChi(ctx.chiThang);
  const hNgay = hanhChi(ctx.chiNgay);
  let diem = 0;
  const trang_thai = [];
  const chi_tiet = [];
  const cong = (d, ghi) => { diem += d; chi_tiet.push(`${ghi} ${d > 0 ? '+' : ''}${d}`); };

  // Nguyệt kiến
  const nguyetPha = chiXung(chi, ctx.chiThang);
  if (chi === ctx.chiThang) cong(4, 'Lâm nguyệt');
  else if (hanh === hThang && !nguyetPha) cong(3, 'Đồng hành với nguyệt kiến');
  else if (sinh(hThang, hanh)) cong(3, 'Nguyệt sinh');
  else if (khac(hThang, hanh)) cong(-4, 'Nguyệt khắc');
  if (chiHop(chi, ctx.chiThang)) cong(2, 'Nguyệt hợp');
  if (nguyetPha) { trang_thai.push('Nguyệt phá'); cong(-5, 'Nguyệt phá'); }

  // Nhật thần
  const nhatXung = chiXung(chi, ctx.chiNgay);
  if (chi === ctx.chiNgay) cong(4, 'Lâm nhật');
  else if (hanh === hNgay && !nhatXung) cong(3, 'Đồng hành với nhật thần');
  else if (sinh(hNgay, hanh)) cong(3, 'Nhật sinh');
  else if (khac(hNgay, hanh)) cong(-4, 'Nhật khắc');
  if (chiHop(chi, ctx.chiNgay)) cong(2, 'Nhật hợp');

  // Nhật xung: ám động hoặc nhật phá chỉ xét cho hào tĩnh.
  if (nhatXung) {
    if (!dong) {
      if (diem >= 0) { trang_thai.push('Ám động'); cong(5, 'Ám động'); }
      else { trang_thai.push('Nhật phá'); cong(-10, 'Nhật phá'); }
    } else {
      trang_thai.push('Nhật xung hào động');
    }
  }

  // Hào biến
  if (dong && chiBien) {
    const hBien = hanhChi(chiBien);
    if (sinh(hBien, hanh)) cong(8, 'Hồi đầu sinh');
    else if (khac(hBien, hanh)) cong(-10, 'Hồi đầu khắc');
    else if (HOA_TIEN[chi] === chiBien) cong(6, 'Hóa tiến');
    else if (HOA_TIEN[chiBien] === chi) cong(-4, 'Hóa thoái');
  }

  // Nhập mộ
  const mo = chiMo(hanh);
  let loaiMo = null;
  if (mo === ctx.chiNgay) loaiMo = 'Nhật mộ';
  else if (!dong && chiDongKhac.includes(mo)) loaiMo = 'Động mộ';
  else if (dong && chiBien === mo) loaiMo = 'Hóa mộ';
  let nhap_mo = null;
  if (loaiMo) {
    const moBiXung = chiXung(mo, ctx.chiNgay) || chiXung(mo, ctx.chiThang);
    if (!moBiXung) {
      if (diem > 0) { nhap_mo = `Nhập khố (${loaiMo})`; cong(-2, loaiMo); }
      else { nhap_mo = `Nhập mộ (${loaiMo})`; cong(-15, loaiMo); }
      trang_thai.push(nhap_mo);
    }
  }

  // Tuần không
  if (ctx.tuanKhong.includes(chi)) {
    if (diem > 0) trang_thai.push('Giả không');
    else { trang_thai.push('Chân không'); cong(-3, 'Chân không'); }
  }

  // Hào động khác sinh khắc
  for (const c of chiDongKhac) {
    const h = hanhChi(c);
    if (sinh(h, hanh)) cong(2, `Hào động ${c} sinh`);
    else if (khac(h, hanh)) cong(-2, `Hào động ${c} khắc`);
  }

  let muc;
  if (diem > 5) muc = 'Rất vượng';
  else if (diem > 0) muc = 'Vượng';
  else if (diem > -5) muc = 'Suy';
  else muc = 'Vô khí';
  return { diem, muc, trang_thai, chi_tiet, nguyet_pha: nguyetPha, nhat_xung: nhatXung, nhap_mo };
}

/** Quan hệ phi thần (hào hiện) với phục thần (hào ẩn). */
export function quanHePhiPhuc(hanhPhi, hanhPhuc) {
  if (hanhPhi === hanhPhuc) return 'Tỷ hòa';
  if (sinh(hanhPhi, hanhPhuc)) return 'Phi sinh phục';
  if (khac(hanhPhi, hanhPhuc)) return 'Phi khắc phục';
  if (sinh(hanhPhuc, hanhPhi)) return 'Phục sinh phi';
  return 'Phục khắc phi';
}

/** Vượng suy của phục thần (quy ước điểm kế thừa repo cũ, đã thêm đồng hành với nhật nguyệt). */
export function vuongSuyPhucThan(chiPhuc, chiPhi, ctx) {
  const hPhuc = hanhChi(chiPhuc);
  const hPhi = hanhChi(chiPhi);
  const hThang = hanhChi(ctx.chiThang);
  const hNgay = hanhChi(ctx.chiNgay);
  let diem = 0;
  const trang_thai = [];
  const chi_tiet = [];
  const cong = (d, ghi) => { diem += d; chi_tiet.push(`${ghi} ${d > 0 ? '+' : ''}${d}`); };

  const phaThang = chiXung(chiPhuc, ctx.chiThang);
  if (chiPhuc === ctx.chiThang) cong(4, 'Lâm nguyệt');
  else if (hPhuc === hThang && !phaThang) cong(3, 'Đồng hành với nguyệt kiến');
  else if (sinh(hThang, hPhuc)) cong(3, 'Nguyệt sinh');
  else if (khac(hThang, hPhuc)) cong(-4, 'Nguyệt khắc');
  const xungNgay = chiXung(chiPhuc, ctx.chiNgay);
  if (chiPhuc === ctx.chiNgay) cong(4, 'Lâm nhật');
  else if (hPhuc === hNgay && !xungNgay) cong(3, 'Đồng hành với nhật thần');
  else if (sinh(hNgay, hPhuc)) cong(3, 'Nhật sinh');
  else if (khac(hNgay, hPhuc)) cong(-4, 'Nhật khắc');

  if (ctx.tuanKhong.includes(chiPhuc) || phaThang) {
    trang_thai.push('Phục thần không hoặc phá'); cong(-5, 'Phục không/phá');
  }

  const phiYeu = ctx.tuanKhong.includes(chiPhi) || chiXung(chiPhi, ctx.chiThang) || chiMo(hPhi) === ctx.chiNgay;
  const qh = quanHePhiPhuc(hPhi, hPhuc);
  if (qh === 'Phi sinh phục') cong(6, 'Phi sinh phục');
  else if (qh === 'Phục khắc phi') cong(3, 'Phục khắc phi');
  else if (qh === 'Phục sinh phi') cong(-3, 'Phục sinh phi');
  else if (qh === 'Phi khắc phục') {
    if (phiYeu) { trang_thai.push('Phi thần suy yếu, phục dễ xuất'); cong(4, 'Phi yếu, phục xuất'); }
    else { trang_thai.push('Phi khắc phục'); cong(-10, 'Phi khắc phục'); }
  }
  return { diem, muc: diem > 0 ? 'Phục hữu dụng' : 'Phục vô dụng', trang_thai, chi_tiet };
}

/**
 * Tam hợp cục. Chỉ ghi nhận khi đủ 3 chi và ít nhất một chi đến từ hào động.
 * Nguồn được tính: hào động, hào biến (của hào động), hào tĩnh, nhật thần, nguyệt kiến.
 */
export function tamHopCuc(hao, ctx) {
  const ket_qua = [];
  for (const cuc of TAM_HOP) {
    const thanh_phan = cuc.chi.map((chi) => {
      const nguon = [];
      for (const h of hao) {
        if (h.chi === chi) nguon.push(h.dong ? `Hào ${h.vi_tri} động` : `Hào ${h.vi_tri} tĩnh`);
        if (h.bien && h.bien.chi === chi) nguon.push(`Hào biến ${h.vi_tri}`);
      }
      if (ctx.chiNgay === chi) nguon.push('Nhật thần');
      if (ctx.chiThang === chi) nguon.push('Nguyệt kiến');
      return { chi, nguon };
    });
    const du = thanh_phan.every((t) => t.nguon.length > 0);
    const coDong = thanh_phan.some((t) => t.nguon.some((n) => n.endsWith('động')));
    if (du && coDong) {
      ket_qua.push({ cuc: `${cuc.hanh} cục (${cuc.chi.join(' ')})`, ngu_hanh: cuc.hanh, thanh_phan });
    }
  }
  return ket_qua;
}

const MUA = { 'Dần': 'Xuân', 'Mão': 'Xuân', 'Thìn': 'Xuân', 'Tỵ': 'Hạ', 'Ngọ': 'Hạ', 'Mùi': 'Hạ',
  'Thân': 'Thu', 'Dậu': 'Thu', 'Tuất': 'Thu', 'Hợi': 'Đông', 'Tý': 'Đông', 'Sửu': 'Đông' };
const nhomTamHop = (chi) => TAM_HOP.findIndex((t) => t.chi.includes(chi));
// Theo nhóm tam hợp của chi ngày, thứ tự TAM_HOP: Thân Tý Thìn, Dần Ngọ Tuất, Tỵ Dậu Sửu, Hợi Mão Mùi.
const THEO_NHOM = {
  'Dịch Mã': ['Dần', 'Thân', 'Hợi', 'Tỵ'],
  'Đào Hoa': ['Dậu', 'Mão', 'Ngọ', 'Tý'],
  'Hoa Cái': ['Thìn', 'Tuất', 'Sửu', 'Mùi'],
  'Tướng Tinh': ['Tý', 'Ngọ', 'Dậu', 'Mão'],
  'Kiếp Sát': ['Tỵ', 'Hợi', 'Dần', 'Thân'],
  'Tai Sát': ['Ngọ', 'Tý', 'Mão', 'Dậu'],
  'Mưu Tinh': ['Tuất', 'Thìn', 'Mùi', 'Sửu'],
};
const THEO_CAN = {
  'Quý Nhân': [['Sửu', 'Mùi'], ['Tý', 'Thân'], ['Hợi', 'Dậu'], ['Hợi', 'Dậu'], ['Sửu', 'Mùi'],
    ['Tý', 'Thân'], ['Ngọ', 'Dần'], ['Ngọ', 'Dần'], ['Mão', 'Tỵ'], ['Mão', 'Tỵ']],
  'Lộc Thần': ['Dần', 'Mão', 'Tỵ', 'Ngọ', 'Tỵ', 'Ngọ', 'Thân', 'Dậu', 'Hợi', 'Tý'],
  'Dương Nhận': ['Mão', 'Dần', 'Ngọ', 'Tỵ', 'Ngọ', 'Tỵ', 'Dậu', 'Thân', 'Tý', 'Hợi'],
  'Văn Xương': ['Tỵ', 'Ngọ', 'Thân', 'Dậu', 'Thân', 'Dậu', 'Hợi', 'Tý', 'Dần', 'Mão'],
};

/** Thần sát theo can ngày, chi ngày, nguyệt kiến; kèm vị trí hào quẻ chủ mang chi đó. */
export function thanSat(ctx, hao) {
  const viTri = (chis) => hao.filter((h) => chis.includes(h.chi)).map((h) => h.vi_tri);
  const ds = [];
  const iCan = THIEN_CAN.indexOf(ctx.canNgay);
  for (const [ten, bang] of Object.entries(THEO_CAN)) {
    const chi = [bang[iCan]].flat();
    ds.push({ ten, theo: 'can ngày', chi, hao: viTri(chi) });
  }
  const nhom = nhomTamHop(ctx.chiNgay);
  for (const [ten, bang] of Object.entries(THEO_NHOM)) {
    const chi = [bang[nhom]];
    ds.push({ ten, theo: 'chi ngày', chi, hao: viTri(chi) });
  }
  const thienY = [DIA_CHI[(idx(ctx.chiThang) + 11) % 12]];
  ds.push({ ten: 'Thiên Y', theo: 'nguyệt kiến', chi: thienY, hao: viTri(thienY) });
  const thienHy = [{ Xuân: 'Tuất', Hạ: 'Sửu', Thu: 'Thìn', Đông: 'Mùi' }[MUA[ctx.chiThang]]];
  ds.push({ ten: 'Thiên Hỷ', theo: 'nguyệt kiến', chi: thienHy, hao: viTri(thienHy) });
  return ds;
}

/** Phản ngâm, phục ngâm cấp quái và cấp hào. */
export function phanPhucNgam(queChu, queBien, hao, QUAI_DOI_XUNG) {
  if (!queBien) return { phan_ngam: [], phuc_ngam: [] };
  const phan = [];
  const phuc = [];
  for (const [vi, k] of [['Nội quái', 'ha_quai'], ['Ngoại quái', 'thuong_quai']]) {
    const a = queChu[k];
    const b = queBien[k];
    if (a === b) continue;
    if (QUAI_DOI_XUNG[a] === b) phan.push({ cap: 'quái', vi_tri: vi, tu: a, thanh: b });
    // Phục ngâm quái: quái đổi nhưng nạp chi giữ nguyên (chỉ xảy ra giữa Càn và Chấn).
    const giuChi = [0, 1, 2].every((i) => {
      const j = k === 'ha_quai' ? i : i + 3;
      return queChu.hao[j].chi === queBien.hao[j].chi;
    });
    if (giuChi) phuc.push({ cap: 'quái', vi_tri: vi, tu: a, thanh: b });
  }
  for (const h of hao) {
    if (!h.bien) continue;
    if (h.bien.hoa_xung) phan.push({ cap: 'hào', vi_tri: h.vi_tri, tu: h.chi, thanh: h.bien.chi });
    if (h.bien.chi === h.chi) phuc.push({ cap: 'hào', vi_tri: h.vi_tri, tu: h.chi, thanh: h.bien.chi });
  }
  return { phan_ngam: phan, phuc_ngam: phuc };
}

// Bảng gợi ý dụng thần. Đây là gợi ý tra cứu; người luận có thể chọn khác nhưng phải nêu lý do.
export const BANG_DUNG_THAN = {
  'cau-tai': { mo_ta: 'Cầu tài, buôn bán, đầu tư, đòi nợ', dung_than: ['Thê Tài'] },
  'cong-danh': { mo_ta: 'Công danh, chức vụ, xin việc', dung_than: ['Quan Quỷ'] },
  'thi-cu': { mo_ta: 'Thi cử, văn bằng', dung_than: ['Phụ Mẫu', 'Quan Quỷ'], ghi_chu: 'Phụ Mẫu là bài thi, văn bằng; Quan Quỷ là kết quả đỗ đạt, danh vị.' },
  'van-thu': { mo_ta: 'Văn thư, hợp đồng, giấy tờ, nhà cửa, xe cộ', dung_than: ['Phụ Mẫu'] },
  'cha-me': { mo_ta: 'Cha mẹ, bề trên', dung_than: ['Phụ Mẫu'] },
  'con-cai': { mo_ta: 'Con cái, người dưới, vật nuôi', dung_than: ['Tử Tôn'] },
  'anh-em': { mo_ta: 'Anh chị em, bạn bè, đồng nghiệp ngang hàng', dung_than: ['Huynh Đệ'] },
  'hon-nhan-nam': { mo_ta: 'Nam hỏi về vợ, người yêu', dung_than: ['Thê Tài'] },
  'hon-nhan-nu': { mo_ta: 'Nữ hỏi về chồng, người yêu', dung_than: ['Quan Quỷ'] },
  'benh-tat': { mo_ta: 'Bệnh tật', dung_than: ['Tử Tôn', 'Quan Quỷ'], ghi_chu: 'Tử Tôn là thuốc, thầy thuốc; Quan Quỷ là bệnh. Người bệnh là bản thân thì xét thêm hào Thế; là người khác thì lấy lục thân theo quan hệ.' },
  'kien-tung': { mo_ta: 'Kiện tụng, tranh chấp', dung_than: ['Quan Quỷ', 'Thế'], ghi_chu: 'Thế là mình, Ứng là đối phương; Quan Quỷ là cơ quan xét xử.' },
  'tim-do-mat': { mo_ta: 'Tìm đồ mất', dung_than: ['Thê Tài'] },
  'ban-than': { mo_ta: 'Việc của bản thân, xuất hành, bình an', dung_than: ['Thế'] },
};

/** Nguyên thần (sinh dụng), kỵ thần (khắc dụng), cừu thần (sinh kỵ thần) theo vòng lục thân. */
export function vongThan(lucThan) {
  const i = LUC_THAN.indexOf(lucThan);
  return {
    nguyen_than: LUC_THAN[(i + 4) % 5],
    ky_than: LUC_THAN[(i + 3) % 5],
    cuu_than: LUC_THAN[(i + 2) % 5],
  };
}
