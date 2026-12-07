// Sát mốc đổi ngày (khoang_cach.ranh_doi_ngay_phut, cảnh báo gan_ranh_doi_ngay, phuong_an_phu.ngay_ke)
// và cảnh báo tỉnh mới gộp từ nhiều tỉnh cũ (dia_danh_tinh_moi_gop).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lapLich, LoiLich, timDiaDanh, tinhCuGopThanh, DIA_DANH } from '../../lib/lich/index.js';

const coCanhBao = (j, ma) => j.canh_bao.some((c) => c.ma === ma);
const tenTru = (tt) => ['nam', 'thang', 'ngay', 'gio'].map((k) => tt[k].ten);

// Chạy lại với giờ đồng hồ gợi ý của phương án ngay_ke (ngày dương lịch), giữ các lựa chọn còn lại.
function chayLaiTheoGoiY(dv, pa) {
  const [ngay, gio] = pa.gio_dong_ho_goi_y.split(' ');
  const [y, m, d] = ngay.split('-').map(Number);
  const [h, p] = gio.split(':').map(Number);
  return lapLich({ ...dv, nam: y, thang: m, ngay: d, gio: h, phut: p, amLich: false, nhuan: false });
}

test('Đà Nẵng 08/09/1988 23:40: giờ mặt trời thực 23:55, cách nửa đêm dưới 5 phút, có cảnh báo và phương án ngày kề', () => {
  // Tự tính: kinh độ Đà Nẵng 108,2097 độ Đông (dia-danh.json, Wikidata) cho giờ trung bình địa phương = UT + 7 giờ 12 phút 50 giây,
  // tức 23:52:50 khi đồng hồ (UTC+7) chỉ 23:40. Phương trình thời gian đầu tháng 9 khoảng +2,5 phút (Meeus ch. 28),
  // nên giờ mặt trời thực khoảng 23:55:20, còn cách 00:00 khoảng 4,7 phút.
  const dv = { nam: 1988, thang: 9, ngay: 8, gio: 23, phut: 40, thanhPho: 'Đà Nẵng (cũ)' };
  const j = lapLich(dv);
  assert.equal(j.gio_mat_troi_thuc.gio_mat_troi_thuc.slice(0, 16), '1988-09-08 23:55');
  assert.ok(Math.abs(j.khoang_cach.ranh_doi_ngay_phut - 4.7) <= 0.2, `ranh_doi_ngay_phut = ${j.khoang_cach.ranh_doi_ngay_phut}`);
  assert.ok(coCanhBao(j, 'gan_ranh_doi_ngay'));
  const pa = j.phuong_an_phu.ngay_ke;
  assert.ok(pa);
  assert.equal(pa.khac_mac_dinh, true);
  assert.deepEqual(pa.khau_kinh, { doi_ngay: '00:00', gio_tinh_tru: 'mat-troi' });
  assert.equal(j.khau_kinh.ngay_tinh_tru_ngay, '1988-09-08');
  assert.equal(pa.ngay_tinh_tru_ngay, '1988-09-09');
  assert.notEqual(pa.tu_tru.ngay.ten, j.tu_tru.ngay.ten);
  assert.equal(pa.tu_tru.gio.ten, j.tu_tru.gio.ten); // dạ Tý: can giờ đã khởi theo ngày hôm sau
  // Cùng cấu trúc với các phương án phụ khác
  for (const k of ['khau_kinh', 'ngay_tinh_tru_ngay', 'tu_tru', 'khac_mac_dinh', 'ghi_chu']) {
    assert.ok(k in pa, k);
    assert.ok(k in j.phuong_an_phu.doi_ngay_23, k);
  }
  // Giờ gợi ý 23:46: chạy lại thì lá số mặc định chính là tứ trụ của phương án ngày kề
  assert.equal(pa.gio_dong_ho_goi_y, '1988-09-08 23:46');
  assert.deepEqual(tenTru(chayLaiTheoGoiY(dv, pa).tu_tru), tenTru(pa.tu_tru));
  // Trước nửa đêm theo khẩu kính 00:00: ngày kề trùng tứ trụ với khẩu kính đổi ngày 23:00
  assert.deepEqual(tenTru(pa.tu_tru), tenTru(j.phuong_an_phu.doi_ngay_23.tu_tru));
});

