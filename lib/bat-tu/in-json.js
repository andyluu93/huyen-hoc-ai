// In JSON kiểu gọn cho CLI Bát Tự: mảng hoặc đối tượng nào viết vừa một dòng thì in trên một dòng,
// phần còn lại xuống dòng và thụt 1 dấu cách mỗi cấp. Kết quả vẫn là JSON hợp lệ, cùng dữ liệu, cùng thứ tự khóa
// với JSON.stringify; chỉ khác khoảng trắng. Mục đích: giữ bản gọn dưới 30 KB sau khi thêm trường.

export const RONG_MOT_DONG = 110;

function motDong(v) {
  if (v === null || typeof v !== 'object') return JSON.stringify(v);
  if (Array.isArray(v)) return v.length ? `[${v.map(motDong).join(', ')}]` : '[]';
  const muc = Object.entries(v);
  return muc.length ? `{ ${muc.map(([k, x]) => `${JSON.stringify(k)}: ${motDong(x)}`).join(', ')} }` : '{}';
}

function inCap(v, thut) {
  if (v === null || typeof v !== 'object') return JSON.stringify(v);
  const mot = motDong(v);
  if (thut.length + mot.length <= RONG_MOT_DONG) return mot;
  const trong = `${thut} `;
  if (Array.isArray(v)) return `[\n${v.map((x) => trong + inCap(x, trong)).join(',\n')}\n${thut}]`;
  return `{\n${Object.entries(v).map(([k, x]) => `${trong}${JSON.stringify(k)}: ${inCap(x, trong)}`).join(',\n')}\n${thut}}`;
}

/** Chuỗi JSON kiểu gọn của một giá trị. Giá trị được chuẩn hóa qua JSON trước (bỏ khóa undefined như JSON.stringify). */
export function inGon(giaTri) {
  return inCap(JSON.parse(JSON.stringify(giaTri)), '');
}
