// Sinh bảng đối chiếu từ iztro (SylarLong, MIT), KHÔNG đưa iztro vào repo.
// Nguồn: gói npm iztro 2.6.5 (https://github.com/SylarLong/iztro), tra ngày 07/12/2026.
//
// Cách chạy (cài iztro ở thư mục tạm ngoài repo):
//   cd <thư mục tạm> && npm install iztro
//   node tests/tu-vi/fixtures/tao-ky-vong-iztro.mjs <thư mục tạm>/node_modules/iztro tests/tu-vi/fixtures/ky-vong-iztro.json
//
// Gọi astro.byLunar(ngày âm, chỉ số giờ, giới tính, nhuận, fixLeap = true, 'zh-CN') rồi đổi tên sao sang mã tiếng Việt.
// Đầu ra chỉ chứa mã sao tiếng Việt, không chứa chữ Hán.

import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { astro } = require(path.resolve(process.argv[2]));

const CHI = { 子: 1, 丑: 2, 寅: 3, 卯: 4, 辰: 5, 巳: 6, 午: 7, 未: 8, 申: 9, 酉: 10, 戌: 11, 亥: 12 };
const CHINH = {
  紫微: 'tu-vi', 天机: 'thien-co', 太阳: 'thai-duong', 武曲: 'vu-khuc', 天同: 'thien-dong', 廉贞: 'liem-trinh',
  天府: 'thien-phu', 太阴: 'thai-am', 贪狼: 'tham-lang', 巨门: 'cu-mon', 天相: 'thien-tuong', 天梁: 'thien-luong',
  七杀: 'that-sat', 破军: 'pha-quan',
};
const PHU = {
  左辅: 'ta-phu', 右弼: 'huu-bat', 文昌: 'van-xuong', 文曲: 'van-khuc', 天魁: 'thien-khoi', 天钺: 'thien-viet',
  禄存: 'loc-ton', 天马: 'thien-ma', 擎羊: 'kinh-duong', 陀罗: 'da-la', 火星: 'hoa-tinh', 铃星: 'linh-tinh',
  地空: 'dia-khong', 地劫: 'dia-kiep', 红鸾: 'hong-loan', 天喜: 'thien-hy', 天姚: 'thien-rieu', 天刑: 'thien-hinh',
  龙池: 'long-tri', 凤阁: 'phuong-cac', 天哭: 'thien-khoc', 天虚: 'thien-hu', 孤辰: 'co-than', 寡宿: 'qua-tu',
  三台: 'tam-thai', 八座: 'bat-toa', 恩光: 'an-quang', 天贵: 'thien-quy', 天官: 'thien-quan', 天福: 'thien-phuc',
  天才: 'thien-tai', 天寿: 'thien-tho', 华盖: 'hoa-cai', 咸池: 'dao-hoa', 破碎: 'pha-toai', 台辅: 'thai-phu',
  封诰: 'phong-cao', 天德: 'thien-duc', 月德: 'nguyet-duc', 天伤: 'thien-thuong', 天使: 'thien-su', 天厨: 'thien-tru',
  年解: 'giai-than', 截路: 'triet-1', 空亡: 'triet-2', 旬空: 'tuan',
};
const TRANG_SINH = ['长生', '沐浴', '冠带', '临官', '帝旺', '衰', '病', '死', '墓', '绝', '胎', '养'];
const MA_TS = ['trang-sinh', 'moc-duc', 'quan-doi', 'lam-quan', 'de-vuong', 'suy', 'benh', 'tu', 'mo', 'tuyet', 'thai', 'duong'];
const BAC_SI = ['博士', '力士', '青龙', '小耗', '将军', '奏书', '飞廉', '喜神', '病符', '大耗', '伏兵', '官府'];
const MA_BS = ['bac-si', 'luc-si', 'thanh-long', 'tieu-hao', 'tuong-quan', 'tau-thu', 'phi-liem', 'hy-than', 'benh-phu', 'dai-hao', 'phuc-binh', 'quan-phu-bac-si'];
const HOA = { 禄: 'hoa-loc', 权: 'hoa-quyen', 科: 'hoa-khoa', 忌: 'hoa-ky' };
const CUC = { 水二局: 2, 木三局: 3, 金四局: 4, 土五局: 5, 火六局: 6 };
const DO_SANG = { 庙: 'M', 旺: 'V', 得: 'Đ', 利: 'L', 平: 'B', 不: 'K', 陷: 'H' };

