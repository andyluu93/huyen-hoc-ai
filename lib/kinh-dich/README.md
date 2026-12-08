# lib/kinh-dich

Engine Lục Hào và Mai Hoa, JavaScript ESM thuần, Node.js >= 20, không phụ thuộc gói ngoài. `lapQue` không tự tính lịch: can chi, nguyệt kiến, âm lịch nhận từ lớp `lib/lich/` qua `quy-uoc-lich.js`. Chuyển từ `src/engine/` của repo `luan-que-kinh-dich` (TypeScript, commit `dd29def`), dựng lại bảng 64 quẻ bằng thuật toán Bát cung thay cho bảng chép tay.

Schema hiện tại: `kinh-dich/2` (08/12/2026, theo `docs/05_kinh-dich-hoi-dong.md`). Mọi trường của `kinh-dich/1` được giữ nguyên tên và nghĩa; phần mới chỉ thêm trường.

## Tệp

| Tệp | Nội dung |
|---|---|
| `index.js` | `lapQue(dv)`, `SCHEMA_VERSION`, `PHUONG_PHAP`; xuất lại `xuatVanBan`, `BANG_DUNG_THAN`, `BI_DANH_CAU_HOI`, `LOAI_CAU_HOI_18`, `traCauHoi`, `chuanDungThan` |
| `du-lieu.js` | Bảng nền: can chi, bát quái, nạp giáp, tên 64 quẻ, tam hợp, tam hình, lục hại |
| `bat-cung.js` | Bát cung Kinh Phòng: cung, thế hệ, Thế Ứng, nạp giáp, lục thân |
| `phan-tich.js` | Tuần không, Trường Sinh, hào biến, vượng suy, phục thần, tam hợp, thần sát, phản phục ngâm, `nguyetLenh` |
| `quan-he-chi.js` | `tamHinh`, `lucHai`, `hopXungHao` |
| `dung-than.js` | Bảng gợi ý dụng thần 18 loại, bí danh khóa cũ, `heDungThan` |
| `quy-uoc-lich.js` | `lichChoQue(dv, tuyChon)`, `tomTatLich`: quy ước lịch riêng của Kinh Dịch, gọi `lib/lich` (không sửa lớp lịch) |
| `xuat-van-ban.js` | `xuatVanBan(json)`: khối văn bản `=== DỮ LIỆU QUẺ ===` cho người luận |

## API

```js
import { lapQue, xuatVanBan, BANG_DUNG_THAN, SCHEMA_VERSION } from './lib/kinh-dich/index.js';

lapQue({
  phuong_phap: 'luc-hao' | 'mai-hoa-thoi-gian' | 'mai-hoa-so' | 'day-so',
  hao: ['duong', 'am', 'duong-dong', 'am-dong', ...],    // Lục Hào: 6 giá trị, hào 1 (dưới cùng) trước
  so: [a, b] | [a, b, c],                                // Mai Hoa theo số: số nguyên không âm
  day_so: '0912345678',                                  // Dãy số: chuỗi từ 2 chữ số trở lên
  can_chi: {
    nam:   { can, chi },   // tùy chọn, chỉ ghi lại
    thang: { can, chi },   // bắt buộc: nguyệt kiến
    ngay:  { can, chi },   // bắt buộc: nhật thần
    gio:   { can, chi },   // tùy chọn
  },
  am_lich: { nam_chi, thang, ngay, thang_nhuan? },       // Mai Hoa theo thời gian: âm lịch thật của ngày lập quẻ
  mai_hoa: { so_thang, thang_theo, nam_chi, nam_theo },  // tùy chọn: số tháng và chi năm dùng để tính khi khác âm lịch
  gio_chi: 'Ngọ',                                        // Mai Hoa; mặc định lấy can_chi.gio.chi
  loai_cau_hoi: 'tien-bac',                              // tùy chọn, khóa trong BANG_DUNG_THAN hoặc bí danh cũ
  dung_than: 'Thê Tài',                                  // tùy chọn: dụng thần người luận chọn (5 lục thân, 'Thế', 'Ứng')
  cong_so_gio: true,                                     // Mai Hoa theo số, hai số: có cộng số giờ vào hào động
});
```

Tên can chi Hán Việt có dấu: Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý; Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi (nhận cả "Tị"). Đầu vào sai thì ném `Error` có thông điệp tiếng Việt. Không có `mai_hoa` thì Mai Hoa theo thời gian dùng số tháng âm và chi năm của `am_lich` (cách của `kinh-dich/1`).

Đầu ra (`schema_version: "kinh-dich/2"`), các khóa chính:

| Khóa | Nội dung |
|---|---|
| `cach_lap` | Phương pháp, quy ước, phép tính Mai Hoa từng bước |
| `nhat_than`, `nguyet_kien`, `tuan_khong` | Can chi, ngũ hành ngày, tháng; hai chi tuần không theo ngày |
| `que_chu`, `que_bien`, `que_ho` | Tên, mã, thượng hạ quái, cung, ngũ hành cung, thế hệ, Thế, Ứng, loại (Lục xung, Lục hợp, Du hồn, Quy hồn) |
| `hao_dong` | Vị trí hào động |
| `hao[]` | Từng hào quẻ chủ: âm dương, động, Thế Ứng, can, chi, ngũ hành, lục thân, lục thần, tuần không, nguyệt phá, nhật xung, ám động, nhật phá, nhập mộ, Trường Sinh theo nhật thần, vượng suy; `bien` cho hào động: can chi, lục thân (theo cung quẻ chủ), tuần không, hóa không, hóa phá, hóa tuyệt, hóa mộ, hồi đầu sinh khắc, hóa tiến thoái, hóa xung, hóa hợp, Trường Sinh |
| `phuc_than[]` | Lục thân vắng, chi phục, hào phi thần, quan hệ phi phục, tuần không, nguyệt phá, vượng suy |
| `tam_hop_cuc[]` | Cục, hành, nguồn của từng chi |
| `phan_ngam[]`, `phuc_ngam[]` | Cấp quái và cấp hào |
| `than_sat[]` | Tên, căn cứ, chi, hào mang chi đó |
| `goi_y_dung_than` | Bảng tra, đề xuất theo `loai_cau_hoi` |
| `canh_bao[]` | Điểm cần người luận lưu ý |

