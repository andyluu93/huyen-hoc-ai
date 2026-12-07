// Kiểm thử bổ sung cho lớp Bát Tự: tóm tắt phương án phụ, cắt dẫn động có ưu tiên, giao vận trước ngày sinh,
// ngũ hành thiên can, lời ghi nguồn engine, cách in JSON kiểu gọn và giới hạn kích thước bản gọn.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { lapLich, DIA_DANH } from '../../lib/lich/index.js';
import { lapBatTu, chonDanDong } from '../../lib/bat-tu/index.js';
import { inGon, RONG_MOT_DONG } from '../../lib/bat-tu/in-json.js';

const CLI = fileURLToPath(new URL('../../cli/bat-tu.js', import.meta.url));
const coCanhBao = (j, ma) => j.canh_bao.some((c) => c.ma === ma);
const tomCong = (g) => (g ? { ten: g.ten, loai: g.loai, trang_thai: g.trang_thai } : null);
const canNgay = (j) => {
  const r = j.phan_ban.can_khi.find((x) => x.nut.startsWith('Can ngày'));
  return { trang_thai: r.trang_thai, du_luc_phat_cong: r.du_luc_phat_cong };
};
// Phần của một đường làm công dùng để xét "không đổi"
const loiCong = (g) => (g ? [g.ten, g.loai, g.trang_thai, g.chu_the, g.doi_tuong, g.quy_thuoc?.ket_qua ?? null, g.chinh_phan ?? null] : null);

// Ca chạy thử: nữ, 08/09/1988 23:40, Đà Nẵng. Ghi "(cũ)" để không lẫn cảnh báo tỉnh mới gộp.
const DV_DA_NANG = { nam: 1988, thang: 9, ngay: 8, gio: 23, phut: 40, thanhPho: 'Đà Nẵng (cũ)' };

// Lập đầy đủ lá số của một phương án phụ, đúng theo lệnh ghi ở cach_lap_day_du.
function lapTheoPhuongAn(dv, ten, pa, gioiTinh) {
  if (ten === 'doi_ngay_23') return lapBatTu({ lich: lapLich({ ...dv, doiNgay: '23' }), gioiTinh });
  if (ten === 'doi_ngay_00') return lapBatTu({ lich: lapLich({ ...dv, doiNgay: '00' }), gioiTinh });
  if (ten === 'gio_dong_ho') return lapBatTu({ lich: lapLich({ ...dv, thangGio: 'dong-ho' }), gioiTinh });
  if (ten === 'gio_mat_troi') return lapBatTu({ lich: lapLich({ ...dv, thangGio: 'mat-troi' }), gioiTinh });
  const m = /--date (\d{4})-(\d{2})-(\d{2}) --time (\d{2}):(\d{2})/.exec(pa.cach_lap_day_du);
  assert.ok(m, pa.cach_lap_day_du);
  return lapBatTu({ lich: lapLich({ ...dv, nam: +m[1], thang: +m[2], ngay: +m[3], gio: +m[4], phut: +m[5] }), gioiTinh });
}

