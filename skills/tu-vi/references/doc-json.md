# Đọc JSON `tu-vi/1`

Giải nghĩa từng trường do `cli/tu-vi.js` trả về. Nguồn chuẩn: `docs/04_tu-vi.md` và mã `lib/tu-vi/index.js` của repo. Ví dụ lấy từ lệnh `--date 1990-06-15 --time 08:05 --city "Hà Nội" --gender nam --nam-xem 2026`.

## Trường cấp gốc

| Trường | Ý nghĩa | Ví dụ |
|---|---|---|
| `schema_version` | Luôn là `"tu-vi/1"`. Khác giá trị này thì dừng, báo người dùng skill chưa hỗ trợ | `"tu-vi/1"` |
| `loi` | Chỉ có khi lỗi đầu vào: `ma`, `noi_dung`, có thể kèm `ung_vien` (địa danh trùng tên). Không có lá số | `{"ma":"dia_danh_mo_ho", ...}` |
| `dau_vao` | Đầu vào đã nhận: `ngay`, `gio`, `loai_ngay` (`duong_lich` hoặc `am_lich`), `nhuan`, `thanh_pho`, `gioi_tinh`, `nam_xem`, `truong_phai`, `thang_nhuan`, `doi_ngay`, `gio_tinh` | |
| `lich` | Kết quả lớp lịch `lich/1` (xem mục dưới) | |
| `dau_vao_an_sao` | Ngày giờ thực sự dùng để an sao: `ngay_duong_tinh`, `am_lich` (chuỗi ngày/tháng/năm, có chữ "nhuận" nếu nhuận), `tz_lich_am`, `gio_chi` | `"23/5/1990"`, `"Thìn"` |
| `nam_am` | Năm âm lịch Việt Nam: `nam`, `can_chi`, `am_duong` (Dương hoặc Âm theo can năm). Đổi năm ở mùng 1 Tết, không phải Lập Xuân | `Canh Ngọ`, `Dương` |
| `thang_am`, `thang_nhuan`, `ngay_am` | Tháng âm, cờ nhuận, ngày âm lúc sinh | `5`, `false`, `23` |
| `thang_tinh_an_sao` | Tháng thực dùng an sao (khác `thang_am` khi sinh tháng nhuận) | `5` |
| `cach_tinh_thang_nhuan` | `null` nếu không nhuận; nếu nhuận: `chia-doi`, `thang-thuong` hoặc `thang-sau` | |
| `gio_sinh` | `chi` (Tý đến Hợi) và `thu_tu` (1 là Tý, 12 là Hợi) | `{"chi":"Thìn","thu_tu":5}` |
| `gioi_tinh` | `Nam` hoặc `Nữ` | |
| `am_duong_nam_nu` | Dương Nam, Âm Nam, Dương Nữ, Âm Nữ. Dương Nam và Âm Nữ: đại hạn đi thuận; Âm Nam và Dương Nữ: đi nghịch | `Dương Nam` |
| `truong_phai` | Bảng Tứ Hóa đang dùng: `viet` hoặc `trung-chau` | `viet` |
| `ban_menh` | Bản Mệnh theo nạp âm năm sinh: `nap_am`, `hanh` | `Lộ Bàn Thổ`, `Thổ` |
| `cuc` | Cục: `ten`, `so` (2 đến 6, cũng là tuổi bắt đầu đại hạn đầu), `hanh`, `quan_he_voi_ban_menh` (Cục sinh Bản Mệnh, Bản Mệnh sinh Cục, Cục hòa Bản Mệnh, Bản Mệnh khắc Cục, Cục khắc Bản Mệnh) | `Thổ ngũ cục`, `5` |
| `cung_menh` | `dia_chi`, `can_chi` của cung Mệnh | `Dần`, `Mậu Dần` |
| `cung_than` | `dia_chi` của cung Thân và `cu_tai` (Thân cư cung chức nào) | `Tuất`, `Tài Bạch` |
| `chieu_dai_han` | `thuận` hoặc `nghịch` | |
| `chieu_tieu_han` | `thuận` (nam) hoặc `nghịch` (nữ) | |
| `tu_hoa` | Tứ Hóa gốc theo can năm sinh: mảng 4 mục `ten` (Hóa Lộc, Hóa Quyền, Hóa Khoa, Hóa Kỵ), `sao` (sao được hóa), `dia_chi`, `ten_cung`, có thể có `do_sang` | `Hóa Kỵ` `Thái Âm` ở `Dậu` `Tật Ách` |
| `tuan`, `triet` | Hai địa chi bị Tuần, hai địa chi bị Triệt | `["Tuất","Hợi"]`, `["Ngọ","Mùi"]` |
| `cung` | Mảng 12 cung, xếp theo địa chi từ Tý (phần tử 0) đến Hợi (phần tử 11) | |
| `luu_nien` | `null` nếu không truyền `--nam-xem`; xem mục dưới | |
| `phuong_an_phu` | Mảng phương án lá số khác (có thể rỗng); xem mục dưới | |
| `canh_bao` | Mảng `{ma, noi_dung}`; xem mục dưới | |
| `nguon` | Nguồn quy tắc an sao và lịch | |

