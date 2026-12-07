// Quy ước lịch riêng cho Kinh Dịch: nối lớp lịch lib/lich/ (không sửa) với đầu vào của lapQue.
// Căn cứ: trả lời của P (người luận quẻ anh tham vấn) ngày 07/12/2026 (giờ đồng hồ; nguyệt kiến và số tháng Mai Hoa theo tiết khí;
// số ngày Mai Hoa là ngày âm lịch) và anh chốt ngày 08/12/2026 (đổi ngày lúc 23:00 như bản cũ).
// Chi tiết: docs/05_kinh-dich-hoi-dong.md mục 1. Hàm thuần, không đọc đồng hồ máy.

import { lapLich, LoiLich } from '../lich/index.js';
import { TEN_TIET_KHI, kinhDoCuaTietKhi } from '../lich/tiet-khi.js';
import { timThoiDiemKinhDo, jdTuMs, msTuJd } from '../lich/thien-van.js';
import { canChiThang } from '../lich/can-chi.js';
import { THIEN_CAN, DIA_CHI } from './du-lieu.js';

export const MAC_DINH_LICH = { gio: 'dong-ho', doi_ngay: '23', thang: 'tiet-khi', nam: 'lap-xuan' };
// Không nhập nơi gieo: múi giờ Việt Nam UTC+7. Kinh độ 105 (kinh tuyến gốc của múi giờ +7) chỉ để gọi lapLich, không dùng để tính.
export const NOI_GIEO_MAC_DINH = { kinhDo: 105, tz: 7 };

const tachCanChi = (ten) => { const [can, chi] = ten.split(' '); return { can, chi }; };

/**
 * @param {object} dv đầu vào của lapLich (nam, thang, ngay, gio, phut, amLich?, nhuan?, thanhPho? | kinhDo?, viDo?, tz?, vung?, doiNgay?, thangGio?)
 * @param {{thang?: 'tiet-khi'|'am-lich', nam?: 'lap-xuan'|'am-lich'}} tuyChon
 * @returns {{lich: object, can_chi: object, am_lich: object, mai_hoa: object, quy_uoc: object, canh_bao: string[]}}
 */
