// Bọc engine Zhenyi-bazi v2.0.2 (vendor/zhenyi-bazi, CommonJS, MIT).
// Chỉ dùng chế độ nhập tứ trụ: tứ trụ do lớp lịch Việt Nam tính, engine không tự tính âm lịch hay tiết khí để quyết định trụ.
// Không gọi api.js (hàm attachBlindJudgment ở đó đọc đồng hồ máy); tự gắn thần sát và gọi BlindJudgmentEngine với options.now.

import { createRequire } from 'node:module';
import { CAN_HAN, CHI_HAN, LoiBatTu } from './tu-dien.js';

const require = createRequire(import.meta.url);
const { LocalChartAdapter } = require('../../vendor/zhenyi-bazi/dist/core/LocalChartAdapter.js');
const { BlindJudgmentEngine } = require('../../vendor/zhenyi-bazi/dist/core/judgment/BlindJudgmentEngine.js');
export const QUY_TAC_THAN_SAT = require('../../vendor/zhenyi-bazi/dist/data/shensha-rules.json');
export const PHIEN_BAN_ZHENYI = '2.0.2';

// Mốc dùng khi không có năm xem: phần timing của kết quả bị bỏ, mốc này chỉ để engine không đọc đồng hồ máy.
const MOC_KHONG_NAM_XEM = '1800-01-01T00:00:00Z';

/** Chuỗi tứ trụ Hán từ chỉ số can, chi: [{can, chi}] với can 0..9, chi 0..11. */
export const truHan = (t) => CAN_HAN[t.can] + CHI_HAN[t.chi];

export function ganThanSat(adapter, chart, gender) {
  // Theo api.js attachShenSha của engine (cùng thuật toán), chép lại để không phải gọi computePaipan.
  const shenSha = adapter.computeShenSha(chart, gender === 'male' ? 1 : 2);
  chart.shen_sha_full = shenSha.main ?? [];
  chart.shen_sha = { year: [], month: [], day: [], hour: [] };
  const pillarMap = { 年柱: 'year', 月柱: 'month', 日柱: 'day', 时柱: 'hour' };
  for (const rule of chart.shen_sha_full) {
    for (const match of rule.matches ?? []) {
      const key = pillarMap[match.target_pillar ?? ''];
      const name = String(rule.name ?? '').trim();
      if (key && name && !chart.shen_sha[key].includes(name)) chart.shen_sha[key].push(name);
    }
  }
  for (let i = 0; i < (chart.da_yun ?? []).length; i++) {
    const step = chart.da_yun[i];
    step.shen_sha = shenSha.dayun?.[i]?.[1] ?? [];
    for (const ln of step.liu_nian ?? []) {
      ln.shen_sha = shenSha.liunian?.[i]?.[Number(ln.year)]?.[1] ?? [];
    }
  }
}

/**
 * Lập lá số bằng engine từ tứ trụ.
 * @param {object} p
 * @param {Array<{can:number, chi:number}>} p.tuTru 4 trụ năm, tháng, ngày, giờ (chỉ số)
 * @param {'male'|'female'} p.gioiTinh
 * @param {number} [p.namSinh] năm dùng tính hư tuế và năm giao vận
 * @param {number} [p.tuoiKhoiVan] hư tuế khởi vận 1..10 (quy tắc Manh Phái của engine)
 * @param {boolean} [p.kiemTraNamSinh=true] true: đi qua computeFromPillars (engine kiểm năm sinh khớp trụ năm);
 *   false: gọi thẳng buildDirectInfo, dùng khi năm sinh là năm dương lịch trước Lập Xuân (để khớp chế độ ngày giờ của engine).
 * @param {string|null} [p.thoiDiemXem] ISO, truyền vào options.now; null thì bỏ phần tuế vận
 */
export function lapLaSoZhenyi(p) {
  const adapter = new LocalChartAdapter();
  const gender = p.gioiTinh;
  const pillars = p.tuTru.map(truHan);
  const coKhoiVan = p.tuoiKhoiVan != null;
  let chart;
  try {
    if (p.kiemTraNamSinh !== false) {
      chart = adapter.computeFromPillars({
        id: 0, name: '', gender, input_mode: 'pillars',
        direct_pillars: { year: pillars[0], month: pillars[1], day: pillars[2], hour: pillars[3] },
        direct_birth_year: p.namSinh ?? '',
        direct_qiyun_year: coKhoiVan ? p.tuoiKhoiVan : '',
        direct_qiyun_month: coKhoiVan ? 0 : '',
        birth_region: '',
      });
    } else {
      const tg = p.tuTru.map((t) => t.can);
      const dz = p.tuTru.map((t) => t.chi);
      const g = gender === 'male' ? 0 : 1;
      const info = adapter.buildDirectInfo(tg, dz, g, p.namSinh, p.tuoiKhoiVan, 0, coKhoiVan);
      if (dz[3] === 0) {
        const ratStart = [0, 2, 4, 6, 8][tg[2] % 5];
        info.zi_hour_variant = tg[3] === (ratStart + 2) % 10 ? 'night' : 'early';
      }
      const profile = {
        id: 0, name: '', gender, input_mode: 'pillars', birth_region: '',
        direct_pillars: { year: pillars[0], month: pillars[1], day: pillars[2], hour: pillars[3] },
        direct_birth_year: p.namSinh, direct_qiyun_year: coKhoiVan ? p.tuoiKhoiVan : '', direct_qiyun_month: coKhoiVan ? 0 : '',
      };
      chart = adapter.formatResult(info, profile, null, { date: '', time: '', parts: [] }, g, '', false);
    }
  } catch (e) {
    throw new LoiBatTu('engine_tu_choi', 'Engine Zhenyi từ chối tứ trụ hoặc năm sinh đã nhập (tứ trụ không hợp lệ theo ngũ hổ độn, ngũ thử độn, hoặc năm sinh không khớp trụ năm).', [String(e?.message ?? e).replace(/[^\x20-\x7E]/g, '')].filter(Boolean));
  }
  ganThanSat(adapter, chart, gender);
  const engine = new BlindJudgmentEngine();
  const bj = engine.analyze(chart, { now: p.thoiDiemXem ?? MOC_KHONG_NAM_XEM });
  delete bj.generated_at;
  if (!p.thoiDiemXem) {
    bj.timing = null;
    if (bj.presentation) delete bj.presentation.timing_label;
  }
  chart.blind_judgment = bj;
  return chart;
}
