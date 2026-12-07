// Lớp Bát Tự: tứ trụ chuẩn Việt Nam từ lib/lich, phán bàn bằng engine Zhenyi-bazi (tứ trụ đưa vào engine qua cổng nhập tứ trụ).
// Hàm thuần: không đọc đồng hồ máy, không gọi mạng. Đầu ra JSON "bat-tu/1", không còn chữ Hán.

import { CAN, CHI, thoiDiemTietKhi, TEN_TIET_KHI, isoDiaPhuong, msTuJd } from '../lich/index.js';
import { lapLaSoZhenyi, QUY_TAC_THAN_SAT, PHIEN_BAN_ZHENYI } from './zhenyi.js';
import { tinhKhoiVan } from './khoi-van.js';
import {
  LoiBatTu, kiemTraKhongChuHan, tra, tenTru, nhanNut, dichTenCauTruc,
  CAN as CAN_TU_HAN, CHI as CHI_TU_HAN, NGU_HANH, AM_DUONG, THAP_THAN, TRUONG_SINH, LOAI_TANG_CAN, NAP_AM, TIET_KHI,
  THAN_SAT, LOAI_CONG, TRANG_THAI_CONG, QUY_THUOC, DO_TIN_CAY, HUONG_CONG, CHINH_PHAN, TRANG_THAI_GOC, SUC_GOC,
  QUAN_HE, HIEU_UNG_TUE_VAN, LOAI_DAN_DONG, PHAM_VI_DAN_DONG, TRANG_THAI_TAI_HIEN, TANG_TUE_VAN, DAI_HAN,
} from './tu-dien.js';

export { LoiBatTu } from './tu-dien.js';
export const SCHEMA_VERSION = 'bat-tu/1';

const TRU = [['year', 'nam'], ['month', 'thang'], ['day', 'ngay'], ['hour', 'gio']];
const HANH_KHOA = { 金: 'kim', 木: 'moc', 水: 'thuy', 火: 'hoa', 土: 'tho' };
const GIO_CHI = { 子: '23:00 đến 01:00', 丑: '01:00 đến 03:00', 寅: '03:00 đến 05:00', 卯: '05:00 đến 07:00', 辰: '07:00 đến 09:00', 巳: '09:00 đến 11:00', 午: '11:00 đến 13:00', 未: '13:00 đến 15:00', 申: '15:00 đến 17:00', 酉: '17:00 đến 19:00', 戌: '19:00 đến 21:00', 亥: '21:00 đến 23:00' };

// Ngũ hành của 10 thiên can theo thứ tự Giáp, Ất, Bính, Đinh, Mậu, Kỷ, Canh, Tân, Nhâm, Quý.
const HANH_CUA_CAN = ['Mộc', 'Mộc', 'Hỏa', 'Hỏa', 'Thổ', 'Thổ', 'Kim', 'Kim', 'Thủy', 'Thủy'];
const TEN_TRU_VN = { nam: 'năm', thang: 'tháng', ngay: 'ngày', gio: 'giờ' };
// Bản gọn giữ tối đa bấy nhiêu dẫn động tuế vận.
const GIOI_HAN_DAN_DONG = 8;

const p2 = (n) => String(n).padStart(2, '0');

/** Đọc một trụ "Canh Ngọ" (nhận "Tị", không dấu "canh ngo" khi không nhập nhầm Tý/Tỵ). Trả {can, chi} chỉ số. */
export function docTru(chuoi) {
  const tach = String(chuoi || '').trim().split(/\s+/);
  if (tach.length !== 2) throw new LoiBatTu('tru_khong_hop_le', `Trụ "${chuoi}" phải gồm can và chi, ví dụ "Canh Ngọ".`);
  const chuan = (s) => s.normalize('NFC').toLowerCase();
  const can = CAN.findIndex((c) => chuan(c) === chuan(tach[0]));
  const bietDanh = { 'tị': 'Tỵ' };
  const chiTen = bietDanh[chuan(tach[1])] ?? tach[1];
  const chi = CHI.findIndex((c) => chuan(c) === chuan(chiTen));
  if (can < 0 || chi < 0) throw new LoiBatTu('tru_khong_hop_le', `Không nhận diện được trụ "${chuoi}". Viết đủ dấu, ví dụ "Canh Ngọ", "Đinh Tỵ", "Giáp Tý".`);
  if (can % 2 !== chi % 2) throw new LoiBatTu('tru_khong_hop_le', `"${chuoi}" không thuộc lục thập hoa giáp (can và chi phải cùng âm dương).`);
  return { can, chi };
}

const thapThan = (s) => tra(THAP_THAN, s);
const danhSachThanSat = (ds) => (ds ?? []).map((x) => tra(THAN_SAT, x));

