// Bộ đọc cờ dòng lệnh dùng chung cho cli/lich.js, cli/bat-tu.js, cli/kinh-dich.js.
// Chỉ đọc chuỗi đối số, không đọc đồng hồ máy, không đọc biến môi trường.

import { LoiLich } from './index.js';

export const HUONG_DAN_NHAP_THOI_DIEM = `  --date YYYY-MM-DD   Ngày (tháng, ngày chấp nhận 1 chữ số). Mặc định là dương lịch.
  --time H:MM         Giờ đồng hồ địa phương.
  --lunar             Ngày nhập là âm lịch Việt Nam.
  --leap              Tháng âm nhập là tháng nhuận (dùng cùng --lunar).
  --city "Tên"        Tỉnh thành (cũ hoặc mới), gõ không dấu được; thêm "(cũ)"/"(mới)" hoặc dùng id khi trùng tên.
  --lon KINH_DO       Kinh độ (độ, dương về phía Đông). Bắt buộc kèm --tz hoặc --vung.
  --lat VI_DO         Vĩ độ (chỉ để ghi lại).
  --tz TZ             Tên IANA (ví dụ Asia/Bangkok) hoặc số giờ cố định (ví dụ 7).
  --vung bac|nam      Vùng múi giờ lịch sử: bac (Asia/Bangkok), nam (Asia/Ho_Chi_Minh).
  --doi-ngay 00|23    Khẩu kính đổi ngày (mặc định 00).
  --gio mat-troi|dong-ho  Thang giờ tính trụ ngày, trụ giờ (mặc định mat-troi).`;

export const CO_GIA_TRI_LICH = ['--date', '--time', '--city', '--lon', '--lat', '--tz', '--vung', '--doi-ngay', '--gio'];
export const CO_BAT_LICH = ['--lunar', '--leap', '--help'];

/**
 * Tách argv thành bảng cờ. Cờ lạ, cờ lặp, thiếu giá trị đều ném LoiLich.
 * @param {string[]} argv
 * @param {{coGiaTri?: string[], coBat?: string[]}} them cờ bổ sung của từng CLI
 */
export function docDoiSo(argv, them = {}) {
  const coGiaTri = new Set([...CO_GIA_TRI_LICH, ...(them.coGiaTri ?? [])]);
  const coBat = new Set([...CO_BAT_LICH, ...(them.coBat ?? [])]);
  const ds = {};
  for (let i = 0; i < argv.length; i++) {
    let a = argv[i];
    let giaTri;
    const bang = a.indexOf('=');
    if (a.startsWith('--') && bang > 0) {
      giaTri = a.slice(bang + 1);
      a = a.slice(0, bang);
    }
    if (coBat.has(a)) {
      if (giaTri !== undefined) throw new LoiLich('doi_so_khong_hop_le', `Cờ ${a} không nhận giá trị.`);
      ds[a] = true;
    } else if (coGiaTri.has(a)) {
      if (giaTri === undefined) {
        giaTri = argv[++i];
        if (giaTri === undefined || giaTri.startsWith('--')) throw new LoiLich('thieu_gia_tri', `Cờ ${a} cần một giá trị.`);
      }
      if (a in ds) throw new LoiLich('co_lap_lai', `Cờ ${a} bị nhập hai lần.`);
      ds[a] = giaTri;
    } else {
      throw new LoiLich('co_la', `Cờ không hợp lệ: ${argv[i]}. Xem --help.`);
    }
  }
  return ds;
}

export function soThuc(s, ten) {
  if (!/^[+-]?\d+(\.\d+)?$/.test(String(s).trim())) throw new LoiLich('doi_so_khong_hop_le', `${ten} phải là số: ${s}`);
  return Number(s);
}

/**
 * Từ bảng cờ, dựng đầu vào cho lapLich.
 * @param {object} ds kết quả docDoiSo
 * @param {{batBuocGio?: boolean}} tuyChon batBuocGio: thiếu --time thì báo lỗi thay vì dùng 00:00
 * @returns {{dv: object, canhBaoThem: object[]}}
 */
