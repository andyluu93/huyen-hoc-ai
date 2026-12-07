// Bát cung Kinh Phòng: cung quẻ, thế hệ, Thế Ứng, nạp giáp, lục thân.
// Dựng bảng 64 quẻ bằng thuật toán biến hào từ 8 quẻ thuần, không chép tay.

import {
  BAT_QUAI, QUAI_THEO_MA, NAP_GIAP, TEN_QUE, THE_HE, HANH_CUA_CHI, DIA_CHI, SINH, KHAC,
} from './du-lieu.js';

const dao = (ma, viTri) => ma.split('').map((c, i) => (viTri.includes(i + 1) ? (c === '1' ? '0' : '1') : c)).join('');

// Vị trí hào bị đổi (so với quẻ thuần) và vị trí Thế cho từng thế hệ.
// Nhất thế đến Ngũ thế: lần lượt đổi hào 1, 1-2, ..., 1-5. Du hồn: Ngũ thế đổi lại hào 4.
// Quy hồn: Du hồn trả nội quái về quái gốc, nên chỉ còn hào 5 khác quẻ thuần.
const BIEN_THEO_THE_HE = [[], [1], [1, 2], [1, 2, 3], [1, 2, 3, 4], [1, 2, 3, 4, 5], [1, 2, 3, 5], [5]];
const THE_THEO_THE_HE = [6, 1, 2, 3, 4, 5, 4, 3];

function dungBang() {
  const bang = new Map();
  for (const [cung, q] of Object.entries(BAT_QUAI)) {
    const thuan = q.ma + q.ma;
    BIEN_THEO_THE_HE.forEach((viTri, theHe) => {
      const ma = dao(thuan, viTri);
      const the = THE_THEO_THE_HE[theHe];
      bang.set(ma, { cung, ngu_hanh_cung: q.hanh, the_he: THE_HE[theHe], the, ung: the > 3 ? the - 3 : the + 3 });
    });
  }
  if (bang.size !== 64) throw new Error('Bảng bát cung không đủ 64 quẻ');
  return bang;
}

const BANG = dungBang();

export function lucThanCua(hanhHao, hanhCung) {
  if (hanhHao === hanhCung) return 'Huynh Đệ';
  if (SINH[hanhHao] === hanhCung) return 'Phụ Mẫu';
  if (SINH[hanhCung] === hanhHao) return 'Tử Tôn';
  if (KHAC[hanhCung] === hanhHao) return 'Thê Tài';
  if (KHAC[hanhHao] === hanhCung) return 'Quan Quỷ';
  throw new Error(`Không xác định được lục thân: ${hanhHao} / ${hanhCung}`);
}

export function napGiap(ma) {
  const ha = QUAI_THEO_MA[ma.slice(0, 3)];
  const thuong = QUAI_THEO_MA[ma.slice(3)];
  const noi = NAP_GIAP[ha].noi;
  const ngoai = NAP_GIAP[thuong].ngoai;
  return [0, 1, 2, 3, 4, 5].map((i) => {
    const [can, chis] = i < 3 ? noi : ngoai;
    const chi = chis[i % 3];
    return { can, chi, ngu_hanh: HANH_CUA_CHI[DIA_CHI.indexOf(chi)] };
  });
}

// Lục xung khi ba cặp hào (1,4), (2,5), (3,6) đều xung; lục hợp khi đều hợp.
const xung = (a, b) => (DIA_CHI.indexOf(a) + 6) % 12 === DIA_CHI.indexOf(b);
const hop = (a, b) => (DIA_CHI.indexOf(a) + DIA_CHI.indexOf(b)) % 12 === 1;
export { xung as chiXung, hop as chiHop };

/** Thông tin tĩnh của một quẻ theo mã 6 ký tự từ dưới lên. hanhCungLucThan: hành cung dùng tính lục thân (mặc định cung của chính quẻ). */
export function thongTinQue(ma, hanhCungLucThan) {
  if (!/^[01]{6}$/.test(ma)) throw new Error(`Mã quẻ không hợp lệ: ${ma}`);
  const ha = QUAI_THEO_MA[ma.slice(0, 3)];
  const thuong = QUAI_THEO_MA[ma.slice(3)];
  const cung = BANG.get(ma);
  const hanhLT = hanhCungLucThan ?? cung.ngu_hanh_cung;
  const nap = napGiap(ma);
  const loai = [];
  if ([0, 1, 2].every((i) => xung(nap[i].chi, nap[i + 3].chi))) loai.push('Lục xung');
  if ([0, 1, 2].every((i) => hop(nap[i].chi, nap[i + 3].chi))) loai.push('Lục hợp');
  if (cung.the_he === 'Du hồn' || cung.the_he === 'Quy hồn') loai.push(cung.the_he);
  return {
    ten: TEN_QUE[`${thuong}|${ha}`],
    ma,
    thuong_quai: thuong,
    ha_quai: ha,
    cung: cung.cung,
    ngu_hanh_cung: cung.ngu_hanh_cung,
    the_he: cung.the_he,
    the: cung.the,
    ung: cung.ung,
    loai,
    hao: nap.map((h, i) => ({
      vi_tri: i + 1,
      am_duong: ma[i] === '1' ? 'dương' : 'âm',
      can: h.can,
      chi: h.chi,
      ngu_hanh: h.ngu_hanh,
      luc_than: lucThanCua(h.ngu_hanh, hanhLT),
    })),
  };
}

export function maQueThuan(cung) {
  return BAT_QUAI[cung].ma + BAT_QUAI[cung].ma;
}

/** Quẻ hỗ: hào 2-3-4 làm nội quái, hào 3-4-5 làm ngoại quái. */
export function maQueHo(ma) {
  return ma.slice(1, 4) + ma.slice(2, 5);
}

export function tatCaMaQue() {
  return [...BANG.keys()];
}