function moTaTangCan(ds) {
  return (ds ?? []).map((h) => ({ can: tra(CAN_TU_HAN, h.stem), loai: tra(LOAI_TANG_CAN, h.label), ngu_hanh: tra(NGU_HANH, h.element), thap_than: thapThan(h.shi_shen) }));
}

function moTaTuTru(c) {
  const b = c.bazi;
  const out = {};
  for (const [k, vn] of TRU) {
    const p = b[`${k}_pillar`];
    out[vn] = {
      ten: `${tra(CAN_TU_HAN, p.heavenly_stem)} ${tra(CHI_TU_HAN, p.earthly_branch)}`,
      can: tra(CAN_TU_HAN, p.heavenly_stem),
      chi: tra(CHI_TU_HAN, p.earthly_branch),
      ngu_hanh_can: HANH_CUA_CAN[CAN.indexOf(tra(CAN_TU_HAN, p.heavenly_stem))] ?? null,
      thap_than_can: k === 'day' ? 'Nhật Chủ' : thapThan(c.shi_shen[`${k}_stem`]),
      thap_than_chi: thapThan(c.shi_shen[`${k}_branch`]),
      tang_can: moTaTangCan(c.hidden_stems[k]),
      nap_am: tra(NAP_AM, c.nayin[k]),
      truong_sinh_nhat_chu: tra(TRUONG_SINH, c.xing_yun[k]),
      tu_toa: tra(TRUONG_SINH, c.zi_zuo[k]),
      tuan_khong: Array.from(c.kong_wang[k] || '').map((x) => tra(CHI_TU_HAN, x)),
      than_sat: danhSachThanSat(c.shen_sha[k]),
    };
  }
  return out;
}

function moTaGiaoVanQuyTac(r) {
  if (!r || !r.term) return null;
  const n = r.traditional_count_days;
  const lech = n === 0 ? 'đúng ngày' : n < 0 ? `trước ${Math.abs(n)} ngày` : `sau ${n} ngày`;
  return {
    hanh_nap_am_nam: tra(NGU_HANH, r.element),
    tiet_khi: tra(TIET_KHI, r.term),
    so_ngay_truyen_thong: n,
    so_ngay_lech_lich: r.calendar_offset_days,
    gio: tra(CHI_TU_HAN, r.hour_branch),
    khung_gio: GIO_CHI[r.hour_branch] ?? null,
    mo_ta: `Mệnh nạp âm ${tra(NGU_HANH, r.element)}: giao vận ${tra(TIET_KHI, r.term)} ${lech} (đếm cả ngày tiết khí), giờ ${tra(CHI_TU_HAN, r.hour_branch)}; 5 năm một lần giao (can vận sang chi vận), 10 năm một đại vận.`,
  };
}

/** Ngày giao vận theo tiết khí giờ Việt Nam (lớp lịch) thay cho ngày engine tính theo giờ Bắc Kinh. */
function ngayGiaoVanVN(ev, muiGio) {
  if (!ev) return null;
  const idx = TEN_TIET_KHI.indexOf(TIET_KHI[ev.term]);
  if (idx < 0) return null;
  const jd = thoiDiemTietKhi(ev.year, idx);
  const iso = isoDiaPhuong(msTuJd(jd), muiGio);
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + Number(ev.calendar_offset_days || 0)));
  const ngay = `${t.getUTCFullYear()}-${p2(t.getUTCMonth() + 1)}-${p2(t.getUTCDate())}`;
  return { ngay, gio: tra(CHI_TU_HAN, ev.hour_branch), khung_gio: GIO_CHI[ev.hour_branch] ?? null, tiet_khi: tra(TIET_KHI, ev.term), thoi_diem_tiet_khi: iso, ngay_engine: ev.date };
}

function moTaLuuNien(ln, dy) {
  return {
    nam: ln.year,
    can_chi: tenTru(ln.ganzhi),
    tuoi_mu: Number(String(ln.age || '').replace(/\D/g, '')) || null,
    dai_van: dy ? tenTru(dy.pillar) : null,
    giai_doan: ln.active_dayun_component === 'stem' ? `Can vận ${tra(CAN_TU_HAN, ln.active_dayun_value)}` : `Chi vận ${tra(CHI_TU_HAN, ln.active_dayun_value)}`,
    nam_giao_van: !!ln.is_transition_year,
    thap_than_can: thapThan(ln.stem_shi_shen),
    thap_than_chi: thapThan(ln.branch_shi_shen),
    nap_am: tra(NAP_AM, ln.nayin),
    than_sat: danhSachThanSat(ln.shen_sha),
  };
}

function boTraNut(bj) {
  const map = new Map((bj.facts?.nodes ?? []).map((n) => [n.id, n.char]));
  return (id) => nhanNut(id, map.get(id));
}

