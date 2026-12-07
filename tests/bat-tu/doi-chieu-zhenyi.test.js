// Đối chiếu phép bọc (nhập tứ trụ do lớp lịch Việt Nam tính) với engine Zhenyi chế độ ngày giờ
// ở các ca engine không bị lệch: sinh tại TP.HCM sau 1975 (UTC+7), không sát tiết lệnh, không sát ranh canh giờ.
// Kỳ vọng: toàn bộ lá số và kết quả phán bàn (trừ generated_at) trùng khớp.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { lapLich, CAN, CHI } from '../../lib/lich/index.js';
import { lapLaSoZhenyi, ganThanSat } from '../../lib/bat-tu/zhenyi.js';
import { tinhKhoiVan } from '../../lib/bat-tu/khoi-van.js';

const require = createRequire(import.meta.url);
const { LocalChartAdapter } = require('../../vendor/zhenyi-bazi/dist/core/LocalChartAdapter.js');
const { BlindJudgmentEngine } = require('../../vendor/zhenyi-bazi/dist/core/judgment/BlindJudgmentEngine.js');

const NOW = '2026-07-01T12:00:00+07:00';
const CA = [
  ['1990-06-15', '08:05', 'male'],
  ['1985-03-20', '14:30', 'female'],
  ['2001-11-08', '19:10', 'male'],
  ['1978-09-02', '03:20', 'female'],
  ['2010-01-15', '10:00', 'male'], // trước Lập Xuân: đi nhánh không kiểm năm sinh
];

const tru = (c) => ['year', 'month', 'day', 'hour'].map((k) => c.bazi[`${k}_pillar`].heavenly_stem + c.bazi[`${k}_pillar`].earthly_branch);
const loi = (c) => ({
  shi_shen: c.shi_shen, hidden_stems: c.hidden_stems, nayin: c.nayin, shen_sha: c.shen_sha, kong_wang: c.kong_wang,
  zi_zuo: c.zi_zuo, xing_yun: c.xing_yun, taiyuan: c.taiyuan, minggong: c.minggong, shenggong: c.shenggong, taixi: c.taixi,
  xiao_yun: c.xiao_yun, jiaoyun_rule: c.jiaoyun?.rule,
  da_yun: c.da_yun.map((d) => ({ ...d })),
});
const phanBan = (b) => {
  const x = { ...b };
  delete x.generated_at;
  return x;
};

for (const [ngay, gio, gt] of CA) {
  test(`Đối chiếu chế độ ngày giờ của engine: TP.HCM ${ngay} ${gio} ${gt}`, () => {
    const [y, m, d] = ngay.split('-').map(Number);
    const [h, mi] = gio.split(':').map(Number);
    const lich = lapLich({ nam: y, thang: m, ngay: d, gio: h, phut: mi, thanhPho: 'TP. Hồ Chí Minh' });
    // Điều kiện "không bị lệch": cách tiết lệnh trên 1 ngày, cách ranh canh giờ trên 10 phút
    assert.ok(lich.khoang_cach.tiet_lenh_gan_nhat_phut > 1440);
    assert.ok(lich.khoang_cach.ranh_canh_gio_phut > 10);

    const ad = new LocalChartAdapter();
    const ref = ad.compute({
      id: 0, birthday: ngay, birth_time: gio, gender: gt, is_lunar: 0, is_leap: 0, use_true_solar_time: true,
      birth_longitude: lich.dia_diem.kinh_do, birth_timezone_id: 'Asia/Ho_Chi_Minh', birth_timezone_offset: 7,
    });
    ganThanSat(ad, ref, gt);
    ref.blind_judgment = new BlindJudgmentEngine().analyze(ref, { now: NOW });

    const kv = tinhKhoiVan(lich, gt, 'nam');
    const tt = ['nam', 'thang', 'ngay', 'gio'].map((k) => ({ can: CAN.indexOf(lich.tu_tru[k].can), chi: CHI.indexOf(lich.tu_tru[k].chi) }));
    const khop = (y - 4) % 10 === tt[0].can && (y - 4) % 12 === tt[0].chi;
    const ours = lapLaSoZhenyi({ tuTru: tt, gioiTinh: gt, namSinh: y, tuoiKhoiVan: kv.manh_phai.tuoi_mu, kiemTraNamSinh: khop, thoiDiemXem: NOW });

    assert.deepEqual(tru(ours), tru(ref));
    assert.equal(kv.manh_phai.tuoi_mu, ref.qiyun.year);
    assert.equal(kv.manh_phai.so_ngay_lich, ref.qiyun.source_days);
    assert.deepEqual(loi(ours), loi(ref));
    assert.deepEqual(phanBan(ours.blind_judgment), phanBan(ref.blind_judgment));
  });
}
