// Dựng khối văn bản "=== DỮ LIỆU QUẺ ===" từ JSON kinh-dich/2 để đưa cho người luận (hội đồng 8 sư phụ).
// Phần đầu theo khuôn serializeQue của repo luan-que-kinh-dich (src/ai/agents/prompts/shared.ts dòng 55 đến 188,
// commit dd29def). Khác bản cũ: dòng HÀO ĐỘNG ghi đúng vị trí (bản cũ lệch một hào), ký hiệu hào âm viết "(- -)",
// tam hình và lục hại ghi kèm nguồn, các mục trống ghi "Không có", và thêm các khối mới ở cuối.
// Văn bản không chứa chữ Hán, không chứa ký tự gạch dài.

import { TEN_HAO, BAT_QUAI } from './du-lieu.js';

const kyHieu = (amDuong) => (amDuong === 'dương' ? 'Dương (---)' : 'Âm (- -)');
const LT_TAT = { 'Thê Tài': 'Tài', 'Tử Tôn': 'Tử', 'Huynh Đệ': 'Huynh', 'Phụ Mẫu': 'Phụ', 'Quan Quỷ': 'Quan' };
const tenHao = (viTri) => TEN_HAO[viTri - 1];
const dsHao = (ds) => ds.map(tenHao).join(', ');
const theUng = (x) => (x === 'Thế' ? 'T' : x === 'Ứng' ? 'Ư' : null);
const THU_TU_THAN_SAT = ['Quý Nhân', 'Lộc Thần', 'Dương Nhận', 'Văn Xương', 'Kiếp Sát', 'Hoa Cái', 'Mưu Tinh',
  'Thiên Y', 'Thiên Hỷ', 'Tai Sát', 'Dịch Mã', 'Đào Hoa', 'Tướng Tinh'];
// Nhãn nguồn trong JSON ("Hào 3", "Hào 3 động", "Hào biến 3") đổi sang tên hào dùng trong văn bản.
const tenNguon = (n) => n.replace(/^Hào biến ([1-6])$/, (_, v) => `hào biến của ${tenHao(Number(v))}`)
  .replace(/^Hào ([1-6])( .+)?$/, (_, v, duoi) => tenHao(Number(v)) + (duoi ?? ''));
const nguonChi = (tp) => tp.map((t) => `${t.chi} (${t.nguon.map(tenNguon).join(', ')})`).join('; ');
// Cảnh báo của lớp lịch viết cho giờ sinh; ở đây là giờ gieo quẻ.
const doiTuLich = (s) => s.replace(/Giờ sinh/g, 'Giờ gieo').replace(/giờ sinh/g, 'giờ gieo')
  .replace(/Sinh trong/g, 'Gieo trong').replace(/Thời điểm sinh/g, 'Thời điểm gieo').replace(/Lá số/g, 'Quẻ');

function khoiQueGoc(q) {
  const d = [`QUẺ GỐC: ${q.que_chu.ten}`, `Cung quẻ: ${q.que_chu.cung} (${q.que_chu.ngu_hanh_cung}), ${q.que_chu.the_he}`];
  d.push(`Loại quẻ: ${q.que_chu.loai.length ? q.que_chu.loai.join(', ') : 'Không thuộc Lục xung, Lục hợp, Du hồn, Quy hồn'}`);
  for (const h of q.hao) {
    const p = [`${tenHao(h.vi_tri)}:`, kyHieu(h.am_duong), h.chi, h.ngu_hanh, h.luc_than, h.luc_than_thu];
    if (h.the_ung) p.push(theUng(h.the_ung));
    if (h.dong) p.push('Động');
    p.push(`[${h.vuong_suy.muc}]`);
    if (h.tuan_khong) p.push('(Tuần Không)');
    d.push(p.join(' '));
    for (const pt of q.phuc_than.filter((x) => x.duoi_hao === h.vi_tri)) {
      const tt = [...pt.vuong_suy.trang_thai];
      if (pt.tuan_khong) tt.push('Tuần Không');
      if (pt.nguyet_pha) tt.push('Nguyệt phá');
      if (pt.nhat_xung) tt.push('Nhật xung');
      let s = `  → Phục Thần tại ${tenHao(h.vi_tri)}: ${LT_TAT[pt.luc_than]}-${pt.chi} [${pt.vuong_suy.muc}, điểm ${pt.vuong_suy.diem}]`;
      if (tt.length) s += ` (${tt.join(', ')})`;
      d.push(s);
      d.push(`    Chi tiết Phục Thần: ${pt.luc_than} ${pt.chi} ${pt.ngu_hanh}; quan hệ với phi thần ${pt.phi_than.chi} ${pt.phi_than.ngu_hanh}: ${pt.quan_he_phi_phuc}${pt.vuong_suy.chi_tiet.length ? `; ${pt.vuong_suy.chi_tiet.join('; ')}` : ''}`);
    }
  }
  return d;
}

