// Từ điển Hán sang Hán Việt cho đầu ra engine Zhenyi và hàm kiểm tra không còn chữ Hán.
// Bảng gốc tham khảo `scripts/mangpai_paipan.js` của repo bat-tu-manh-phai, đã sửa và bổ sung:
// Khôi Cương (魁罡, trước ghi nhầm "Khôi Canh"), Âm Sai Dương Thác (阴差阳错), Bát Chuyên Nhật (八专日),
// Thiên Chuyển Nhật (天转日), Địa Chuyển Nhật (地转日), các nhãn State Replay stage_engaged, transformed_candidate.

export class LoiBatTu extends Error {
  constructor(ma, noiDung, chiTiet = undefined) {
    super(noiDung);
    this.ma = ma;
    this.chiTiet = chiTiet;
  }
}

export const CAN_HAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
export const CHI_HAN = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
export const CAN_VN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
export const CHI_VN = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];

const tuMang = (han, vn) => Object.fromEntries(han.map((h, i) => [h, vn[i]]));
export const CAN = tuMang(CAN_HAN, CAN_VN);
export const CHI = tuMang(CHI_HAN, CHI_VN);

export const NGU_HANH = { 木: 'Mộc', 火: 'Hỏa', 土: 'Thổ', 金: 'Kim', 水: 'Thủy' };
export const AM_DUONG = { 阳: 'Dương', 阴: 'Âm' };

export const THAP_THAN = {
  比肩: 'Tỷ Kiên', 劫财: 'Kiếp Tài', 食神: 'Thực Thần', 伤官: 'Thương Quan', 偏财: 'Thiên Tài', 正财: 'Chính Tài',
  七杀: 'Thất Sát', 正官: 'Chính Quan', 偏印: 'Thiên Ấn', 正印: 'Chính Ấn', 日元: 'Nhật Chủ', 日主: 'Nhật Chủ',
};

export const TRUONG_SINH = {
  长生: 'Trường Sinh', 沐浴: 'Mộc Dục', 冠带: 'Quan Đới', 临官: 'Lâm Quan', 帝旺: 'Đế Vượng', 衰: 'Suy',
  病: 'Bệnh', 死: 'Tử', 墓: 'Mộ', 绝: 'Tuyệt', 胎: 'Thai', 养: 'Dưỡng',
};

export const LOAI_TANG_CAN = { 本气: 'Bản khí', 中气: 'Trung khí', 余气: 'Dư khí' };

export const NAP_AM = {
  海中金: 'Hải Trung Kim', 炉中火: 'Lư Trung Hỏa', 大林木: 'Đại Lâm Mộc', 路旁土: 'Lộ Bàng Thổ', 剑锋金: 'Kiếm Phong Kim',
  山头火: 'Sơn Đầu Hỏa', 涧下水: 'Giản Hạ Thủy', 城头土: 'Thành Đầu Thổ', 白蜡金: 'Bạch Lạp Kim', 杨柳木: 'Dương Liễu Mộc',
  泉中水: 'Tuyền Trung Thủy', 屋上土: 'Ốc Thượng Thổ', 霹雳火: 'Tích Lịch Hỏa', 松柏木: 'Tùng Bách Mộc', 长流水: 'Trường Lưu Thủy',
  沙中金: 'Sa Trung Kim', 山下火: 'Sơn Hạ Hỏa', 平地木: 'Bình Địa Mộc', 壁上土: 'Bích Thượng Thổ', 金箔金: 'Kim Bạch Kim',
  覆灯火: 'Phúc Đăng Hỏa', 天河水: 'Thiên Hà Thủy', 大驿土: 'Đại Dịch Thổ', 钗钏金: 'Thoa Xuyến Kim', 桑柘木: 'Tang Đố Mộc',
  大溪水: 'Đại Khê Thủy', 沙中土: 'Sa Trung Thổ', 天上火: 'Thiên Thượng Hỏa', 石榴木: 'Thạch Lựu Mộc', 大海水: 'Đại Hải Thủy',
};