test('Phương án phụ: tóm tắt chủ công, thứ công, căn khí can ngày khớp với lần chạy đầy đủ; khac_biet nêu đúng điểm đổi', () => {
  // Trụ ngày 08/09/1988: từ mốc 01/10/1949 là ngày Giáp Tý (Wikipedia "Sexagenary cycle") tới 08/09/1988 là 14222 ngày,
  // 14222 mod 60 = 2, nên là Bính Dần; ngày kề 09/09/1988 là Đinh Mão.
  assert.equal(((Date.UTC(1988, 8, 8) - Date.UTC(1949, 9, 1)) / 864e5) % 60, 2);
  const md = lapBatTu({ lich: lapLich(DV_DA_NANG), gioiTinh: 'nu', namXem: 2027 });
  assert.equal(md.tu_tru.ngay.ten, 'Bính Dần');
  assert.deepEqual(Object.keys(md.phuong_an_phu).sort(), ['doi_ngay_23', 'ngay_ke']);

  for (const [ten, pa] of Object.entries(md.phuong_an_phu)) {
    // Trường cũ vẫn còn, trường mới có đủ
    for (const k of ['khau_kinh', 'ngay_tinh_tru_ngay', 'tu_tru', 'khac_mac_dinh', 'chu_cong', 'cach_lap_day_du', 'dong_chu_cong', 'thu_cong', 'can_khi_can_ngay', 'khac_biet']) {
      assert.ok(k in pa, `${ten}.${k}`);
    }
    assert.equal(pa.khac_mac_dinh, true);
    assert.equal(pa.tu_tru.ngay.ten, 'Đinh Mão');
    const dayDu = lapTheoPhuongAn(DV_DA_NANG, ten, pa, 'nu');
    assert.deepEqual(['nam', 'thang', 'ngay', 'gio'].map((k) => dayDu.tu_tru[k].ten), ['nam', 'thang', 'ngay', 'gio'].map((k) => pa.tu_tru[k].ten));
    assert.deepEqual(pa.chu_cong, tomCong(dayDu.phan_ban.chu_cong));
    assert.deepEqual(pa.thu_cong, tomCong(dayDu.phan_ban.thu_cong));
    assert.equal(pa.dong_chu_cong, dayDu.phan_ban.dong_chu_cong);
    assert.deepEqual(pa.can_khi_can_ngay, canNgay(dayDu));

    assert.ok(pa.khac_biet.includes('Trụ ngày: Bính Dần thành Đinh Mão.'));
    assert.ok(!pa.khac_biet.some((s) => s.startsWith('Trụ năm') || s.startsWith('Trụ tháng') || s.startsWith('Trụ giờ')));
    // "Chủ công: không đổi" chỉ được ghi khi phần cốt lõi của chủ công trùng hẳn giữa hai lần chạy đầy đủ
    const khongDoi = pa.khac_biet.some((s) => s.startsWith('Chủ công: không đổi'));
    assert.equal(khongDoi, JSON.stringify(loiCong(md.phan_ban.chu_cong)) === JSON.stringify(loiCong(dayDu.phan_ban.chu_cong)));
    const thuKhongDoi = pa.khac_biet.some((s) => s.startsWith('Thứ công: không đổi'));
    assert.equal(thuKhongDoi, JSON.stringify(loiCong(md.phan_ban.thu_cong)) === JSON.stringify(loiCong(dayDu.phan_ban.thu_cong)));

    // Hồi quy cho đúng ca đã gây nhầm (giá trị quan sát từ engine 2.0.2): tên chủ công trùng nhưng lá số vẫn khác
    assert.equal(pa.chu_cong.ten, md.phan_ban.chu_cong.ten);
    assert.ok(pa.khac_biet.some((s) => s.startsWith('Chủ công: cùng tên')));
    assert.notEqual(pa.thu_cong.ten, md.phan_ban.thu_cong.ten);
    assert.ok(pa.khac_biet.some((s) => s.startsWith('Thứ công: ')));
    assert.notDeepEqual(pa.can_khi_can_ngay, canNgay(md));
    assert.ok(pa.khac_biet.some((s) => s.startsWith('Căn khí can ngày: ')));
  }
  assert.equal(md.phuong_an_phu.doi_ngay_23.cach_lap_day_du, 'Chạy lại với --doi-ngay 23.');
  assert.ok(md.phuong_an_phu.ngay_ke.cach_lap_day_du.includes('--date 1988-09-08 --time 23:46'));
});