function khoiQueBien(q) {
  if (!q.hao_dong.length || !q.que_bien) return [['(Quẻ tĩnh: không có hào động, không có quẻ biến)']];
  const b = q.que_bien;
  const d = [`QUẺ BIẾN: ${b.ten}`];
  if (b.cung && Array.isArray(b.loai)) {
    d.push(`Cung và loại của quẻ biến: cung ${b.cung} (${b.ngu_hanh_cung}), ${b.the_he}; ${b.loai.length ? b.loai.join(', ') : 'không thuộc Lục xung, Lục hợp, Du hồn, Quy hồn'}`);
  }
  for (const h of q.que_bien.hao) {
    const p = [`${tenHao(h.vi_tri)}:`, kyHieu(h.am_duong), h.chi, h.ngu_hanh, h.luc_than];
    if (h.the_ung) p.push(theUng(h.the_ung));
    if (h.tu_hao_dong) p.push('(hào biến)');
    d.push(p.join(' '));
  }
  // Bản cũ in HAO_NAMES[i] với i đếm từ 1 nên lệch một hào; ở đây ghi đúng vị trí.
  return [d, [`HÀO ĐỘNG: ${dsHao(q.hao_dong)}`]];
}

function khoiThoiGian(q) {
  const cc = q.dau_vao.can_chi;
  const d = ['THỜI GIAN:', `Nhật Thần: ${q.nhat_than.can} ${q.nhat_than.chi}`, `Nguyệt Kiến: ${q.nguyet_kien.can} ${q.nguyet_kien.chi}`,
    `Năm: ${cc.nam ? `${cc.nam.can} ${cc.nam.chi}` : 'Không có'}`];
  if (cc.gio) d.push(`Giờ: ${cc.gio.can} ${cc.gio.chi}`);
  else if (q.dau_vao.gio_chi) d.push(`Giờ: ${q.dau_vao.gio_chi}`);
  return d;
}

function khoiTamHop(q) {
  if (!q.tam_hop_cuc.length) return ['Tam Hợp Cục: Không có'];
  const d = ['Tam Hợp Cục:'];
  for (const c of q.tam_hop_cuc) d.push(`  - ${c.cuc}: hóa ${c.ngu_hanh} cục. Nguồn: ${nguonChi(c.thanh_phan)}`);
  return d;
}

function khoiNgam(q) {
  const quaiPhan = q.phan_ngam.filter((x) => x.cap === 'quái');
  const quaiPhuc = q.phuc_ngam.filter((x) => x.cap === 'quái');
  const haoPhan = q.phan_ngam.filter((x) => x.cap === 'hào').map((x) => x.vi_tri);
  const haoPhuc = q.phuc_ngam.filter((x) => x.cap === 'hào').map((x) => x.vi_tri);
  const d = [];
  const moTaQuai = (ds) => ds.map((x) => `${x.vi_tri} (${x.tu} hóa ${x.thanh})`).join(', ');
  if (quaiPhan.length === 2) d.push('Quẻ Phản Ngâm: Có (nội quái và ngoại quái đều hóa thành quái đối xung)');
  if (quaiPhan.length) d.push(`Quái Phản Ngâm: ${moTaQuai(quaiPhan)}`);
  if (quaiPhuc.length) d.push(`Quái Phục Ngâm: ${moTaQuai(quaiPhuc)} (quái đổi nhưng địa chi các hào giữ nguyên)`);
  if (haoPhan.length) d.push(`Hào Phản Ngâm: ${dsHao(haoPhan)} (động hóa Địa Chi tương xung)`);
  if (haoPhuc.length) d.push(`Hào Phục Ngâm: ${dsHao(haoPhuc)} (động hóa cùng Địa Chi)`);
  return d.length ? d : ['Phản Ngâm, Phục Ngâm: Không có'];
}