export function lichChoQue(dv, tuyChon = {}) {
  const thangGio = dv.thangGio ?? MAC_DINH_LICH.gio;
  const doiNgay = dv.doiNgay ?? MAC_DINH_LICH.doi_ngay;
  const thangTheo = tuyChon.thang ?? MAC_DINH_LICH.thang;
  const namTheo = tuyChon.nam ?? MAC_DINH_LICH.nam;
  if (!['tiet-khi', 'am-lich'].includes(thangTheo)) throw new LoiLich('doi_so_khong_hop_le', '--thang phải là tiet-khi hoặc am-lich.');
  if (!['lap-xuan', 'am-lich'].includes(namTheo)) throw new LoiLich('doi_so_khong_hop_le', '--nam phải là lap-xuan hoặc am-lich.');

  const noiMacDinh = dv.thanhPho == null && dv.kinhDo == null;
  const coMuiGioRieng = noiMacDinh && (dv.tz != null || dv.vung != null); // chỉ nhập --tz hoặc --vung, không có kinh độ
  let noi = {};
  if (noiMacDinh) {
    if (thangGio === 'mat-troi') throw new LoiLich('thieu_dia_diem', 'Dùng --gio mat-troi thì cần --city hoặc --lon (giờ mặt trời thực phụ thuộc kinh độ nơi gieo).');
    noi = { kinhDo: NOI_GIEO_MAC_DINH.kinhDo, ...(dv.tz == null && dv.vung == null ? { tz: NOI_GIEO_MAC_DINH.tz } : {}) };
  }
  const dvDay = { ...dv, ...noi, thangGio, doiNgay };
  const lich = lapLich(dvDay);
  const t = lich.tu_tru;
  const canh_bao = [];

  // Ngày lập quẻ = ngày dùng tính trụ ngày. Với giờ đồng hồ và đổi ngày 23:00, gieo trong 23:00 đến 23:59
  // thì đó là hôm sau: ngày âm lịch cũng lấy của hôm sau (gọi thêm lapLich cho ngày đó, lúc 12:00).
  const ngayLap = lich.khau_kinh.ngay_tinh_tru_ngay;
  let am = lich.am_lich;
  if (ngayLap !== lich.duong_lich.ngay) {
    const [y, m, d] = ngayLap.split('-').map(Number);
    const { amLich: _a, nhuan: _n, ...diaDiem } = dvDay;
    am = lapLich({ ...diaDiem, nam: y, thang: m, ngay: d, gio: 12, phut: 0, thangGio: 'dong-ho', doiNgay: '00' }).am_lich;
  }
  const namAm = tachCanChi(am.can_chi_nam_am);

  // Nguyệt kiến: theo tiết khí (trụ tháng của lớp lịch), hoặc theo số tháng âm như bản cũ
  // (tháng 1 là Dần; tháng nhuận dùng số tháng trước nó; can tháng khởi theo can năm âm lịch).
  let nguyetKien = { can: t.thang.can, chi: t.thang.chi };
  if (thangTheo === 'am-lich') {
    nguyetKien = {
      can: THIEN_CAN[(THIEN_CAN.indexOf(namAm.can) * 2 + 2 + am.thang - 1) % 10],
      chi: DIA_CHI[(am.thang + 1) % 12],
    };
    if (am.nhuan) canh_bao.push(`Tháng âm lịch ${am.thang} nhuận: nguyệt kiến lấy theo số tháng ${am.thang} như bản cũ.`);
    if (namTheo === 'lap-xuan' && am.can_chi_nam_am !== t.nam.ten) {
      canh_bao.push(`Nguyệt kiến tính theo tháng âm lịch của năm ${am.can_chi_nam_am}, trong khi năm theo Lập Xuân là ${t.nam.ten}; thêm --nam am-lich nếu muốn năm cũng theo âm lịch.`);
    }
  }
  const namDung = namTheo === 'am-lich' ? namAm : { can: t.nam.can, chi: t.nam.chi };

  const quy_uoc = {
    gio: thangGio,
    doi_ngay: doiNgay === '23' ? '23:00' : '00:00',
    thang: thangTheo,
    nam_mai_hoa: namTheo,
    noi_gieo: noiMacDinh && !coMuiGioRieng ? 'mac-dinh-viet-nam' : 'da-nhap',
    ngay_lap_que: ngayLap,
    am_lich_lap_que: { ngay: am.ngay, thang: am.thang, nam: am.nam, nhuan: am.nhuan, can_chi_nam: am.can_chi_nam_am },
    thang_tiet_khi: { thu_tu: t.thang.thu_tu_thang_tiet_khi, chi: t.thang.chi },
    giai_thich: {
      gio: thangGio === 'dong-ho' ? 'Trụ ngày, trụ giờ tính theo giờ đồng hồ.' : 'Trụ ngày, trụ giờ tính theo giờ mặt trời thực tại nơi gieo.',
      doi_ngay: doiNgay === '23' ? 'Từ 23:00 tính sang ngày hôm sau (giờ Tý thuộc ngày hôm sau).' : 'Đổi ngày lúc 00:00; 23:00 đến 23:59 vẫn thuộc ngày hôm đó.',
      thang: thangTheo === 'tiet-khi'
        ? 'Nguyệt kiến theo tiết khí; số tháng Mai Hoa là thứ tự tháng tiết khí (tháng Dần là 1).'
        : 'Nguyệt kiến và số tháng Mai Hoa theo số tháng âm lịch (tháng 1 là Dần; tháng nhuận dùng số tháng trước nó; can tháng khởi theo can năm âm lịch).',
      nam_mai_hoa: namTheo === 'lap-xuan' ? 'Năm (can chi năm, số năm Mai Hoa) đổi ở Lập Xuân.' : 'Năm (can chi năm, số năm Mai Hoa) theo năm âm lịch, đổi ở mùng 1 Tết.',
      ngay_am: 'Số ngày Mai Hoa là ngày âm lịch Việt Nam của ngày lập quẻ (ngay_lap_que).',
      noi_gieo: !noiMacDinh ? 'Múi giờ theo nơi gieo đã nhập.'
        : coMuiGioRieng ? 'Không nhập kinh độ nơi gieo; múi giờ theo --tz hoặc --vung đã nhập.' : 'Không nhập nơi gieo: dùng múi giờ Việt Nam UTC+7.',
    },
  };

  return {
    lich,
    noi_mac_dinh: noiMacDinh,
    can_chi: { nam: namDung, thang: nguyetKien, ngay: { can: t.ngay.can, chi: t.ngay.chi }, gio: { can: t.gio.can, chi: t.gio.chi } },
    am_lich: { nam_chi: namAm.chi, thang: am.thang, ngay: am.ngay, thang_nhuan: am.nhuan },
    mai_hoa: {
      so_thang: thangTheo === 'tiet-khi' ? t.thang.thu_tu_thang_tiet_khi : am.thang,
      thang_theo: thangTheo,
      nam_chi: namDung.chi,
      nam_theo: namTheo,
    },
    quy_uoc,
    canh_bao,
  };
}