test('Phương án phụ trùng mặc định (00:30): không có tóm tắt, khac_biet rỗng', () => {
  const j = lapBatTu({ lich: lapLich({ nam: 1970, thang: 6, ngay: 15, gio: 0, phut: 30, thanhPho: 'Hà Nội' }), gioiTinh: 'nam' });
  const pa = j.phuong_an_phu.doi_ngay_23;
  assert.equal(pa.khac_mac_dinh, false);
  assert.equal(pa.chu_cong, null);
  assert.equal(pa.thu_cong, null);
  assert.equal(pa.dong_chu_cong, null);
  assert.equal(pa.can_khi_can_ngay, null);
  assert.deepEqual(pa.khac_biet, []);
});

test('Tóm tắt phương án phụ khớp lần chạy đầy đủ trên nhiều ca (giờ Tý, giờ đồng hồ khác giờ mặt trời, khẩu kính 23:00)', () => {
  const ds = [
    [{ nam: 2024, thang: 3, ngay: 10, gio: 23, phut: 30, thanhPho: 'Hà Nội', thangGio: 'dong-ho' }, 'nam'],
    [{ nam: 2024, thang: 11, ngay: 3, gio: 12, phut: 50, thanhPho: 'Hà Nội' }, 'nu'],
    [{ nam: 1995, thang: 11, ngay: 20, gio: 22, phut: 52, thanhPho: 'Cần Thơ (cũ)', doiNgay: '23', thangGio: 'dong-ho' }, 'nam'],
    [{ nam: 1979, thang: 4, ngay: 2, gio: 0, phut: 6, thanhPho: 'Huế', thangGio: 'dong-ho' }, 'nu'],
  ];
  let soPhuongAn = 0;
  for (const [dv, gioiTinh] of ds) {
    const md = lapBatTu({ lich: lapLich(dv), gioiTinh });
    for (const [ten, pa] of Object.entries(md.phuong_an_phu)) {
      if (!pa.khac_mac_dinh) continue;
      soPhuongAn += 1;
      const dayDu = lapTheoPhuongAn(dv, ten, pa, gioiTinh);
      assert.deepEqual(pa.chu_cong, tomCong(dayDu.phan_ban.chu_cong), ten);
      assert.deepEqual(pa.thu_cong, tomCong(dayDu.phan_ban.thu_cong), ten);
      assert.equal(pa.dong_chu_cong, dayDu.phan_ban.dong_chu_cong, ten);
      assert.deepEqual(pa.can_khi_can_ngay, canNgay(dayDu), ten);
      const soTruDoi = ['nam', 'thang', 'ngay', 'gio'].filter((k) => pa.tu_tru[k].ten !== md.tu_tru[k].ten).length;
      assert.equal(pa.khac_biet.filter((s) => s.startsWith('Trụ ')).length, soTruDoi, ten);
      assert.equal(pa.khac_biet.filter((s) => s.startsWith('Chủ công: ')).length, 1, ten);
      assert.equal(pa.khac_biet.filter((s) => s.startsWith('Thứ công: ')).length, 1, ten);
    }
  }
  assert.ok(soPhuongAn >= 4, `chỉ có ${soPhuongAn} phương án khác mặc định`);
});

test('chonDanDong: khi cắt giữ trước mục ứng kỳ lớn, rồi tầng Lưu niên, rồi phần còn lại; giữ thứ tự gốc', () => {
  const dv = (i) => ({ layer: 'dayun', scope: 'stage', i });
  const manhMoi = (i) => ({ layer: 'liunian', scope: 'timing_clue_only', i });
  const lon = (i) => ({ layer: 'liunian', scope: 'major_timing_eligible', i });
  // Thứ tự gốc của engine: tầng Đại vận trước, tầng Lưu niên sau
  const ds = [dv(0), dv(1), dv(2), dv(3), dv(4), dv(5), dv(6), manhMoi(7), lon(8), manhMoi(9), lon(10), lon(11)];
  const kq = chonDanDong(ds, 8);
  assert.equal(kq.biCat, true);
  assert.deepEqual(kq.giu.map((x) => x.i), [0, 1, 2, 7, 8, 9, 10, 11]);
  // Nhiều mục ứng kỳ lớn hơn giới hạn: chỉ giữ mục ứng kỳ lớn, theo thứ tự gốc
  const nhieu = [dv(0), ...Array.from({ length: 10 }, (_, k) => lon(k + 1)), manhMoi(11)];
  assert.deepEqual(chonDanDong(nhieu, 8).giu.map((x) => x.i), [1, 2, 3, 4, 5, 6, 7, 8]);
  // Không vượt giới hạn: giữ nguyên
  const it = [dv(0), lon(1)];
  assert.deepEqual(chonDanDong(it, 8), { giu: it, biCat: false });
});