## Mỗi phần tử trong `cung`

| Trường | Ý nghĩa |
|---|---|
| `dia_chi`, `can`, `can_chi` | Địa chi của ô, can cung, can chi cung |
| `hanh_cung` | Ngũ hành của địa chi cung (Dần Mão là Mộc, Tỵ Ngọ là Hỏa, Thân Dậu là Kim, Hợi Tý là Thủy, Thìn Tuất Sửu Mùi là Thổ) |
| `ten_cung` | Tên cung chức: Mệnh, Phụ Mẫu, Phúc Đức, Điền Trạch, Quan Lộc, Nô Bộc, Thiên Di, Tật Ách, Tài Bạch, Tử Tức, Phu Thê, Huynh Đệ |
| `la_cung_than` | `true` ở đúng một cung: cung Thân đóng tại đây |
| `chinh_tinh` | Mảng 0 đến 2 chính tinh: `ten`, `ngu_hanh`, `do_sang` (miếu, vượng, đắc, bình, hãm). Thiếu `do_sang` nghĩa là bảng không ghi độ sáng cho vị trí đó: không tự suy ra. Mảng rỗng là cung không có chính tinh (vô chính diệu) |
| `phu_tinh` | Mảng phụ tinh: `ten`, `ngu_hanh`, có thể có `do_sang`, `do_tin_cay` (`"thap"`), `ghi_chu`. Gồm cả Lộc Tồn, Kình Dương, Đà La, Thiên Mã, Hỏa Linh, Không Kiếp, Xương Khúc, Khôi Việt, Tả Hữu, Thiên La, Địa Võng... Không gồm Tứ Hóa, vòng Tràng Sinh, vòng Bác Sĩ, vòng Thái Tuế (các vòng này có trường riêng) |
| `tu_hoa` | Tứ Hóa gốc nằm tại cung: `ten`, `sao`, có thể có `do_sang` |
| `trang_sinh` | Sao vòng Tràng Sinh tại cung (Tràng Sinh, Mộc Dục, Quan Đới, Lâm Quan, Đế Vượng, Suy, Bệnh, Tử, Mộ, Tuyệt, Thai, Dưỡng) |
| `bac_si` | Object `{ten}` (có thể kèm `do_sang`): sao vòng Bác Sĩ (Bác Sĩ, Lực Sĩ, Thanh Long, Tiểu Hao, Tướng Quân, Tấu Thư, Phi Liêm, Hỷ Thần, Bệnh Phù, Đại Hao, Phục Binh, Quan Phù) |
| `thai_tue` | Sao vòng Thái Tuế gốc (Thái Tuế, Thiếu Dương, Tang Môn, Thiếu Âm, Quan Phù, Tử Phù, Tuế Phá, Long Đức, Bạch Hổ, Phúc Đức, Điếu Khách, Trực Phù) |
| `tuan`, `triet` | `true` nếu cung bị Tuần hoặc Triệt |
| `dai_han` | `{tu, den}`: tuổi âm bắt đầu và kết thúc đại hạn 10 năm tại cung |
| `tieu_han_nam` | Địa chi của các năm mà tiểu hạn rơi vào cung này (ví dụ `"Ngọ"`: các năm Ngọ tiểu hạn ở đây) |

Lưu ý: "Phúc Đức" trong vòng Thái Tuế trùng tên cung Phúc Đức; "Quan Phù" có ở cả vòng Thái Tuế lẫn vòng Bác Sĩ. Luôn đọc theo trường (`ten_cung`, `thai_tue`, `bac_si`) để khỏi nhầm.

## `luu_nien` (khi có `--nam-xem`)

| Trường | Ý nghĩa |
|---|---|
| `nam`, `can_chi` | Năm âm lịch xem và can chi |
| `tuoi_am` | Tuổi âm năm xem (năm xem trừ năm sinh âm cộng 1) |
| `dai_han` | Đại hạn đang chạy: `dia_chi`, `ten_cung`, `tu`, `den`. Có thể `null` nếu chưa tới đại hạn đầu (có cảnh báo `chua_vao_dai_han`) |
| `tieu_han` | Cung tiểu hạn năm xem: `dia_chi`, `ten_cung` |
| `sao_luu` | 9 sao lưu: Lưu Thái Tuế, Lưu Tang Môn, Lưu Bạch Hổ, Lưu Thiên Khốc, Lưu Thiên Hư, Lưu Lộc Tồn, Lưu Kình Dương, Lưu Đà La, Lưu Thiên Mã; mỗi mục `ten`, `dia_chi`, `ten_cung` |
| `tu_hoa_luu` | Tứ Hóa theo can năm xem: `ten` (Lưu Hóa Lộc...), `sao`, `dia_chi`, `ten_cung` |
| `do_tin_cay` | Luôn `"trung_binh"`: cách an sao lưu chưa có nguồn Việt Nam đối chiếu |
| `ghi_chu` | Giải thích vì sao độ tin cậy trung bình |