function moTaCong(g, nut) {
  if (!g) return null;
  return {
    ma: g.id,
    ma_luat: g.ruleId ?? null,
    ten: dichTenCauTruc(g.title),
    loai: tra(LOAI_CONG, g.type),
    trang_thai: tra(TRANG_THAI_CONG, g.status),
    cap: g.gong_level ?? null,
    diem_xep_hang: g.rank_score ?? null,
    chu_the: (g.actorNodes ?? []).map(nut),
    doi_tuong: (g.targetNodes ?? []).map(nut),
    ...(JSON.stringify(g.resultNodes ?? []) !== JSON.stringify(g.targetNodes ?? []) ? { ket_qua: (g.resultNodes ?? []).map(nut) } : {}),
    quy_thuoc: g.ownership ? { ket_qua: tra(QUY_THUOC, g.ownership.result), do_tin_cay: tra(DO_TIN_CAY, g.ownership.confidence) } : null,
    huong_lam_cong: g.gongDirection !== undefined ? tra(HUONG_CONG, g.gongDirection) : null,
    chinh_phan: g.zhengFan ? tra(CHINH_PHAN, g.zhengFan) : null,
  };
}

function moTaPhanBan(bj, dayDu) {
  const nut = boTraNut(bj);
  const daIn = new Set([bj.mainline?.primary?.id, bj.mainline?.secondary?.id]);
  const hopLe = (bj.gong_paths ?? []).filter((g) => dayDu || ((g.status === 'effective' || g.status === 'conditional') && !daIn.has(g.id)));
  const quanHe = (bj.relations ?? []).filter((r) => dayDu || !['generate', 'control'].includes(r.type));
  const out = {
    phien_ban_engine: bj.engine_version,
    phien_ban_quy_tac: bj.rule_version,
    chu_cong: moTaCong(bj.mainline?.primary, nut),
    thu_cong: moTaCong(bj.mainline?.secondary, nut),
    dong_chu_cong: !!bj.mainline?.co_primary,
    tuong_phap: bj.mainline?.primary?.type === 'xiang_fallback' ? null : moTaCong(bj.xiang?.primary, nut),
    so_duong_lam_cong: { tong: (bj.gong_paths ?? []).length, thanh_lap: (bj.gong_paths ?? []).filter((g) => g.status === 'effective').length, co_dieu_kien: (bj.gong_paths ?? []).filter((g) => g.status === 'conditional').length },
    cac_duong_lam_cong: (dayDu ? hopLe : hopLe.slice(0, 4)).map((g) => moTaCong(g, nut)),
    quan_he_nguyen_cuc: quanHe.map((r) => ({ ma: r.id, loai: tra(QUAN_HE, r.type), nut: (r.nodes ?? []).map(nut), ke_nhau: r.adjacent ?? null })),
    can_khi: (bj.roots ?? []).map((r) => ({
      nut: nut(r.stemNodeId),
      trang_thai: tra(TRANG_THAI_GOC, r.status),
      suc: tra(SUC_GOC, r.capacity_status),
      du_luc_phat_cong: !!r.actor_capable,
      so_goc_truc_tiep: (r.direct_root_strata ?? []).length,
      so_ngoai_vien: (r.external_support_strata ?? []).length,
      ...(dayDu ? { nut_goc_truc_tiep: (r.direct_source_nodes ?? []).map(nut), nut_ho_tro: (r.support_nodes ?? []).map(nut) } : {}),
    })),
    khi_the: {
      diem_ngu_hanh: Object.fromEntries(Object.entries(bj.qishi?.elementScore ?? {}).map(([k, v]) => [HANH_KHOA[k] ?? k, v])),
      the_troi: bj.qishi?.dominant ? {
        hanh: (bj.qishi.dominant.elements ?? []).map((e) => tra(NGU_HANH, e)),
        diem: bj.qishi.dominant.score,
        hanh_bi_che: tra(NGU_HANH, bj.qishi.dominant.targetElement),
        do_tin_cay: tra(DO_TIN_CAY, bj.qishi.dominant.confidence),
      } : null,
      so_nhom_the: (bj.qishi?.groups ?? []).length,
    },
    tue_van: null,
    ghi_chu: 'Engine quy tắc tất định, không do AI sinh. Tuế vận chỉ tái hiện chủ công của nguyên cục; xung hợp, mộ khố, căn khí cần người luận trọng tài. Ghi chú tự do chữ Hán của engine bị bỏ.',
  };
  const t = bj.timing;
  if (t) {
    const giuLai = (x) => x.layer !== 'liuyue';
    const tatCaDanDong = (t.triggers ?? []).filter(giuLai);
    const danDong = dayDu ? { giu: tatCaDanDong, biCat: false } : chonDanDong(tatCaDanDong);
    out.tue_van = {
      nam_xem: t.current_year,
      co_du_lieu: !!t.available,
      dai_van: t.dayun ? {
        thu_tu: t.dayun.index + 1,
        can_chi: tenTru(t.dayun.pillar),
        nam_bat_dau: t.dayun.start_year,
        tuoi_mu_bat_dau: t.dayun.start_age,
        dang_hanh: t.dayun.active_component === 'stem' ? `Can vận ${tra(CAN_TU_HAN, t.dayun.active_value)}` : `Chi vận ${tra(CHI_TU_HAN, t.dayun.active_value)}`,
      } : null,
      luu_nien: t.liunian ? { nam: t.liunian.year, can_chi: tenTru(t.liunian.ganzhi) } : null,
      dai_han: t.daxian?.primary ? { ten: tra(DAI_HAN, t.daxian.primary.label), tuoi_mu_hien_tai: t.daxian.current_virtual_age } : null,
      hieu_ung: tra(HIEU_UNG_TUE_VAN, t.effect),
      so_dan_dong: tatCaDanDong.length,
      dan_dong_bi_cat: danDong.biCat,
      dan_dong: danDong.giu.map((x) => ({
        tang: tra(TANG_TUE_VAN, x.layer),
        loai: tra(LOAI_DAN_DONG, x.type),
        ...(x.identity_type ? { the_dao_vi: tra(QUAN_HE, x.identity_type) } : {}),
        nut: x.targetNodeId ? nut(x.targetNodeId) : null,
        pham_vi: tra(PHAM_VI_DAN_DONG, x.scope),
      })),
      tai_hien_trang_thai: t.state_replay ? {
        co_du_lieu: !!t.state_replay.available,
        chu_cong_goc: t.state_replay.original ? dichTenCauTruc(t.state_replay.original.title) : null,
        giai_doan: (t.state_replay.snapshots ?? []).filter((s) => s.stage !== 'liuyue').map((s) => ({
          tang: tra(TANG_TUE_VAN, s.stage),
          trang_thai: tra(TRANG_THAI_TAI_HIEN, s.state),
          da_tiep_quan: !!s.engaged,
          so_thay_doi: (s.changes ?? []).length,
        })),
      } : null,
      ...(dayDu ? { quan_he_tue_van: (t.luck_relations ?? []).filter(giuLai).map((x) => ({ tang: tra(TANG_TUE_VAN, x.layer), loai: tra(QUAN_HE, x.type), nut: x.targetNodeId ? nut(x.targetNodeId) : null })) } : {}),
      ghi_chu: 'Không xuất lưu nguyệt (năm xem quy về mốc 01/07). Bên trong engine, ranh lưu niên và ngày giao vận theo tiết khí giờ Bắc Kinh.',
    };
  }
  return out;
}