test('Bản gọn không làm rơi dẫn động "Đủ điều kiện ứng kỳ lớn" khi cắt; có cờ dan_dong_bi_cat', () => {
  const lich = lapLich({ nam: 1990, thang: 6, ngay: 15, gio: 8, phut: 5, thanhPho: 'TP. Hồ Chí Minh (cũ)' });
  const LON = 'Đủ điều kiện ứng kỳ lớn';
  let soNamBiCat = 0;
  for (let nam = 2024; nam <= 2031; nam++) {
    const gon = lapBatTu({ lich, gioiTinh: 'nam', namXem: nam }).phan_ban.tue_van;
    const dayDu = lapBatTu({ lich, gioiTinh: 'nam', namXem: nam, dayDu: true }).phan_ban.tue_van;
    assert.equal(dayDu.dan_dong_bi_cat, false);
    assert.equal(dayDu.dan_dong.length, dayDu.so_dan_dong);
    assert.equal(gon.so_dan_dong, dayDu.so_dan_dong);
    assert.equal(gon.dan_dong_bi_cat, gon.dan_dong.length < gon.so_dan_dong);
    assert.equal(gon.dan_dong.length, Math.min(8, gon.so_dan_dong));
    const soLon = (x) => x.dan_dong.filter((d) => d.pham_vi === LON).length;
    const soLuuNien = (x) => x.dan_dong.filter((d) => d.tang === 'Lưu niên').length;
    assert.equal(soLon(gon), Math.min(8, soLon(dayDu)), `năm ${nam}`);
    assert.equal(soLuuNien(gon), Math.min(8, soLuuNien(dayDu)), `năm ${nam}`);
    // Các mục được giữ là dãy con đúng thứ tự của bản đầy đủ
    let vt = 0;
    for (const d of gon.dan_dong) {
      const tim = dayDu.dan_dong.findIndex((x, i) => i >= vt && JSON.stringify(x) === JSON.stringify(d));
      assert.ok(tim >= 0, `năm ${nam}`);
      vt = tim + 1;
    }
    if (gon.dan_dong_bi_cat) soNamBiCat += 1;
  }
  // Năm 2026 của lá số này có 10 dẫn động, trong đó 8 mục ứng kỳ lớn nằm sau 2 mục tầng Đại vận (quan sát từ engine 2.0.2)
  assert.ok(soNamBiCat >= 1);
  const nam2026 = lapBatTu({ lich, gioiTinh: 'nam', namXem: 2026 }).phan_ban.tue_van;
  assert.equal(nam2026.dan_dong_bi_cat, true);
  assert.ok(nam2026.dan_dong.every((d) => d.pham_vi === LON));
});