function khoiTamHinh(q) {
  if (!q.tam_hinh.length) return ['Tam Hình: Không có'];
  const d = ['Tam Hình:'];
  for (const t of q.tam_hinh) {
    let s = `  - ${t.ten} (${t.thanh_phan.map((x) => x.chi).join(', ')})${t.du_bo ? '' : ', chưa đủ bộ'}. Nguồn: ${nguonChi(t.thanh_phan)}`;
    if (!t.khong_tinh_hao_bien) s += '. Chỉ thành khi tính cả hào biến';
    else if (t.du_bo && !t.khong_tinh_hao_bien.du_bo) s += '. Đủ bộ nhờ hào biến';
    d.push(s);
  }
  return d;
}

function khoiLucHai(q) {
  if (!q.luc_hai.length) return ['Lục Hại: Không có'];
  const d = [`Lục Hại: ${q.luc_hai.map((h) => h.cap.replace(' ', '-')).join(', ')}`];
  for (const h of q.luc_hai) d.push(`  - ${h.cap.replace(' ', '-')}. Nguồn: ${nguonChi(h.thanh_phan)}${h.khong_tinh_hao_bien ? '' : '. Chỉ thành khi tính cả hào biến'}`);
  return d;
}

function khoiThanSat(q) {
  const d = ['Thần Sát:'];
  const in1 = (t) => {
    const ten = t.ten === 'Dương Nhận' ? 'Dương Nhận (Kinh Dương)' : t.ten;
    d.push(`  ${ten}: ${t.chi.join(', ')}${t.hao.length ? ` (lâm ${dsHao(t.hao)})` : ''}`);
  };
  for (const ten of THU_TU_THAN_SAT) { const t = q.than_sat.find((x) => x.ten === ten); if (t) in1(t); }
  for (const t of q.than_sat) if (!THU_TU_THAN_SAT.includes(t.ten)) in1(t);
  return d;
}

function khoiVuongSuy(q) {
  const d = ['VƯỢNG SUY THEO HÀO:'];
  for (const h of q.hao) {
    const vs = h.vuong_suy;
    d.push(`  ${tenHao(h.vi_tri)}: ${vs.muc} (điểm ${vs.diem})${vs.trang_thai.length ? ` - ${vs.trang_thai.join(', ')}` : ''}`);
    if (vs.chi_tiet.length) d.push(`    Chi tiết: ${vs.chi_tiet.join('; ')}`);
  }
  return d;
}

// Nội quái là hạ quái (hào 1 đến 3), ngoại quái là thượng quái (hào 4 đến 6); ngũ hành của quái theo bảng bát quái.
function khoiNoiNgoaiQuai(q) {
  const moTa = (que) => `nội quái ${que.ha_quai} (${BAT_QUAI[que.ha_quai].hanh}), ngoại quái ${que.thuong_quai} (${BAT_QUAI[que.thuong_quai].hanh})`;
  const d = ['NỘI QUÁI, NGOẠI QUÁI:',
    `  Quẻ gốc (${q.que_chu.ten}): ${moTa(q.que_chu)}`,
    q.que_bien ? `  Quẻ biến (${q.que_bien.ten}): ${moTa(q.que_bien)}` : '  Quẻ biến: không có'];
  // Quái nào có hào động và hóa thành quái gì (dùng cho tượng pháp, ví dụ "Chấn dưới động").
  if (q.que_bien && q.hao_dong.length) {
    const tach = q.hao_dong.map((vi) => {
      const [ten, k] = vi <= 3 ? ['nội quái', 'ha_quai'] : ['ngoại quái', 'thuong_quai'];
      const goc = q.que_chu[k];
      const bien = q.que_bien[k];
      return `${tenHao(vi)} thuộc ${ten} ${goc}${goc === bien ? '' : `, quái này hóa thành ${bien}`}`;
    });
    d.push(`  Quái có hào động: ${tach.join('; ')}`);
  }
  return d;
}