export function dauVaoLich(ds, tuyChon = {}) {
  if (!ds['--date']) throw new LoiLich('thieu_ngay', 'Thiếu --date YYYY-MM-DD.');
  const md = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(ds['--date'].trim());
  if (!md) throw new LoiLich('ngay_khong_hop_le', `--date phải có dạng YYYY-MM-DD: ${ds['--date']}`);
  const [nam, thang, ngay] = [+md[1], +md[2], +md[3]];
  if (thang < 1 || thang > 12 || ngay < 1 || ngay > 31) throw new LoiLich('ngay_khong_hop_le', `Ngày không hợp lệ: ${ds['--date']}`);

  let gio = 0;
  let phut = 0;
  const canhBaoThem = [];
  if (ds['--time'] !== undefined) {
    const mt = /^(\d{1,2}):(\d{1,2})$/.exec(ds['--time'].trim());
    if (!mt) throw new LoiLich('gio_khong_hop_le', `--time phải có dạng H:MM: ${ds['--time']}`);
    gio = +mt[1];
    phut = +mt[2];
  } else if (tuyChon.batBuocGio) {
    throw new LoiLich('thieu_gio', 'Thiếu --time H:MM.');
  } else {
    canhBaoThem.push({ ma: 'thieu_gio_sinh', noi_dung: 'Không nhập --time; đang tính với 00:00. Trụ giờ và các mục phụ thuộc giờ không có giá trị.' });
  }

  if (ds['--leap'] && !ds['--lunar']) throw new LoiLich('doi_so_khong_hop_le', '--leap chỉ dùng cùng --lunar.');
  if (ds['--city'] !== undefined && ds['--lon'] !== undefined) throw new LoiLich('doi_so_khong_hop_le', 'Chỉ dùng một trong --city hoặc --lon.');
  if (ds['--city'] === undefined && ds['--lon'] === undefined) throw new LoiLich('thieu_dia_diem', 'Cần --city hoặc --lon.');
  if (ds['--city'] !== undefined && (ds['--tz'] !== undefined || ds['--vung'] !== undefined || ds['--lat'] !== undefined)) {
    throw new LoiLich('doi_so_khong_hop_le', '--tz, --vung, --lat chỉ dùng cùng --lon.');
  }
  if (ds['--vung'] !== undefined && !['bac', 'nam'].includes(ds['--vung'])) throw new LoiLich('doi_so_khong_hop_le', '--vung phải là bac hoặc nam.');
  if (ds['--doi-ngay'] !== undefined && !['00', '23'].includes(ds['--doi-ngay'])) throw new LoiLich('doi_so_khong_hop_le', '--doi-ngay phải là 00 hoặc 23.');
  if (ds['--gio'] !== undefined && !['mat-troi', 'dong-ho'].includes(ds['--gio'])) throw new LoiLich('doi_so_khong_hop_le', '--gio phải là mat-troi hoặc dong-ho.');

  const dv = {
    nam, thang, ngay, gio, phut,
    amLich: !!ds['--lunar'],
    nhuan: !!ds['--leap'],
    doiNgay: ds['--doi-ngay'],
    thangGio: ds['--gio'],
  };
  if (ds['--city'] !== undefined) {
    dv.thanhPho = ds['--city'];
  } else {
    dv.kinhDo = soThuc(ds['--lon'], '--lon');
    if (dv.kinhDo < -180 || dv.kinhDo > 180) throw new LoiLich('doi_so_khong_hop_le', '--lon phải trong khoảng -180 đến 180.');
    if (ds['--lat'] !== undefined) dv.viDo = soThuc(ds['--lat'], '--lat');
    if (ds['--tz'] !== undefined) dv.tz = /^[+-]?\d+(\.\d+)?$/.test(ds['--tz']) ? Number(ds['--tz']) : ds['--tz'];
    if (ds['--vung'] !== undefined) dv.vung = ds['--vung'];
  }
  return { dv, canhBaoThem };
}

/** Có cờ nào của lớp lịch (ngoài --help) trong bảng cờ không. */
export function coCoLich(ds) {
  return CO_GIA_TRI_LICH.some((c) => c in ds) || ds['--lunar'] || ds['--leap'];
}