test('Giao vận của đại vận 1 trước ngày sinh: có cảnh báo giao_van_truoc_ngay_sinh, chỉ khi hư tuế khởi vận là 1', () => {
  // Ca Đà Nẵng: engine tính năm khởi vận = năm sinh + hư tuế - 1 = 1988 (LocalPaipan: startYear = yy + virtual_age - 1),
  // ngày giao vận theo quy tắc nạp âm (Mậu Thìn, Đại Lâm Mộc: tiết Đại Hàn) rơi vào tháng 1/1988, trước ngày sinh 08/09/1988.
  const j = lapBatTu({ lich: lapLich(DV_DA_NANG), gioiTinh: 'nu', namXem: 2027 });
  assert.equal(j.khoi_van.hu_tue_dua_vao_engine, 1);
  assert.equal(j.khoi_van.nam_khoi_van, 1988);
  assert.equal(j.khoi_van.quy_tac_giao_van.tiet_khi, 'Đại Hàn');
  assert.ok(j.dai_van[0].giao_van.slice(0, 10) < j.lich.duong_lich.ngay);
  assert.ok(coCanhBao(j, 'giao_van_truoc_ngay_sinh'));
  assert.ok(j.dai_van[0].chuyen_chi_van.slice(0, 10) > j.lich.duong_lich.ngay);

  // Tính chất chung: cảnh báo có khi và chỉ khi ngày giao vận đầu đứng trước ngày sinh; khi có thì hư tuế là 1
  let soCo = 0;
  for (const [nam, thang, ngay, gt] of [[1990, 6, 15, 'nam'], [1990, 6, 15, 'nu'], [1993, 2, 21, 'nam'], [2001, 12, 9, 'nu'], [1975, 5, 6, 'nam'], [1984, 10, 9, 'nu'], [1984, 10, 9, 'nam'], [2010, 8, 8, 'nam']]) {
    const x = lapBatTu({ lich: lapLich({ nam, thang, ngay, gio: 10, phut: 20, thanhPho: 'Hà Nội' }), gioiTinh: gt });
    const truoc = x.dai_van[0].giao_van.slice(0, 10) < x.lich.duong_lich.ngay;
    assert.equal(coCanhBao(x, 'giao_van_truoc_ngay_sinh'), truoc, `${nam}-${thang}-${ngay} ${gt}`);
    if (truoc) {
      soCo += 1;
      assert.equal(x.khoi_van.hu_tue_dua_vao_engine, 1);
    }
    if (x.khoi_van.hu_tue_dua_vao_engine > 1) assert.equal(truoc, false);
  }
  assert.ok(soCo >= 1);
  // Chế độ nhập tứ trụ không có ngày sinh nên không có cảnh báo này
  const tt = lapBatTu({ tuTru: ['Mậu Thìn', 'Tân Dậu', 'Bính Dần', 'Canh Tý'], namSinh: 1988, tuoiKhoiVan: 1, gioiTinh: 'nu' });
  assert.ok(!coCanhBao(tt, 'giao_van_truoc_ngay_sinh'));
  assert.equal(tt.khoi_van.hu_tue_dua_vao_engine, 1);
});

