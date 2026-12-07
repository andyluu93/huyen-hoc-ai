#!/usr/bin/env node
// CLI Kinh Dịch: lập quẻ Lục Hào, Mai Hoa từ thời điểm gieo; can chi, nguyệt kiến, âm lịch lấy từ lớp lịch Việt Nam.
// Quy ước lịch riêng của Kinh Dịch (docs/05_kinh-dich-hoi-dong.md mục 1): giờ đồng hồ, đổi ngày 23:00,
// nguyệt kiến theo tiết khí, nơi gieo không bắt buộc. Bát Tự, Tử Vi không dùng các mặc định này.
// Ví dụ: node cli/kinh-dich.js --phuong-phap luc-hao --hao "duong,am,duong-dong,am,am,duong" --date 2026-12-08 --time 9:30 --cau-hoi tien-bac

import { LoiLich } from '../lib/lich/index.js';
import { docDoiSo, dauVaoLich } from '../lib/lich/cli-dau-vao.js';
import { lapQue, xuatVanBan, BANG_DUNG_THAN, BI_DANH_CAU_HOI, LOAI_CAU_HOI_18, PHUONG_PHAP, SCHEMA_VERSION } from '../lib/kinh-dich/index.js';
import { lichChoQue, tomTatLich, lichThangTietKhi } from '../lib/kinh-dich/quy-uoc-lich.js';
import { kiemTraKhongChuHan, LoiBatTu } from '../lib/bat-tu/tu-dien.js';

const nhanhCua = (k) => (BANG_DUNG_THAN[k].nhanh ?? []);
const DS_CAU_HOI = LOAI_CAU_HOI_18.map((k) => `    ${String(BANG_DUNG_THAN[k].stt).padStart(2)}. ${k}${nhanhCua(k).length ? ` (nhánh: ${nhanhCua(k).join(', ')})` : ''}`).join('\n');
const KHOA_NGOAI = Object.keys(BANG_DUNG_THAN).filter((k) => BANG_DUNG_THAN[k].stt == null);

