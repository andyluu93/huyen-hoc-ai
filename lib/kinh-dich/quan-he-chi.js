// Quan hệ giữa các địa chi trong quẻ: tam hình, tương hình, tự hình, lục hại, lục hợp và lục xung giữa các hào.
// Tam hình, lục hại chuyển từ src/engine/tam-hinh-luc-hai-calculator.ts của repo luan-que-kinh-dich (commit dd29def).
// Khác bản cũ: tính thêm chi của hào biến và ghi nguồn từng chi. Kết quả theo đúng phạm vi bản cũ
// (6 hào quẻ chủ, nhật thần, nguyệt kiến) nằm ở trường khong_tinh_hao_bien để đối chiếu.

import { TAM_HINH_NHOM, TUONG_HINH, TU_HINH, LUC_HAI } from './du-lieu.js';
import { chiXung, chiHop } from './bat-cung.js';

/** Bảng chi -> danh sách nguồn { nhan, laHao, dong, bien }. Thứ tự: hào 1 đến 6, hào biến, nhật thần, nguyệt kiến. */
function thuNguon(hao, ctx) {
  const bang = new Map();
  const them = (chi, nguon) => {
    if (!bang.has(chi)) bang.set(chi, []);
    bang.get(chi).push(nguon);
  };
  for (const h of hao) them(h.chi, { nhan: `Hào ${h.vi_tri}`, laHao: true, dong: h.dong, bien: false });
  for (const h of hao) if (h.bien) them(h.bien.chi, { nhan: `Hào biến ${h.vi_tri}`, laHao: true, dong: true, bien: true });
  them(ctx.chiNgay, { nhan: 'Nhật thần', laHao: false, dong: false, bien: false });
  them(ctx.chiThang, { nhan: 'Nguyệt kiến', laHao: false, dong: false, bien: false });
  return bang;
}

const nguonCua = (bang, chi, keBien) => (bang.get(chi) ?? []).filter((n) => keBien || !n.bien);
const thanhPhan = (bang, chis) => chis.map((chi) => ({ chi, nguon: nguonCua(bang, chi, true).map((n) => n.nhan) }));
const coDong = (bang, chis) => chis.some((chi) => nguonCua(bang, chi, true).some((n) => n.dong));

/**
 * Tam hình (Dần Tỵ Thân, Sửu Mùi Tuất: có từ 2 chi trở lên thì ghi, đủ 3 chi thì du_bo),
 * tương hình (Tý Mão: đủ cả hai), tự hình (Thìn, Ngọ, Dậu, Hợi: chi đó có ở 2 hào trở lên,
 * hoặc ở 1 hào và trùng nhật thần hay nguyệt kiến).
 */
export function tamHinh(hao, ctx) {
  const bang = thuNguon(hao, ctx);
  const co = (chi, keBien) => nguonCua(bang, chi, keBien).length > 0;
  const kq = [];
  for (const g of TAM_HINH_NHOM) {
    const day = g.chi.filter((c) => co(c, true));
    if (day.length < 2) continue;
    const cu = g.chi.filter((c) => co(c, false));
    kq.push({
      nhom: g.chi.join(' '),
      loai: 'Tam hình',
      ten: g.ten,
      thanh_phan: thanhPhan(bang, day),
      du_bo: day.length === 3,
      co_hao_dong: coDong(bang, day),
      khong_tinh_hao_bien: cu.length >= 2 ? { thanh_phan: cu, du_bo: cu.length === 3 } : null,
    });
  }
  for (const g of TUONG_HINH) {
    if (!g.chi.every((c) => co(c, true))) continue;
    kq.push({
      nhom: g.chi.join(' '),
      loai: 'Tương hình',
      ten: g.ten,
      thanh_phan: thanhPhan(bang, g.chi),
      du_bo: true,
      co_hao_dong: coDong(bang, g.chi),
      khong_tinh_hao_bien: g.chi.every((c) => co(c, false)) ? { thanh_phan: [...g.chi], du_bo: true } : null,
    });
  }
  for (const chi of TU_HINH) {
    const dat = (keBien) => {
      const ds = nguonCua(bang, chi, keBien);
      const soHao = ds.filter((n) => n.laHao).length;
      return soHao >= 2 || (soHao >= 1 && ds.some((n) => !n.laHao));
    };
    if (!dat(true)) continue;
    kq.push({
      nhom: chi,
      loai: 'Tự hình',
      ten: `${chi} tự hình`,
      thanh_phan: thanhPhan(bang, [chi]),
      du_bo: true,
      co_hao_dong: coDong(bang, [chi]),
      khong_tinh_hao_bien: dat(false) ? { thanh_phan: [chi], du_bo: true } : null,
    });
  }
  return kq;
}

/** Lục hại: cặp chi tương hại có mặt trong 6 hào, hào biến, nhật thần, nguyệt kiến. */
export function lucHai(hao, ctx) {
  const bang = thuNguon(hao, ctx);
  const kq = [];
  for (const cap of LUC_HAI) {
    if (!cap.every((c) => nguonCua(bang, c, true).length > 0)) continue;
    kq.push({
      cap: cap.join(' '),
      thanh_phan: thanhPhan(bang, cap),
      co_hao_dong: coDong(bang, cap),
      khong_tinh_hao_bien: cap.every((c) => nguonCua(bang, c, false).length > 0),
    });
  }
  return kq;
}

/**
 * Lục hợp, lục xung giữa các hào trong quẻ: hào quẻ chủ với nhau, hào biến với hào quẻ chủ ở vị trí khác,
 * hào biến với hào biến. Quan hệ giữa hào động và chính hào biến của nó đã có ở hao[].bien.hoa_hop, hoa_xung.
 */
export function hopXungHao(hao) {
  const ds = [];
  for (const h of hao) ds.push({ ten: `Hào ${h.vi_tri}`, vi_tri: h.vi_tri, hao_bien: false, chi: h.chi, dong: h.dong });
  for (const h of hao) if (h.bien) ds.push({ ten: `Hào biến ${h.vi_tri}`, vi_tri: h.vi_tri, hao_bien: true, chi: h.bien.chi, dong: true });
  const kq = [];
  for (let i = 0; i < ds.length; i++) {
    for (let j = i + 1; j < ds.length; j++) {
      const a = ds[i];
      const b = ds[j];
      if (a.vi_tri === b.vi_tri) continue;
      const loai = chiHop(a.chi, b.chi) ? 'Lục hợp' : chiXung(a.chi, b.chi) ? 'Lục xung' : null;
      if (!loai) continue;
      kq.push({
        loai,
        cap: `${a.chi} ${b.chi}`,
        hao: [a.vi_tri, b.vi_tri].sort((x, y) => x - y),
        thanh_phan: [a, b],
        co_hao_dong: a.dong || b.dong,
      });
    }
  }
  return kq;
}