test('nguon.engine nói đúng nguồn tứ trụ theo chế độ; tu_tru.<trụ>.ngu_hanh_can khớp dữ liệu của engine', () => {
  const ngayGio = lapBatTu({ lich: lapLich(DV_DA_NANG), gioiTinh: 'nu' });
  assert.equal(ngayGio.dau_vao.che_do, 'ngay_gio');
  assert.ok(ngayGio.nguon.engine.startsWith('Zhenyi-bazi 2.0.2 (MIT, ZhenYi)'));
  assert.ok(ngayGio.nguon.engine.includes('lớp lịch Việt Nam'));
  assert.ok(!ngayGio.nguon.engine.includes('chế độ nhập tứ trụ'));
  const tuTru = lapBatTu({ tuTru: ['Canh Ngọ', 'Nhâm Ngọ', 'Tân Hợi', 'Ất Mùi'], gioiTinh: 'nam' });
  assert.equal(tuTru.dau_vao.che_do, 'tu_tru');
  assert.ok(tuTru.nguon.engine.includes('người dùng nhập thẳng'));

  // Hành của can lấy từ engine qua tàng can (can, ngu_hanh) và nhat_chu; đối chiếu với ngu_hanh_can của từng trụ
  const theoEngine = new Map();
  const ds = [ngayGio, tuTru];
  for (const [nam, thang] of [[1984, 2], [1985, 3], [1986, 5], [1987, 7], [1988, 9], [1989, 11], [1990, 1], [1991, 4], [1992, 6], [1993, 8]]) {
    ds.push(lapBatTu({ lich: lapLich({ nam, thang, ngay: 17, gio: 9, phut: 30, thanhPho: 'Hà Nội' }), gioiTinh: 'nam' }));
  }
  for (const j of ds) {
    for (const tru of Object.values(j.tu_tru)) for (const tc of tru.tang_can) theoEngine.set(tc.can, tc.ngu_hanh);
    theoEngine.set(j.nhat_chu.can, j.nhat_chu.ngu_hanh);
  }
  assert.equal(theoEngine.size, 10); // đủ 10 thiên can
  for (const j of ds) {
    for (const [ten, tru] of Object.entries(j.tu_tru)) assert.equal(tru.ngu_hanh_can, theoEngine.get(tru.can), `${ten} ${tru.can}`);
    assert.equal(j.tu_tru.ngay.ngu_hanh_can, j.nhat_chu.ngu_hanh);
  }
  assert.deepEqual(['nam', 'thang', 'ngay', 'gio'].map((k) => tuTru.tu_tru[k].ngu_hanh_can), ['Kim', 'Thủy', 'Kim', 'Mộc']);
});

test('inGon: cùng dữ liệu với JSON.stringify, mảng và đối tượng ngắn nằm trên một dòng, thụt 1 dấu cách', () => {
  const v = {
    a: 1, b: 'chữ có "nháy" và \\ gạch chéo', c: null, d: [], e: {}, bo: undefined,
    ngan: ['Tý', 'Sửu'], doiTuong: { can: 'Mậu', chi: 'Thìn', ten: 'Mậu Thìn' },
    dai: Array.from({ length: 30 }, (_, i) => `phần tử thứ ${i}`),
    long: { x: { y: { z: 'x'.repeat(RONG_MOT_DONG + 5), k: [1, 2, 3] } } },
  };
  const out = inGon(v);
  assert.deepEqual(JSON.parse(out), JSON.parse(JSON.stringify(v)));
  assert.ok(out.includes('"ngan": ["Tý", "Sửu"]'));
  assert.ok(out.includes('"doiTuong": { "can": "Mậu", "chi": "Thìn", "ten": "Mậu Thìn" }'));
  assert.ok(out.includes('"d": []') && out.includes('"e": {}'));
  assert.ok(!out.includes('"bo"'));
  assert.ok(out.includes('\n "dai": [\n  "phần tử thứ 0",\n'));
  assert.ok(out.includes('\n "long": {\n  "x": {\n   "y": {\n    "z": '));
  assert.ok(out.includes('"k": [1, 2, 3]'));
  assert.equal(inGon([1, 2]), '[1, 2]');
  assert.equal(inGon('x'), '"x"');
});

