// Tra địa danh (tỉnh thành cũ và mới) để lấy kinh độ, vĩ độ, vùng múi giờ.
// Khớp không dấu, không phân biệt hoa thường. Nhiều ứng viên thì trả danh sách, không tự chọn.

import { readFileSync } from 'node:fs';

const DU_LIEU = JSON.parse(readFileSync(new URL('./dia-danh.json', import.meta.url), 'utf8'));
export const DIA_DANH = DU_LIEU.dia_danh;

export function boDau(s) {
  return String(s)
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const TIEN_TO = /^(tinh|thanh pho|tp|t p)\s+/;

function chuanHoa(s) {
  let x = boDau(s);
  x = x.replace(TIEN_TO, '');
  return x;
}

function cacTen(dd) {
  return [dd.ten, ...dd.ten_khac, dd.id].map(chuanHoa);
}

// Trả { ketQua: mục | null, ungVien: [mục...], cachKhop: 'id' | 'chinh_xac' | 'gan_dung', loc: 'cu' | 'moi' | null }.
// Có thể thêm hậu tố "(cũ)" hoặc "(mới)" để chọn giữa tỉnh cũ và tỉnh mới cùng tên; loc ghi lại hậu tố đã nhập.
export function timDiaDanh(ten) {
  let q = chuanHoa(ten);
  let loc = null;
  const m = /^(.*?)\s+(cu|moi)$/.exec(q);
  if (m) {
    q = m[1];
    loc = m[2];
  }
  const hopLoc = (dd) => (loc === 'cu' ? dd.cu : loc === 'moi' ? dd.moi : true);
  // 1) Khớp đúng id
  const theoId = DIA_DANH.find((dd) => dd.id === boDau(ten).replace(/\s+/g, '-'));
  if (theoId) return { ketQua: theoId, ungVien: [theoId], cachKhop: 'id', loc };
  // 2) Khớp đúng tên hoặc tên khác
  let ungVien = DIA_DANH.filter((dd) => hopLoc(dd) && cacTen(dd).includes(q));
  let cachKhop = 'chinh_xac';
  // 3) Không có thì khớp tiền tố hoặc chuỗi con
  if (ungVien.length === 0 && q.length >= 2) {
    cachKhop = 'gan_dung';
    ungVien = DIA_DANH.filter((dd) => hopLoc(dd) && cacTen(dd).some((t) => t.startsWith(q) || t.includes(` ${q}`)));
  }
  return { ketQua: ungVien.length === 1 ? ungVien[0] : null, ungVien, cachKhop, loc };
}

/** Các tỉnh, thành cũ gộp thành một tỉnh, thành mới (trường sap_nhap_tu); mảng rỗng nếu mục không phải đơn vị mới gộp từ nhiều tỉnh. */
export function tinhCuGopThanh(dd) {
  return dd && dd.moi && Array.isArray(dd.sap_nhap_tu) && dd.sap_nhap_tu.length > 1 ? [...dd.sap_nhap_tu] : [];
}

export function moTaNgan(dd) {
  const nhan = dd.cu && dd.moi ? 'cũ và mới' : dd.cu ? 'cũ' : dd.moi ? 'mới' : 'địa danh đặc biệt';
  return { id: dd.id, ten: dd.ten, nhan, trung_tam: dd.trung_tam, kinh_do: dd.kinh_do, vi_do: dd.vi_do, vung: dd.vung };
}