const HUONG_DAN = `Cách dùng:
  node cli/kinh-dich.js --phuong-phap luc-hao --hao "duong,am,duong-dong,am,am,duong" --date YYYY-MM-DD --time H:MM [--cau-hoi LOAI] [--van-ban]
  node cli/kinh-dich.js --phuong-phap mai-hoa-so --so "12,35" --date YYYY-MM-DD --time H:MM
  node cli/kinh-dich.js --phuong-phap mai-hoa-thoi-gian --date YYYY-MM-DD --time H:MM
  node cli/kinh-dich.js --phuong-phap day-so --day-so "0912345678" --date YYYY-MM-DD --time H:MM

Thời điểm gieo quẻ (bắt buộc --date và --time; không lấy đồng hồ máy):
  --date YYYY-MM-DD   Ngày (tháng, ngày chấp nhận 1 chữ số). Mặc định là dương lịch.
  --time H:MM         Giờ đồng hồ địa phương.
  --lunar             Ngày nhập là âm lịch Việt Nam.
  --leap              Tháng âm nhập là tháng nhuận (dùng cùng --lunar).

Quy ước lịch của Kinh Dịch (mặc định ghi trong ngoặc):
  --gio dong-ho|mat-troi   Thang giờ tính trụ ngày, trụ giờ (mặc định dong-ho). mat-troi bắt buộc có nơi gieo.
  --doi-ngay 23|00         Mốc đổi ngày (mặc định 23: từ 23:00 tính sang ngày hôm sau).
  --thang tiet-khi|am-lich Nguyệt kiến và số tháng Mai Hoa (mặc định tiet-khi; am-lich tái hiện bản cũ).
  --nam lap-xuan|am-lich   Can chi năm và số năm Mai Hoa (mặc định lap-xuan; am-lich đổi ở mùng 1 Tết).

Nơi gieo (không bắt buộc khi dùng giờ đồng hồ; bỏ trống thì dùng múi giờ Việt Nam UTC+7):
  --city "Tên"        Tỉnh thành (cũ hoặc mới), gõ không dấu được; thêm "(cũ)"/"(mới)" hoặc dùng id khi trùng tên.
  --lon KINH_DO       Kinh độ (độ, dương về phía Đông). Bắt buộc kèm --tz hoặc --vung.
  --lat VI_DO         Vĩ độ (chỉ để ghi lại).
  --tz TZ             Tên IANA (ví dụ Asia/Bangkok) hoặc số giờ cố định (ví dụ 7).
  --vung bac|nam      Vùng múi giờ lịch sử: bac (Asia/Bangkok), nam (Asia/Ho_Chi_Minh).

Kinh Dịch:
  --phuong-phap ${PHUONG_PHAP.join('|')}
  --hao "..."         Lục Hào: 6 hào từ dưới lên, mỗi hào duong, am, duong-dong hoặc am-dong.
  --so "a,b[,c]"      Mai Hoa theo số: 2 số (hào động cộng thêm số giờ) hoặc 3 số; số 0 được quy thành 8 (quái), 6 (hào).
  --day-so "..."      Dãy số: chuỗi từ 2 chữ số trở lên, chia đôi (bỏ qua dấu cách, dấu chấm, gạch nối).
  --cau-hoi LOAI      Loại câu hỏi để gợi ý dụng thần và lập hệ Dụng, Nguyên, Kỵ, Cừu, Nhàn thần. 18 loại:
${DS_CAU_HOI}
                      Ngoài 18 loại: ${KHOA_NGOAI.join(', ')}. Khóa cũ vẫn nhận: ${Object.entries(BI_DANH_CAU_HOI).map(([a, b]) => `${a} (= ${b})`).join(', ')}.
  --dung-than THAN    Dụng thần do người luận chọn: "Thê Tài", "Quan Quỷ", "Phụ Mẫu", "Huynh Đệ", "Tử Tôn", "Thế", "Ứng"
                      (hoặc the-tai, quan-quy, phu-mau, huynh-de, tu-ton, the, ung). Ưu tiên hơn --cau-hoi khi lập hệ dụng thần.
  --van-ban           In khối văn bản "=== DỮ LIỆU QUẺ ===" thay cho JSON.
  --help              In hướng dẫn này.

JSON có khối quy_uoc ghi quẻ đang tính theo quy ước lịch nào. Lỗi luôn in dạng JSON, mã thoát 2.`;

const CO_GIA_TRI = ['--phuong-phap', '--hao', '--so', '--day-so', '--cau-hoi', '--dung-than', '--thang', '--nam'];
const CO_BAT = ['--van-ban'];

function loi(ma, noiDung, chiTiet) {
  const out = { schema_version: SCHEMA_VERSION, loi: { ma, noi_dung: noiDung, ...(chiTiet ? { chi_tiet: chiTiet } : {}) } };
  process.stdout.write(JSON.stringify(out, null, 2) + '\n');
  process.exitCode = 2;
}