test('Ngưỡng 15 phút và hai phía của mốc 00:00 (giờ đồng hồ)', () => {
  const goc = { nam: 2024, thang: 3, ngay: 10, thanhPho: 'Hà Nội', thangGio: 'dong-ho' };
  const xa = lapLich({ ...goc, gio: 23, phut: 40 });
  assert.equal(xa.khoang_cach.ranh_doi_ngay_phut, 20);
  assert.ok(!coCanhBao(xa, 'gan_ranh_doi_ngay'));
  assert.equal(xa.phuong_an_phu.ngay_ke, undefined);

  const truoc = lapLich({ ...goc, gio: 23, phut: 50 });
  assert.equal(truoc.khoang_cach.ranh_doi_ngay_phut, 10);
  assert.ok(coCanhBao(truoc, 'gan_ranh_doi_ngay'));
  assert.equal(truoc.phuong_an_phu.ngay_ke.ngay_tinh_tru_ngay, '2024-03-11');
  assert.equal(truoc.phuong_an_phu.ngay_ke.gio_dong_ho_goi_y, '2024-03-11 00:01'); // lệch tối thiểu 10 phút, dư 1 phút

  const sau = lapLich({ ...goc, ngay: 11, gio: 0, phut: 10 });
  assert.equal(sau.khoang_cach.ranh_doi_ngay_phut, 10);
  assert.ok(coCanhBao(sau, 'gan_ranh_doi_ngay'));
  const pa = sau.phuong_an_phu.ngay_ke;
  assert.equal(pa.ngay_tinh_tru_ngay, '2024-03-10');
  assert.equal(pa.gio_dong_ho_goi_y, '2024-03-10 23:58'); // phải lùi quá 10 phút: tối thiểu 11, dư 1 phút
  assert.notEqual(pa.tu_tru.ngay.ten, sau.tu_tru.ngay.ten);
  assert.equal(pa.tu_tru.gio.ten, sau.tu_tru.gio.ten);
  // Hai phía của cùng một nửa đêm cho hai lá số đối xứng nhau
  assert.deepEqual(tenTru(pa.tu_tru), tenTru(truoc.tu_tru));
  assert.deepEqual(tenTru(truoc.phuong_an_phu.ngay_ke.tu_tru), tenTru(sau.tu_tru));

  const trua = lapLich({ ...goc, gio: 12, phut: 0 });
  assert.equal(trua.khoang_cach.ranh_doi_ngay_phut, 720);
  assert.ok(!coCanhBao(trua, 'gan_ranh_doi_ngay'));
});

test('Khẩu kính đổi ngày 23:00: mốc là 23:00, phương án ngày kề đổi cả trụ ngày lẫn trụ giờ', () => {
  const goc = { nam: 2024, thang: 3, ngay: 10, thanhPho: 'Hà Nội', thangGio: 'dong-ho', doiNgay: '23' };
  const truoc = lapLich({ ...goc, gio: 22, phut: 50 });
  assert.equal(truoc.khoang_cach.ranh_doi_ngay_phut, 10);
  assert.ok(coCanhBao(truoc, 'gan_ranh_doi_ngay'));
  assert.equal(truoc.tu_tru.gio.chi, 'Hợi');
  assert.equal(truoc.phuong_an_phu.ngay_ke.tu_tru.gio.chi, 'Tý');
  assert.equal(truoc.phuong_an_phu.ngay_ke.ngay_tinh_tru_ngay, '2024-03-11');
  assert.equal(truoc.phuong_an_phu.ngay_ke.khau_kinh.doi_ngay, '23:00');

  const sau = lapLich({ ...goc, gio: 23, phut: 5 });
  assert.equal(sau.khoang_cach.ranh_doi_ngay_phut, 5);
  assert.equal(sau.khau_kinh.ngay_tinh_tru_ngay, '2024-03-11');
  assert.equal(sau.phuong_an_phu.ngay_ke.ngay_tinh_tru_ngay, '2024-03-10');
  assert.equal(sau.phuong_an_phu.ngay_ke.tu_tru.gio.chi, 'Hợi');

  // Nửa đêm không còn là mốc của khẩu kính này
  const nuaDem = lapLich({ ...goc, gio: 23, phut: 55 });
  assert.equal(nuaDem.khoang_cach.ranh_doi_ngay_phut, 55);
  assert.ok(!coCanhBao(nuaDem, 'gan_ranh_doi_ngay'));
});