export const TIET_KHI = {
  立春: 'Lập Xuân', 雨水: 'Vũ Thủy', 惊蛰: 'Kinh Trập', 春分: 'Xuân Phân', 清明: 'Thanh Minh', 谷雨: 'Cốc Vũ',
  立夏: 'Lập Hạ', 小满: 'Tiểu Mãn', 芒种: 'Mang Chủng', 夏至: 'Hạ Chí', 小暑: 'Tiểu Thử', 大暑: 'Đại Thử',
  立秋: 'Lập Thu', 处暑: 'Xử Thử', 白露: 'Bạch Lộ', 秋分: 'Thu Phân', 寒露: 'Hàn Lộ', 霜降: 'Sương Giáng',
  立冬: 'Lập Đông', 小雪: 'Tiểu Tuyết', 大雪: 'Đại Tuyết', 冬至: 'Đông Chí', 小寒: 'Tiểu Hàn', 大寒: 'Đại Hàn',
};

// 59 tên thần sát trong `vendor/zhenyi-bazi/dist/data/shensha-rules.json` (78 quy tắc).
export const THAN_SAT = {
  天乙贵人: 'Thiên Ất Quý Nhân', 太极贵人: 'Thái Cực Quý Nhân', 文昌贵人: 'Văn Xương Quý Nhân', 国印贵人: 'Quốc Ấn Quý Nhân',
  金舆: 'Kim Dư', 禄神: 'Lộc Thần', 羊刃: 'Dương Nhận', 飞刃: 'Phi Nhận', 流霞: 'Lưu Hà', 红艳煞: 'Hồng Diễm Sát',
  驿马: 'Dịch Mã', 将星: 'Tướng Tinh', 华盖: 'Hoa Cái', 劫煞: 'Kiếp Sát', 亡神: 'Vong Thần', 天罗地网: 'Thiên La Địa Võng',
  桃花: 'Đào Hoa', 灾煞: 'Tai Sát', 孤辰: 'Cô Thần', 寡宿: 'Quả Tú', 勾绞煞: 'Câu Giảo Sát', 天喜: 'Thiên Hỷ',
  红鸾: 'Hồng Loan', 元辰: 'Nguyên Thần', 披麻: 'Phi Ma', 吊客: 'Điếu Khách', 丧门: 'Tang Môn',
  天德贵人: 'Thiên Đức Quý Nhân', 月德贵人: 'Nguyệt Đức Quý Nhân', 天德合: 'Thiên Đức Hợp', 月德合: 'Nguyệt Đức Hợp',
  天医: 'Thiên Y', 血刃: 'Huyết Nhận', 金神: 'Kim Thần', 十恶大败: 'Thập Ác Đại Bại', 十灵日: 'Thập Linh Nhật',
  阴差阳错: 'Âm Sai Dương Thác', 九丑日: 'Cửu Xú Nhật', 魁罡日: 'Khôi Cương Nhật', 六秀日: 'Lục Tú Nhật',
  八专日: 'Bát Chuyên Nhật', 孤鸾煞: 'Cô Loan Sát', 学堂: 'Học Đường', 三奇贵人: 'Tam Kỳ Quý Nhân', 空亡: 'Không Vong',
  天罗: 'Thiên La', 地网: 'Địa Võng', 天转日: 'Thiên Chuyển Nhật', 地转日: 'Địa Chuyển Nhật', 词馆: 'Từ Quán',
  童子煞: 'Đồng Tử Sát', 天赦日: 'Thiên Xá Nhật', 四废日: 'Tứ Phế Nhật', 天厨贵人: 'Thiên Trù Quý Nhân',
  福星贵人: 'Phúc Tinh Quý Nhân', 德秀贵人: 'Đức Tú Quý Nhân', 拱禄: 'Củng Lộc', 正学堂: 'Chính Học Đường',
  正词馆: 'Chính Từ Quán',
};

