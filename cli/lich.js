#!/usr/bin/env node
// CLI lớp lịch: in JSON "lich/1" ra stdout.
// Ví dụ: node cli/lich.js --date 1990-06-15 --time 08:05 --city "Hà Nội"

import { lapLich, LoiLich, SCHEMA_VERSION } from '../lib/lich/index.js';

const HUONG_DAN = `Cách dùng: node cli/lich.js --date YYYY-MM-DD [--time H:MM] (--city "Tên" | --lon KINH_DO (--tz TZ | --vung bac|nam)) [tùy chọn]

  --date YYYY-MM-DD   Ngày sinh (tháng, ngày chấp nhận 1 chữ số). Mặc định là dương lịch.
  --time H:MM         Giờ đồng hồ địa phương lúc sinh (mặc định 00:00, có cảnh báo).
  --lunar             Ngày nhập là âm lịch Việt Nam.
  --leap              Tháng âm nhập là tháng nhuận (dùng cùng --lunar).
  --city "Tên"        Tỉnh thành (cũ hoặc mới), gõ không dấu được; thêm "(cũ)"/"(mới)" hoặc dùng id khi trùng tên.
  --lon KINH_DO       Kinh độ (độ, dương về phía Đông). Bắt buộc kèm --tz hoặc --vung.
  --lat VI_DO         Vĩ độ (chỉ để ghi lại).
  --tz TZ             Tên IANA (ví dụ Asia/Bangkok) hoặc số giờ cố định (ví dụ 7).
  --vung bac|nam      Vùng múi giờ lịch sử: bac (Asia/Bangkok), nam (Asia/Ho_Chi_Minh).
  --doi-ngay 00|23    Khẩu kính đổi ngày (mặc định 00).
  --gio mat-troi|dong-ho  Thang giờ tính trụ ngày, trụ giờ (mặc định mat-troi).
  --help              In hướng dẫn này.`;

const CO_GIA_TRI = new Set(['--date', '--time', '--city', '--lon', '--lat', '--tz', '--vung', '--doi-ngay', '--gio']);
const CO_BAT = new Set(['--lunar', '--leap', '--help']);

function loi(ma, noiDung, chiTiet) {
  const out = { schema_version: SCHEMA_VERSION, loi: { ma, noi_dung: noiDung, ...(chiTiet ? { ung_vien: chiTiet } : {}) } };
  process.stdout.write(JSON.stringify(out, null, 2) + '\n');
  process.exitCode = 2;
}

function docDoiSo(argv) {
  const ds = {};
  for (let i = 0; i < argv.length; i++) {
    let a = argv[i];
    let giaTri;
    const bang = a.indexOf('=');
    if (a.startsWith('--') && bang > 0) {
      giaTri = a.slice(bang + 1);
      a = a.slice(0, bang);
    }
    if (CO_BAT.has(a)) {
      if (giaTri !== undefined) throw new LoiLich('doi_so_khong_hop_le', `Cờ ${a} không nhận giá trị.`);
      ds[a] = true;
    } else if (CO_GIA_TRI.has(a)) {
      if (giaTri === undefined) {
        giaTri = argv[++i];
        if (giaTri === undefined || (giaTri.startsWith('--'))) throw new LoiLich('thieu_gia_tri', `Cờ ${a} cần một giá trị.`);
      }
      if (a in ds) throw new LoiLich('co_lap_lai', `Cờ ${a} bị nhập hai lần.`);
      ds[a] = giaTri;
    } else {
      throw new LoiLich('co_la', `Cờ không hợp lệ: ${argv[i]}. Xem --help.`);
    }
  }
  return ds;
}

function soThuc(s, ten) {
  if (!/^[+-]?\d+(\.\d+)?$/.test(String(s).trim())) throw new LoiLich('doi_so_khong_hop_le', `${ten} phải là số: ${s}`);
  return Number(s);
}

function main(argv) {
  const ds = docDoiSo(argv);
  if (ds['--help']) {
    process.stdout.write(HUONG_DAN + '\n');
    return;
  }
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

  const kq = lapLich(dv);
  kq.canh_bao.unshift(...canhBaoThem);
  process.stdout.write(JSON.stringify(kq, null, 2) + '\n');
}

try {
  main(process.argv.slice(2));
} catch (e) {
  if (e instanceof LoiLich) loi(e.ma, e.message, e.chiTiet);
  else loi('loi_khong_mong_doi', e && e.message ? e.message : String(e));
}