function khoiHaoBien(q) {
  const d = ['HÀO BIẾN (HỒI ĐẦU, TIẾN THOÁI, HÓA KHÔNG, PHÁ, MỘ, TUYỆT):'];
  const dong = q.hao.filter((h) => h.bien);
  if (!dong.length) return [...d, '  Không có hào động'];
  for (const h of dong) {
    const b = h.bien;
    const nhan = [];
    if (b.hoi_dau) nhan.push(b.hoi_dau);
    if (b.hoa_tien_thoai) nhan.push(b.hoa_tien_thoai);
    if (b.hoa_khong) nhan.push('Hóa Không (chi biến lâm Tuần Không)');
    if (b.hoa_pha) nhan.push('Hóa Phá (chi biến bị nguyệt kiến xung)');
    if (b.hoa_mo) nhan.push('Hóa Mộ');
    if (b.hoa_tuyet) nhan.push('Hóa Tuyệt');
    if (b.hoa_xung) nhan.push('Hóa xung (chi biến xung chi gốc)');
    if (b.hoa_hop) nhan.push('Hóa hợp (chi biến hợp chi gốc)');
    d.push(`  ${tenHao(h.vi_tri)}: ${h.chi} ${h.ngu_hanh} ${h.luc_than} hóa ${b.chi} ${b.ngu_hanh} ${b.luc_than}: ${nhan.length ? nhan.join('; ') : 'không có quan hệ đặc biệt'}`);
  }
  return d;
}

function khoiTruongSinh(q) {
  const d = [`TRƯỜNG SINH THEO NHẬT THẦN (ngày ${q.nhat_than.chi}):`];
  for (const h of q.hao) d.push(`  ${tenHao(h.vi_tri)}: ${h.chi} ${h.ngu_hanh} tại ${h.truong_sinh}`);
  for (const h of q.hao) if (h.bien) d.push(`  Hào biến của ${tenHao(h.vi_tri)}: ${h.bien.chi} ${h.bien.ngu_hanh} tại ${h.bien.truong_sinh}`);
  for (const p of q.phuc_than) d.push(`  Phục thần ${LT_TAT[p.luc_than]}-${p.chi} (dưới ${tenHao(p.duoi_hao)}): ${p.ngu_hanh} tại ${p.truong_sinh}`);
  return d;
}

function khoiNguyetLenh(q) {
  const d = [`VƯỢNG TƯỚNG HƯU TÙ TỬ THEO NGUYỆT LỆNH (tháng ${q.nguyet_kien.chi}, lệnh ${q.nguyet_kien.ngu_hanh}):`];
  for (const h of q.hao) d.push(`  ${tenHao(h.vi_tri)}: ${h.chi} ${h.ngu_hanh}: ${h.nguyet_lenh}`);
  for (const h of q.hao) if (h.bien) d.push(`  Hào biến của ${tenHao(h.vi_tri)}: ${h.bien.chi} ${h.bien.ngu_hanh}: ${h.bien.nguyet_lenh}`);
  for (const p of q.phuc_than) d.push(`  Phục thần ${LT_TAT[p.luc_than]}-${p.chi} (dưới ${tenHao(p.duoi_hao)}): ${p.ngu_hanh}: ${p.nguyet_lenh}`);
  d.push('  (Thang 5 mức này chỉ xét hành của hào so với hành của chi tháng; mức trong khối VƯỢNG SUY THEO HÀO là thang tổng hợp của engine.)');
  return d;
}