// Nhãn phán bàn (BlindJudgmentEngine), khóa là giá trị ASCII của engine.
export const LOAI_CONG = {
  zhi_yong: 'Chế dụng', he_yong: 'Hợp dụng', hua_yong: 'Hóa dụng', sheng_yong: 'Sinh dụng', xie_yong: 'Tiết dụng',
  mu_yong: 'Mộ dụng', composite: 'Làm công phức hợp', xiang_fallback: 'Tượng pháp bổ trợ',
};
export const TRANG_THAI_CONG = {
  effective: 'Thành lập', conditional: 'Thành lập có điều kiện', intent_only: 'Mới ở mức ý hướng',
  countered: 'Bị phá', invalid: 'Không thành lập',
};
export const QUY_THUOC = {
  native: 'Quy chủ hoàn toàn', mostly_native: 'Chủ yếu quy chủ', shared: 'Chủ và khách cùng hưởng',
  mostly_external: 'Chủ yếu thuộc khách (Tân vị)', external: 'Thuộc khách (Tân vị)', unclear: 'Quy thuộc chưa rõ',
};
export const DO_TIN_CAY = { high: 'Cao', medium: 'Trung bình', low: 'Thấp' };
export const HUONG_CONG = {
  internal: 'Nội bộ chủ vị làm công', forward: 'Thuận hướng: chủ vị chế, thu khách vị', reverse: 'Nghịch hướng: khách vị hướng về chủ vị',
  external: 'Khách vị làm công', unclear: 'Chưa rõ hướng làm công', '': 'Chưa rõ hướng làm công',
};
export const CHINH_PHAN = { zheng: 'Chính cục', fan: 'Phản cục', mixed: 'Nửa chính nửa phản', unclear: 'Chưa định chính phản' };
export const TRANG_THAI_GOC = { rooted: 'Có gốc', weak_root: 'Gốc yếu', rootless: 'Không gốc (hư thấu)' };
export const SUC_GOC = {
  strong_direct_root: 'Gốc trực tiếp mạnh', strong_qi: 'Đắc khí mạnh', medium_qi: 'Đắc khí trung bình', weak_qi: 'Đắc khí yếu',
  external_support_only: 'Chỉ có ngoại viện', unsupported: 'Không có trợ lực',
};
export const QUAN_HE = {
  control: 'Khắc', generate: 'Sinh', same_char: 'Đồng chữ (phục ngâm)', clash: 'Xung', tonglu: 'Thông lộc',
  sanhe: 'Tam hợp', tomb_candidate: 'Nhập mộ (ứng viên)', tomb: 'Nhập mộ', stem_branch_combine: 'Can chi ám hợp',
  stem_combine: 'Thiên can ngũ hợp', branch_combine: 'Địa chi lục hợp', combine: 'Hợp', harm: 'Xuyên (hại)', break: 'Phá',
  punish: 'Hình', sanxing: 'Tam hình', same: 'Đồng hành', half_lu_candidate: 'Bán lộc (ứng viên)',
  residual_qi_representative: 'Đại diện dư khí (ứng viên)', tomb_qi_representative: 'Đại diện mộ khí (ứng viên)',
  hidden_stem_manifestation: 'Tàng can thấu xuất', hidden_form_appearance: 'Tàng can hiện hình',
  tonglu_appearance: 'Thông lộc đáo vị', same_branch_appearance: 'Đồng chi đáo vị', same_stem_appearance: 'Đồng can đáo vị',
  yuanshen_appearance: 'Nguyên thân đáo vị', tomb_reach: 'Nhập mộ (ứng viên)',
};
export const HIEU_UNG_TUE_VAN = {
  identity_triggered: 'Thân phận được dẫn động', neutral: 'Trung tính', state_changed: 'Trạng thái thay đổi',
  activated: 'Kích hoạt', stage_context: 'Bối cảnh giai đoạn', unknown: 'Chưa xác định',
};
export const LOAI_DAN_DONG = {
  cross_phase_activate: 'Dẫn động xuyên giai đoạn', cross_phase_identity_activate: 'Thân phận dẫn động xuyên giai đoạn',
  identity_appearance: 'Thân phận đáo vị', appearance: 'Đáo vị', combine_activate: 'Hợp dẫn động',
  clash_activate: 'Xung dẫn động', harm_activate: 'Xuyên dẫn động', break_activate: 'Phá dẫn động', punish_activate: 'Hình dẫn động',
};
export const PHAM_VI_DAN_DONG = {
  stage: 'Cấp giai đoạn', major_timing_eligible: 'Đủ điều kiện ứng kỳ lớn', timing_clue_only: 'Chỉ là manh mối ứng kỳ',
  localization_only: 'Chỉ để định vị thời gian',
};
export const TRANG_THAI_TAI_HIEN = {
  maintained: 'Duy trì nguyên cục', strengthened_candidate: 'Được tăng cường (ứng viên)',
  altered_candidate: 'Có biến động, cần trọng tài ngữ cảnh (ứng viên)', stage_engaged: 'Giai đoạn đã tiếp quản chủ công',
  transformed_candidate: 'Cấu trúc biến hóa (ứng viên)',
};
export const TANG_TUE_VAN = { original: 'Nguyên cục', dayun: 'Đại vận', liunian: 'Lưu niên', liuyue: 'Lưu nguyệt' };
export const DAI_HAN = { 年柱大限: 'Đại hạn trụ năm', 月柱大限: 'Đại hạn trụ tháng', 日柱大限: 'Đại hạn trụ ngày', 时柱大限: 'Đại hạn trụ giờ' };

