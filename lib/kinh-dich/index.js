// Engine Kinh Dịch (Lục Hào, Mai Hoa) thuần: không tự tính lịch, không đọc đồng hồ máy.
// Đầu vào can chi, âm lịch đã chuẩn hóa từ lớp lib/lich/ (xem quy-uoc-lich.js cho quy ước lịch riêng của Kinh Dịch).

import {
  THIEN_CAN, DIA_CHI, BIET_DANH_CHI, BAT_QUAI, QUAI_THEO_SO, LUC_THAN_THU, LUC_THU_KHOI,
  QUAI_DOI_XUNG, LUC_THAN,
} from './du-lieu.js';
import { thongTinQue, maQueThuan, maQueHo, chiXung } from './bat-cung.js';
import {
  hanhChi, tuanKhong, truongSinh, quanHeBien, vuongSuyHao, quanHePhiPhuc, vuongSuyPhucThan,
  tamHopCuc, thanSat, phanPhucNgam, nguyetLenh,
} from './phan-tich.js';
import { tamHinh, lucHai, hopXungHao } from './quan-he-chi.js';
import {
  BANG_DUNG_THAN, BI_DANH_CAU_HOI, LOAI_CAU_HOI_18, traCauHoi, chuanDungThan, vongThan, heDungThan,
} from './dung-than.js';

export const SCHEMA_VERSION = 'kinh-dich/2';
export const PHUONG_PHAP = ['luc-hao', 'mai-hoa-thoi-gian', 'mai-hoa-so', 'day-so'];
export { BANG_DUNG_THAN, BI_DANH_CAU_HOI, LOAI_CAU_HOI_18, traCauHoi, chuanDungThan };
export { xuatVanBan } from './xuat-van-ban.js';

const GIA_TRI_HAO = {
  'duong': ['1', false], 'am': ['0', false], 'duong-dong': ['1', true], 'am-dong': ['0', true],
};

function chuanChi(chi, ten) {
  const c = BIET_DANH_CHI[chi] ?? chi;
  if (!DIA_CHI.includes(c)) throw new Error(`${ten}: địa chi không hợp lệ "${chi}"`);
  return c;
}
function chuanCan(can, ten) {
  if (!THIEN_CAN.includes(can)) throw new Error(`${ten}: thiên can không hợp lệ "${can}"`);
  return can;
}
function chuanCanChi(cc, ten, batBuoc) {
  if (!cc) {
    if (batBuoc) throw new Error(`Thiếu can_chi.${ten}`);
    return null;
  }
  return { can: chuanCan(cc.can, `can_chi.${ten}`), chi: chuanChi(cc.chi, `can_chi.${ten}`) };
}
const du = (n, m) => { const r = n % m; return r === 0 ? m : r; };
const soChi = (chi) => DIA_CHI.indexOf(chi) + 1; // Tý = 1 ... Hợi = 12

function soNguyenDuong(x, ten) {
  if (!Number.isInteger(x) || x <= 0) throw new Error(`${ten} phải là số nguyên dương`);
  return x;
}

const QUY_UOC_SO = 'Số Tiên Thiên: Càn 1, Đoài 2, Ly 3, Chấn 4, Tốn 5, Khảm 6, Cấn 7, Khôn 8; dư 0 lấy 8 (quái) hoặc 6 (hào).';
const TEN_PHUONG_PHAP = {
  'mai-hoa-thoi-gian': 'Mai Hoa theo thời gian', 'mai-hoa-so': 'Mai Hoa theo số', 'day-so': 'Mai Hoa theo dãy số',
};