function main(argv) {
  const ds = docDoiSo(argv, { coGiaTri: CO_GIA_TRI, coBat: CO_BAT });
  if (ds['--help']) {
    process.stdout.write(HUONG_DAN + '\n');
    return;
  }
  const pp = ds['--phuong-phap'];
  if (!PHUONG_PHAP.includes(pp)) {
    throw new LoiBatTu('doi_so_khong_hop_le', `--phuong-phap phải là ${PHUONG_PHAP.join(', ')}.`);
  }
  if (pp === 'luc-hao' && ds['--hao'] === undefined) throw new LoiBatTu('thieu_hao', 'Lục Hào cần --hao gồm 6 hào từ dưới lên.');
  if (pp !== 'luc-hao' && ds['--hao'] !== undefined) throw new LoiBatTu('doi_so_khong_hop_le', '--hao chỉ dùng với luc-hao.');
  if (pp === 'mai-hoa-so' && ds['--so'] === undefined) throw new LoiBatTu('thieu_so', 'Mai Hoa theo số cần --so.');
  if (pp !== 'mai-hoa-so' && ds['--so'] !== undefined) throw new LoiBatTu('doi_so_khong_hop_le', '--so chỉ dùng với mai-hoa-so.');
  if (pp === 'day-so' && ds['--day-so'] === undefined) throw new LoiBatTu('thieu_day_so', 'Dãy số cần --day-so.');
  if (pp !== 'day-so' && ds['--day-so'] !== undefined) throw new LoiBatTu('doi_so_khong_hop_le', '--day-so chỉ dùng với day-so.');
  if (ds['--thang'] !== undefined && !['tiet-khi', 'am-lich'].includes(ds['--thang'])) throw new LoiBatTu('doi_so_khong_hop_le', '--thang phải là tiet-khi hoặc am-lich.');
  if (ds['--nam'] !== undefined && !['lap-xuan', 'am-lich'].includes(ds['--nam'])) throw new LoiBatTu('doi_so_khong_hop_le', '--nam phải là lap-xuan hoặc am-lich.');

  // Nơi gieo không bắt buộc: bộ đọc cờ dùng chung đòi --city hoặc --lon, nên mượn một kinh độ tạm để qua bước kiểm
  // rồi bỏ đi; lichChoQue tự áp nơi gieo mặc định (múi giờ Việt Nam UTC+7) và báo lỗi nếu --gio mat-troi thiếu nơi gieo.
  const khongNoiGieo = ds['--city'] === undefined && ds['--lon'] === undefined;
  const { dv } = dauVaoLich(khongNoiGieo ? { ...ds, '--lon': '105' } : ds, { batBuocGio: true });
  if (khongNoiGieo) delete dv.kinhDo;
  const lq = lichChoQue(dv, { thang: ds['--thang'], nam: ds['--nam'] });

  const dauVao = {
    phuong_phap: pp,
    can_chi: lq.can_chi,
    loai_cau_hoi: ds['--cau-hoi'],
    dung_than: ds['--dung-than'],
  };
  if (pp === 'luc-hao') dauVao.hao = ds['--hao'].split(',').map((s) => s.trim()).filter(Boolean);
  if (pp === 'mai-hoa-so') {
    const so = ds['--so'].split(/[,\s]+/).filter(Boolean);
    if (!so.every((x) => /^\d+$/.test(x))) throw new LoiBatTu('doi_so_khong_hop_le', '--so chỉ gồm số nguyên không âm.');
    dauVao.so = so.map(Number);
  }
  if (pp === 'day-so') dauVao.day_so = ds['--day-so'].replace(/[\s.\-]/g, '');
  if (pp === 'mai-hoa-thoi-gian') {
    dauVao.am_lich = lq.am_lich;
    dauVao.mai_hoa = lq.mai_hoa;
  }
  let que;
  try {
    que = lapQue(dauVao);
  } catch (e) {
    throw new LoiBatTu('dau_vao_que_khong_hop_le', e.message);
  }
  const out = kiemTraKhongChuHan({
    ...que,
    canh_bao: [...que.canh_bao, ...lq.canh_bao],
    quy_uoc: lq.quy_uoc,
    // Chỉ lập khi nguyệt kiến theo tiết khí; theo tháng âm lịch thì mốc đổi tháng là mùng 1 âm, bảng này không áp dụng.
    thang_tiet_khi_sap_toi: lq.quy_uoc.thang === 'tiet-khi' ? lichThangTietKhi(lq.lich) : null,
    lich: tomTatLich(lq.lich, lq.noi_mac_dinh),
  });
  process.stdout.write(ds['--van-ban'] ? xuatVanBan(out) : JSON.stringify(out, null, 2) + '\n');
}

try {
  main(process.argv.slice(2));
} catch (e) {
  if (e instanceof LoiLich || e instanceof LoiBatTu) loi(e.ma, e.message, e.chiTiet);
  else loi('loi_khong_mong_doi', e && e.message ? e.message : String(e));
}