function khoiHopXung(q) {
  const d = ['LỤC HỢP, LỤC XUNG GIỮA CÁC HÀO:'];
  if (!q.hop_xung_hao.length) return [...d, '  Không có'];
  const ten = (t) => `${t.hao_bien ? `Hào biến của ${tenHao(t.vi_tri)}` : tenHao(t.vi_tri)} (${t.chi}${!t.hao_bien && t.dong ? ', động' : ''})`;
  for (const x of q.hop_xung_hao) d.push(`  - ${x.loai}: ${ten(x.thanh_phan[0])} với ${ten(x.thanh_phan[1])}${x.co_hao_dong ? '' : '; cả hai đều tĩnh'}`);
  d.push('  (Quan hệ giữa hào động và chính hào biến của nó xem khối HÀO BIẾN.)');
  return d;
}

function moTaVai(v) {
  const p = [];
  if (v.hao.length) p.push(`hiện ở ${dsHao(v.hao)}${v.hao.length >= 2 ? ' (lưỡng hiện)' : ''}${v.hao_dong.length ? `; động: ${dsHao(v.hao_dong)}` : ''}`);
  else if (v.phuc) p.push(`không hiện trong quẻ, phục dưới ${v.phuc.map((x) => `${tenHao(x.duoi_hao)} (${x.chi}, ${x.muc})`).join(', ')}`);
  else p.push('không hiện trong quẻ');
  if (v.hao_bien.length) p.push(`xuất hiện ở hào biến của ${dsHao(v.hao_bien)}`);
  return `${v.luc_than} (${v.ngu_hanh}): ${p.join('; ')}`;
}

function khoiGoiY(q) {
  const dx = q.goi_y_dung_than.de_xuat;
  if (!dx) return null;
  const d = ['GỢI Ý DỤNG THẦN THEO LOẠI CÂU HỎI:', `  Loại câu hỏi: ${dx.khoa_chuan} (${dx.mo_ta})`];
  const viTri = (x) => (x.hao.length ? dsHao(x.hao) : x.phuc_than.length ? `không hiện, phục dưới ${x.phuc_than.map((p) => `${tenHao(p.duoi_hao)} (${p.chi})`).join(', ')}` : 'không hiện');
  if (dx.lua_chon.length) {
    d.push(`  ${dx.can_chon_nhanh ? 'Ứng viên dụng thần (cần chọn theo trọng tâm câu hỏi)' : 'Dụng thần chính'}: ${dx.lua_chon.map((x) => `${x.dung_than} [${viTri(x)}]`).join('; ')}`);
  }
  if (dx.phu_tro.length) d.push(`  Phụ trợ: ${dx.phu_tro.map((x) => `${x.than} là ${x.y_nghia} [${viTri(x)}]`).join('; ')}`);
  if (dx.nhanh.length) d.push(`  Nhánh của loại này: ${dx.nhanh.join(', ')}`);
  if (dx.ghi_chu) d.push(`  Ghi chú: ${dx.ghi_chu}`);
  return d;
}

function khoiHe(q) {
  const d = ['HỆ DỤNG NGUYÊN KỴ CỪU NHÀN:'];
  const he = q.he_dung_than;
  if (!he) return [...d, '  Chưa lập: chưa có dụng thần xác định (cần --cau-hoi có một dụng thần chính, hoặc --dung-than).'];
  d.push(`  Căn cứ: ${he.can_cu === 'dung-than' ? 'dụng thần do người luận chọn' : `loại câu hỏi ${he.loai_cau_hoi}`}`);
  const dt = he.dung_than;
  d.push(`  Dụng Thần: ${dt.theo_hao ? `hào ${dt.theo_hao} tại ${tenHao(dt.hao[0])}, lục thân ${dt.luc_than} (${dt.ngu_hanh})${dt.hao_dong.length ? ', động' : ''}${dt.cung_luc_than_o_hao.length ? `; cùng lục thân còn ở ${dsHao(dt.cung_luc_than_o_hao)}` : ''}` : moTaVai(dt)}`);
  d.push(`  Nguyên Thần (sinh dụng thần): ${moTaVai(he.nguyen_than)}`);
  d.push(`  Kỵ Thần (khắc dụng thần): ${moTaVai(he.ky_than)}`);
  d.push(`  Cừu Thần (sinh kỵ thần): ${moTaVai(he.cuu_than)}`);
  d.push(`  Nhàn Thần (được dụng thần sinh, tiết khí dụng thần): ${moTaVai(he.nhan_than)}`);
  d.push(`  Ghi chú: ${he.ghi_chu}`);
  return d;
}