/** Từ đầu vào, ra mã quẻ chủ, danh sách hào động và mô tả cách lập. */
function lapMa(dv, gioChi, canh_bao) {
  const pp = dv.phuong_phap;
  if (pp === 'luc-hao') {
    if (!Array.isArray(dv.hao) || dv.hao.length !== 6) throw new Error('Lục Hào cần mảng hao gồm 6 giá trị từ dưới lên');
    const ma = [];
    const dong = [];
    dv.hao.forEach((v, i) => {
      const g = GIA_TRI_HAO[v];
      if (!g) throw new Error(`hao[${i}] không hợp lệ "${v}" (dùng duong, am, duong-dong, am-dong)`);
      ma.push(g[0]);
      if (g[1]) dong.push(i + 1);
    });
    return { ma: ma.join(''), dong, mai_hoa: null, cach_lap: { phuong_phap: 'Lục Hào', quy_uoc: 'Hào nhập từ dưới lên; hào động đổi âm dương để ra quẻ biến.' } };
  }

  let thuong;
  let ha;
  let hd;
  let phep_tinh;
  let mai_hoa = null;
  let quy_uoc = QUY_UOC_SO;
  if (pp === 'mai-hoa-thoi-gian') {
    const al = dv.am_lich;
    if (!al) throw new Error('Mai Hoa theo thời gian cần am_lich { nam_chi, thang, ngay }');
    const namChiAm = chuanChi(al.nam_chi, 'am_lich.nam_chi');
    const thangAm = soNguyenDuong(al.thang, 'am_lich.thang');
    const ngay = soNguyenDuong(al.ngay, 'am_lich.ngay');
    if (thangAm > 12 || ngay > 30) throw new Error('am_lich.thang 1..12, am_lich.ngay 1..30');
    if (!gioChi) throw new Error('Mai Hoa theo thời gian cần gio_chi');
    // mai_hoa (tùy chọn): số tháng và chi năm dùng để tính khi khác âm lịch (tháng tiết khí, năm đổi ở Lập Xuân).
    const mh = dv.mai_hoa ?? {};
    const thangTheo = mh.thang_theo ?? (mh.so_thang != null ? 'tiet-khi' : 'am-lich');
    const namTheo = mh.nam_theo ?? (mh.nam_chi != null ? 'lap-xuan' : 'am-lich');
    if (!['tiet-khi', 'am-lich'].includes(thangTheo)) throw new Error('mai_hoa.thang_theo phải là tiet-khi hoặc am-lich');
    if (!['lap-xuan', 'am-lich'].includes(namTheo)) throw new Error('mai_hoa.nam_theo phải là lap-xuan hoặc am-lich');
    const thang = mh.so_thang != null ? soNguyenDuong(mh.so_thang, 'mai_hoa.so_thang') : thangAm;
    if (thang > 12) throw new Error('mai_hoa.so_thang 1..12');
    const namChi = mh.nam_chi != null ? chuanChi(mh.nam_chi, 'mai_hoa.nam_chi') : namChiAm;
    mai_hoa = { so_thang: thang, thang_theo: thangTheo, nam_chi: namChi, nam_theo: namTheo };
    if (al.thang_nhuan && thangTheo === 'am-lich') canh_bao.push('Tháng âm lịch là tháng nhuận; đã dùng số tháng như tháng thường theo cách phổ biến, cần người luận xác nhận.');
    const a = soChi(namChi) + thang + ngay;
    const b = a + soChi(gioChi);
    thuong = du(a, 8); ha = du(b, 8); hd = du(b, 6);
    phep_tinh = {
      so_nam_chi: soChi(namChi), thang_am: thangAm, ngay_am: ngay, so_gio_chi: soChi(gioChi),
      so_thang: thang, thang_theo: thangTheo, nam_theo: namTheo,
      thuong_quai: `(${soChi(namChi)} + ${thang} + ${ngay}) = ${a}, chia 8 dư ${thuong}`,
      ha_quai: `${a} + ${soChi(gioChi)} = ${b}, chia 8 dư ${ha}`,
      hao_dong: `${b} chia 6 dư ${hd}`,
    };
    quy_uoc += ' Số chi: Tý 1 đến Hợi 12.'
      + ` Số năm: chi năm ${namChi} (${namTheo === 'lap-xuan' ? 'năm đổi ở Lập Xuân' : 'năm âm lịch'}).`
      + ` Số tháng: ${thangTheo === 'tiet-khi' ? 'tháng tiết khí, tháng Dần là 1' : 'tháng âm lịch'}. Số ngày: ngày âm lịch.`;
  } else if (pp === 'mai-hoa-so') {
    const so = dv.so;
    if (!Array.isArray(so) || so.length < 2 || so.length > 3) throw new Error('Mai Hoa theo số cần mảng so gồm 2 hoặc 3 số nguyên không âm');
    so.forEach((x, i) => {
      if (!Number.isInteger(x) || x < 0) throw new Error(`so[${i}] phải là số nguyên không âm`);
      if (x === 0) canh_bao.push(`so[${i}] bằng 0: phép chia dư 0, lấy ${i === 2 ? '6 (hào Thượng)' : '8 (Khôn)'} như bản cũ.`);
    });
    thuong = du(so[0], 8); ha = du(so[1], 8);
    if (so.length === 3) {
      hd = du(so[2], 6);
      phep_tinh = { thuong_quai: `${so[0]} chia 8 dư ${thuong}`, ha_quai: `${so[1]} chia 8 dư ${ha}`, hao_dong: `${so[2]} chia 6 dư ${hd}` };
    } else {
      const congGio = dv.cong_so_gio !== false && gioChi;
      const tong = so[0] + so[1] + (congGio ? soChi(gioChi) : 0);
      hd = du(tong, 6);
      if (!congGio) canh_bao.push('Hào động tính bằng tổng hai số, không cộng số giờ.');
      phep_tinh = {
        thuong_quai: `${so[0]} chia 8 dư ${thuong}`,
        ha_quai: `${so[1]} chia 8 dư ${ha}`,
        hao_dong: congGio ? `${so[0]} + ${so[1]} + ${soChi(gioChi)} (giờ ${gioChi}) = ${tong}, chia 6 dư ${hd}` : `${so[0]} + ${so[1]} = ${tong}, chia 6 dư ${hd}`,
      };
    }
    quy_uoc += ' Số chi: Tý 1 đến Hợi 12.';
  } else if (pp === 'day-so') {
    // Chuỗi chữ số chia đôi như layQueSoNgauNhien của repo cũ: nửa đầu (làm tròn xuống) ra thượng quái,
    // nửa sau ra hạ quái, tổng hai nửa ra hào động; không cộng số giờ.
    const s = dv.day_so;
    if (typeof s !== 'string' || !/^\d{2,}$/.test(s)) throw new Error('Dãy số cần day_so là chuỗi từ 2 chữ số trở lên, chỉ gồm chữ số');
    const giua = Math.floor(s.length / 2);
    const tongChuSo = (x) => x.split('').reduce((t, c) => t + Number(c), 0);
    const dau = s.slice(0, giua);
    const sau = s.slice(giua);
    const a = tongChuSo(dau);
    const b = tongChuSo(sau);
    thuong = du(a, 8); ha = du(b, 8); hd = du(a + b, 6);
    if (a === 0 || b === 0) canh_bao.push('Dãy số có nửa tổng bằng 0: phép chia dư 0, lấy 8 (Khôn) như bản cũ.');
    phep_tinh = {
      nua_dau: dau, nua_sau: sau, tong_dau: a, tong_sau: b,
      thuong_quai: `tổng chữ số nửa đầu "${dau}" = ${a}, chia 8 dư ${thuong}`,
      ha_quai: `tổng chữ số nửa sau "${sau}" = ${b}, chia 8 dư ${ha}`,
      hao_dong: `${a} + ${b} = ${a + b}, chia 6 dư ${hd}`,
    };
    quy_uoc += ' Dãy số chia đôi (số chữ số lẻ thì nửa sau dài hơn một chữ số); không cộng số giờ.';
  } else {
    throw new Error(`phuong_phap không hợp lệ "${pp}" (${PHUONG_PHAP.join(', ')})`);
  }
  const ma = BAT_QUAI[QUAI_THEO_SO[ha]].ma + BAT_QUAI[QUAI_THEO_SO[thuong]].ma;
  return {
    ma,
    dong: [hd],
    mai_hoa,
    cach_lap: {
      phuong_phap: TEN_PHUONG_PHAP[pp],
      quy_uoc,
      phep_tinh,
      thuong_quai: QUAI_THEO_SO[thuong],
      ha_quai: QUAI_THEO_SO[ha],
    },
  };
}