Trường mới của `kinh-dich/2`:

| Khóa | Nội dung |
|---|---|
| `que_bien.hao[]` | Đủ 6 hào quẻ biến: `vi_tri`, `am_duong`, `can`, `chi`, `ngu_hanh`, `luc_than` (theo cung quẻ chủ), `the_ung` (Thế Ứng riêng của quẻ biến), `tu_hao_dong` (hào này là hào biến của một hào động) |
| `tam_hinh[]` | `nhom` ("Dần Tỵ Thân", "Sửu Mùi Tuất", "Tý Mão", hoặc một chi tự hình), `loai` ("Tam hình", "Tương hình", "Tự hình"), `ten` (tên của bản cũ), `thanh_phan[]` (`chi`, `nguon[]`: "Hào 3", "Hào biến 3", "Nhật thần", "Nguyệt kiến"), `du_bo`, `co_hao_dong`, `khong_tinh_hao_bien` (`{ thanh_phan[], du_bo }` khi nhóm vẫn thành nếu chỉ xét 6 hào quẻ chủ, nhật, nguyệt như bản cũ; `null` khi chỉ thành nhờ hào biến) |
| `luc_hai[]` | `cap` ("Tý Mùi"...), `thanh_phan[]` (`chi`, `nguon[]`), `co_hao_dong`, `khong_tinh_hao_bien` (đúng, sai) |
| `hop_xung_hao[]` | `loai` ("Lục hợp", "Lục xung"), `cap`, `hao[]` (hai vị trí), `thanh_phan[]` (`ten`, `vi_tri`, `hao_bien`, `chi`, `dong`), `co_hao_dong` |
| `hao[].nguyet_lenh` | "Vượng", "Tướng", "Hưu", "Tù", "Tử" theo nguyệt lệnh; có cả ở `hao[].bien.nguyet_lenh` và `phuc_than[].nguyet_lenh` |
| `he_dung_than` | `null` nếu chưa xác định được một dụng thần. Ngược lại: `can_cu` ("cau-hoi" hoặc "dung-than"), `loai_cau_hoi`, `ghi_chu`, và năm vai `dung_than`, `nguyen_than`, `ky_than`, `cuu_than`, `nhan_than`; mỗi vai có `luc_than`, `ngu_hanh`, `hao[]` (vị trí hiện trong quẻ chủ), `hao_dong[]`, `hao_bien[]` (vị trí hào động có hào biến mang lục thân đó), `phuc` (`[{ chi, duoi_hao, muc }]` khi lục thân không hiện mà có phục thần, ngược lại `null`), `quan_he`. Dụng thần là Thế hoặc Ứng thì `dung_than` có thêm `theo_hao`, `cung_luc_than_o_hao[]` |
| `goi_y_dung_than.de_xuat` | Thêm `khoa_chuan`, `stt` (1 đến 18), `can_chon_nhanh`, `nhanh[]`, `phu_tro[]` (`than`, `y_nghia`, `hao[]`, `phuc_than[]`); `lua_chon[]` giữ như cũ, thêm `nhan_than` |
| `goi_y_dung_than.bang_tra`, `.bi_danh` | Bảng đủ khóa (thêm `stt`, `thuoc`, `can_chon_nhanh`); bảng bí danh khóa cũ |
| `dau_vao.day_so`, `.mai_hoa`, `.dung_than` | Đầu vào mới đã chuẩn hóa |
| `cach_lap.phep_tinh` | Mai Hoa theo thời gian thêm `so_thang`, `thang_theo`, `nam_theo` (`thang_am` vẫn là tháng âm lịch thật); dãy số có `nua_dau`, `nua_sau`, `tong_dau`, `tong_sau` |
| `quy_uoc`, `lich` | Do CLI ghép thêm (xem mục Quy ước lịch) |

Không có trường thời gian chạy; cùng đầu vào luôn ra cùng đầu ra.

## Quy ước lịch (mặc định của `cli/kinh-dich.js`)

Căn cứ: trả lời của P (người luận quẻ anh tham vấn) đêm 07/12/2026 (Lục Hào lấy nguyệt kiến theo tiết khí; Mai Hoa lập theo thời gian cũng lấy tháng theo tiết khí, số ngày là ngày âm lịch; giờ lấy giờ đồng hồ) và anh chốt ngày 08/12/2026 (đổi ngày lúc 23:00 như bản cũ). Các mặc định của Bát Tự, Tử Vi (giờ mặt trời thực, đổi ngày 00:00) không đổi; `lib/lich/` không bị sửa.

