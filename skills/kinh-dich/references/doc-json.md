# Đọc JSON `kinh-dich/1`

Tài liệu tra cứu cho người luận (AI). Mọi trường dưới đây có thật trong đầu ra của `cli/kinh-dich.js` (đối chiếu ngày 07/12/2026 với mã trong `lib/kinh-dich/index.js`, `lib/kinh-dich/phan-tich.js`). Trường nào không có ở đây thì engine không tính: không được tự bịa ra.

## 1. Khung chung

| Khóa | Kiểu | Ý nghĩa |
|---|---|---|
| `schema_version` | chuỗi | Luôn là `"kinh-dich/1"`. Khác giá trị này thì dừng, báo người dùng. |
| `loi` | object | Chỉ có khi lỗi: `ma`, `noi_dung`, có thể có `chi_tiet`. Khi có `loi` thì không có quẻ; đọc `noi_dung`, sửa đầu vào rồi chạy lại. |
| `dau_vao` | object | Bản ghi lại đầu vào: `phuong_phap`, `hao` (Lục Hào), `so` (Mai Hoa số), `can_chi` (năm, tháng, ngày, giờ), `am_lich` (Mai Hoa thời gian), `gio_chi`, `loai_cau_hoi`. |
| `cach_lap` | object | `phuong_phap` (tên tiếng Việt), `quy_uoc`; với Mai Hoa có thêm `phep_tinh` (từng bước chia dư), `thuong_quai`, `ha_quai`. |
| `nhat_than` | object | `can`, `chi`, `ngu_hanh` của ngày gieo. |
| `nguyet_kien` | object | `can`, `chi`, `ngu_hanh` của tháng theo tiết khí (không phải tháng âm lịch). |
| `tuan_khong` | mảng 2 chi | Hai chi tuần không theo can chi ngày. |
| `que_chu` | object | Quẻ chủ (quẻ gieo được). |
| `que_bien` | object hoặc `null` | Quẻ biến; `null` khi không có hào động. |
| `que_ho` | object | Quẻ hỗ: nội quái từ hào 2, 3, 4; ngoại quái từ hào 3, 4, 5 của quẻ chủ. |
| `hao_dong` | mảng số | Vị trí hào động (1 là hào dưới cùng). Rỗng khi quẻ tĩnh. |
| `hao` | mảng 6 object | Sáu hào quẻ chủ, phần tử đầu là hào 1. |
| `phuc_than` | mảng | Lục thân vắng mặt trong quẻ chủ, mượn từ quẻ thuần của cung. |
| `tam_hop_cuc` | mảng | Tam hợp cục đã thành (đủ 3 chi, có ít nhất một hào động). |
| `phan_ngam`, `phuc_ngam` | mảng | Phản ngâm, phục ngâm cấp quái và cấp hào. |
| `than_sat` | mảng | Thần sát theo can ngày, chi ngày, nguyệt kiến. |
| `goi_y_dung_than` | object | Bảng tra và đề xuất dụng thần theo `--cau-hoi`. |
| `canh_bao` | mảng chuỗi | Điểm người luận phải lưu ý (ví dụ quẻ tĩnh, tháng nhuận, loại câu hỏi không có trong bảng). Đây là mảng chuỗi, khác `lich.canh_bao` là mảng object. |
| `lich` | object | Phần lịch đã dùng (xem mục 8). |

## 2. `que_chu`, `que_bien`, `que_ho`

| Khóa | Ý nghĩa |
|---|---|
| `ten` | Tên quẻ Hán Việt, ví dụ "Sơn Hỏa Bí". Dùng tên này để tra `64-que-tuong.md`. |
| `ma` | Chuỗi 6 ký tự `0`/`1` từ hào 1 lên hào 6; `1` là dương. |
| `thuong_quai`, `ha_quai` | Ngoại quái (trên), nội quái (dưới). |
| `cung` | Cung bát quái theo Kinh Phòng. |
| `ngu_hanh_cung` | Ngũ hành của cung; lục thân của mọi hào tính theo hành này. |
| `the_he` | "Bát thuần", "Nhất thế" đến "Ngũ thế", "Du hồn", "Quy hồn". |
| `the`, `ung` | Vị trí hào Thế, hào Ứng. |
| `loai` | Mảng có thể chứa "Lục xung", "Lục hợp", "Du hồn", "Quy hồn". Rỗng là quẻ thường. |
| `ghi_chu` | Chỉ có ở `que_bien` và `que_ho`. Với `que_bien`: cung, Thế Ứng là của riêng quẻ biến, chỉ để tham khảo; lục thân hào biến vẫn theo cung quẻ chủ. |

## 3. Mỗi phần tử của `hao[]`