const TEN_TRU = { year: 'năm', month: 'tháng', day: 'ngày', hour: 'giờ' };

/** Nhãn vị trí của một nút trong engine, ví dụ "original.day.stem" thành "Can ngày". */
export function nhanNut(id, chuHan) {
  const m = /^(original|dayun|liunian|liuyue)\.(?:(year|month|day|hour)\.)?(stem|branch|hidden)(?:\.(\d+))?$/.exec(id || '');
  if (!m) return id || '';
  const [, tang, tru, loai, so] = m;
  const kyTu = chuHan ? (CAN[chuHan] ?? CHI[chuHan] ?? chuHan) : '';
  let ten;
  if (loai === 'stem') ten = 'Can';
  else if (loai === 'branch') ten = 'Chi';
  else ten = `Tàng can ${Number(so) + 1} của chi`;
  const noi = tru ? `${ten} ${TEN_TRU[tru]}` : `${ten} ${TANG_TUE_VAN[tang].toLowerCase()}`;
  const truoc = tang === 'original' || !tru ? noi : `${noi} (${TANG_TUE_VAN[tang]})`;
  return kyTu ? `${truoc} ${kyTu}` : truoc;
}

// Tên cấu trúc làm công: ghép theo mẫu thay vì thay từng chữ (cách thay chữ của script cũ tách sai "入", "库").
const DOI_TUONG = {
  财: 'Tài', 官: 'Quan', 杀: 'Sát', 印: 'Ấn', 用: 'dụng thần', 食伤: 'Thực Thương', 比劫: 'Tỷ Kiếp', ...THAP_THAN, ...NGU_HANH,
  主位之体: 'Thể của chủ vị', 宾位之用: 'Dụng của khách vị',
};
const CUM_CO_DINH = {
  食伤泄秀: 'Thực Thương tiết tú', 印制食伤: 'Ấn chế Thực Thương', 比劫制财: 'Tỷ Kiếp chế Tài', 财制印: 'Tài chế Ấn',
  食伤制杀: 'Thực Thương chế Sát', 食伤制官: 'Thực Thương chế Quan', 伤官制官: 'Thương Quan chế Quan',
  伤官合杀: 'Thương Quan hợp Sát', 食伤生财: 'Thực Thương sinh Tài', 杀印相生: 'Sát Ấn tương sinh',
  官印相生: 'Quan Ấn tương sinh', 阳刃驾杀: 'Dương Nhận giá Sát', 羊刃驾杀: 'Dương Nhận giá Sát', 印化官杀: 'Ấn hóa Quan Sát',
  象法辅助: 'Tượng pháp bổ trợ', 命局意向尚未形成闭环: 'Ý hướng mệnh cục chưa khép kín',
  日主向外输出: 'Nhật chủ xuất lực ra ngoài',
};
const danhSachHanh = (s) => s.split('、').map((x) => NGU_HANH[x] ?? x).join(', ');