| Mục | Mặc định | Tùy chọn CLI | Căn cứ |
|---|---|---|---|
| Thang giờ | Giờ đồng hồ | `--gio mat-troi` (bắt buộc có nơi gieo) | P |
| Đổi ngày | 23:00, giờ Tý thuộc ngày hôm sau | `--doi-ngay 00` | Anh chốt 08/12/2026, giống bản cũ |
| Nguyệt kiến Lục Hào | Tiết khí | `--thang am-lich`: tháng 1 âm là Dần ... tháng 12 là Sửu; tháng nhuận dùng số tháng trước nó; can tháng khởi theo can năm âm lịch | P |
| Số tháng Mai Hoa theo thời gian | Thứ tự tháng tiết khí, tháng Dần là 1 ... tháng Sửu là 12 | `--thang am-lich` | P |
| Số ngày Mai Hoa | Ngày âm lịch Việt Nam của ngày lập quẻ | | P; bản cũ |
| Can chi năm, số năm Mai Hoa | Năm đổi ở Lập Xuân | `--nam am-lich` (đổi ở mùng 1 Tết) | Chốt ngày 08/12/2026 (anh giao tự chốt): tháng đã tính theo tiết khí (P chốt), nên năm cũng đổi ở Lập Xuân để năm và tháng cùng một hệ; đổi năm ở Tết thì giữa Tết và Lập Xuân sẽ có "tháng Chạp của năm mới" hoặc "tháng Giêng của năm cũ" |
| Nơi gieo | Không bắt buộc khi dùng giờ đồng hồ: múi giờ Việt Nam UTC+7 | `--city`, hoặc `--lon` kèm `--tz` hay `--vung` | Bản cũ không hỏi nơi gieo |

- Ngày lập quẻ là ngày dùng tính trụ ngày (`lich.khau_kinh.ngay_tinh_tru_ngay`). Với giờ đồng hồ và đổi ngày 23:00, gieo trong 23:00 đến 23:59 thì ngày lập quẻ là hôm sau, và ngày âm lịch cũng lấy của hôm sau (CLI gọi thêm `lapLich` cho ngày đó). Với `--gio mat-troi`, ngày lập quẻ là ngày theo giờ mặt trời thực; đây là phần mở rộng của engine, thiết kế chỉ quy định cho giờ đồng hồ.
- Không nhập nơi gieo: gọi `lapLich` với kinh độ 105 và múi giờ cố định +7. Kinh độ này chỉ là giá trị đặt chỗ; JSON ghi `lich.dia_diem.mac_dinh: true`, `lich.gio_mat_troi_thuc: null`, bỏ cảnh báo và phương án phụ về giờ mặt trời.
- Bản cũ (mặc định giao diện) tương ứng với `--thang am-lich --nam am-lich`: nhật thần, nguyệt kiến, can chi năm khớp bản cũ ở cả 700 ca của fixture.
- Khối `quy_uoc` trong JSON của CLI: `gio` ("dong-ho", "mat-troi"), `doi_ngay` ("23:00", "00:00"), `thang` ("tiet-khi", "am-lich"), `nam_mai_hoa` ("lap-xuan", "am-lich"), `noi_gieo` ("mac-dinh-viet-nam", "da-nhap"), `ngay_lap_que` (dương lịch), `am_lich_lap_que` (`ngay`, `thang`, `nam`, `nhuan`, `can_chi_nam`), `thang_tiet_khi` (`thu_tu`, `chi`), `giai_thich` (mỗi mục một câu).
- `thang_tiet_khi_sap_toi` trong JSON của CLI (`lichThangTietKhi(lich, soThang = 14)` ở `quy-uoc-lich.js`): 14 tháng tiết khí từ tháng đang diễn ra, mỗi tháng có `thang`, `chi`, `tiet_lenh`, `bat_dau` (giờ địa phương của nơi gieo), `dang_dien_ra`. Dùng cho ứng kỳ, để AI không tự tính lịch. `null` khi `--thang am-lich`. Khối văn bản in thành mục "LỊCH THÁNG TIẾT KHÍ", sau "QUY ƯỚC LỊCH".
- `dau_vao.am_lich` luôn là âm lịch thật của ngày lập quẻ; số tháng và chi năm thực dùng để tính nằm ở `dau_vao.mai_hoa`.

## Quy ước engine