const tomTatQue = (q) => ({
  ten: q.ten, ma: q.ma, thuong_quai: q.thuong_quai, ha_quai: q.ha_quai, cung: q.cung,
  ngu_hanh_cung: q.ngu_hanh_cung, the_he: q.the_he, the: q.the, ung: q.ung, loai: q.loai,
});

/**
 * Lập quẻ và phân tích Lục Hào.
 * @param {object} dv xem README.md
 */
export function lapQue(dv) {
  if (!dv || typeof dv !== 'object') throw new Error('Thiếu đầu vào');
  const canh_bao = [];
  const cc = dv.can_chi ?? {};
  const ngay = chuanCanChi(cc.ngay, 'ngay', true);
  const thang = chuanCanChi(cc.thang, 'thang', true);
  const nam = chuanCanChi(cc.nam, 'nam', false);
  const gio = chuanCanChi(cc.gio, 'gio', false);
  const gioChi = dv.gio_chi ? chuanChi(dv.gio_chi, 'gio_chi') : (gio ? gio.chi : null);
  if (dv.gio_chi && gio && gioChi !== gio.chi) canh_bao.push(`gio_chi (${gioChi}) khác can_chi.gio (${gio.chi}); Mai Hoa dùng gio_chi.`);
  const dungChon = dv.dung_than != null ? chuanDungThan(dv.dung_than) : null;

  const { ma, dong, cach_lap, mai_hoa } = lapMa(dv, gioChi, canh_bao);
  const chu = thongTinQue(ma);
  const maBien = ma.split('').map((c, i) => (dong.includes(i + 1) ? (c === '1' ? '0' : '1') : c)).join('');
  const coBien = dong.length > 0;
  const bienRieng = coBien ? thongTinQue(maBien) : null; // lục thân theo cung quẻ biến (chỉ để tham khảo)
  const bienTheoChu = coBien ? thongTinQue(maBien, chu.ngu_hanh_cung) : null;
  const ho = thongTinQue(maQueHo(ma));

  const tk = tuanKhong(ngay.can, ngay.chi);
  const ctx = { canNgay: ngay.can, chiNgay: ngay.chi, chiThang: thang.chi, tuanKhong: tk };
  const khoiThu = LUC_THU_KHOI[ngay.can];
  const chiDong = dong.map((v) => chu.hao[v - 1].chi);

  const hao = chu.hao.map((h) => {
    const laDong = dong.includes(h.vi_tri);
    const chiBien = laDong ? bienTheoChu.hao[h.vi_tri - 1].chi : null;
    const chiDongKhac = chiDong.filter((_, k) => dong[k] !== h.vi_tri);
    const vs = vuongSuyHao({ chi: h.chi, dong: laDong, chiBien }, ctx, chiDongKhac);
    const ket = {
      ...h,
      dong: laDong,
      the_ung: h.vi_tri === chu.the ? 'Thế' : h.vi_tri === chu.ung ? 'Ứng' : null,
      luc_than_thu: LUC_THAN_THU[(khoiThu + h.vi_tri - 1) % 6],
      tuan_khong: tk.includes(h.chi),
      nguyet_pha: vs.nguyet_pha,
      nhat_xung: vs.nhat_xung,
      am_dong: vs.trang_thai.includes('Ám động'),
      nhat_pha: vs.trang_thai.includes('Nhật phá'),
      nhap_mo: vs.nhap_mo,
      truong_sinh: truongSinh(h.ngu_hanh, ngay.chi),
      nguyet_lenh: nguyetLenh(h.ngu_hanh, thang.chi),
      vuong_suy: { diem: vs.diem, muc: vs.muc, trang_thai: vs.trang_thai, chi_tiet: vs.chi_tiet },
      bien: null,
    };
    if (laDong) {
      const b = bienTheoChu.hao[h.vi_tri - 1];
      ket.bien = {
        am_duong: b.am_duong,
        can: b.can,
        chi: b.chi,
        ngu_hanh: b.ngu_hanh,
        luc_than: b.luc_than,
        tuan_khong: tk.includes(b.chi),
        nguyet_pha: chiXung(b.chi, thang.chi),
        truong_sinh: truongSinh(b.ngu_hanh, ngay.chi),
        nguyet_lenh: nguyetLenh(b.ngu_hanh, thang.chi),
        ...quanHeBien(h.chi, b.chi, ctx),
      };
    }
    return ket;
  });

  // Phục thần: lục thân vắng mặt trong quẻ chủ, lấy từ quẻ thuần của cung tại cùng vị trí.
  const coMat = new Set(chu.hao.map((h) => h.luc_than));
  const thuan = thongTinQue(maQueThuan(chu.cung));
  const phuc_than = [];
  for (const lt of LUC_THAN) {
    if (coMat.has(lt)) continue;
    for (const p of thuan.hao.filter((x) => x.luc_than === lt)) {
      const phi = chu.hao[p.vi_tri - 1];
      phuc_than.push({
        luc_than: lt,
        can: p.can,
        chi: p.chi,
        ngu_hanh: p.ngu_hanh,
        duoi_hao: p.vi_tri,
        phi_than: { chi: phi.chi, ngu_hanh: phi.ngu_hanh, luc_than: phi.luc_than, dong: dong.includes(p.vi_tri) },
        quan_he_phi_phuc: quanHePhiPhuc(phi.ngu_hanh, p.ngu_hanh),
        tuan_khong: tk.includes(p.chi),
        nguyet_pha: chiXung(p.chi, thang.chi),
        nhat_xung: chiXung(p.chi, ngay.chi),
        truong_sinh: truongSinh(p.ngu_hanh, ngay.chi),
        nguyet_lenh: nguyetLenh(p.ngu_hanh, thang.chi),
        vuong_suy: vuongSuyPhucThan(p.chi, phi.chi, ctx),
      });
    }
  }

  // Gợi ý dụng thần theo bảng loại câu hỏi
  const viTriCua = (than) => {
    if (than === 'Thế') return [chu.the];
    if (than === 'Ứng') return [chu.ung];
    const m = /^Hào (\d)$/.exec(than);
    if (m) return [Number(m[1])];
    return hao.filter((h) => h.luc_than === than).map((h) => h.vi_tri);
  };
  const phucCua = (lt) => phuc_than.filter((p) => p.luc_than === lt).map((p) => ({ chi: p.chi, duoi_hao: p.duoi_hao }));
  const timDung = (lt) => {
    if (lt === 'Thế' || lt === 'Ứng') return { dung_than: lt, luc_than: hao[viTriCua(lt)[0] - 1].luc_than, hao: viTriCua(lt), phuc_than: [] };
    return { dung_than: lt, ...vongThan(lt), hao: viTriCua(lt), phuc_than: phucCua(lt) };
  };
  let de_xuat = null;
  let dongBang = null;
  if (dv.loai_cau_hoi != null) {
    dongBang = traCauHoi(dv.loai_cau_hoi);
    if (!dongBang) {
      canh_bao.push(`loai_cau_hoi "${dv.loai_cau_hoi}" không có trong bảng tra; người luận tự chọn dụng thần.`);
    } else {
      de_xuat = {
        loai_cau_hoi: dv.loai_cau_hoi,
        khoa_chuan: dongBang.khoa_chuan,
        stt: dongBang.stt,
        mo_ta: dongBang.mo_ta,
        ghi_chu: dongBang.ghi_chu ?? null,
        can_chon_nhanh: !!dongBang.can_chon_nhanh,
        nhanh: dongBang.nhanh ?? [],
        lua_chon: dongBang.dung_than.map(timDung),
        phu_tro: dongBang.phu_tro.map((p) => ({
          than: p.than, y_nghia: p.y_nghia, hao: viTriCua(p.than), phuc_than: LUC_THAN.includes(p.than) ? phucCua(p.than) : [],
        })),
      };
    }
  }

  // Hệ Dụng, Nguyên, Kỵ, Cừu, Nhàn thần: theo dung_than người luận chọn, hoặc theo dụng thần chính của loại câu hỏi.
  let he_dung_than = null;
  const boiCanh = { chu, hao, phuc_than };
  const GHI_CHU_HE = 'Engine chỉ gợi ý theo bảng tra; người luận vẫn tự chọn dụng thần và nêu lý do nếu chọn khác.';
  if (dungChon) {
    he_dung_than = { can_cu: 'dung-than', loai_cau_hoi: dv.loai_cau_hoi ?? null, ghi_chu: GHI_CHU_HE, ...heDungThan(dungChon, boiCanh) };
  } else if (dongBang) {
    if (dongBang.can_chon_nhanh || dongBang.dung_than.length !== 1) {
      const goiY = dongBang.nhanh && dongBang.nhanh.length ? ` Chọn một nhánh (${dongBang.nhanh.join(', ')}) hoặc truyền dung_than.` : ' Truyền dung_than cho từng khối.';
      canh_bao.push(`Loại câu hỏi "${dongBang.khoa_chuan}" chưa xác định được một dụng thần chính nên không lập he_dung_than.${goiY}`);
    } else {
      he_dung_than = { can_cu: 'cau-hoi', loai_cau_hoi: dongBang.khoa_chuan, ghi_chu: GHI_CHU_HE, ...heDungThan(dongBang.dung_than[0], boiCanh) };
    }
  }

  if (!coBien) canh_bao.push('Quẻ không có hào động: không có quẻ biến.');

  return {
    schema_version: SCHEMA_VERSION,
    dau_vao: {
      phuong_phap: dv.phuong_phap,
      hao: dv.hao ?? null,
      so: dv.so ?? null,
      day_so: dv.day_so ?? null,
      can_chi: { nam, thang, ngay, gio },
      am_lich: dv.am_lich ?? null,
      mai_hoa,
      gio_chi: gioChi,
      loai_cau_hoi: dv.loai_cau_hoi ?? null,
      dung_than: dungChon,
    },
    cach_lap,
    nhat_than: { can: ngay.can, chi: ngay.chi, ngu_hanh: hanhChi(ngay.chi) },
    nguyet_kien: { can: thang.can, chi: thang.chi, ngu_hanh: hanhChi(thang.chi) },
    tuan_khong: tk,
    que_chu: tomTatQue(chu),
    que_bien: coBien ? {
      ...tomTatQue(bienRieng),
      ghi_chu: 'cung, thế hệ, Thế Ứng là của riêng quẻ biến; lục thân các hào quẻ biến tính theo cung quẻ chủ.',
      hao: bienTheoChu.hao.map((h) => ({
        vi_tri: h.vi_tri,
        am_duong: h.am_duong,
        can: h.can,
        chi: h.chi,
        ngu_hanh: h.ngu_hanh,
        luc_than: h.luc_than,
        the_ung: h.vi_tri === bienRieng.the ? 'Thế' : h.vi_tri === bienRieng.ung ? 'Ứng' : null,
        tu_hao_dong: dong.includes(h.vi_tri),
      })),
    } : null,
    que_ho: { ...tomTatQue(ho), ghi_chu: 'Quẻ hỗ lấy hào 2-3-4 làm nội quái, hào 3-4-5 làm ngoại quái của quẻ chủ.' },
    hao_dong: dong,
    hao,
    phuc_than,
    tam_hop_cuc: tamHopCuc(hao, ctx),
    ...phanPhucNgam(chu, bienTheoChu, hao, QUAI_DOI_XUNG),
    tam_hinh: tamHinh(hao, ctx),
    luc_hai: lucHai(hao, ctx),
    hop_xung_hao: hopXungHao(hao),
    than_sat: thanSat(ctx, hao),
    goi_y_dung_than: {
      ghi_chu: 'Gợi ý theo bảng tra loại câu hỏi. Người luận (AI) có thể chọn dụng thần khác nhưng phải nêu lý do.',
      de_xuat,
      bang_tra: Object.fromEntries(Object.entries(BANG_DUNG_THAN).map(([k, v]) => [k, {
        mo_ta: v.mo_ta, dung_than: v.dung_than, stt: v.stt, ...(v.thuoc ? { thuoc: v.thuoc } : {}), ...(v.can_chon_nhanh ? { can_chon_nhanh: true } : {}),
      }])),
      bi_danh: BI_DANH_CAU_HOI,
    },
    he_dung_than,
    canh_bao,
  };
}