test('Bản gọn dưới 30 KB sau khi thêm trường: các ca lớn nhất đã gặp và một loạt lá số sát nửa đêm', () => {
  // Ba ca đầu là các ca lớn nhất tìm được khi quét 3000 lá số giả ngẫu nhiên (lớn nhất 27360 byte với cách in kiểu gọn).
  const ds = [
    [{ nam: 1954, thang: 1, ngay: 19, gio: 23, phut: 52, thanhPho: 'gia-lai-moi', thangGio: 'dong-ho' }, 'nam', 1988],
    [{ nam: 2014, thang: 7, ngay: 28, gio: 0, phut: 1, thanhPho: 'ca-mau' }, 'nam', 2055],
    [{ nam: 1953, thang: 8, ngay: 1, gio: 2, phut: 4, thanhPho: 'an-giang-cu', doiNgay: '23' }, 'nu', 1992],
  ];
  // Bộ sinh số giả ngẫu nhiên tất định (mulberry32)
  let s = 20261207;
  const rnd = (n) => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) % n; };
  for (let i = 0; i < 40; i++) {
    const nam = 1940 + rnd(80);
    const truocNuaDem = rnd(2) === 0;
    ds.push([{
      nam, thang: 1 + rnd(12), ngay: 1 + rnd(28), gio: truocNuaDem ? 23 : 0, phut: truocNuaDem ? 35 + rnd(25) : rnd(25),
      thanhPho: DIA_DANH[rnd(DIA_DANH.length)].id, doiNgay: rnd(4) === 0 ? '23' : '00', thangGio: rnd(3) === 0 ? 'dong-ho' : 'mat-troi',
    }, rnd(2) ? 'nam' : 'nu', nam + 16 + rnd(50)]);
  }
  let lonNhat = 0;
  let soBaPhuongAn = 0;
  for (const [dv, gioiTinh, namXem] of ds) {
    const kq = lapBatTu({ lich: lapLich(dv), gioiTinh, namXem });
    const out = `${inGon(kq)}\n`;
    const kt = Buffer.byteLength(out);
    assert.ok(kt < 30000, `${JSON.stringify(dv)} ${gioiTinh} ${namXem}: ${kt} byte`);
    assert.deepEqual(JSON.parse(out), JSON.parse(JSON.stringify(kq)));
    lonNhat = Math.max(lonNhat, kt);
    if (Object.keys(kq.phuong_an_phu).length >= 3) soBaPhuongAn += 1;
  }
  assert.ok(soBaPhuongAn >= 1, 'loạt ca phải có ca đủ 3 phương án phụ');
  assert.ok(lonNhat > 20000, 'loạt ca phải có ca lớn');
});

test('CLI in kiểu gọn: JSON hợp lệ, dưới 30 KB, đủ khóa cũ và trường mới cho ca Đà Nẵng 08/09/1988 23:40', () => {
  const out = execFileSync(process.execPath, [CLI, '--date', '1988-09-08', '--time', '23:40', '--city', 'Đà Nẵng', '--gender', 'nu', '--nam-xem', '2027'], { encoding: 'utf8' });
  assert.ok(Buffer.byteLength(out) < 30000, `kích thước ${Buffer.byteLength(out)} byte`);
  assert.ok(!/[\u2013\u2014]/.test(out));
  const j = JSON.parse(out);
  for (const k of ['schema_version', 'dau_vao', 'nguon', 'lich', 'tu_tru', 'nhat_chu', 'ngu_hanh_dem', 'cung_phu', 'than_sat', 'khoi_van', 'dai_van', 'luu_nien', 'phan_ban', 'canh_bao', 'phuong_an_phu']) {
    assert.ok(k in j, k);
  }
  assert.equal(j.lich.khoang_cach.ranh_doi_ngay_phut < 15, true);
  for (const ma of ['dia_danh_tinh_moi_gop', 'gan_ranh_doi_ngay', 'khau_kinh_gio_ty', 'giao_van_truoc_ngay_sinh']) assert.ok(coCanhBao(j, ma), ma);
  assert.deepEqual(j.canh_bao.find((c) => c.ma === 'dia_danh_tinh_moi_gop').tinh_cu, ['Đà Nẵng', 'Quảng Nam']);
  assert.equal(typeof j.phan_ban.tue_van.dan_dong_bi_cat, 'boolean');
  assert.ok(j.phuong_an_phu.ngay_ke && j.phuong_an_phu.doi_ngay_23);
  // In kiểu gọn: thụt 1 dấu cách, đối tượng ngắn trên một dòng
  assert.ok(out.startsWith('{\n "schema_version": "bat-tu/1",\n'));
  assert.ok(out.includes('"nhat_chu": { "can": "Bính", "ngu_hanh": "Hỏa", "am_duong": "Dương" }'));
});