- Bát cung Kinh Phòng: Nhất thế đến Ngũ thế đổi lần lượt hào 1 đến hào 5 của quẻ thuần; Du hồn trả lại hào 4 của Ngũ thế; Quy hồn trả nội quái về quái gốc. Thế: 6, 1, 2, 3, 4, 5, 4, 3; Ứng cách Thế 3 hào.
- Lục thân của hào biến và của 6 hào quẻ biến tính theo ngũ hành cung quẻ chủ. `que_bien` ghi cung, Thế Ứng riêng của quẻ biến để tham khảo.
- Phục thần: lục thân vắng trong quẻ chủ, lấy từ quẻ thuần của cung tại cùng vị trí hào. Khớp bảng phục thần của repo cũ ở cả 64 quẻ.
- Mai Hoa theo thời gian: thượng quái = (số năm chi + số tháng + ngày âm) chia 8; hạ quái = (tổng trên + số giờ chi) chia 8; hào động = tổng đó chia 6; dư 0 lấy 8 hoặc 6. Số chi Tý 1 đến Hợi 12.
- Mai Hoa theo số: số đầu ra thượng quái, số sau ra hạ quái; hào động là (tổng hai số + số giờ) chia 6, hoặc số thứ ba chia 6 nếu có. Số 0 không báo lỗi: chia dư 0 nên lấy 8 (quái) hoặc 6 (hào), đúng cách "Bốc Tâm" của bản cũ (`layQueBocTam`), kèm một dòng `canh_bao`.
- Dãy số (`day-so`): theo `layQueSoNgauNhien` của bản cũ. Chuỗi chữ số chia đôi tại `floor(độ dài / 2)`; tổng chữ số nửa đầu chia 8 ra thượng quái, nửa sau chia 8 ra hạ quái, tổng hai nửa chia 6 ra hào động; dư 0 lấy 8 hoặc 6; không cộng số giờ. CLI bỏ dấu cách, dấu chấm, gạch nối trước khi tính.
- Trường Sinh: chỉ xét ngũ hành, Thổ theo Thủy (sinh tại Thân, mộ Thìn, tuyệt Tỵ).
- Ám động, nhật phá chỉ xét hào tĩnh bị nhật xung; hào động bị nhật xung ghi "Nhật xung hào động".
- Vượng suy: cùng hành với nhật, nguyệt (khác chi) được cộng như đồng hành, trừ khi hai chi xung nhau (ví dụ Thìn gặp tháng Tuất chỉ tính nguyệt phá). Điểm số là thang nội bộ kế thừa từ repo cũ, chỉ để xếp mức, không phải quy tắc trong sách.
- Tam hợp cục: đủ 3 chi từ hào quẻ chủ, hào biến, nhật thần, nguyệt kiến và có ít nhất một hào động tham gia.
- Phản ngâm quái: quái hóa thành quái đối xung theo Hậu Thiên (Càn Tốn, Khảm Ly, Chấn Đoài, Cấn Khôn); phục ngâm quái: quái đổi nhưng nạp chi giữ nguyên (Càn và Chấn). Cấp hào: biến chi xung hoặc trùng chi gốc.
- Thần sát: Quý Nhân, Lộc, Dương Nhận, Văn Xương theo can ngày; Dịch Mã, Đào Hoa, Hoa Cái, Tướng Tinh, Kiếp Sát, Tai Sát, Mưu Tinh theo nhóm tam hợp của chi ngày; Thiên Y, Thiên Hỷ theo nguyệt kiến.
- Tam hình, lục hại (chuyển từ `src/engine/tam-hinh-luc-hai-calculator.ts` của repo cũ): nhóm Dần Tỵ Thân và Sửu Mùi Tuất ghi nhận khi có từ 2 chi, đủ 3 chi thì `du_bo`; Tý Mão cần đủ cả hai; tự hình (Thìn, Ngọ, Dậu, Hợi) khi chi đó có ở 2 hào trở lên, hoặc ở 1 hào và trùng nhật thần hay nguyệt kiến; lục hại 6 cặp Tý Mùi, Sửu Ngọ, Dần Tỵ, Mão Thìn, Thân Hợi, Dậu Tuất. Nguồn chi: 6 hào quẻ chủ, hào biến của hào động, nhật thần, nguyệt kiến. Bản cũ không tính hào biến; kết quả theo phạm vi bản cũ nằm ở `khong_tinh_hao_bien`. Giống bản cũ, nhật thần và nguyệt kiến tự chúng cũng có thể tạo thành một nhóm (xem `nguon` để biết).
- Lục hợp, lục xung giữa các hào (`hop_xung_hao`): xét mọi cặp hào quẻ chủ khác vị trí, hào biến với hào quẻ chủ ở vị trí khác, hào biến với hào biến. Cặp hào động với chính hào biến của nó đã có ở `bien.hoa_hop`, `bien.hoa_xung`. Bảng cố định: hợp Tý Sửu, Dần Hợi, Mão Tuất, Thìn Dậu, Tỵ Thân, Ngọ Mùi; xung là hai chi cách nhau 6 vị trí.
- Hệ Dụng, Nguyên, Kỵ, Cừu, Nhàn (V10 mục IX, XXVIII): theo vòng sinh Phụ Mẫu, Huynh Đệ, Tử Tôn, Thê Tài, Quan Quỷ. Nguyên thần sinh dụng thần; kỵ thần khắc dụng thần; cừu thần sinh kỵ thần; nhàn thần là lục thân được dụng thần sinh (làm dụng thần bị tiết khí). `dung_than` do người luận truyền vào được ưu tiên hơn `loai_cau_hoi`.

### Vượng, Tướng, Hưu, Tù, Tử theo nguyệt lệnh (`nguyet_lenh`)

Quy tắc: lấy lệnh là ngũ hành của chi tháng (nguyệt kiến). Hành cùng lệnh là Vượng; hành được lệnh sinh là Tướng; hành sinh ra lệnh là Hưu; hành khắc lệnh là Tù; hành bị lệnh khắc là Tử.

| Tháng (nguyệt kiến) | Lệnh | Vượng | Tướng | Hưu | Tù | Tử |
|---|---|---|---|---|---|---|
| Dần, Mão | Mộc | Mộc | Hỏa | Thủy | Kim | Thổ |
| Tỵ, Ngọ | Hỏa | Hỏa | Thổ | Mộc | Thủy | Kim |
| Thân, Dậu | Kim | Kim | Thủy | Thổ | Hỏa | Mộc |
| Hợi, Tý | Thủy | Thủy | Mộc | Kim | Thổ | Hỏa |
| Thìn, Tuất, Sửu, Mùi | Thổ | Thổ | Kim | Hỏa | Mộc | Thủy |

- Hành Thổ: Vượng ở bốn tháng Thìn, Tuất, Sửu, Mùi; Tử ở tháng Dần, Mão; Tướng ở tháng Tỵ, Ngọ; Hưu ở tháng Thân, Dậu; Tù ở tháng Hợi, Tý.
- Tháng Thìn, Tuất, Sửu, Mùi: engine lấy lệnh là Thổ cho cả tháng, theo cách Lục Hào lấy thẳng ngũ hành của chi nguyệt kiến. Dị bản: có cách chỉ cho Thổ vượng 18 ngày cuối mỗi mùa, phần còn lại của tháng tính theo khí của mùa đó; engine không dùng cách này (xem mục Cần chuyên gia xác nhận).
- Nguồn: bảng mùa phổ thông của ngũ hành; sư phụ Ngũ Hành Vượng Suy của bản cũ dùng thang 5 mức này nhưng để AI tự suy. Trong phiên này chưa đối chiếu bảng với một trang sách cụ thể.
- Thang này chỉ so hành của hào với hành của chi tháng. Nó độc lập với `vuong_suy.muc` (Rất vượng, Vượng, Suy, Vô khí), là thang tổng hợp theo điểm của engine.