| Khóa | Ý nghĩa |
|---|---|
| `vi_tri` | 1 đến 6, từ dưới lên. |
| `am_duong` | "âm" hoặc "dương". |
| `dong` | `true` nếu là hào động. |
| `the_ung` | "Thế", "Ứng" hoặc `null`. |
| `can`, `chi`, `ngu_hanh` | Can chi nạp giáp và ngũ hành của chi. |
| `luc_than` | Phụ Mẫu, Huynh Đệ, Tử Tôn, Thê Tài, Quan Quỷ (theo ngũ hành cung quẻ chủ). |
| `luc_than_thu` | Lục thần (lục thú): Thanh Long, Chu Tước, Câu Trần, Đằng Xà, Bạch Hổ, Huyền Vũ. |
| `tuan_khong` | Chi hào nằm trong `tuan_khong`. |
| `nguyet_pha` | Chi hào xung nguyệt kiến. |
| `nhat_xung` | Chi hào xung nhật thần (cả hào tĩnh lẫn động). |
| `am_dong` | Hào tĩnh bị nhật xung khi điểm nội bộ (tính tới bước xét nhật xung, sau nguyệt và nhật) không âm. |
| `nhat_pha` | Hào tĩnh bị nhật xung khi điểm nội bộ tại bước đó âm. |
| `nhap_mo` | `null` hoặc chuỗi "Nhập mộ (X)" / "Nhập khố (X)", X là "Nhật mộ", "Động mộ" hoặc "Hóa mộ". "Nhập khố" là khi hào đang có lực (điểm dương) lúc gặp mộ; "Nhập mộ" là khi yếu. Mộ bị nhật hoặc nguyệt xung thì engine không ghi. |
| `truong_sinh` | Một trong 12 cung Trường Sinh của hành hào tính theo chi nhật thần (Trường Sinh, Mộc Dục, Quan Đới, Lâm Quan, Đế Vượng, Suy, Bệnh, Tử, Mộ, Tuyệt, Thai, Dưỡng). Thổ theo Thủy. |
| `vuong_suy` | Object: `diem` (số nguyên, thang nội bộ), `muc` ("Rất vượng", "Vượng", "Suy", "Vô khí"), `trang_thai` (mảng nhãn), `chi_tiet` (mảng chuỗi dạng "Nguyệt sinh +3"). Xem `vuong-suy-dong-bien.md`. |
| `bien` | `null` với hào tĩnh; với hào động là object ở mục 4. |

Nhãn có thể gặp trong `vuong_suy.trang_thai`: "Nguyệt phá", "Ám động", "Nhật phá", "Nhật xung hào động", "Nhập mộ (...)", "Nhập khố (...)", "Giả không", "Chân không".

Chuỗi có thể gặp trong `vuong_suy.chi_tiet`: "Lâm nguyệt", "Đồng hành với nguyệt kiến", "Nguyệt sinh", "Nguyệt khắc", "Nguyệt hợp", "Nguyệt phá", "Lâm nhật", "Đồng hành với nhật thần", "Nhật sinh", "Nhật khắc", "Nhật hợp", "Ám động", "Nhật phá", "Hồi đầu sinh", "Hồi đầu khắc", "Hóa tiến", "Hóa thoái", "Nhật mộ", "Động mộ", "Hóa mộ", "Chân không", "Hào động X sinh", "Hào động X khắc" (X là chi của hào động khác). Mỗi chuỗi kèm số điểm cộng trừ.

Lưu ý: dòng "Hào động X sinh/khắc" là căn cứ để nói hào động nào đang sinh hoặc khắc hào này. Đây là nguồn duy nhất trong JSON về tác động giữa các hào; quan hệ xung, hợp, hình, hại giữa hai hào tĩnh engine không tính.

## 4. `hao[i].bien` (chỉ hào động)

| Khóa | Ý nghĩa |
|---|---|
| `am_duong`, `can`, `chi`, `ngu_hanh` | Hào biến. |
| `luc_than` | Lục thân hào biến, tính theo cung quẻ chủ. |
| `tuan_khong`, `nguyet_pha` | Chi hào biến lâm tuần không, xung nguyệt kiến. |
| `truong_sinh` | Trường Sinh của hành hào biến theo nhật thần. |
| `hoi_dau` | "Hồi đầu sinh", "Hồi đầu khắc" hoặc `null` (hào biến sinh hoặc khắc hào gốc). |
| `hoa_tien_thoai` | "Hóa tiến", "Hóa thoái" hoặc `null`. |
| `hoa_khong` | Chi hào biến lâm tuần không. |
| `hoa_pha` | Chi hào biến xung nguyệt kiến. |
| `hoa_tuyet` | Hào biến là đất Tuyệt của hành hào gốc. |
| `hoa_mo` | Hào biến là mộ của hành hào gốc. |
| `hoa_xung` | Hào gốc và hào biến lục xung. |
| `hoa_hop` | Hào gốc và hào biến lục hợp. |

## 5. `phuc_than[]`

