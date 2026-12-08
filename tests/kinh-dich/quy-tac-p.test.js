// Quy tắc chấm vượng suy theo trả lời của P ngày 08/12/2026, hai lần (docs/05_kinh-dich-hoi-dong.md, mục 7):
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

const ket = (...a) => xetNhatMoTheoP(...a)?.ket;

test('Nhật mộ: có sinh vượng thì chờ xuất mộ; hưu tù bị hào động tiết khắc thì bỏ', () => {
  // Tý Thủy tháng Tý: Vượng.
  assert.equal(ket({ chi: 'Tý', hanh: 'Thủy', dong: false, chiBien: null }, ctx, []), 'cho-xuat');
  // Sửu Thổ tháng Tý (Tù) nhưng được hào động Ngọ Hỏa sinh.
  assert.equal(ket({ chi: 'Sửu', hanh: 'Thổ', dong: false, chiBien: null }, ctx, ['Ngọ']), 'cho-xuat');
  // Tuất Thổ tháng Tý (Tù), bị hào động Thân Kim tiết khí.
  assert.equal(ket({ chi: 'Tuất', hanh: 'Thổ', dong: false, chiBien: null }, ctx, ['Thân']), 'bo');
  // Tuất Thổ tháng Tý (Tù), bị hào động Dần Mộc khắc.
  assert.equal(ket({ chi: 'Tuất', hanh: 'Thổ', dong: false, chiBien: null }, ctx, ['Dần']), 'bo');
});

test('Nhật mộ, hưu tù, không có hào động tác động: xét nhật thần sinh trợ (P lần 2)', () => {
  // Dậu Kim tháng Mão (Tù), ngày Sửu: Sửu Thổ sinh Kim, chờ xuất mộ.
  const kim = { chiThang: 'Mão', chiNgay: 'Sửu', tuanKhong: ['Ngọ', 'Mùi'] };
  assert.equal(ket({ chi: 'Dậu', hanh: 'Kim', dong: false, chiBien: null }, kim, []), 'cho-xuat');
  // Mão Mộc tháng Thân (Tử), ngày Mùi: Mộc khắc Mùi Thổ, bỏ.
  const moc = { chiThang: 'Thân', chiNgay: 'Mùi', tuanKhong: ['Tý', 'Sửu'] };
  assert.equal(ket({ chi: 'Mão', hanh: 'Mộc', dong: false, chiBien: null }, moc, []), 'bo');
  const vs = vuongSuyHao({ chi: 'Mão', dong: false, chiBien: null }, moc, []);
  assert.equal(vs.nhap_mo, 'Nhập mộ (Nhật mộ)');
  assert.ok(vs.chi_tiet.includes('Nhật mộ (hưu tù, nhật thần không sinh trợ) -15'));
});

test('Hào trùng chi ngày là Lâm nhật, không tính nhập mộ (P lần 2)', () => {
  const vs = vuongSuyHao({ chi: 'Thìn', dong: false, chiBien: null }, ctx, ['Thân']);
  assert.equal(vs.nhap_mo, null);
  assert.ok(vs.chi_tiet.includes('Lâm nhật +4'));
});

test('Hào động gặp Tuần Không: giữ lực, ghi ngày xuất không và xung không (P lần 2)', () => {
  // Ví dụ của P: kỵ thần Thân Kim tuần không động khắc dụng thần Dần Mộc, gieo ngày Mùi.
  const c = { chiThang: 'Tý', chiNgay: 'Mùi', tuanKhong: ['Thân', 'Dậu'] };
  const dan = vuongSuyHao({ chi: 'Dần', dong: false, chiBien: null }, c, ['Thân']);
  assert.ok(dan.chi_tiet.includes('Hào động Thân khắc (Thân Tuần Không: tác động chờ ngày Thân hoặc Dần) -2'));
  const than = vuongSuyHao({ chi: 'Thân', dong: true, chiBien: 'Dậu' }, c, []);
  assert.ok(than.chi_tiet.includes('Hào động gặp Tuần Không: tác động chờ ngày Thân (xuất không) hoặc ngày Dần (xung không)'));
});

test('vuongSuyHao: nhật mộ có sinh vượng trừ nhẹ, hưu tù bị tiết trừ nặng', () => {
  const vuong = vuongSuyHao({ chi: 'Tý', dong: false, chiBien: null }, ctx, []);
  assert.equal(vuong.nhap_mo, 'Nhập khố (Nhật mộ)');
  assert.ok(vuong.chi_tiet.includes('Nhật mộ (có sinh vượng, chờ xuất mộ) -2'));
  const bo = vuongSuyHao({ chi: 'Mùi', dong: false, chiBien: null }, ctx, ['Thân']);
  assert.equal(bo.nhap_mo, 'Nhập mộ (Nhật mộ)');
  assert.ok(bo.chi_tiet.includes('Nhật mộ (hưu tù, bị hào động tiết khắc) -15'));
});
test('Hào tĩnh vượng bị nhật xung là Ám động, không tính nhập mộ tại ngày xung nó (P lần 3)', () => {
  // Tuất Thổ tháng Tý, ngày Thìn: Thìn xung Tuất, Thìn cũng là mộ của Thổ.
  const vs = vuongSuyHao({ chi: 'Tuất', dong: false, chiBien: null }, ctx, []);
  assert.ok(vs.trang_thai.includes('Ám động'));
  assert.equal(vs.nhap_mo, null);
});

test('Hào tĩnh vượng có lực bị nguyệt xung là Ám động; yếu thì vẫn Nguyệt phá (P lần 3)', () => {
  // Tý Thủy tháng Ngọ, ngày Thân (Kim sinh Thủy): có lực, Ám động.
  const manh = vuongSuyHao({ chi: 'Tý', dong: false, chiBien: null }, { chiThang: 'Ngọ', chiNgay: 'Thân', tuanKhong: ['Thìn', 'Tỵ'] }, []);
  assert.ok(manh.trang_thai.includes('Ám động'));
  assert.equal(manh.nguyet_pha, false);
  assert.ok(manh.chi_tiet.includes('Ám động (nguyệt xung) +5'));
  // Tý Thủy tháng Ngọ, ngày Mùi (Thổ khắc Thủy): yếu, Nguyệt phá.
  const yeu = vuongSuyHao({ chi: 'Tý', dong: false, chiBien: null }, { chiThang: 'Ngọ', chiNgay: 'Mùi', tuanKhong: ['Tý', 'Sửu'] }, []);
  assert.ok(yeu.trang_thai.includes('Nguyệt phá'));
  assert.equal(yeu.nguyet_pha, true);
  // Hào động bị nguyệt xung: vẫn Nguyệt phá (Ám động chỉ xét hào tĩnh).
  const dong = vuongSuyHao({ chi: 'Tý', dong: true, chiBien: 'Hợi' }, { chiThang: 'Ngọ', chiNgay: 'Thân', tuanKhong: ['Thìn', 'Tỵ'] }, []);
  assert.equal(dong.nguyet_pha, true);
});