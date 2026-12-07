#!/usr/bin/env node
// CLI Tử Vi: in JSON "tu-vi/1" ra stdout.
// Ví dụ: node cli/tu-vi.js --date 1990-06-15 --time 08:05 --city "Hà Nội" --gender nam --nam-xem 2026

import { lapLaSoTuVi, LoiLich, SCHEMA_VERSION } from '../lib/tu-vi/index.js';
import { docDoiSo, dauVaoLich } from '../lib/lich/cli-dau-vao.js';

const HUONG_DAN = `Cách dùng: node cli/tu-vi.js --date YYYY-MM-DD --time H:MM --gender nam|nu (--city "Tên" | --lon KINH_DO (--tz TZ | --vung bac|nam)) [tùy chọn]

  --date YYYY-MM-DD     Ngày sinh. Mặc định là dương lịch.
  --time H:MM           Giờ đồng hồ địa phương lúc sinh (bắt buộc).
  --gender nam|nu       Giới tính (bắt buộc).
  --lunar               Ngày nhập là âm lịch Việt Nam.
  --leap                Tháng âm nhập là tháng nhuận (dùng cùng --lunar).
  --city "Tên"          Tỉnh thành (cũ hoặc mới), gõ không dấu được.
  --lon KINH_DO         Kinh độ (độ, dương về phía Đông). Bắt buộc kèm --tz hoặc --vung.
  --lat VI_DO           Vĩ độ (chỉ để ghi lại).
  --tz TZ               Tên IANA hoặc số giờ cố định.
  --vung bac|nam        Vùng múi giờ lịch sử.
  --nam-xem NĂM         Năm âm lịch cần xem tiểu hạn và lưu niên. Không truyền thì không tính (không đọc đồng hồ máy).
  --truong-phai viet|trung-chau   Bảng Tứ Hóa (mặc định viet).
  --thang-nhuan chia-doi|thang-thuong|thang-sau   Cách tính tháng nhuận khi an sao (mặc định chia-doi).
  --doi-ngay 00|23      Khẩu kính đổi ngày giờ Tý (mặc định 00).
  --gio mat-troi|dong-ho  Thang giờ xác định canh giờ và ngày (mặc định mat-troi).
  --help                In hướng dẫn này.`;

const CO_TU_VI = ['--gender', '--nam-xem', '--truong-phai', '--thang-nhuan'];

function loi(ma, noiDung, chiTiet) {
  const out = { schema_version: SCHEMA_VERSION, loi: { ma, noi_dung: noiDung, ...(chiTiet ? { ung_vien: chiTiet } : {}) } };
  process.stdout.write(JSON.stringify(out, null, 2) + '\n');
  process.exitCode = 2;
}

function chon(ds, co, hopLe) {
  if (ds[co] !== undefined && !hopLe.includes(ds[co])) throw new LoiLich('doi_so_khong_hop_le', `${co} phải là ${hopLe.join(' hoặc ')}.`);
  return ds[co];
}

function main(argv) {
  const ds = docDoiSo(argv, { coGiaTri: CO_TU_VI });
  if (ds['--help']) {
    process.stdout.write(HUONG_DAN + '\n');
    return;
  }
  if (ds['--gender'] === undefined) throw new LoiLich('thieu_gioi_tinh', 'Thiếu --gender nam|nu.');
  const gioiTinh = chon(ds, '--gender', ['nam', 'nu']);
  let namXem;
  if (ds['--nam-xem'] !== undefined) {
    if (!/^\d{1,4}$/.test(ds['--nam-xem'].trim())) throw new LoiLich('doi_so_khong_hop_le', `--nam-xem phải là năm: ${ds['--nam-xem']}`);
    namXem = Number(ds['--nam-xem']);
  }
  const { dv: dvLich } = dauVaoLich(ds, { batBuocGio: true });
  const dv = {
    ...dvLich,
    gioiTinh,
    namXem,
    truongPhai: chon(ds, '--truong-phai', ['viet', 'trung-chau']),
    thangNhuan: chon(ds, '--thang-nhuan', ['chia-doi', 'thang-thuong', 'thang-sau']),
  };

  const kq = lapLaSoTuVi(dv);
  process.stdout.write(JSON.stringify(kq, null, 2) + '\n');
}

try {
  main(process.argv.slice(2));
} catch (e) {
  if (e instanceof LoiLich) loi(e.ma, e.message, e.chiTiet);
  else loi('loi_khong_mong_doi', e && e.message ? e.message : String(e));
}
