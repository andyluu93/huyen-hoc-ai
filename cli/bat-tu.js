#!/usr/bin/env node
// CLI Bát Tự: in JSON "bat-tu/1" ra stdout.
// Ví dụ: node cli/bat-tu.js --date 1990-06-15 --time 08:05 --city "Hà Nội" --gender nam --nam-xem 2027
//        node cli/bat-tu.js --pillars "Canh Ngọ, Nhâm Ngọ, Tân Hợi, Ất Mùi" --birth-year 1990 --gender nam

import { lapLich, LoiLich } from '../lib/lich/index.js';
import { docDoiSo, dauVaoLich, coCoLich, HUONG_DAN_NHAP_THOI_DIEM } from '../lib/lich/cli-dau-vao.js';
import { lapBatTu, LoiBatTu, SCHEMA_VERSION } from '../lib/bat-tu/index.js';
import { inGon } from '../lib/bat-tu/in-json.js';

const HUONG_DAN = `Cách dùng:
  node cli/bat-tu.js --date YYYY-MM-DD --time H:MM (--city "Tên" | --lon KINH_DO (--tz TZ | --vung bac|nam)) --gender nam|nu [tùy chọn]
  node cli/bat-tu.js --pillars "Canh Ngọ, Nhâm Ngọ, Tân Hợi, Ất Mùi" --gender nam|nu [--birth-year NĂM] [--tuoi-khoi-van N]

Nhập thời điểm sinh (giống cli/lich.js):
${HUONG_DAN_NHAP_THOI_DIEM}

Bát Tự:
  --gender nam|nu     Giới tính (bắt buộc).
  --nam-xem NĂM       Năm xem lưu niên và tuế vận (State Replay). Không nhập thì không có phần tuế vận.
  --pillars "..."     Nhập thẳng 4 trụ năm, tháng, ngày, giờ, phân cách bằng dấu phẩy.
  --birth-year NĂM    Dùng cùng --pillars: năm can chi (theo Lập Xuân) của trụ năm.
  --tuoi-khoi-van N   Dùng cùng --pillars: hư tuế khởi vận 1 đến 10 (quy tắc Manh Phái).
  --json-day-du       Xuất bản đầy đủ: mọi đường làm công, mọi quan hệ, lưu niên từng đại vận, tiểu vận.
  --help              In hướng dẫn này.`;

const CO_GIA_TRI = ['--gender', '--nam-xem', '--pillars', '--birth-year', '--tuoi-khoi-van'];
const CO_BAT = ['--json-day-du'];

function loi(ma, noiDung, chiTiet) {
  const out = { schema_version: SCHEMA_VERSION, loi: { ma, noi_dung: noiDung, ...(chiTiet ? { chi_tiet: chiTiet } : {}) } };
  process.stdout.write(JSON.stringify(out, null, 2) + '\n');
  process.exitCode = 2;
}

function soNguyen(s, ten) {
  if (!/^\d+$/.test(String(s).trim())) throw new LoiBatTu('doi_so_khong_hop_le', `${ten} phải là số nguyên: ${s}`);
  return Number(s);
}

function main(argv) {
  const ds = docDoiSo(argv, { coGiaTri: CO_GIA_TRI, coBat: CO_BAT });
  if (ds['--help']) {
    process.stdout.write(HUONG_DAN + '\n');
    return;
  }
  const g = ds['--gender'];
  if (g === undefined) throw new LoiBatTu('thieu_gioi_tinh', 'Thiếu --gender nam|nu.');
  const gioiTinh = { nam: 'nam', nu: 'nu', 'nữ': 'nu' }[String(g).trim().toLowerCase().normalize('NFC')];
  if (!gioiTinh) throw new LoiBatTu('doi_so_khong_hop_le', '--gender phải là nam hoặc nu.');
  const namXem = ds['--nam-xem'] !== undefined ? soNguyen(ds['--nam-xem'], '--nam-xem') : undefined;
  const dayDu = !!ds['--json-day-du'];

  let kq;
  if (ds['--pillars'] !== undefined) {
    if (coCoLich(ds)) throw new LoiBatTu('doi_so_khong_hop_le', '--pillars không dùng cùng các cờ ngày giờ, địa điểm.');
    let tach = ds['--pillars'].split(/[,;|]+/).map((s) => s.trim()).filter(Boolean);
    if (tach.length !== 4) throw new LoiBatTu('tru_khong_hop_le', '--pillars phải gồm đúng 4 trụ phân cách bằng dấu phẩy, ví dụ "Canh Ngọ, Nhâm Ngọ, Tân Hợi, Ất Mùi".');
    kq = lapBatTu({
      tuTru: tach,
      gioiTinh,
      namSinh: ds['--birth-year'] !== undefined ? soNguyen(ds['--birth-year'], '--birth-year') : undefined,
      tuoiKhoiVan: ds['--tuoi-khoi-van'] !== undefined ? soNguyen(ds['--tuoi-khoi-van'], '--tuoi-khoi-van') : undefined,
      namXem,
      dayDu,
    });
  } else {
    if (ds['--birth-year'] !== undefined || ds['--tuoi-khoi-van'] !== undefined) {
      throw new LoiBatTu('doi_so_khong_hop_le', '--birth-year, --tuoi-khoi-van chỉ dùng cùng --pillars.');
    }
    const { dv, canhBaoThem } = dauVaoLich(ds, { batBuocGio: true });
    const lich = lapLich(dv);
    lich.canh_bao.unshift(...canhBaoThem);
    kq = lapBatTu({ lich, gioiTinh, namXem, dayDu });
  }
  // In kiểu gọn (mảng, đối tượng ngắn nằm trên một dòng; thụt 1 dấu cách) để bản mặc định giữ dưới 30 KB.
  process.stdout.write(inGon(kq) + '\n');
}

try {
  main(process.argv.slice(2));
} catch (e) {
  if (e instanceof LoiLich || e instanceof LoiBatTu) loi(e.ma, e.message, e.chiTiet);
  else loi('loi_khong_mong_doi', e && e.message ? e.message : String(e));
}