function dichDoan(doan) {
  if (CUM_CO_DINH[doan]) return CUM_CO_DINH[doan];
  let m = /^主位合(.+)$/.exec(doan);
  if (m && DOI_TUONG[m[1]]) return `Chủ vị hợp ${DOI_TUONG[m[1]]}`;
  m = /^(.+)成势制(.+)$/.exec(doan);
  if (m && DOI_TUONG[m[2]]) return `${danhSachHanh(m[1])} thành thế chế ${DOI_TUONG[m[2]]}`;
  m = /^(.+)成势$/.exec(doan);
  if (m) return `${danhSachHanh(m[1])} thành thế`;
  m = /^(.+)入(.)库(候选)?$/.exec(doan);
  if (m && DOI_TUONG[m[1]] && CHI[m[2]]) return `${DOI_TUONG[m[1]]} nhập khố ${CHI[m[2]]}${m[3] ? ' (ứng viên)' : ''}`;
  // Mẫu chung của classifyZhiTitle: "<thập thần của thể>制<thập thần của dụng>", ví dụ 劫财制正官
  m = /^(.+)制(.+)$/.exec(doan);
  if (m && DOI_TUONG[m[1]] && DOI_TUONG[m[2]]) return `${DOI_TUONG[m[1]]} chế ${DOI_TUONG[m[2]]}`;
  return doan; // còn chữ Hán: bộ kiểm tra cuối sẽ báo lỗi
}

/** Dịch tên cấu trúc, ví dụ "食伤制杀 → 杀印相生", "象法辅助 · 土、金成势", "正财入辰库候选". */
export function dichTenCauTruc(ten) {
  if (!ten) return null;
  return String(ten).split(' → ').map((p) => p.split(' · ').map((d) => dichDoan(d.trim())).join(': ')).join(' → ');
}

export const tenTru = (chuoiHan) => {
  const [c, k] = Array.from(chuoiHan || '');
  return c && k ? `${CAN[c] ?? c} ${CHI[k] ?? k}` : (chuoiHan || '');
};

/** Tra bảng; không có thì trả nguyên giá trị (ASCII giữ nguyên, chữ Hán sẽ bị bộ kiểm tra bắt). */
export const tra = (bang, k) => (k == null ? null : (bang[k] ?? k));

const CHU_HAN = /[⺀-⿿　-〿㐀-䶿一-鿿豈-﫿＀-￯]/;

/** Duyệt đối tượng; gặp chuỗi (hoặc khóa) chứa chữ Hán thì ném LoiBatTu kèm danh sách đường dẫn. */
export function kiemTraKhongChuHan(obj) {
  const loi = [];
  const duyet = (v, duong) => {
    if (loi.length >= 20) return;
    if (typeof v === 'string') {
      if (CHU_HAN.test(v)) loi.push(`${duong}: ${v}`);
    } else if (Array.isArray(v)) {
      v.forEach((x, i) => duyet(x, `${duong}[${i}]`));
    } else if (v && typeof v === 'object') {
      for (const [k, x] of Object.entries(v)) {
        if (CHU_HAN.test(k)) loi.push(`${duong}.${k} (khóa)`);
        duyet(x, `${duong}.${k}`);
      }
    }
  };
  duyet(obj, '$');
  if (loi.length) throw new LoiBatTu('con_chu_han', 'Đầu ra còn chữ Hán chưa dịch; không in kết quả. Cần bổ sung từ điển lib/bat-tu/tu-dien.js.', loi);
  return obj;
}