function khoiCachLap(q) {
  const c = q.cach_lap;
  const d = ['CÁCH LẬP QUẺ:', `  Phương pháp: ${c.phuong_phap}`, `  Quy ước: ${c.quy_uoc}`];
  if (c.phep_tinh) {
    d.push(`  Thượng quái: ${c.phep_tinh.thuong_quai} (${c.thuong_quai})`);
    d.push(`  Hạ quái: ${c.phep_tinh.ha_quai} (${c.ha_quai})`);
    d.push(`  Hào động: ${c.phep_tinh.hao_dong}`);
  }
  return d;
}

function khoiQuyUoc(q) {
  const d = ['QUY ƯỚC LỊCH:'];
  const qu = q.quy_uoc;
  if (!qu) return [...d, '  Không có (quẻ lập trực tiếp từ can chi, không qua lớp lịch).'];
  const l = q.lich;
  if (l) d.push(`  Thời điểm gieo: ${l.duong_lich.ngay} ${l.duong_lich.gio} (${l.duong_lich.thu}), dương lịch`);
  d.push(`  Giờ: ${qu.giai_thich.gio}`);
  d.push(`  Đổi ngày: ${qu.giai_thich.doi_ngay}`);
  d.push(`  Tháng: ${qu.giai_thich.thang}`);
  d.push(`  Năm: ${qu.giai_thich.nam_mai_hoa}`);
  const al = qu.am_lich_lap_que;
  d.push(`  Ngày lập quẻ: ${qu.ngay_lap_que} dương lịch; âm lịch ngày ${al.ngay} tháng ${al.thang}${al.nhuan ? ' nhuận' : ''} năm ${al.can_chi_nam}; tháng tiết khí thứ ${qu.thang_tiet_khi.thu_tu} (tháng ${qu.thang_tiet_khi.chi})`);
  d.push(`  Nơi gieo: ${qu.giai_thich.noi_gieo}${l && l.dia_diem && l.dia_diem.ten ? ` (${l.dia_diem.ten})` : ''}`);
  return d;
}

function khoiThangTietKhi(q) {
  const ds = q.thang_tiet_khi_sap_toi;
  if (!Array.isArray(ds) || !ds.length) return null;
  const d = ['LỊCH THÁNG TIẾT KHÍ (để quy đổi ứng kỳ sang dương lịch; giờ theo múi giờ nơi gieo):'];
  ds.forEach((t, i) => {
    const het = ds[i + 1] ? `, đến trước ${ds[i + 1].bat_dau}` : '';
    d.push(`  Tháng ${t.thang}: từ ${t.bat_dau} (${t.tiet_lenh})${het}${t.dang_dien_ra ? ' [tháng đang diễn ra]' : ''}`);
  });
  return d;
}

function khoiCanhBao(q) {
  const d = ['CẢNH BÁO:'];
  for (const c of q.canh_bao) d.push(`  - ${c}`);
  if (q.lich) for (const c of q.lich.canh_bao) d.push(`  - (Lịch) ${doiTuLich(c.noi_dung)}`);
  return d.length > 1 ? d : [...d, '  Không có'];
}