test('Giờ gợi ý của phương án ngày kề luôn cho đúng tứ trụ của phương án (quét giờ sát mốc, cả hai khẩu kính, hai thang giờ)', () => {
  let soCa = 0;
  for (const doiNgay of ['00', '23']) {
    for (const thangGio of ['mat-troi', 'dong-ho']) {
      for (const [gio, phut] of [[22, 46], [22, 59], [23, 0], [23, 14], [23, 44], [23, 46], [23, 59], [0, 0], [0, 1], [0, 14]]) {
        const dv = { nam: 1995, thang: 11, ngay: 20, gio, phut, thanhPho: 'Cần Thơ (cũ)', doiNgay, thangGio };
        const j = lapLich(dv);
        const pa = j.phuong_an_phu.ngay_ke;
        assert.equal(!!pa, j.khoang_cach.ranh_doi_ngay_phut < 15);
        assert.equal(coCanhBao(j, 'gan_ranh_doi_ngay'), !!pa);
        if (!pa) continue;
        soCa += 1;
        const lai = chayLaiTheoGoiY(dv, pa);
        assert.deepEqual(tenTru(lai.tu_tru), tenTru(pa.tu_tru), `${doiNgay} ${thangGio} ${gio}:${phut}`);
        assert.equal(lai.khau_kinh.ngay_tinh_tru_ngay, pa.ngay_tinh_tru_ngay);
      }
    }
  }
  assert.ok(soCa >= 12, `chỉ có ${soCa} ca sát mốc`);
});

test('Tỉnh mới gộp từ nhiều tỉnh cũ: cảnh báo dia_danh_tinh_moi_gop kèm danh sách tỉnh cũ', () => {
  // Nguồn: Nghị quyết 202/2025/QH15 (ghi ở dia-danh.json): Đà Nẵng mới gồm Đà Nẵng và Quảng Nam; Lào Cai mới gồm Lào Cai và Yên Bái.
  const goc = { nam: 1988, thang: 9, ngay: 8, gio: 12, phut: 0 };
  const canhBao = (ten) => lapLich({ ...goc, thanhPho: ten }).canh_bao.find((c) => c.ma === 'dia_danh_tinh_moi_gop');

  const dn = canhBao('Đà Nẵng'); // mục mang nhãn "cũ và mới"
  assert.ok(dn);
  assert.deepEqual(dn.tinh_cu, ['Đà Nẵng', 'Quảng Nam']);
  assert.ok(dn.noi_dung.includes('Quảng Nam'));
  assert.equal(canhBao('Đà Nẵng (cũ)'), undefined); // người dùng đã ghi rõ tỉnh cũ
  assert.equal(canhBao('Quảng Nam (cũ)'), undefined);
  assert.equal(canhBao('Quảng Nam'), undefined);
  assert.equal(canhBao('Hà Nội'), undefined); // không gộp tỉnh nào

  assert.deepEqual(canhBao('Lào Cai (mới)').tinh_cu, ['Lào Cai', 'Yên Bái']);
  assert.deepEqual(canhBao('lao-cai-moi').tinh_cu, ['Lào Cai', 'Yên Bái']);
  assert.equal(canhBao('lao-cai-cu'), undefined);
  assert.throws(() => lapLich({ ...goc, thanhPho: 'Lào Cai' }), (e) => e instanceof LoiLich && e.ma === 'dia_danh_mo_ho');

  // Tọa độ không đổi khi thêm "(cũ)" cho mục "cũ và mới"
  assert.equal(lapLich({ ...goc, thanhPho: 'Đà Nẵng' }).dia_diem.kinh_do, lapLich({ ...goc, thanhPho: 'Đà Nẵng (cũ)' }).dia_diem.kinh_do);
});

test('Dữ liệu sap_nhap_tu: mỗi tên tỉnh cũ trong danh sách tra được bằng "<tên> (cũ)" ra đúng một tỉnh cũ', () => {
  const moiGop = DIA_DANH.filter((dd) => tinhCuGopThanh(dd).length > 0);
  assert.equal(DIA_DANH.filter((dd) => dd.moi).length, 34);
  assert.equal(moiGop.length, 23); // 34 đơn vị mới, 11 đơn vị giữ nguyên
  let tong = 0;
  for (const dd of moiGop) {
    for (const ten of tinhCuGopThanh(dd)) {
      const { ketQua, loc } = timDiaDanh(`${ten} (cũ)`);
      assert.ok(ketQua && ketQua.cu, `${dd.id}: ${ten}`);
      assert.equal(loc, 'cu');
      tong += 1;
    }
  }
  assert.equal(tong, 52); // 63 tỉnh cũ trừ 11 đơn vị giữ nguyên
  assert.deepEqual(tinhCuGopThanh(DIA_DANH.find((dd) => dd.id === 'ha-noi')), []);
  assert.deepEqual(tinhCuGopThanh(DIA_DANH.find((dd) => dd.id === 'lao-cai-cu')), []);
});
