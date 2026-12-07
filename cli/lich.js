#!/usr/bin/env node
// CLI lớp lịch: in JSON "lich/1" ra stdout.
// Ví dụ: node cli/lich.js --date 1990-06-15 --time 08:05 --city "Hà Nội"

import { lapLich, LoiLich, SCHEMA_VERSION } from '../lib/lich/index.js';
import { docDoiSo, dauVaoLich, HUONG_DAN_NHAP_THOI_DIEM } from '../lib/lich/cli-dau-vao.js';

const HUONG_DAN = `Cách dùng: node cli/lich.js --date YYYY-MM-DD [--time H:MM] (--city "Tên" | --lon KINH_DO (--tz TZ | --vung bac|nam)) [tùy chọn]

${HUONG_DAN_NHAP_THOI_DIEM}
  --help              In hướng dẫn này.

Không nhập --time thì tính với 00:00 và có cảnh báo thieu_gio_sinh.`;

function loi(ma, noiDung, chiTiet) {
  const out = { schema_version: SCHEMA_VERSION, loi: { ma, noi_dung: noiDung, ...(chiTiet ? { ung_vien: chiTiet } : {}) } };
  process.stdout.write(JSON.stringify(out, null, 2) + '\n');
  process.exitCode = 2;
}

function main(argv) {
  const ds = docDoiSo(argv);
  if (ds['--help']) {
    process.stdout.write(HUONG_DAN + '\n');
    return;
  }
  const { dv, canhBaoThem } = dauVaoLich(ds);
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