## Bảng gợi ý dụng thần (`--cau-hoi`, `BANG_DUNG_THAN`)

Soạn theo V10 mục VI của repo cũ (`src/ai/reasoning-protocol.ts` dòng 314 đến 457, đối chiếu `src/ai/agents/prompts/dung-than-su.ts` dòng 27 đến 45). Chỗ bảng `kinh-dich/1` khác V10 thì theo V10. Mỗi dòng có `stt`, `mo_ta`, `dung_than[]`, `phu_tro[]` (thần và ý nghĩa), `ghi_chu`. Loại nào V10 ghi dụng thần tùy giới, tùy vật, tùy mục tiêu, tùy người thì khóa chung có `can_chon_nhanh: true`: engine liệt kê ứng viên, không lập `he_dung_than` và ghi `canh_bao`; chọn một khóa nhánh hoặc truyền `--dung-than` để lập hệ.

| STT | Khóa | Dụng thần chính | Nhánh (dụng thần) |
|---|---|---|---|
| 1 | `cong-viec` | Quan Quỷ | |
| 2 | `tim-viec` | Quan Quỷ | |
| 3 | `luong-thuong` | Thê Tài | |
| 4 | `kinh-doanh` | Thê Tài | |
| 5 | `tinh-cam` | cần chọn nhánh (trục Thế, Ứng) | `tinh-cam-nam` (Thê Tài), `tinh-cam-nu` (Quan Quỷ) |
| 6 | `hon-nhan` | cần chọn nhánh | `hon-nhan-nam` (Thê Tài), `hon-nhan-nu` (Quan Quỷ) |
| 7 | `tien-bac` | Thê Tài | |
| 8 | `no-nan` | Thê Tài | |
| 9 | `thi-cu` | cần chọn nhánh | `thi-cu-bai-vo` (Phụ Mẫu), `thi-cu-do-dat` (Quan Quỷ) |
| 10 | `giay-to` | Phụ Mẫu | |
| 11 | `benh-tat` | cần chọn nhánh | `benh-nang-khong` (Quan Quỷ), `chua-khoi-khong` (Tử Tôn; Thế rất quan trọng, Quan Quỷ là đối tượng bị khắc) |
| 12 | `kien-tung` | Quan Quỷ | |
| 13 | `tim-do` | Thê Tài (tiền, tài sản, đồ dùng giá trị) | `tim-do-giay-to` (Phụ Mẫu), `tim-do-xe` (Phụ Mẫu), `tim-do-thu-cung` (Tử Tôn) |
| 14 | `nha-dat` | cần chọn nhánh | `nha-dat-giay-to` (Phụ Mẫu), `nha-dat-mua-ban` (Thê Tài), `nha-dat-noi-o` (Phụ Mẫu; kèm Thế, hào 2, hào 4) |
| 15 | `xuat-hanh` | cần chọn nhánh | `xuat-hanh-cong-viec` (Quan Quỷ), `xuat-hanh-kiem-tien` (Thê Tài), `xuat-hanh-hoc-giay-to` (Phụ Mẫu), `xuat-hanh-an-toan` (Thế; kèm Ứng, Phụ Mẫu là phương tiện, Quan Quỷ là tai họa) |
| 16 | `hop-tac` | cần chọn nhánh (Ứng là đối phương) | `hop-tac-kiem-tien` (Thê Tài), `hop-tac-hop-dong` (Phụ Mẫu), `hop-tac-cong-viec` (Quan Quỷ) |
| 17 | `tin-tuc` | cần chọn nhánh (Phụ Mẫu là tin tức, Ứng là người ở xa) | `tin-tuc-cha-me` (Phụ Mẫu), `tin-tuc-anh-em` (Huynh Đệ), `tin-tuc-con-cai` (Tử Tôn), `tin-tuc-chong` (Quan Quỷ), `tin-tuc-vo` (Thê Tài) |
| 18 | `nhieu-muc-tieu` | không có: tách khối, chạy lại từng khối | |

- Ngoài 18 loại (V10 mục V; giữ từ `kinh-dich/1`): `cha-me` (Phụ Mẫu), `con-cai` (Tử Tôn), `anh-em` (Huynh Đệ), `ban-than` (Thế).
- Bí danh khóa cũ (`BI_DANH_CAU_HOI`): `cau-tai` là `tien-bac`, `cong-danh` là `cong-viec`, `van-thu` là `giay-to`, `tim-do-mat` là `tim-do`. Chín khóa cũ còn lại giữ nguyên tên (`thi-cu`, `cha-me`, `con-cai`, `anh-em`, `hon-nhan-nam`, `hon-nhan-nu`, `benh-tat`, `kien-tung`, `ban-than`).
- Khác bảng `kinh-dich/1`: `benh-tat` trước đây đề xuất Tử Tôn rồi Quan Quỷ, nay liệt kê Quan Quỷ, Tử Tôn, Thế và yêu cầu chọn nhánh; `kien-tung` trước đây đề xuất Quan Quỷ và Thế, nay dụng chính Quan Quỷ, Thế nằm ở phụ trợ; `thi-cu` vẫn liệt kê Phụ Mẫu, Quan Quỷ nhưng yêu cầu chọn nhánh.

## Khối văn bản `xuatVanBan(json)` và cờ `--van-ban`