/**
 * Chọn dẫn động cho bản gọn. Khi phải cắt: giữ trước mục "Đủ điều kiện ứng kỳ lớn", rồi tầng Lưu niên, rồi phần còn lại;
 * các mục được giữ in theo thứ tự gốc của engine.
 */
export function chonDanDong(ds, gioiHan = GIOI_HAN_DAN_DONG) {
  if (ds.length <= gioiHan) return { giu: ds, biCat: false };
  const uuTien = (x) => (x.scope === 'major_timing_eligible' ? 0 : x.layer === 'liunian' ? 1 : 2);
  const giu = ds.map((x, i) => ({ x, i }))
    .sort((a, b) => uuTien(a.x) - uuTien(b.x) || a.i - b.i)
    .slice(0, gioiHan)
    .sort((a, b) => a.i - b.i)
    .map((o) => o.x);
  return { giu, biCat: true };
}

// Tóm tắt một lá số để so phương án phụ với mặc định.
function tomTatLaSo(c) {
  const bj = c.blind_judgment;
  const nut = boTraNut(bj);
  const goc = (bj.roots ?? []).find((r) => r.stemNodeId === 'original.day.stem');
  return {
    tuTru: Object.fromEntries(TRU.map(([k, vn]) => [vn, `${tra(CAN_TU_HAN, c.bazi[`${k}_pillar`].heavenly_stem)} ${tra(CHI_TU_HAN, c.bazi[`${k}_pillar`].earthly_branch)}`])),
    chu: moTaCong(bj.mainline?.primary, nut),
    thu: moTaCong(bj.mainline?.secondary, nut),
    dong: !!bj.mainline?.co_primary,
    canKhi: goc ? { trang_thai: tra(TRANG_THAI_GOC, goc.status), du_luc_phat_cong: !!goc.actor_capable } : null,
  };
}

const tomTatCong = (g) => (g ? { ten: g.ten, loai: g.loai, trang_thai: g.trang_thai } : null);

