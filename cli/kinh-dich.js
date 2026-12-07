#!/usr/bin/env node
// CLI Kinh Dịch: lập quẻ Lục Hào, Mai Hoa từ thời điểm gieo; can chi, nguyệt kiến, âm lịch lấy từ lớp lịch Việt Nam.
// Ví dụ: node cli/kinh-dich.js --phuong-phap mai-hoa-thoi-gian --date 2024-02-10 --time 12:00 --city "Hà Nội" --cau-hoi cau-tai

import { lapLich, LoiLich } from '../lib/lich/index.js';
import { docDoiSo, dauVaoLich, HUONG_DAN_NHAP_THOI_DIEM } from '../lib/lich/cli-dau-vao.js';
import { lapQue, BANG_DUNG_THAN, SCHEMA_VERSION } from '../lib/kinh-dich/index.js';
import { kiemTraKhongChuHan, LoiBatTu } from '../lib/bat-tu/tu-dien.js';

const HUONG_DAN = `Cách dùng:
  node cli/kinh-dich.js --phuong-phap luc-hao --hao "duong,am,duong-dong,am,am,duong" --date YYYY-MM-DD --time H:MM --city "Tên" [--cau-hoi LOAI]
  node cli/kinh-dich.js --phuong-phap mai-hoa-thoi-gian --date YYYY-MM-DD --time H:MM --city "Tên"
  node cli/kinh-dich.js --phuong-phap mai-hoa-so --so "12,35" --date YYYY-MM-DD --time H:MM --city "Tên"

Thời điểm gieo quẻ (bắt buộc --date, --time và địa điểm; không lấy đồng hồ máy):
${HUONG_DAN_NHAP_THOI_DIEM}

Kinh Dịch:
  --phuong-phap luc-hao|mai-hoa-thoi-gian|mai-hoa-so
  --hao "..."         Lục Hào: 6 hào từ dưới lên, mỗi hào duong, am, duong-dong hoặc am-dong.
  --so "a,b[,c]"      Mai Hoa theo số: 2 hoặc 3 số nguyên dương.
  --cau-hoi LOAI      Loại câu hỏi để gợi ý dụng thần: ${Object.keys(BANG_DUNG_THAN).join(', ')}.
  --help              In hướng dẫn này.

Nhật thần, nguyệt kiến (theo tiết khí), giờ lấy từ trụ ngày, tháng, giờ của lớp lịch.
Mai Hoa theo thời gian dùng âm lịch Việt Nam của ngày gieo (ngày trên đồng hồ).`;

const CO_GIA_TRI = ['--phuong-phap', '--hao', '--so', '--cau-hoi'];

function loi(ma, noiDung, chiTiet) {
  const out = { schema_version: SCHEMA_VERSION, loi: { ma, noi_dung: noiDung, ...(chiTiet ? { chi_tiet: chiTiet } : {}) } };
  process.stdout.write(JSON.stringify(out, null, 2) + '\n');
  process.exitCode = 2;
}

const goi = (t) => ({ can: t.can, chi: t.chi });

function main(argv) {
  const ds = docDoiSo(argv, { coGiaTri: CO_GIA_TRI });
  if (ds['--help']) {
    process.stdout.write(HUONG_DAN + '\n');
    return;
  }
  const pp = ds['--phuong-phap'];
  if (!['luc-hao', 'mai-hoa-thoi-gian', 'mai-hoa-so'].includes(pp)) {
    throw new LoiBatTu('doi_so_khong_hop_le', '--phuong-phap phải là luc-hao, mai-hoa-thoi-gian hoặc mai-hoa-so.');
  }
  if (pp === 'luc-hao' && ds['--hao'] === undefined) throw new LoiBatTu('thieu_hao', 'Lục Hào cần --hao gồm 6 hào từ dưới lên.');
  if (pp !== 'luc-hao' && ds['--hao'] !== undefined) throw new LoiBatTu('doi_so_khong_hop_le', '--hao chỉ dùng với luc-hao.');
  if (pp === 'mai-hoa-so' && ds['--so'] === undefined) throw new LoiBatTu('thieu_so', 'Mai Hoa theo số cần --so.');
  if (pp !== 'mai-hoa-so' && ds['--so'] !== undefined) throw new LoiBatTu('doi_so_khong_hop_le', '--so chỉ dùng với mai-hoa-so.');

  const { dv } = dauVaoLich(ds, { batBuocGio: true });
  const lich = lapLich(dv);
  const t = lich.tu_tru;
  const dauVao = {
    phuong_phap: pp,
    can_chi: { nam: goi(t.nam), thang: goi(t.thang), ngay: goi(t.ngay), gio: goi(t.gio) },
    loai_cau_hoi: ds['--cau-hoi'],
  };
  if (pp === 'luc-hao') dauVao.hao = ds['--hao'].split(',').map((s) => s.trim()).filter(Boolean);
  if (pp === 'mai-hoa-so') {
    const so = ds['--so'].split(/[,\s]+/).filter(Boolean);
    if (!so.every((x) => /^\d+$/.test(x))) throw new LoiBatTu('doi_so_khong_hop_le', '--so chỉ gồm số nguyên dương.');
    dauVao.so = so.map(Number);
  }
  if (pp === 'mai-hoa-thoi-gian') {
    dauVao.am_lich = {
      nam_chi: lich.am_lich.can_chi_nam_am.split(' ')[1],
      thang: lich.am_lich.thang,
      ngay: lich.am_lich.ngay,
      thang_nhuan: lich.am_lich.nhuan,
    };
  }
  let que;
  try {
    que = lapQue(dauVao);
  } catch (e) {
    throw new LoiBatTu('dau_vao_que_khong_hop_le', e.message);
  }
  const out = {
    ...que,
    lich: {
      schema_version: lich.schema_version,
      khau_kinh: lich.khau_kinh,
      dia_diem: lich.dia_diem,
      duong_lich: lich.duong_lich,
      am_lich: lich.am_lich,
      gio_mat_troi_thuc: lich.gio_mat_troi_thuc.gio_mat_troi_thuc,
      tu_tru: lich.tu_tru,
      tiet_lenh_truoc: lich.tiet_khi.tiet_lenh_truoc,
      tiet_lenh_sau: lich.tiet_khi.tiet_lenh_sau,
      canh_bao: lich.canh_bao,
      phuong_an_phu: lich.phuong_an_phu,
    },
  };
  process.stdout.write(JSON.stringify(kiemTraKhongChuHan(out), null, 2) + '\n');
}

try {
  main(process.argv.slice(2));
} catch (e) {
  if (e instanceof LoiLich || e instanceof LoiBatTu) loi(e.ma, e.message, e.chiTiet);
  else loi('loi_khong_mong_doi', e && e.message ? e.message : String(e));
}