Dựng khối `=== DỮ LIỆU QUẺ ===` cho người luận, theo khuôn `serializeQue` của bản cũ (`src/ai/agents/prompts/shared.ts` dòng 55 đến 188). Thứ tự khối: QUẺ GỐC (kèm Cung quẻ, Loại quẻ, 6 dòng hào, dòng Phục Thần), QUẺ BIẾN (6 hào), HÀO ĐỘNG, THỜI GIAN, Tuần Không, Tam Hợp Cục, Phản Ngâm và Phục Ngâm, Tam Hình, Lục Hại, Thần Sát, VƯỢNG SUY THEO HÀO; rồi các khối mới: NỘI QUÁI, NGOẠI QUÁI (tên và ngũ hành nội quái, ngoại quái của quẻ gốc và quẻ biến; quẻ tĩnh ghi "Quẻ biến: không có"), QUẺ HỖ, HÀO BIẾN (hồi đầu, tiến thoái, hóa Không, Phá, Mộ, Tuyệt), TRƯỜNG SINH THEO NHẬT THẦN, VƯỢNG TƯỚNG HƯU TÙ TỬ THEO NGUYỆT LỆNH, LỤC HỢP, LỤC XUNG GIỮA CÁC HÀO, GỢI Ý DỤNG THẦN THEO LOẠI CÂU HỎI (khi có `--cau-hoi`), HỆ DỤNG NGUYÊN KỴ CỪU NHÀN, CÁCH LẬP QUẺ, QUY ƯỚC LỊCH, LỊCH THÁNG TIẾT KHÍ (chỉ khi tháng theo tiết khí), CẢNH BÁO, CHÚ GIẢI; kết bằng `=== HẾT DỮ LIỆU QUẺ ===`.

Khác bản cũ:

- Dòng HÀO ĐỘNG ghi đúng vị trí. Bản cũ in tên hào theo chỉ số đếm từ 1 nên lệch lên một hào (động hào 2, 5 in thành "Hào 3, Hào Thượng").
- Hào âm ký hiệu `Âm (- -)`; quẻ tĩnh ghi `(Quẻ tĩnh: không có hào động, không có quẻ biến)`. Văn bản không chứa chữ Hán, không chứa ký tự gạch dài; hàm tự kiểm và ném lỗi nếu có.
- Tam Hình, Lục Hại, Tam Hợp Cục ghi kèm nguồn từng chi; mục trống ghi "Không có" để người luận không tự suy.
- Phản ngâm, phục ngâm ghi theo cấp quái (nội, ngoại) và cấp hào.
- Dòng "Loại quẻ:" luôn có; quẻ không thuộc loại nào ghi "Không thuộc Lục xung, Lục hợp, Du hồn, Quy hồn" (bản cũ bỏ dòng này).
- Tên khối mà skill hội đồng gọi đích danh được test ghim đúng chữ: "NỘI QUÁI, NGOẠI QUÁI", "VƯỢNG SUY THEO HÀO", "VƯỢNG TƯỚNG HƯU TÙ TỬ THEO NGUYỆT LỆNH", "TRƯỜNG SINH THEO NHẬT THẦN", "HÀO BIẾN", "LỤC HỢP, LỤC XUNG GIỮA CÁC HÀO", "GỢI Ý DỤNG THẦN THEO LOẠI CÂU HỎI", "HỆ DỤNG NGUYÊN KỴ CỪU NHÀN", "QUY ƯỚC LỊCH", "CẢNH BÁO", "CHÚ GIẢI", "Tam Hợp Cục", "Tam Hình", "Lục Hại", "Loại quẻ".
- Dòng hào quẻ biến có hậu tố "(hào biến)" ở hào do hào động biến ra; Thần Sát ghi thêm hào đang lâm; Vượng suy ghi thêm điểm.
- Mức vượng suy, trạng thái viết theo cách viết của JSON (ví dụ "Vô khí"), không viết hoa từng chữ như bản cũ.

## Sửa so với repo cũ

| Lỗi cũ | Cách sửa |
|---|---|
| Tự tính tháng tiết khí theo ngày cố định | Không tự tính; nhận nguyệt kiến từ lớp lịch |
| Tuần không rỗng do Set spread khi dịch ES5 | Tính trực tiếp hai chi từ can chi ngày; test 4 ngày |
| Ám động áp cả hào động | Chỉ hào tĩnh |
| Tướng Tinh lấy chi kế tiếp chi ngày | Theo tam hợp: Thân Tý Thìn tại Tý, Dần Ngọ Tuất tại Ngọ, Tỵ Dậu Sửu tại Dậu, Hợi Mão Mùi tại Mão |
| Tam hợp không đòi hào động | Bắt buộc có hào động |
| Vượng suy bỏ sót cùng hành khác chi | Thêm mục đồng hành |
| Phục ngâm quẻ so quẻ chủ với quẻ biến (không bao giờ đúng khi có hào động) | So theo nạp chi từng quái |
| Dòng HÀO ĐỘNG trong văn bản lệch một hào | `xuatVanBan` ghi đúng vị trí |

Bổ sung ở `kinh-dich/1`: quẻ hỗ, tuần không của hào biến, hóa không, hóa phá, hóa tuyệt, Trường Sinh 12 cung, gợi ý dụng thần. Bổ sung ở `kinh-dich/2`: xem bảng trường mới. Không làm chế độ tái hiện lỗi cũ (Thế Ứng quẻ Quán và Bác, phục ngâm quẻ tĩnh, Tướng Tinh, vượng suy thiếu đồng hành).

## Kiểm thử

```
node --test "tests/kinh-dich/*.test.js" "tests/kinh-dich-cli/*.test.js"
```

Trên Node 25 lệnh `node --test tests/kinh-dich/` coi đường dẫn thư mục là tệp và báo lỗi, nên dùng mẫu glob như trên (Node 21 trở lên hỗ trợ glob).