function soCong(nhan, a, b) {
  if (!a && !b) return `${nhan}: cả hai đều không có.`;
  if (!a || !b) return `${nhan}: ${a ? `"${a.ten}"` : 'không có'} thành ${b ? `"${b.ten}"` : 'không có'}.`;
  if (a.ten !== b.ten) return `${nhan}: "${a.ten}" (${a.trang_thai}) thành "${b.ten}" (${b.trang_thai}).`;
  const khac = [];
  const ds = (x) => (x ?? []).join(', ') || 'không có';
  if (a.loai !== b.loai) khac.push(`loại ${a.loai} thành ${b.loai}`);
  if (a.trang_thai !== b.trang_thai) khac.push(`trạng thái ${a.trang_thai} thành ${b.trang_thai}`);
  if (ds(a.chu_the) !== ds(b.chu_the)) khac.push(`chữ làm công ${ds(a.chu_the)} thành ${ds(b.chu_the)}`);
  if (ds(a.doi_tuong) !== ds(b.doi_tuong)) khac.push(`chữ bị tác động ${ds(a.doi_tuong)} thành ${ds(b.doi_tuong)}`);
  if ((a.quy_thuoc?.ket_qua ?? null) !== (b.quy_thuoc?.ket_qua ?? null)) khac.push(`quy thuộc ${a.quy_thuoc?.ket_qua ?? 'không có'} thành ${b.quy_thuoc?.ket_qua ?? 'không có'}`);
  if ((a.chinh_phan ?? null) !== (b.chinh_phan ?? null)) khac.push(`${a.chinh_phan ?? 'không có'} thành ${b.chinh_phan ?? 'không có'}`);
  return khac.length ? `${nhan}: cùng tên "${a.ten}" nhưng khác: ${khac.join('; ')}.` : `${nhan}: không đổi ("${a.ten}", ${a.trang_thai}).`;
}

/** Liệt kê ngắn những gì phương án phụ khác mặc định: trụ nào đổi, chủ công, thứ công, căn khí can ngày. */
function lietKeKhacBiet(md, pa) {
  const out = [];
  for (const k of ['nam', 'thang', 'ngay', 'gio']) {
    if (md.tuTru[k] !== pa.tuTru[k]) out.push(`Trụ ${TEN_TRU_VN[k]}: ${md.tuTru[k]} thành ${pa.tuTru[k]}.`);
  }
  out.push(soCong('Chủ công', md.chu, pa.chu));
  out.push(soCong('Thứ công', md.thu, pa.thu));
  if (md.dong !== pa.dong) out.push(`Đồng chủ công: ${md.dong ? 'có' : 'không'} thành ${pa.dong ? 'có' : 'không'}.`);
  const ck = (x) => (x ? `${x.trang_thai}, ${x.du_luc_phat_cong ? 'đủ' : 'không đủ'} lực phát công` : 'không có dữ liệu');
  if (ck(md.canKhi) !== ck(pa.canKhi)) out.push(`Căn khí can ngày: ${ck(md.canKhi)} thành ${ck(pa.canKhi)}.`);
  return out;
}

/**
 * Lập lá số Bát Tự.
 * @param {object} dv
 * @param {object} [dv.lich] kết quả lapLich (chế độ ngày giờ)
 * @param {string[]|Array<{can:number,chi:number}>} [dv.tuTru] 4 trụ (chế độ nhập tứ trụ)
 * @param {number} [dv.namSinh] chế độ tứ trụ: năm can chi (theo Lập Xuân) của trụ năm
 * @param {number} [dv.tuoiKhoiVan] chế độ tứ trụ: hư tuế khởi vận 1..10
 * @param {'nam'|'nu'} dv.gioiTinh
 * @param {number} [dv.namXem]
 * @param {boolean} [dv.dayDu]
 */
