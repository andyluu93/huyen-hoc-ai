// Giờ mặt trời thực tại kinh độ nơi sinh.
// Giờ trung bình địa phương (LMT) = UT + kinhDo/15 giờ.
// Giờ mặt trời thực = LMT + phương trình thời gian (Meeus ch. 28).

import { phuongTrinhThoiGian, ngayTuJdn } from './thien-van.js';

function tachGio(jdDiaPhuong) {
  // jdDiaPhuong: JD lệch theo giờ địa phương; ngày dân dụng bắt đầu lúc JD .5
  const x = jdDiaPhuong + 0.5;
  const jdn = Math.floor(x);
  let giayTrongNgay = Math.round((x - jdn) * 86400);
  let jdnDung = jdn;
  if (giayTrongNgay >= 86400) { giayTrongNgay -= 86400; jdnDung += 1; }
  const ngay = ngayTuJdn(jdnDung);
  return {
    jdn: jdnDung,
    nam: ngay.nam, thang: ngay.thang, ngay: ngay.ngay,
    gio: Math.floor(giayTrongNgay / 3600),
    phut: Math.floor((giayTrongNgay % 3600) / 60),
    giay: giayTrongNgay % 60,
    phutTrongNgay: giayTrongNgay / 60,
  };
}

// jdUT: thời điểm theo UT; kinhDo: độ, dương về phía Đông.
export function gioMatTroiThuc(jdUT, kinhDo) {
  const E = phuongTrinhThoiGian(jdUT); // phút
  const lmt = tachGio(jdUT + kinhDo / 360);
  const thuc = tachGio(jdUT + kinhDo / 360 + E / 1440);
  return { phuongTrinhThoiGianPhut: E, gioTrungBinhDiaPhuong: lmt, gioMatTroiThuc: thuc };
}

// Tách ngày giờ dân dụng từ JD UT và offset giây (giờ đồng hồ).
export function gioDongHo(jdUT, offsetGiay) {
  return tachGio(jdUT + offsetGiay / 86400);
}