- `bat-cung.test.js`: 64 quẻ so với bảng tĩnh của ichingshifa (cung, ngũ hành cung, thế hệ, Thế, Ứng, can, chi, ngũ hành, lục thân từng hào) và với thuật toán tầm thế quyết, nhận cung quyết, danh sách lục xung, lục hợp của najia.
- `lap-que.test.js`: hai ca đã kiểm theo Tăng San Bốc Dịch (anh cung cấp ngày 07/12/2026) và ca cho từng phần bổ sung, sửa lỗi của `kinh-dich/1`.
- `bo-sung-v2.test.js`: 6 hào quẻ biến khớp bảng bát cung (64 quẻ, 9 cách động); tam hình và lục hại khớp engine cũ trên 500 ca; hào biến trong tam hình, lục hại; `hop_xung_hao`; bảng nguyệt lệnh 12 tháng nhân 5 hành; `day-so`, hai số cộng giờ, Mai Hoa theo thời gian khớp engine cũ (50, 50, 100 ca); số 0; giữ đủ trường cũ.
- `dung-than-van-ban.test.js`: bảng 18 loại và các nhánh (kỳ vọng chép tay từ V10 mục VI), 13 khóa cũ, `he_dung_than`, `xuatVanBan`.
- `quy-uoc-lich.test.js`: quy ước lịch (10/02/2026, 07/12/2026 23:30 với hai mốc đổi ngày, tháng tiết khí khác tháng âm, `--thang am-lich`, `--nam am-lich`, tùy chọn cũ), tái hiện nhật thần, nguyệt kiến, năm của bản cũ trên 700 ca.
- `tests/kinh-dich-cli/`: `cli.test.js` (ca cũ, cập nhật số schema) và `quy-uoc.test.js` (mặc định mới, cờ mới, `--van-ban`).
- `fixtures/bat-cung-ichingshifa.json` sinh bằng `fixtures/tao-bang-ky-vong.py` (đọc pickle với Unpickler chặn nạp lớp, không thực thi mã).
- `fixtures/engine-cu-dd29def.json`: kỳ vọng lấy từ engine cũ (commit `dd29def`, bản đã dịch sang JavaScript, cấu hình `useTietKhi = false`) chạy trên bộ ca hạt giống 20261207: 500 quẻ Lục Hào (can chi ngày, tháng, năm, tam hình, lục hại), 100 quẻ Mai Hoa theo thời gian, 50 quẻ hai số, 50 quẻ dãy số (tên quẻ chủ, hào động, tên quẻ biến). Test không cần repo cũ lúc chạy. Ba ca MT023, MT039, MT042 mang ngày âm lịch của bản cũ lệch một ngày so với lớp lịch mới (bản cũ tính mùng 1 tháng 7 âm lịch 2026 là 12/08/2026, `lib/lich` tính là 13/08/2026; chưa tra nguồn ngoài để phân xử trong phiên này); fixture chỉ dùng số liệu đó làm đầu vào phép lập quẻ, không dùng để so lịch.

## Nguồn tham khảo

| Nguồn | Dùng cho | Ngày tra |
|---|---|---|
| ichingshifa, kentang2017, MIT, https://github.com/kentang2017/ichingshifa, commit 6526fe4, `src/ichingshifa/data.pkl` | Bảng kỳ vọng 64 quẻ | 07/12/2026 |
| najia, bopo, MIT, https://github.com/bopo/najia, commit 9cf1191, `najia/utils.py`, `najia/const.py` | Trọng tài Thế Ứng, cung, lục xung, lục hợp | 07/12/2026 |
| Repo `luan-que-kinh-dich`, `src/engine/` (của chủ repo), commit `dd29def` | Tên 64 quẻ, bảng phục thần đối chiếu, thần sát, thang điểm vượng suy, tam hình, lục hại, cách lập quẻ hai số và dãy số | 07/12/2026, 08/12/2026 |
| Repo `luan-que-kinh-dich`, `src/ai/reasoning-protocol.ts` (V10 mục V, VI, IX, XII, XXVII, XXVIII), `src/ai/agents/prompts/dung-than-su.ts`, `src/ai/agents/prompts/shared.ts` | Bảng dụng thần 18 loại, hệ Dụng Nguyên Kỵ Cừu Nhàn, khuôn văn bản | 08/12/2026 |
| Trả lời của P (người luận quẻ anh tham vấn) đêm 07/12/2026; anh chốt 08/12/2026 (`docs/05_kinh-dich-hoi-dong.md`) | Quy ước lịch | 08/12/2026 |
| Tăng San Bốc Dịch | Hai ca kiểm thử (anh đã đối chiếu) | Theo anh cung cấp 07/12/2026 |

Ghi nhận khi đối chiếu: bảng `世應排法` của ichingshifa ghi Tứ thế là Thế 4, Ứng 6; engine theo quy tắc Ứng cách Thế 3 hào (Ứng 1), khớp najia và ca Sơn Thủy Mông của Tăng San Bốc Dịch.

## Cần chuyên gia xác nhận