| Khóa | Ý nghĩa |
|---|---|
| `luc_than`, `can`, `chi`, `ngu_hanh` | Phục thần. |
| `duoi_hao` | Vị trí hào phi thần che phục thần. |
| `phi_than` | `chi`, `ngu_hanh`, `luc_than`, `dong` của hào phi thần. |
| `quan_he_phi_phuc` | "Phi sinh phục", "Phi khắc phục", "Phục sinh phi", "Phục khắc phi", "Tỷ hòa". |
| `tuan_khong`, `nguyet_pha`, `nhat_xung` | Trạng thái của chi phục thần. |
| `truong_sinh` | Trường Sinh của phục thần theo nhật thần. |
| `vuong_suy` | `diem`, `muc` ("Phục hữu dụng" khi điểm dương, ngược lại "Phục vô dụng"), `trang_thai` (có thể có "Phục thần không hoặc phá", "Phi thần suy yếu, phục dễ xuất", "Phi khắc phục"), `chi_tiet`. |

## 6. `tam_hop_cuc[]`, `phan_ngam[]`, `phuc_ngam[]`, `than_sat[]`

- `tam_hop_cuc[]`: `cuc` (ví dụ "Thủy cục (Thân Tý Thìn)"), `ngu_hanh`, `thanh_phan` (mỗi chi kèm `nguon`: "Hào N động", "Hào N tĩnh", "Hào biến N", "Nhật thần", "Nguyệt kiến").
- `phan_ngam[]`, `phuc_ngam[]`: `cap` ("quái" hoặc "hào"), `vi_tri` ("Nội quái", "Ngoại quái" hoặc số hào), `tu`, `thanh`.
- `than_sat[]`: `ten`, `theo` ("can ngày", "chi ngày", "nguyệt kiến"), `chi` (mảng), `hao` (vị trí hào quẻ chủ mang chi đó; rỗng là không hào nào mang). Gồm Quý Nhân, Lộc Thần, Dương Nhận, Văn Xương, Dịch Mã, Đào Hoa, Hoa Cái, Tướng Tinh, Kiếp Sát, Tai Sát, Mưu Tinh, Thiên Y, Thiên Hỷ. Thần sát có `hao` rỗng thì chỉ nhắc nếu thật cần, không dùng làm căn cứ.

## 7. `goi_y_dung_than`

| Khóa | Ý nghĩa |
|---|---|
| `ghi_chu` | Nhắc rằng người luận được chọn khác nhưng phải nêu lý do. |
| `de_xuat` | `null` khi không truyền `--cau-hoi` hoặc loại không có trong bảng. Khi có: `loai_cau_hoi`, `mo_ta`, `ghi_chu`, `lua_chon[]`. |
| `de_xuat.lua_chon[]` | Mỗi phương án: `dung_than` (lục thân hoặc "Thế"), `nguyen_than`, `ky_than`, `cuu_than`, `hao` (vị trí các hào mang lục thân đó), `phuc_than` (mảng `{chi, duoi_hao}` nếu lục thân đó phục). Với "Thế" chỉ có `dung_than`, `hao`, `phuc_than`. |
| `bang_tra` | Toàn bộ bảng loại câu hỏi: khóa (ví dụ `cau-tai`), `mo_ta`, `dung_than`. |

Khóa `--cau-hoi` hợp lệ: `cau-tai`, `cong-danh`, `thi-cu`, `van-thu`, `cha-me`, `con-cai`, `anh-em`, `hon-nhan-nam`, `hon-nhan-nu`, `benh-tat`, `kien-tung`, `tim-do-mat`, `ban-than`.

## 8. `lich`

Trích từ lớp lịch (`lich/1`): `khau_kinh` (`doi_ngay`, `gio_tinh_tru`, `ngay_tinh_tru_ngay`, `tz_lich_am`, `nam_thang_theo`), `dia_diem`, `duong_lich`, `am_lich`, `gio_mat_troi_thuc`, `tu_tru`, `tiet_lenh_truoc`, `tiet_lenh_sau` (có `cach_phut`), `canh_bao` (mảng object `ma`, `noi_dung`), `phuong_an_phu`.

Cần đọc kỹ:
- `lich.canh_bao` có `gan_ranh_canh_gio`, `canh_gio_dong_ho_khac_mat_troi`, gần tiết lệnh: nhật thần, nguyệt kiến hoặc giờ chi có thể khác. Với Mai Hoa theo thời gian, giờ chi đổi thì cả quẻ đổi.
- `lich.phuong_an_phu.gio_dong_ho` (hoặc `gio_mat_troi`, `doi_ngay_23`, `doi_ngay_00`) có `khac_mac_dinh: true`: in sẵn tứ trụ theo khẩu kính kia. Phải nói cho người dùng biết và chạy lại với `--gio dong-ho` (hoặc `--doi-ngay 23`) nếu họ chọn khẩu kính đó.
- `tiet_lenh_truoc.cach_phut` nhỏ (gần 0): nguyệt kiến vừa đổi; nếu người dùng nhớ giờ gieo không chắc thì nguyệt kiến có thể khác.
