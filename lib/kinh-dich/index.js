// Engine Kinh Dịch (Lục Hào, Mai Hoa) thuần: không tự tính lịch, không đọc đồng hồ máy.
// Đầu vào can chi, âm lịch đã chuẩn hóa từ lớp lib/lich/.

import {
  THIEN_CAN, DIA_CHI, BIET_DANH_CHI, BAT_QUAI, QUAI_THEO_SO, LUC_THAN_THU, LUC_THU_KHOI,
  QUAI_DOI_XUNG, LUC_THAN,
} from './du-lieu.js';
import { thongTinQue, maQueThuan, maQueHo, chiXung } from './bat-cung.js';
import {
  hanhChi, tuanKhong, truongSinh, quanHeBien, vuongSuyHao, quanHePhiPhuc, vuongSuyPhucThan,
  tamHopCuc, thanSat, phanPhucNgam, BANG_DUNG_THAN, vongThan,
} from './phan-tich.js';

export const SCHEMA_VERSION = 'kinh-dich/1';
export { BANG_DUNG_THAN };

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
    return { ma: ma.join(''), dong, cach_lap: { phuong_phap: 'Lục Hào', quy_uoc: 'Hào nhập từ dưới lên; hào động đổi âm dương để ra quẻ biến.' } };
  }

  let thuong;
  let ha;
  let hd;
  let phep_tinh;
  if (pp === 'mai-hoa-thoi-gian') {
    const al = dv.am_lich;
    if (!al) throw new Error('Mai Hoa theo thời gian cần am_lich { nam_chi, thang, ngay }');
    const namChi = chuanChi(al.nam_chi, 'am_lich.nam_chi');
    const thang = soNguyenDuong(al.thang, 'am_lich.thang');
    const ngay = soNguyenDuong(al.ngay, 'am_lich.ngay');
    if (thang > 12 || ngay > 30) throw new Error('am_lich.thang 1..12, am_lich.ngay 1..30');
    if (!gioChi) throw new Error('Mai Hoa theo thời gian cần gio_chi');
    if (al.thang_nhuan) canh_bao.push('Tháng âm lịch là tháng nhuận; đã dùng số tháng như tháng thường theo cách phổ biến, cần người luận xác nhận.');
    const a = soChi(namChi) + thang + ngay;
    const b = a + soChi(gioChi);
    thuong = du(a, 8); ha = du(b, 8); hd = du(b, 6);
    phep_tinh = {
      so_nam_chi: soChi(namChi), thang_am: thang, ngay_am: ngay, so_gio_chi: soChi(gioChi),
      thuong_quai: `(${soChi(namChi)} + ${thang} + ${ngay}) = ${a}, chia 8 dư ${thuong}`,
      ha_quai: `${a} + ${soChi(gioChi)} = ${b}, chia 8 dư ${ha}`,
      hao_dong: `${b} chia 6 dư ${hd}`,
    };
  } else if (pp === 'mai-hoa-so') {
    const so = dv.so;
    if (!Array.isArray(so) || so.length < 2 || so.length > 3) throw new Error('Mai Hoa theo số cần mảng so gồm 2 hoặc 3 số nguyên dương');
    so.forEach((x, i) => soNguyenDuong(x, `so[${i}]`));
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
  } else {
    throw new Error(`phuong_phap không hợp lệ "${pp}" (luc-hao, mai-hoa-thoi-gian, mai-hoa-so)`);
  }
  const ma = BAT_QUAI[QUAI_THEO_SO[ha]].ma + BAT_QUAI[QUAI_THEO_SO[thuong]].ma;
  return {
    ma,
    dong: [hd],
    cach_lap: {
      phuong_phap: pp === 'mai-hoa-so' ? 'Mai Hoa theo số' : 'Mai Hoa theo thời gian',
      quy_uoc: 'Số Tiên Thiên: Càn 1, Đoài 2, Ly 3, Chấn 4, Tốn 5, Khảm 6, Cấn 7, Khôn 8; dư 0 lấy 8 (quái) hoặc 6 (hào). Số chi: Tý 1 đến Hợi 12.',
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

  const { ma, dong, cach_lap } = lapMa(dv, gioChi, canh_bao);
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
        vuong_suy: vuongSuyPhucThan(p.chi, phi.chi, ctx),
      });
    }
  }

  // Gợi ý dụng thần
  const timDung = (lt) => {
    if (lt === 'Thế') return { dung_than: 'Thế', hao: [chu.the], phuc_than: [] };
    return {
      dung_than: lt,
      ...vongThan(lt),
      hao: hao.filter((h) => h.luc_than === lt).map((h) => h.vi_tri),
      phuc_than: phuc_than.filter((p) => p.luc_than === lt).map((p) => ({ chi: p.chi, duoi_hao: p.duoi_hao })),
    };
  };
  let de_xuat = null;
  if (dv.loai_cau_hoi != null) {
    const dong_bang = BANG_DUNG_THAN[dv.loai_cau_hoi];
    if (!dong_bang) {
      canh_bao.push(`loai_cau_hoi "${dv.loai_cau_hoi}" không có trong bảng tra; người luận tự chọn dụng thần.`);
    } else {
      de_xuat = { loai_cau_hoi: dv.loai_cau_hoi, mo_ta: dong_bang.mo_ta, ghi_chu: dong_bang.ghi_chu ?? null, lua_chon: dong_bang.dung_than.map(timDung) };
    }
  }

  if (!coBien) canh_bao.push('Quẻ không có hào động: không có quẻ biến.');

  return {
    schema_version: SCHEMA_VERSION,
    dau_vao: {
      phuong_phap: dv.phuong_phap,
      hao: dv.hao ?? null,
      so: dv.so ?? null,
      can_chi: { nam, thang, ngay, gio },
      am_lich: dv.am_lich ?? null,
      gio_chi: gioChi,
      loai_cau_hoi: dv.loai_cau_hoi ?? null,
    },
    cach_lap,
    nhat_than: { can: ngay.can, chi: ngay.chi, ngu_hanh: hanhChi(ngay.chi) },
    nguyet_kien: { can: thang.can, chi: thang.chi, ngu_hanh: hanhChi(thang.chi) },
    tuan_khong: tk,
    que_chu: tomTatQue(chu),
    que_bien: coBien ? {
      ...tomTatQue(bienRieng),
      ghi_chu: 'cung, thế hệ, Thế Ứng là của riêng quẻ biến; lục thân hào biến trong mảng hao tính theo cung quẻ chủ.',
    } : null,
    que_ho: { ...tomTatQue(ho), ghi_chu: 'Quẻ hỗ lấy hào 2-3-4 làm nội quái, hào 3-4-5 làm ngoại quái của quẻ chủ.' },
    hao_dong: dong,
    hao,
    phuc_than,
    tam_hop_cuc: tamHopCuc(hao, ctx),
    ...phanPhucNgam(chu, bienTheoChu, hao, QUAI_DOI_XUNG),
    than_sat: thanSat(ctx, hao),
    goi_y_dung_than: {
      ghi_chu: 'Gợi ý theo bảng tra loại câu hỏi. Người luận (AI) có thể chọn dụng thần khác nhưng phải nêu lý do.',
      de_xuat,
      bang_tra: Object.fromEntries(Object.entries(BANG_DUNG_THAN).map(([k, v]) => [k, { mo_ta: v.mo_ta, dung_than: v.dung_than }])),
    },
    canh_bao,
  };
}