export function lapBatTu(dv) {
  if (!['nam', 'nu'].includes(dv.gioiTinh)) throw new LoiBatTu('thieu_gioi_tinh', 'Cần giới tính nam hoặc nu.');
  const gioiTinh = dv.gioiTinh === 'nam' ? 'male' : 'female';
  let namXem = null;
  if (dv.namXem != null) {
    namXem = Number(dv.namXem);
    if (!Number.isInteger(namXem) || namXem < 1601 || namXem > 2199) throw new LoiBatTu('nam_xem_khong_hop_le', 'Năm xem phải là số nguyên từ 1601 đến 2199.');
  }
  const thoiDiemXem = namXem != null ? `${String(namXem).padStart(4, '0')}-07-01T12:00:00+07:00` : null;
  const canhBao = [];
  const lich = dv.lich ?? null;
  let tuTru;
  let namSinh;
  let tuoiKhoiVan = null;
  let khoiVan = null;
  let kiemTraNamSinh = true;
  let muiGio = 7;

  if (lich) {
    tuTru = ['nam', 'thang', 'ngay', 'gio'].map((k) => ({ can: CAN.indexOf(lich.tu_tru[k].can), chi: CHI.indexOf(lich.tu_tru[k].chi) }));
    muiGio = lich.mui_gio.iana ?? lich.mui_gio.offset_phut / 60;
    namSinh = Number(lich.duong_lich.ngay.slice(0, 4));
    khoiVan = tinhKhoiVan(lich, gioiTinh, muiGio);
    tuoiKhoiVan = khoiVan.manh_phai.tuoi_mu;
    if (khoiVan.manh_phai.bi_kep) {
      canhBao.push({ ma: 'tuoi_khoi_van_bi_kep', noi_dung: `Số ngày lịch tới tiết lệnh cho hư tuế ${tuoiMu(khoiVan)} ngoài khoảng 1 đến 10; engine Manh Phái kẹp về ${tuoiKhoiVan}.` });
    }
    const khopNam = (namSinh - 4) % 10 === tuTru[0].can && (namSinh - 4) % 12 === tuTru[0].chi;
    if (!khopNam) {
      kiemTraNamSinh = false;
      canhBao.push({ ma: 'sinh_truoc_lap_xuan_nam_duong', noi_dung: `Sinh trong năm dương lịch ${namSinh} nhưng trước Lập Xuân (trụ năm ${lich.tu_tru.nam.ten}). Engine Manh Phái tính hư tuế và năm khởi vận theo năm dương lịch ${namSinh} (giống chế độ ngày giờ của engine); đã giữ cách này.` });
    }
  } else {
    if (!Array.isArray(dv.tuTru) || dv.tuTru.length !== 4) throw new LoiBatTu('tru_khong_hop_le', 'Cần đúng 4 trụ: năm, tháng, ngày, giờ.');
    tuTru = dv.tuTru.map((t) => (typeof t === 'string' ? docTru(t) : t));
    namSinh = dv.namSinh ?? null;
    if (namSinh != null) {
      if (!Number.isInteger(namSinh)) throw new LoiBatTu('nam_sinh_khong_hop_le', 'Năm sinh phải là số nguyên.');
      if (((namSinh - 4) % 10 + 10) % 10 !== tuTru[0].can || ((namSinh - 4) % 12 + 12) % 12 !== tuTru[0].chi) {
        throw new LoiBatTu('nam_sinh_khong_khop', `Năm ${namSinh} không phải năm ${CAN[tuTru[0].can]} ${CHI[tuTru[0].chi]}. Nhập năm can chi theo Lập Xuân của trụ năm.`);
      }
    }
    if (dv.tuoiKhoiVan != null) {
      tuoiKhoiVan = Number(dv.tuoiKhoiVan);
      if (!Number.isInteger(tuoiKhoiVan) || tuoiKhoiVan < 1 || tuoiKhoiVan > 10) throw new LoiBatTu('tuoi_khoi_van_khong_hop_le', 'Hư tuế khởi vận phải là số nguyên 1 đến 10.');
      if (namSinh == null) throw new LoiBatTu('thieu_nam_sinh', 'Nhập --tuoi-khoi-van thì cần --birth-year.');
    }
    canhBao.push({ ma: 'nhap_tu_tru', noi_dung: 'Nhập thẳng tứ trụ: không có thời điểm sinh nên không kiểm được tiết khí, giờ sinh, và không tự tính được tuổi khởi vận.' });
    if (namSinh == null) canhBao.push({ ma: 'thieu_nam_sinh', noi_dung: 'Không có năm sinh: đại vận không có năm, tuổi; không xét được lưu niên.' });
    else if (tuoiKhoiVan == null) canhBao.push({ ma: 'thieu_tuoi_khoi_van', noi_dung: 'Không có hư tuế khởi vận (--tuoi-khoi-van): đại vận không có năm, tuổi; không xét được lưu niên.' });
  }

  // Nhớ kết quả theo tứ trụ: hai phương án phụ có thể trùng tứ trụ (ví dụ doi_ngay_23 và ngay_ke).
  const daLap = new Map();
  const laSo = (tt) => {
    const khoa = tt.map((t) => `${t.can}.${t.chi}`).join('|');
    if (!daLap.has(khoa)) daLap.set(khoa, lapLaSoZhenyi({ tuTru: tt, gioiTinh, namSinh: namSinh ?? undefined, tuoiKhoiVan: tuoiKhoiVan ?? undefined, kiemTraNamSinh, thoiDiemXem }));
    return daLap.get(khoa);
  };
  const c = laSo(tuTru);
  const bj = c.blind_judgment;
  if (bj?.ok === false) throw new LoiBatTu('engine_loi', 'Engine phán bàn trả lỗi.');

  // Đại vận
  const lechGiaoVan = [];
  const daiVan = (c.da_yun ?? []).slice(0, dv.dayDu ? undefined : 10).map((dy) => {
    const gv = dy.start_event ? ngayGiaoVanVN(dy.start_event, muiGio) : null;
    const gvChi = dy.stem_to_branch_event ? ngayGiaoVanVN(dy.stem_to_branch_event, muiGio) : null;
    for (const x of [gv, gvChi]) if (x && x.ngay !== x.ngay_engine) lechGiaoVan.push(`${x.ngay} (engine ${x.ngay_engine})`);
    const boNgayEngine = (x) => (x ? `${x.ngay} giờ ${x.gio}` : null);
    return {
      thu_tu: dy.index,
      can_chi: tenTru(dy.pillar),
      tuoi_mu_bat_dau: dy.start_age,
      nam_bat_dau: dy.start_year,
      thap_than_can: thapThan(dy.stem_shi_shen),
      thap_than_chi: thapThan(dy.branch_shi_shen),
      nap_am: tra(NAP_AM, dy.nayin),
      giao_van: boNgayEngine(gv),
      chuyen_chi_van: boNgayEngine(gvChi),
      than_sat: danhSachThanSat(dy.shen_sha),
      ...(dv.dayDu ? { luu_nien: (dy.liu_nian ?? []).map((ln) => moTaLuuNien(ln, dy)) } : {}),
    };
  });
  const gvDau = c.da_yun?.[0]?.start_event ? ngayGiaoVanVN(c.da_yun[0].start_event, muiGio) : null;
  if (lich && gvDau && gvDau.ngay < lich.duong_lich.ngay) {
    canhBao.push({ ma: 'giao_van_truoc_ngay_sinh', noi_dung: `Mốc giao vận của đại vận 1 (${gvDau.ngay}) nằm trước ngày sinh (${lich.duong_lich.ngay}). Đây là hệ quả của quy tắc engine, không phải lỗi tính: hư tuế khởi vận là ${tuoiKhoiVan} nên đại vận 1 tính từ chính năm sinh, và mốc giao vận năm đó (theo hành nạp âm năm sinh) rơi trước ngày sinh. Hiểu là người này ở trong đại vận 1 từ lúc sinh; mốc đổi vận đầu tiên có thật là chuyen_chi_van của đại vận 1.` });
  }
  if (lechGiaoVan.length) {
    canhBao.push({ ma: 'ngay_giao_van_khac_engine', noi_dung: `Ngày giao vận theo tiết khí giờ Việt Nam khác ngày engine tính theo giờ Bắc Kinh: ${lechGiaoVan.join('; ')}. Đầu ra dùng ngày theo giờ Việt Nam; phần tuế vận của engine dùng ngày của engine.` });
  }

  // Lưu niên năm xem
  let luuNien = null;
  if (namXem != null) {
    for (const dy of c.da_yun ?? []) {
      const ln = (dy.liu_nian ?? []).find((x) => Number(x.year) === namXem);
      if (ln) { luuNien = moTaLuuNien(ln, dy); break; }
    }
    if (!luuNien) {
      const cc = `${CAN[((namXem - 4) % 10 + 10) % 10]} ${CHI[((namXem - 4) % 12 + 12) % 12]}`;
      luuNien = { nam: namXem, can_chi: cc, tuoi_mu: namSinh ? namXem - namSinh + 1 : null, dai_van: null, ghi_chu: 'Năm xem nằm ngoài các đại vận đã lập (chưa khởi vận hoặc thiếu dữ liệu khởi vận).' };
    }
  }

  // Thần sát
  const tenTimThay = new Set();
  for (const [k] of TRU) for (const x of c.shen_sha[k] ?? []) tenTimThay.add(x);

  // Phương án phụ của lớp lịch: tứ trụ kèm tóm tắt chủ công, thứ công, căn khí can ngày và danh sách khác biệt so với mặc định.
  // Tóm tắt chỉ để biết có khác hay không; muốn mô tả khác biệt cụ thể phải chạy lại lệnh ở cach_lap_day_du.
  const phuongAnPhu = {};
  if (lich) {
    const CACH_LAP = {
      doi_ngay_23: 'Chạy lại với --doi-ngay 23.',
      doi_ngay_00: 'Chạy lại với --doi-ngay 00.',
      gio_dong_ho: 'Chạy lại với --gio dong-ho.',
      gio_mat_troi: 'Chạy lại với --gio mat-troi.',
    };
    const macDinh = tomTatLaSo(c);
    for (const [ten, pa] of Object.entries(lich.phuong_an_phu ?? {})) {
      const tt = ['nam', 'thang', 'ngay', 'gio'].map((k) => ({ can: CAN.indexOf(pa.tu_tru[k].can), chi: CHI.indexOf(pa.tu_tru[k].chi) }));
      const tomTat = pa.khac_mac_dinh ? tomTatLaSo(laSo(tt)) : null;
      const { ghi_chu: _g, ...paGon } = pa;
      let cachLap = CACH_LAP[ten];
      if (ten === 'ngay_ke') {
        const [ngayGoiY, gioGoiY] = pa.gio_dong_ho_goi_y.split(' ');
        cachLap = `Chạy lại với --date ${ngayGoiY} --time ${gioGoiY} (ngày dương lịch: bỏ --lunar, --leap nếu có; giữ các cờ còn lại).`;
      }
      phuongAnPhu[ten] = {
        ...paGon,
        chu_cong: tomTat ? tomTatCong(tomTat.chu) : null,
        dong_chu_cong: tomTat ? tomTat.dong : null,
        thu_cong: tomTat ? tomTatCong(tomTat.thu) : null,
        can_khi_can_ngay: tomTat ? tomTat.canKhi : null,
        khac_biet: tomTat ? lietKeKhacBiet(macDinh, tomTat) : [],
        cach_lap_day_du: cachLap,
      };
    }
  }

  const qr = c.jiaoyun?.rule ?? null;
  const out = {
    schema_version: SCHEMA_VERSION,
    dau_vao: {
      che_do: lich ? 'ngay_gio' : 'tu_tru',
      gioi_tinh: dv.gioiTinh,
      nam_xem: namXem,
      ...(lich ? {} : { tu_tru: tuTru.map((t) => `${CAN[t.can]} ${CHI[t.chi]}`), nam_sinh: namSinh, tuoi_khoi_van: tuoiKhoiVan }),
    },
    nguon: {
      engine: `Zhenyi-bazi ${PHIEN_BAN_ZHENYI} (MIT, ZhenYi); ${lich ? 'tứ trụ do lớp lịch Việt Nam tính, đưa vào engine qua cổng nhập tứ trụ' : 'tứ trụ do người dùng nhập thẳng'}`,
      lich: lich ? 'lib/lich (lich/1)' : null,
    },
    lich: lich ? (({ canh_bao: _cb, phuong_an_phu: _pa, ...con }) => con)(lich) : null,
    tu_tru: moTaTuTru(c),
    nhat_chu: { can: tra(CAN_TU_HAN, c.day_master.stem), ngu_hanh: tra(NGU_HANH, c.day_master.element), am_duong: tra(AM_DUONG, c.day_master.yin_yang) },
    ngu_hanh_dem: { kim: c.five_elements.metal, moc: c.five_elements.wood, thuy: c.five_elements.water, hoa: c.five_elements.fire, tho: c.five_elements.earth, cach_dem: '4 thiên can và bản khí 4 địa chi' },
    cung_phu: {
      thai_nguyen: { can_chi: tenTru(c.taiyuan), nap_am: tra(NAP_AM, c.taiyuan_nayin) },
      menh_cung: { can_chi: tenTru(c.minggong), nap_am: tra(NAP_AM, c.minggong_nayin) },
      than_cung: { can_chi: tenTru(c.shenggong), nap_am: tra(NAP_AM, c.shenggong_nayin) },
      thai_tuc: { can_chi: tenTru(c.taixi), nap_am: tra(NAP_AM, c.taixi_nayin) },
    },
    than_sat: {
      so_ten_tim_thay: tenTimThay.size,
      bo_quy_tac: { so_quy_tac: QUY_TAC_THAN_SAT.length, so_ten: new Set(QUY_TAC_THAN_SAT.map((r) => r.name)).size },
      ghi_chu: 'Danh sách theo từng trụ nằm ở tu_tru.*.than_sat. Lấy theo bộ quy tắc của engine; thần sát có nhiều dị bản giữa các trường phái.',
    },
    khoi_van: {
      ...(khoiVan ?? { ghi_chu: 'Chế độ nhập tứ trụ: không tính được khoảng cách tới tiết lệnh.' }),
      hu_tue_dua_vao_engine: tuoiKhoiVan,
      nam_khoi_van: namSinh && tuoiKhoiVan ? namSinh + tuoiKhoiVan - 1 : null,
      quy_tac_giao_van: moTaGiaoVanQuyTac(qr),
    },
    dai_van: daiVan,
    luu_nien: luuNien,
    ...(dv.dayDu ? { tieu_van: (c.xiao_yun ?? []).map(tenTru) } : {}),
    phan_ban: moTaPhanBan(bj, !!dv.dayDu),
    canh_bao: [...(lich ? lich.canh_bao : []), ...canhBao],
    phuong_an_phu: phuongAnPhu,
  };
  if (namXem != null) out.dau_vao.moc_nam_xem = `${namXem}-07-01 12:00 giờ Việt Nam (truyền vào options.now của engine)`;
  return kiemTraKhongChuHan(out);
}

const tuoiMu = (kv) => {
  const d = kv.manh_phai.so_ngay_lich;
  return Math.floor(d / 3) + (d % 3 >= 2 ? 1 : 0);
};