const CHU_GIAI = ['CHÚ GIẢI:',
  '  T là hào Thế, Ư là hào Ứng. Hào Sơ là hào 1 (dưới cùng), Hào Thượng là hào 6.',
  '  Nhãn trong ngoặc vuông ở dòng hào (Rất vượng, Vượng, Suy, Vô khí) là mức vượng suy tổng hợp theo thang điểm quy ước của engine, không phải quy tắc trong sách.',
  '  Tuần Không: hào lâm nguyệt kiến hoặc lâm nhật thần là Giả không; các hào khác phân theo điểm tại lúc xét (điểm dương: Giả không; còn lại: Chân không). Hào động gặp Tuần Không vẫn có lực, nhưng tác động sinh khắc của nó chờ ngày xuất không (chính chi đó) hoặc xung không (chi xung). Nhập mộ tại nhật thần: hào có sinh vượng (nguyệt lệnh Vượng, Tướng, hoặc được hào động sinh) ghi Nhập khố, chờ xuất mộ; hào Hưu, Tù, Tử bị hào động tiết khí hoặc khắc ghi Nhập mộ, coi như bỏ; hào Hưu, Tù, Tử không bị hào động tác động thì xét nhật thần: sinh trợ hào (ví dụ Kim mộ ở Sửu) ghi Nhập khố, còn lại ghi Nhập mộ. Hào trùng chi ngày là Lâm nhật, không tính nhập mộ. Hào tĩnh có lực bị nguyệt xung hoặc nhật xung là Ám động (nguyệt xung: cần điểm dương sau khi xét nhật thần; yếu thì là Nguyệt phá); hào Ám động do nhật xung không tính nhập mộ tại ngày đó. Phục thần được tháng sinh vượng mà phi thần bị Nguyệt phá: Phục hữu dụng, chờ ngày. Các quy tắc này theo chuyên gia xác nhận ngày 08/12/2026.',
  '  Tam Hình, Lục Hại, lục hợp và lục xung giữa các hào chỉ xét chi của 6 hào quẻ gốc, hào biến, Nhật Thần, Nguyệt Kiến; không xét chi của Phục Thần. Thần Sát chỉ ghi "lâm" cho hào quẻ gốc.',
  '  Lục thân của các hào quẻ biến tính theo cung quẻ gốc; T, Ư ở quẻ biến là Thế Ứng của riêng quẻ biến.',
  '  Trường Sinh chỉ xét ngũ hành, hành Thổ đi theo hành Thủy (sinh tại Thân, mộ tại Thìn, tuyệt tại Tỵ).'];

/**
 * @param {object} q kết quả lapQue (kinh-dich/2), có thể kèm quy_uoc và lich do CLI ghép thêm
 * @returns {string} khối văn bản dữ liệu quẻ
 */
export function xuatVanBan(q) {
  if (!q || !q.que_chu || !Array.isArray(q.hao)) throw new Error('xuatVanBan cần kết quả của lapQue');
  const khoi = [
    ['=== DỮ LIỆU QUẺ ==='],
    khoiQueGoc(q),
    ...khoiQueBien(q),
    khoiThoiGian(q),
    [`Tuần Không: ${q.tuan_khong.join(', ')}`],
    khoiTamHop(q),
    khoiNgam(q),
    khoiTamHinh(q),
    khoiLucHai(q),
    khoiThanSat(q),
    khoiVuongSuy(q),
    khoiNoiNgoaiQuai(q),
    [`QUẺ HỖ: ${q.que_ho.ten} (thượng ${q.que_ho.thuong_quai}, hạ ${q.que_ho.ha_quai}; cung ${q.que_ho.cung}, hành ${q.que_ho.ngu_hanh_cung})`],
    khoiHaoBien(q),
    khoiTruongSinh(q),
    khoiNguyetLenh(q),
    khoiHopXung(q),
    khoiGoiY(q),
    khoiHe(q),
    khoiCachLap(q),
    khoiQuyUoc(q),
    khoiThangTietKhi(q),
    khoiCanhBao(q),
    CHU_GIAI,
    ['=== HẾT DỮ LIỆU QUẺ ==='],
  ].filter(Boolean);
  const vanBan = khoi.map((d) => d.join('\n')).join('\n\n') + '\n';
  if (/[\u2013\u2014]/.test(vanBan) || /[\u3400-\u9fff]/.test(vanBan)) throw new Error('Văn bản dữ liệu quẻ chứa ký tự không cho phép (gạch dài hoặc chữ Hán)');
  return vanBan;
}