## `phuong_an_phu`

Mỗi mục là một lá số tóm lược theo khẩu kính khác:

| Trường | Ý nghĩa |
|---|---|
| `ly_do` | Vì sao có phương án này (sinh giờ Tý đổi ngày 23:00; dùng giờ đồng hồ; tháng nhuận tính cách khác) |
| `khau_kinh` | `doi_ngay`, `gio_tinh`, `thang_nhuan` của phương án: dùng để chạy lại CLI khi người dùng chốt |
| `giong_la_so_chinh` | `true` nếu phương án cho cùng ngày âm và giờ với lá số chính (khi đó không có các trường dưới): bỏ qua, không cần nói |
| `am_lich_dung`, `thang_tinh_an_sao`, `gio_sinh`, `cuc` | Ngày âm, tháng an sao, giờ, Cục của phương án |
| `cung_menh` | `dia_chi`, `chinh_tinh` (mảng tên) |
| `cung_than` | `dia_chi`, `cu_tai` |
| `tu_hoa` | Mảng chuỗi dạng "Hóa Lộc Phá Quân (Thìn)" |
| `chinh_tinh_theo_cung` | Chính tinh từng địa chi |

Phương án phụ không có phụ tinh, độ sáng, vận hạn: chỉ dùng để so khung lá số và hỏi sự kiện quá khứ. Muốn luận đầy đủ phương án đó thì chạy lại CLI với cờ tương ứng.

## `canh_bao` thường gặp

| `ma` | Ý nghĩa và cách nói với người dùng |
|---|---|
| `thang_nhuan` | Sinh tháng nhuận; các sách tính khác nhau; xem phương án phụ |
| `thang_nhuan_12` | Tháng 12 nhuận tính sang tháng Giêng nhưng vẫn giữ năm cũ; cần chuyên gia xác nhận |
| `khau_kinh_gio_ty` | Sinh 23:00 đến 00:59; nhiều người xem Tử Vi ở Việt Nam tính sang ngày hôm sau từ 23:00 |
| `canh_gio_dong_ho_khac_mat_troi` | Giờ đồng hồ và giờ mặt trời thực thuộc hai canh giờ khác nhau |
| `gan_ranh_canh_gio` | Giờ sinh sát ranh canh giờ; giờ khai sai vài phút là đổi lá số |
| `ngay_am_an_sao_khac_ngay_dong_ho` | Giờ mặt trời thực rơi sang ngày khác ngày trên đồng hồ nên ngày âm an sao khác |
| `mui_gio_chua_chac` | Múi giờ lịch sử (thường trước 1955) chưa chắc |
| `lich_am_mien_nam_1968_1975` | Lịch âm miền Nam giai đoạn này chưa rõ dùng múi giờ nào |
| `dia_danh_khop_gan_dung`, `dia_danh_vung_hon_hop` | Địa danh khớp gần đúng, hoặc tỉnh nằm vắt hai vùng múi giờ |
| `chua_vao_dai_han` | Tuổi năm xem chưa tới đại hạn đầu (hoặc vượt 12 đại hạn) |
| `thieu_nam_xem` | Không truyền năm xem nên không có lưu niên |
| `truong_phai_khac` | Đang dùng bảng Tứ Hóa khác bảng Việt |

Lớp lịch còn có các mã `gan_tiet_lenh`, `gan_trung_khi` (gần ranh tiết khí): ảnh hưởng chủ yếu Bát Tự, với Tử Vi chỉ cần nhắc qua.

## Trường trong `lich` hay dùng

| Trường | Ý nghĩa |
|---|---|
| `lich.am_lich` | Âm lịch của ngày trên đồng hồ (`chuoi`, `can_chi_nam_am`) |
| `lich.dia_diem` | Địa danh đã khớp: `id`, `ten`, `nhan` (cũ, mới, cũ và mới), `trung_tam`, `kinh_do` |
| `lich.gio_mat_troi_thuc` | Giờ mặt trời thực và độ lệch so với đồng hồ (phút) |
| `lich.khoang_cach.ranh_canh_gio_phut` | Khoảng cách tới ranh canh giờ gần nhất (phút) |
| `lich.tu_tru` | Tứ trụ theo tiết khí (dùng cho Bát Tự; năm đổi ở Lập Xuân nên có thể khác `nam_am`) |
| `lich.phuong_an_phu` | Phương án phụ ở tầng lịch (`doi_ngay_23`, `gio_dong_ho`); bản Tử Vi đã chuyển thành `phuong_an_phu` cấp gốc |