// Bộ ca tất định: bộ sinh số giả ngẫu nhiên tuyến tính, hạt giống cố định.
let hat = 20261207;
const ngauNhien = (n) => {
  hat = (hat * 1103515245 + 12345) % 2147483648;
  return Math.floor(hat / 65536) % n; // bỏ các bit thấp có chu kỳ ngắn
};
const cacCa = [];
for (let i = 0; i < 60; i++) {
  cacCa.push({ nam_am: 1930 + ngauNhien(100), thang_am: 1 + ngauNhien(12), ngay_am: 1 + ngauNhien(29), gio: 1 + ngauNhien(12), gioi_tinh: ngauNhien(2) ? 'nam' : 'nu' });
}
// Thêm các ca can Canh và Nhâm để thấy khác biệt Tứ Hóa
cacCa.push({ nam_am: 1990, thang_am: 5, ngay_am: 23, gio: 5, gioi_tinh: 'nu' });
cacCa.push({ nam_am: 1992, thang_am: 9, ngay_am: 7, gio: 12, gioi_tinh: 'nam' });

const ketQua = cacCa.map((ca) => {
  const a = astro.byLunar(`${ca.nam_am}-${ca.thang_am}-${ca.ngay_am}`, ca.gio - 1, ca.gioi_tinh === 'nam' ? '男' : '女', false, true, 'zh-CN');
  const sao = {};
  const doSang = {};
  const tuHoa = {};
  const tuan = [];
  const triet = [];
  const trangSinh = {};
  const bacSi = {};
  let menh;
  let thaiTue;
  let than;
  for (const p of a.palaces) {
    const c = CHI[p.earthlyBranch];
    if (p.name === '命宫') menh = c;
    if (p.isBodyPalace) than = c;
    for (const s of [...p.majorStars, ...p.minorStars, ...p.adjectiveStars]) {
      const ma = CHINH[s.name] ?? PHU[s.name];
      if (!ma) continue;
      if (ma === 'tuan') tuan.push(c);
      else if (ma.startsWith('triet')) triet.push(c);
      else sao[ma] = c;
      if (CHINH[s.name] && s.brightness) doSang[ma] = DO_SANG[s.brightness] ?? s.brightness;
      if (s.mutagen) tuHoa[HOA[s.mutagen]] = ma;
    }
    trangSinh[MA_TS[TRANG_SINH.indexOf(p.changsheng12)]] = c;
    bacSi[MA_BS[BAC_SI.indexOf(p.boshi12)]] = c;
    if (p.suiqian12 === '岁建') thaiTue = c;
  }
  return {
    dau_vao: ca,
    cung_menh: menh,
    cung_than: than,
    cuc_so: CUC[a.fiveElementsClass],
    sao,
    do_sang_chinh_tinh: doSang,
    tu_hoa: tuHoa,
    trang_sinh: trangSinh,
    bac_si: bacSi,
    thai_tue: thaiTue,
    tuan: tuan.sort((x, y) => x - y),
    triet: triet.sort((x, y) => x - y),
  };
});

writeFileSync(process.argv[3], JSON.stringify({
  nguon: 'iztro 2.6.5 (npm), astro.byLunar(..., fixLeap = true, zh-CN); sinh bằng tests/tu-vi/fixtures/tao-ky-vong-iztro.mjs',
  ghi_chu_do_sang: 'M miếu, V vượng, Đ đắc, L lợi, B bình, K bất, H hãm (thang của iztro)',
  cac_ca: ketQua,
}, null, 1));
console.log(ketQua.length, 'ca');
