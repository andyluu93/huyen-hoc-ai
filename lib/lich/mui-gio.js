// Múi giờ lịch sử Việt Nam, dựa trên cơ sở dữ liệu tz (IANA) có sẵn trong Node qua Intl.
// Miền Bắc (bắc vĩ tuyến 17): Asia/Bangkok. Miền Nam: Asia/Ho_Chi_Minh.
// Lý do dùng Asia/Bangkok cho miền Bắc: từ năm 1970 tzdata gộp Hà Nội vào Asia/Bangkok (giữ UTC+7),
// còn Asia/Ho_Chi_Minh mô tả giờ Sài Gòn (UTC+8 giai đoạn 1959-12-31 đến 1975-06-13).
// Trước 1955, tzdata không có dữ liệu riêng cho Hà Nội (Asia/Bangkok trước 1920 là giờ địa phương Bangkok),
// nên mọi kết quả trước 1955 được gắn cờ chua_chac.

export const IANA_THEO_VUNG = { bac: 'Asia/Bangkok', nam: 'Asia/Ho_Chi_Minh' };
export const NAM_CHAC_CHAN_TU = 1955;

const boDinhDang = new Map();

function dinhDang(iana) {
  if (!boDinhDang.has(iana)) {
    boDinhDang.set(iana, new Intl.DateTimeFormat('en-US', {
      timeZone: iana,
      timeZoneName: 'longOffset',
      hourCycle: 'h23',
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
    }));
  }
  return boDinhDang.get(iana);
}

// Offset (giây, có thể lẻ giây với giờ địa phương trung bình cũ) của múi giờ iana tại thời điểm ms (UTC).
export function offsetGiayTaiThoiDiem(iana, ms) {
  const parts = dinhDang(iana).formatToParts(new Date(ms));
  const ten = parts.find((p) => p.type === 'timeZoneName').value; // "GMT+07:00", "GMT+06:42:04", "GMT"
  const m = /^GMT(?:([+-])(\d{1,2})(?::(\d{2}))?(?::(\d{2}))?)?$/.exec(ten);
  if (!m) throw new Error(`Không đọc được offset: ${ten}`);
  if (!m[1]) return 0;
  const dau = m[1] === '-' ? -1 : 1;
  return dau * ((+m[2]) * 3600 + (+(m[3] || 0)) * 60 + (+(m[4] || 0)));
}

export function chuoiOffset(giay) {
  const dau = giay < 0 ? '-' : '+';
  const a = Math.abs(giay);
  const h = String(Math.floor(a / 3600)).padStart(2, '0');
  const mi = String(Math.floor((a % 3600) / 60)).padStart(2, '0');
  const s = a % 60;
  return `${dau}${h}:${mi}${s ? ':' + String(s).padStart(2, '0') : ''}`;
}

// Phân giải múi giờ: nhận tên vùng ('bac' | 'nam'), tên IANA, hoặc số giờ cố định (ví dụ 7, 5.5).
export function phanGiaiMuiGio(muiGio) {
  if (typeof muiGio === 'number') return { loai: 'co_dinh', offsetGiay: Math.round(muiGio * 3600) };
  if (muiGio === 'bac' || muiGio === 'nam') return { loai: 'iana', iana: IANA_THEO_VUNG[muiGio], vung: muiGio };
  dinhDang(muiGio); // ném lỗi RangeError nếu tên IANA không hợp lệ
  return { loai: 'iana', iana: muiGio };
}

// Đổi giờ đồng hồ địa phương sang UTC theo offset lịch sử.
// ngayGio: { nam, thang, ngay, gio, phut, giay? }; muiGio: 'bac' | 'nam' | IANA | số giờ.
// Trả { offsetGiay, offset, msUTC, iana, chua_chac, ghi_chu[] }.
export function offsetLichSu(ngayGio, muiGio) {
  const { nam, thang, ngay, gio = 0, phut = 0, giay = 0 } = ngayGio;
  const msDiaPhuong = Date.UTC(nam, thang - 1, ngay, gio, phut, giay);
  // Date.UTC coi năm 0..99 là 1900..1999; phạm vi thiết kế là 1900 đến 2100 nên không gặp.
  const mg = phanGiaiMuiGio(muiGio);
  const ghiChu = [];
  if (mg.loai === 'co_dinh') {
    return {
      offsetGiay: mg.offsetGiay, offset: chuoiOffset(mg.offsetGiay), msUTC: msDiaPhuong - mg.offsetGiay * 1000,
      iana: null, chua_chac: false, ghi_chu: ['Offset cố định do người dùng nhập, không xét lịch sử múi giờ.'],
    };
  }
  const { iana } = mg;
  // Các ứng viên: offset 12 giờ trước và sau, kiểm tra ứng viên nào cho đúng giờ địa phương.
  const ungVien = new Set([
    offsetGiayTaiThoiDiem(iana, msDiaPhuong - 43200000),
    offsetGiayTaiThoiDiem(iana, msDiaPhuong),
    offsetGiayTaiThoiDiem(iana, msDiaPhuong + 43200000),
  ]);
  const hopLe = [];
  for (const off of ungVien) {
    const ms = msDiaPhuong - off * 1000;
    if (offsetGiayTaiThoiDiem(iana, ms) === off) hopLe.push({ off, ms });
  }
  let chon;
  if (hopLe.length === 0) {
    // Giờ rơi vào khoảng bị nhảy qua khi đổi múi giờ: giờ này không tồn tại trên đồng hồ.
    const offTruoc = offsetGiayTaiThoiDiem(iana, msDiaPhuong - 43200000);
    chon = { off: offTruoc, ms: msDiaPhuong - offTruoc * 1000 };
    ghiChu.push('Giờ nhập rơi vào khoảng đồng hồ bị vặn nhảy qua khi đổi múi giờ (không tồn tại); tạm dùng offset trước khi đổi.');
  } else {
    hopLe.sort((a, b) => a.ms - b.ms);
    chon = hopLe[0];
    if (hopLe.length > 1) {
      ghiChu.push(`Giờ nhập xuất hiện hai lần do đồng hồ bị vặn lùi (offset ${hopLe.map((h) => chuoiOffset(h.off)).join(' hoặc ')}); đang dùng lần đầu.`);
    }
  }
  const chuaChac = nam < NAM_CHAC_CHAN_TU || ghiChu.length > 0;
  if (nam < NAM_CHAC_CHAN_TU) ghiChu.push(`Trước năm ${NAM_CHAC_CHAN_TU}: giờ chính thức của Việt Nam thay đổi nhiều lần, tzdata chưa phản ánh đủ; offset cần xác nhận.`);
  return { offsetGiay: chon.off, offset: chuoiOffset(chon.off), msUTC: chon.ms, iana, chua_chac: chuaChac, ghi_chu: ghiChu };
}

// Giờ địa phương (theo múi iana hoặc offset cố định) của một thời điểm UTC, dạng ISO có offset.
export function isoDiaPhuong(msUTC, muiGio) {
  const mg = phanGiaiMuiGio(muiGio);
  const off = mg.loai === 'co_dinh' ? mg.offsetGiay : offsetGiayTaiThoiDiem(mg.iana, msUTC);
  const d = new Date(msUTC + off * 1000);
  const p2 = (n) => String(n).padStart(2, '0');
  const s = `${String(d.getUTCFullYear()).padStart(4, '0')}-${p2(d.getUTCMonth() + 1)}-${p2(d.getUTCDate())}T${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}:${p2(d.getUTCSeconds())}`;
  return s + chuoiOffset(off);
}