1. Bảng gợi ý dụng thần: nay theo V10 mục VI, chưa đối chiếu từng chương Tăng San Bốc Dịch. Các điểm engine tự quyết: `kien-tung` lấy Quan Quỷ làm dụng chính (V10 liệt kê ý nghĩa từng thần nhưng không ghi chữ "dụng thần chính"); `tim-do` khóa chung lấy Thê Tài; `tinh-cam`, `hon-nhan`, `thi-cu`, `benh-tat`, `nha-dat`, `xuat-hanh`, `hop-tac`, `tin-tuc` khóa chung không lập hệ dụng thần mà yêu cầu chọn nhánh; `chua-khoi-khong` lấy Tử Tôn làm dụng chính, Thế là phụ trợ.
2. Thần sát có dị bản: Quý Nhân của Canh Tân (Ngọ Dần hay Sửu Mùi), Dương Nhận của can âm, Mưu Tinh, Thiên Y, Thiên Hỷ. Engine giữ theo repo cũ, trừ Tướng Tinh đã sửa.
3. Mai Hoa theo số: có cộng số giờ vào hào động khi chỉ có hai số hay không (engine cộng, như bản cũ); tháng nhuận khi dùng `--thang am-lich` (dùng số tháng như tháng thường và ghi `canh_bao`).
4. Thang điểm vượng suy và các mức "Rất vượng, Vượng, Suy, Vô khí": quy ước nội bộ, không có trong sách.
5. Tam hợp cục: có đòi hai hào động trở lên, hay cho nhật nguyệt thay một chi, tùy trường phái; engine dùng điều kiện tối thiểu một hào động.
6. Hào động bị nhật xung: engine chỉ gắn nhãn, chưa phân "xung tán" hay "xung khởi".
7. Vượng Tướng Hưu Tù Tử: tháng Thìn, Tuất, Sửu, Mùi lấy lệnh Thổ cả tháng hay chỉ 18 ngày cuối mỗi mùa; bảng 5 mức chưa đối chiếu với một trang sách cụ thể.
8. Tên nhóm tam hình: engine giữ tên của bản cũ, gọi Dần Tỵ Thân là "Trì thế hình", Sửu Mùi Tuất là "Đặc thế / Vong ân hình". Theo hiểu biết phổ thông (chưa tra sách trong phiên này), nhiều tài liệu gọi ngược lại: Dần Tỵ Thân là hình vô ân, Sửu Tuất Mùi là hình ỷ thế. Cần xác nhận tên nào đúng trước khi dùng tên để luận.
9. Tam hình ghi nhận từ 2 trên 3 chi ("chưa đủ bộ") và cho nhật thần, nguyệt kiến góp chi: theo bản cũ; có trường phái chỉ tính khi đủ 3 chi và có hào động. Tính thêm hào biến là mở rộng theo thiết kế 08/12/2026.
10. Lục hợp, lục xung giữa các hào: cặp hai hào đều tĩnh và cặp hào biến với hào biến có nên tính hay không; engine liệt kê hết và ghi `co_hao_dong`.
11. Hệ dụng thần khi dụng thần là Thế hoặc Ứng: engine lập hệ theo lục thân của hào đó; nhàn thần lấy theo nghĩa hẹp "lục thân được dụng thần sinh" của V10 mục XXVIII, trong khi V10 mục IX định nghĩa nhàn thần rộng hơn.
12. Quy ước lịch: số năm Mai Hoa đổi ở Lập Xuân, đã chốt ngày 08/12/2026 cho khớp tháng tiết khí (anh giao tự chốt, không qua P); ngày âm lịch khi dùng `--gio mat-troi` lấy theo ngày tính trụ ngày là mở rộng của engine.
13. Đã chốt ngày 08/12/2026 theo trả lời của P (hàm `xetNhatMoTheoP`, `vuongSuyHao`, `vuongSuyPhucThan` ở `phan-tich.js`; test `tests/kinh-dich/quy-tac-p.test.js`): (a) hào lâm nguyệt kiến hoặc lâm nhật thần mà rơi Tuần Không là Giả không; (b) phục thần được tháng sinh hoặc tháng vượng, phi thần bị Nguyệt phá: Phục hữu dụng, chờ ngày; (c) nhập mộ tại nhật thần: có sinh vượng (nguyệt lệnh Vượng, Tướng, hoặc được hào động sinh, kể cả hồi đầu sinh) thì chờ xuất mộ (Nhập khố, trừ 2), Hưu Tù Tử bị hào động tiết khí hoặc khắc (kể cả hồi đầu khắc) thì bỏ (Nhập mộ, trừ 15). P trả lời lần 2 cùng ngày, engine sửa theo: (d) hào động gặp Tuần Không mà được nhật nguyệt sinh vượng vẫn là Giả không, vẫn có lực, nhưng tác động sinh khắc của nó chờ ngày xuất không hoặc xung không (engine giữ điểm, ghi ngày chờ vào `chi_tiet`); (e) Hưu Tù nhập mộ tại nhật thần mà không có hào động tác động: nhật thần sinh hoặc trợ hào (ví dụ Kim mộ ở Sửu) thì chờ xuất mộ, còn lại (ví dụ Mão Mộc mộ ở Mùi) thì bỏ; (f) hào trùng chi ngày là Lâm nhật, không tính nhập mộ; P nói thêm: mộ là tượng, về lý chỉ có sinh khắc xung hợp. P trả lời lần 3: hào bị nhật xung hay nguyệt xung, chỉ cần vượng có lực, đều là Ám động; engine áp cho hào tĩnh (hào động bị nguyệt xung vẫn ghi Nguyệt phá), với nguyệt xung cần điểm dương sau nguyệt và nhật (tự đặt ngưỡng, chờ P xác nhận), và hào Ám động do nhật xung không tính nhập mộ tại ngày đó (ví dụ hào Tuất gieo ngày Thìn). Mốc đổi năm của Mai Hoa: anh giao tự chốt, chọn Lập Xuân (điểm 12). Hai điểm engine tự suy từ ví dụ của P, chờ xác nhận: Thổ mộ ở Thìn được tính là "trợ" (đồng hành) nên chờ xuất mộ; hào động gặp Chân không cũng ghi ngày chờ như Giả không.
14. Mức điểm trừ 2 và 15 cho hai mức nhập mộ là thang nội bộ kế thừa repo cũ; P chỉ chốt hai trường hợp chờ xuất và bỏ, chưa chốt mức điểm.
