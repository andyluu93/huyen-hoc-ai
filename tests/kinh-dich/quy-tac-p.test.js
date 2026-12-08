// Ba quy tắc chấm vượng suy theo trả lời của P ngày 08/12/2026 (docs/05_kinh-dich-hoi-dong.md, mục 7):
// tuần không khi lâm nguyệt hoặc lâm nhật; phục thần vượng khi phi thần bị nguyệt phá; nhập mộ tại nhật thần.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { vuongSuyHao, vuongSuyPhucThan, xetNhatMoTheoP } from '../../lib/kinh-dich/phan-tich.js';

const ctx = { chiThang: 'Tý', chiNgay: 'Thìn', tuanKhong: ['Tý', 'Sửu'] };

test('Tuần không: hào lâm nguyệt kiến là Giả không, không trừ điểm Chân không', () => {
  const vs = vuongSuyHao({ chi: 'Tý', dong: false, chiBien: null }, ctx, []);
  assert.ok(vs.trang_thai.includes('Giả không'));
  assert.ok(!vs.trang_thai.includes('Chân không'));
  assert.ok(!vs.chi_tiet.some((c) => c.startsWith('Chân không')));
});

test('Tuần không: hào không lâm nguyệt, lâm nhật, điểm âm vẫn là Chân không', () => {
  const vs = vuongSuyHao({ chi: 'Sửu', dong: false, chiBien: null }, { ...ctx, chiThang: 'Mão' }, []);
  assert.ok(vs.trang_thai.includes('Chân không'));
});

test('Phục thần được tháng sinh (Tướng), phi thần bị nguyệt phá: Phục hữu dụng, chờ ngày', () => {
  const p = vuongSuyPhucThan('Mão', 'Ngọ', ctx);
  assert.equal(p.muc, 'Phục hữu dụng');
  assert.ok(p.trang_thai.some((t) => t.includes('chờ ngày')));
});

test('Phục thần không được tháng sinh vượng thì không áp quy tắc phi thần nguyệt phá', () => {
  const p = vuongSuyPhucThan('Mão', 'Dần', { chiThang: 'Thân', chiNgay: 'Thìn', tuanKhong: ['Tý', 'Sửu'] });
  assert.ok(!p.trang_thai.some((t) => t.includes('chờ ngày')));
});

test('Nhật mộ: có sinh vượng thì chờ xuất mộ; hưu tù bị hào động tiết khắc thì bỏ', () => {
  // Tý Thủy tháng Tý: Vượng.
  assert.equal(xetNhatMoTheoP({ chi: 'Tý', hanh: 'Thủy', dong: false, chiBien: null }, ctx, []), 'cho-xuat');
  // Sửu Thổ tháng Tý (Tù) nhưng được hào động Ngọ Hỏa sinh.
  assert.equal(xetNhatMoTheoP({ chi: 'Sửu', hanh: 'Thổ', dong: false, chiBien: null }, ctx, ['Ngọ']), 'cho-xuat');
  // Tuất Thổ tháng Tý (Tù), bị hào động Thân Kim tiết khí.
  assert.equal(xetNhatMoTheoP({ chi: 'Tuất', hanh: 'Thổ', dong: false, chiBien: null }, ctx, ['Thân']), 'bo');
  // Tuất Thổ tháng Tý (Tù), bị hào động Dần Mộc khắc.
  assert.equal(xetNhatMoTheoP({ chi: 'Tuất', hanh: 'Thổ', dong: false, chiBien: null }, ctx, ['Dần']), 'bo');
  // Hưu tù, không có hào động tác động: P chưa nêu, giữ cách chấm theo điểm.
  assert.equal(xetNhatMoTheoP({ chi: 'Tuất', hanh: 'Thổ', dong: false, chiBien: null }, ctx, []), null);
  // Mở rộng của engine: hào chính là chi ngày thì không bỏ.
  assert.equal(xetNhatMoTheoP({ chi: 'Thìn', hanh: 'Thổ', dong: false, chiBien: null }, ctx, ['Thân']), 'cho-xuat');
});

test('vuongSuyHao: nhật mộ có sinh vượng trừ nhẹ, hưu tù bị tiết trừ nặng', () => {
  const vuong = vuongSuyHao({ chi: 'Tý', dong: false, chiBien: null }, ctx, []);
  assert.equal(vuong.nhap_mo, 'Nhập khố (Nhật mộ)');
  assert.ok(vuong.chi_tiet.includes('Nhật mộ (có sinh vượng, chờ xuất mộ) -2'));
  const bo = vuongSuyHao({ chi: 'Tuất', dong: false, chiBien: null }, ctx, ['Thân']);
  assert.equal(bo.nhap_mo, 'Nhập mộ (Nhật mộ)');
  assert.ok(bo.chi_tiet.includes('Nhật mộ (hưu tù, bị hào động tiết khắc) -15'));
});