/**
 * Bảng các tháng tiết khí từ tháng đang diễn ra trở đi, để người luận quy đổi "tháng Dần", "tháng Mão"...
 * sang ngày dương lịch khi nêu ứng kỳ (AI không tự tính lịch). Giờ ghi theo múi giờ của thời điểm gieo.
 * @param {object} lich kết quả lapLich
 * @param {number} soThang số tháng liệt kê (mặc định 14: tháng hiện tại và 13 tháng sau)
 * @returns {{thang: string, chi: string, tiet_lenh: string, bat_dau: string, dang_dien_ra: boolean}[]}
 */
export function lichThangTietKhi(lich, soThang = 14) {
  const truoc = lich.tiet_khi.tiet_lenh_truoc;
  const m = /([+-])(\d{2}):(\d{2})$/.exec(truoc.gio_dia_phuong);
  if (!m) return [];
  const lechMs = (m[1] === '-' ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3])) * 60000;
  const diaPhuong = (jd) => new Date(msTuJd(jd) + lechMs + 30000).toISOString().slice(0, 16).replace('T', ' ');
  let jd = jdTuMs(Date.parse(truoc.ut));
  let chiSo = TEN_TIET_KHI.indexOf(truoc.ten);
  const ds = [];
  for (let i = 0; i < soThang; i++) {
    if (i > 0) {
      chiSo = (chiSo + 2) % 24;
      jd = timThoiDiemKinhDo(kinhDoCuaTietKhi(chiSo), jd + 30.44);
    }
    const cc = canChiThang(jd + 1); // một ngày sau tiết lệnh, chắc chắn đã vào tháng mới
    ds.push({ thang: cc.ten, chi: cc.chi, tiet_lenh: TEN_TIET_KHI[chiSo], bat_dau: diaPhuong(jd), dang_dien_ra: i === 0 });
  }
  return ds;
}

/** Phần tóm tắt lịch đưa vào JSON của CLI. Nơi gieo mặc định thì bỏ các mục phụ thuộc kinh độ. */
export function tomTatLich(lich, noiMacDinh) {
  const phuongAn = { ...lich.phuong_an_phu };
  let canhBao = lich.canh_bao;
  let diaDiem = lich.dia_diem;
  if (noiMacDinh) {
    delete phuongAn.gio_mat_troi;
    canhBao = canhBao.filter((c) => c.ma !== 'canh_gio_dong_ho_khac_mat_troi');
    diaDiem = { ...diaDiem, mac_dinh: true, ghi_chu: 'Không nhập --city hoặc --lon: múi giờ mặc định là Việt Nam UTC+7 (trừ khi có --tz hoặc --vung). Kinh độ 105 chỉ là giá trị đặt chỗ để gọi lớp lịch, không dùng để tính quẻ.' };
  }
  return {
    schema_version: lich.schema_version,
    khau_kinh: lich.khau_kinh,
    dia_diem: diaDiem,
    duong_lich: lich.duong_lich,
    am_lich: lich.am_lich,
    gio_mat_troi_thuc: noiMacDinh ? null : lich.gio_mat_troi_thuc.gio_mat_troi_thuc,
    tu_tru: lich.tu_tru,
    tiet_lenh_truoc: lich.tiet_khi.tiet_lenh_truoc,
    tiet_lenh_sau: lich.tiet_khi.tiet_lenh_sau,
    canh_bao: canhBao,
    phuong_an_phu: phuongAn,
  };
}
