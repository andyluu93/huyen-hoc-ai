# Đọc JSON `kinh-dich/2`

Tài liệu tra cứu cho người luận (AI). Trường nào không có ở đây thì engine không tính: không được tự bịa ra.

Trạng thái đối chiếu:

- Các trường đã có từ `kinh-dich/1`: đối chiếu ngày 07/12/2026 với mã trong `lib/kinh-dich/index.js`, `lib/kinh-dich/phan-tich.js`.
- Các trường mới của `kinh-dich/2` (đánh dấu **[mới]**): ghi theo thiết kế `docs/05_kinh-dich-hoi-dong.md` mục 1, 2 và theo bản engine đang làm, chạy thử ngày 08/12/2026. **Đối chiếu lại khi engine xong.** Nếu JSON thật khác tài liệu này thì theo JSON thật và báo để sửa tài liệu.

## 1. Khung chung

| Khóa | Kiểu | Ý nghĩa |
|---|---|---|
| `schema_version` | chuỗi | `"kinh-dich/2"`. Khác giá trị này thì dừng, báo người dùng. |
| `loi` | object | Chỉ có khi lỗi: `ma`, `noi_dung`, có thể có `chi_tiet`. Khi có `loi` thì không có quẻ; đọc `noi_dung`, sửa đầu vào rồi chạy lại. Lỗi luôn in dạng JSON, kể cả khi dùng `--van-ban`. |
| `dau_vao` | object | Bản ghi lại đầu vào: `phuong_phap`, `hao` (Lục Hào), `so` (Mai Hoa số), `day_so` **[mới]**, `can_chi` (năm, tháng, ngày, giờ), `am_lich` (Mai Hoa thời gian), `mai_hoa` **[mới]** (`so_thang`, `thang_theo`, `nam_chi`, `nam_theo`), `gio_chi`, `loai_cau_hoi`, `dung_than` **[mới]**. |
| `cach_lap` | object | `phuong_phap` (tên tiếng Việt), `quy_uoc`; với Mai Hoa có thêm `phep_tinh` (từng bước chia dư), `thuong_quai`, `ha_quai`. |
| `nhat_than` | object | `can`, `chi`, `ngu_hanh` của ngày lập quẻ. |
| `nguyet_kien` | object | `can`, `chi`, `ngu_hanh` của tháng. Mặc định theo tiết khí; với `--thang am-lich` thì theo số tháng âm lịch (xem `quy_uoc`). |
| `tuan_khong` | mảng 2 chi | Hai chi tuần không theo can chi ngày. |
| `que_chu` | object | Quẻ chủ (quẻ gieo được). |
| `que_bien` | object hoặc `null` | Quẻ biến; `null` khi không có hào động. |
| `que_ho` | object | Quẻ hỗ: nội quái từ hào 2, 3, 4; ngoại quái từ hào 3, 4, 5 của quẻ chủ. |
| `hao_dong` | mảng số | Vị trí hào động (1 là hào dưới cùng). Rỗng khi quẻ tĩnh. |
| `hao` | mảng 6 object | Sáu hào quẻ chủ, phần tử đầu là hào 1. |
| `phuc_than` | mảng | Lục thân vắng mặt trong quẻ chủ, mượn từ quẻ thuần của cung. |
| `tam_hop_cuc` | mảng | Tam hợp cục đã thành (đủ 3 chi, có ít nhất một hào động). |
| `phan_ngam`, `phuc_ngam` | mảng | Phản ngâm, phục ngâm cấp quái và cấp hào. |
| `tam_hinh` | mảng | **[mới]** Tam hình, tương hình, tự hình (mục 7). |
| `luc_hai` | mảng | **[mới]** Các cặp lục hại (mục 7). |
| `hop_xung_hao` | mảng | **[mới]** Lục hợp, lục xung giữa các hào (mục 7). |
| `than_sat` | mảng | Thần sát theo can ngày, chi ngày, nguyệt kiến. |
| `goi_y_dung_than` | object | Bảng tra và đề xuất dụng thần theo `--cau-hoi` (mục 8). |
| `he_dung_than` | object hoặc `null` | **[mới]** Hệ dụng, nguyên, kỵ, cừu, nhàn thần (mục 9). |
| `canh_bao` | mảng chuỗi | Điểm người luận phải lưu ý (ví dụ loại câu hỏi cần chọn nhánh, số bằng 0, tháng nhuận). Đây là mảng chuỗi, khác `lich.canh_bao` là mảng object. |
| `quy_uoc` | object | **[mới]** Quẻ đang tính theo quy ước lịch nào (mục 10). |
| `lich` | object | Phần lịch đã dùng (mục 11). |

Thứ tự khóa trong JSON thật có thể khác bảng trên.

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
| `ghi_chu` | Chỉ có ở `que_bien` và `que_ho`. Với `que_bien`: cung, Thế Ứng là của riêng quẻ biến, chỉ để tham khảo; lục thân các hào quẻ biến vẫn theo cung quẻ chủ. |
| `hao` | **[mới]** Chỉ có ở `que_bien`: đủ 6 hào của quẻ biến. Mỗi hào: `vi_tri`, `am_duong`, `can`, `chi`, `ngu_hanh`, `luc_than` (theo cung quẻ chủ), `the_ung` (Thế Ứng của riêng quẻ biến), `tu_hao_dong` (`true` nếu hào này sinh ra từ hào động của quẻ chủ). |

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
| `nguyet_pha` | Chi hào xung nguyệt kiến mà hào yếu, hoặc hào đang động. Hào tĩnh có lực bị nguyệt xung thì là Ám động (theo P), `nguyet_pha` là false. |
| `nhat_xung` | Chi hào xung nhật thần (cả hào tĩnh lẫn động). |
| `am_dong` | Hào tĩnh bị nhật xung khi điểm nội bộ (tính tới bước xét nhật xung, sau nguyệt và nhật) không âm. |
| `nhat_pha` | Hào tĩnh bị nhật xung khi điểm nội bộ tại bước đó âm. |
| `nhap_mo` | `null` hoặc chuỗi "Nhập mộ (X)" / "Nhập khố (X)", X là "Nhật mộ", "Động mộ" hoặc "Hóa mộ". "Nhập khố" là khi hào còn dùng được, chờ xuất mộ; "Nhập mộ" là coi như bỏ. Nhật mộ xét theo quy tắc của P (có sinh vượng, hoặc Hưu Tù mà nhật thần sinh trợ: Nhập khố; Hưu Tù bị hào động tiết khắc, hoặc nhật thần không sinh trợ: Nhập mộ); Động mộ, Hóa mộ xét theo điểm (dương: Nhập khố). Hào trùng chi ngày là Lâm nhật, không ghi nhập mộ. Mộ bị nhật hoặc nguyệt xung thì engine không ghi. |
| `truong_sinh` | Một trong 12 cung Trường Sinh của hành hào tính theo chi nhật thần (Trường Sinh, Mộc Dục, Quan Đới, Lâm Quan, Đế Vượng, Suy, Bệnh, Tử, Mộ, Tuyệt, Thai, Dưỡng). Thổ theo Thủy. |
| `nguyet_lenh` | **[mới]** Một trong 5 mức "Vượng", "Tướng", "Hưu", "Tù", "Tử": hành của hào so với hành của chi tháng. Đây là thang trong sách, khác thang tổng hợp ở `vuong_suy`. Xem `vuong-suy-dong-bien.md`, mục 2. |
| `vuong_suy` | Object: `diem` (số nguyên, thang nội bộ), `muc` ("Rất vượng", "Vượng", "Suy", "Vô khí"), `trang_thai` (mảng nhãn), `chi_tiet` (mảng chuỗi dạng "Nguyệt sinh +3"). Xem `vuong-suy-dong-bien.md`. |
| `bien` | `null` với hào tĩnh; với hào động là object ở mục 4. |

Nhãn có thể gặp trong `vuong_suy.trang_thai`: "Nguyệt phá", "Ám động", "Nhật phá", "Nhật xung hào động", "Nhập mộ (...)", "Nhập khố (...)", "Giả không", "Chân không".

Chuỗi có thể gặp trong `vuong_suy.chi_tiet`: "Lâm nguyệt", "Đồng hành với nguyệt kiến", "Nguyệt sinh", "Nguyệt khắc", "Nguyệt hợp", "Nguyệt phá", "Lâm nhật", "Đồng hành với nhật thần", "Nhật sinh", "Nhật khắc", "Nhật hợp", "Ám động", "Nhật phá", "Hồi đầu sinh", "Hồi đầu khắc", "Hóa tiến", "Hóa thoái", "Ám động (nguyệt xung)", "Nhật mộ", "Động mộ", "Hóa mộ", "Chân không", "Hào động X sinh", "Hào động X khắc" (X là chi của hào động khác). Mỗi chuỗi kèm số điểm cộng trừ.

Lưu ý: dòng "Hào động X sinh/khắc" là căn cứ để nói hào động nào đang sinh hoặc khắc hào này. Quan hệ hợp, xung, hình, hại giữa các hào đọc ở `hop_xung_hao`, `tam_hinh`, `luc_hai` (mục 7).

## 4. `hao[i].bien` (chỉ hào động)

| Khóa | Ý nghĩa |
|---|---|
| `am_duong`, `can`, `chi`, `ngu_hanh` | Hào biến. |
| `luc_than` | Lục thân hào biến, tính theo cung quẻ chủ. |
| `tuan_khong`, `nguyet_pha` | Chi hào biến lâm tuần không, xung nguyệt kiến. |
| `truong_sinh` | Trường Sinh của hành hào biến theo nhật thần. |
| `nguyet_lenh` | **[mới]** Mức Vượng, Tướng, Hưu, Tù, Tử của hành hào biến theo nguyệt lệnh. |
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
| `nguyet_lenh` | **[mới]** Mức Vượng, Tướng, Hưu, Tù, Tử của hành phục thần theo nguyệt lệnh. |
| `vuong_suy` | `diem`, `muc` ("Phục hữu dụng" khi điểm dương, ngược lại "Phục vô dụng"), `trang_thai` (có thể có "Phục thần không hoặc phá", "Phi thần suy yếu, phục dễ xuất", "Phi khắc phục"), `chi_tiet`. |

## 6. `tam_hop_cuc[]`, `phan_ngam[]`, `phuc_ngam[]`, `than_sat[]`

- `tam_hop_cuc[]`: `cuc` (ví dụ "Thủy cục (Thân Tý Thìn)"), `ngu_hanh`, `thanh_phan` (mỗi chi kèm `nguon`: "Hào N động", "Hào N tĩnh", "Hào biến N", "Nhật thần", "Nguyệt kiến").
- `phan_ngam[]`, `phuc_ngam[]`: `cap` ("quái" hoặc "hào"), `vi_tri` ("Nội quái", "Ngoại quái" hoặc số hào), `tu`, `thanh`.
- `than_sat[]`: `ten`, `theo` ("can ngày", "chi ngày", "nguyệt kiến"), `chi` (mảng), `hao` (vị trí hào quẻ chủ mang chi đó; rỗng là không hào nào mang). Gồm Quý Nhân, Lộc Thần, Dương Nhận, Văn Xương, Dịch Mã, Đào Hoa, Hoa Cái, Tướng Tinh, Kiếp Sát, Tai Sát, Mưu Tinh, Thiên Y, Thiên Hỷ. Thần sát có `hao` rỗng thì chỉ nhắc nếu thật cần, không dùng làm căn cứ.

## 7. `tam_hinh[]`, `luc_hai[]`, `hop_xung_hao[]` **[mới]**

Engine xét chi của 6 hào quẻ chủ, hào biến, nhật thần, nguyệt kiến (riêng `hop_xung_hao` chỉ xét hào và hào biến).

`tam_hinh[]`:

| Khóa | Ý nghĩa |
|---|---|
| `nhom` | Các chi của nhóm, ví dụ "Dần Tỵ Thân", "Sửu Mùi Tuất", "Tý Mão", hoặc một chi với tự hình. |
| `loai` | "Tam hình", "Tương hình" (Tý Mão) hoặc "Tự hình" (Thìn, Ngọ, Dậu, Hợi). |
| `ten` | Tên đầy đủ, ví dụ "Dần-Tỵ-Thân (Trì thế hình)". |
| `thanh_phan[]` | Mỗi phần tử: `chi`, `nguon` (mảng: "Hào N", "Hào biến N", "Nhật thần", "Nguyệt kiến"). |
| `du_bo` | `true` khi đủ bộ (tam hình đủ 3 chi). Tam hình có 2 trên 3 chi vẫn được ghi, với `du_bo: false`. |
| `co_hao_dong` | Có hào động hoặc hào biến tham gia. |
| `khong_tinh_hao_bien` | Kết quả nếu không tính hào biến (phạm vi của bản cũ): `null` nếu khi đó không thành, hoặc `{ thanh_phan, du_bo }`. |

`luc_hai[]`: `cap` (ví dụ "Sửu Ngọ"), `thanh_phan[]` (như trên), `co_hao_dong`, `khong_tinh_hao_bien` (`true` nếu cặp vẫn thành khi không tính hào biến).

`hop_xung_hao[]`: quan hệ giữa hai hào ở hai vị trí khác nhau (hào quẻ chủ với nhau, hào biến với hào quẻ chủ, hào biến với hào biến).

| Khóa | Ý nghĩa |
|---|---|
| `loai` | "Lục hợp" hoặc "Lục xung". |
| `cap` | Hai chi, ví dụ "Tỵ Thân". |
| `hao` | Hai vị trí hào. |
| `thanh_phan[]` | Mỗi bên: `ten` ("Hào N" hoặc "Hào biến N"), `vi_tri`, `hao_bien`, `chi`, `dong`. |
| `co_hao_dong` | `false` là cả hai bên đều tĩnh. |

Quan hệ giữa một hào động và chính hào biến của nó không nằm ở đây: đọc `hao[].bien.hoa_hop`, `hoa_xung`. Hợp, xung với nhật thần, nguyệt kiến đọc ở `vuong_suy.chi_tiet`, `nguyet_pha`, `nhat_xung`.

## 8. `goi_y_dung_than`

| Khóa | Ý nghĩa |
|---|---|
| `ghi_chu` | Nhắc rằng người luận được chọn khác nhưng phải nêu lý do. |
| `de_xuat` | `null` khi không truyền `--cau-hoi` hoặc loại không có trong bảng. Khi có: `loai_cau_hoi`, `khoa_chuan` **[mới]**, `stt` **[mới]** (số thứ tự trong bảng 18 loại), `mo_ta`, `ghi_chu`, `can_chon_nhanh` **[mới]**, `nhanh[]` **[mới]**, `lua_chon[]`, `phu_tro[]` **[mới]**. |
| `de_xuat.can_chon_nhanh` | `true`: loại này chưa xác định được một dụng thần chính; `lua_chon[]` chỉ là các ứng viên. Chọn một khóa trong `nhanh[]` hoặc truyền `--dung-than`. |
| `de_xuat.lua_chon[]` | Mỗi phương án: `dung_than` (lục thân, "Thế" hoặc "Ứng"), `nguyen_than`, `ky_than`, `cuu_than`, `nhan_than` **[mới]**, `hao` (vị trí các hào mang lục thân đó), `phuc_than` (mảng `{chi, duoi_hao}` nếu lục thân đó phục). Với "Thế", "Ứng": `dung_than`, `luc_than` của hào đó, `hao`, `phuc_than`. |
| `de_xuat.phu_tro[]` | **[mới]** Các thần xét kèm theo V10 mục VI: `than`, `y_nghia`, `hao`, `phuc_than`. |
| `bang_tra` | Toàn bộ bảng loại câu hỏi: khóa, `mo_ta`, `dung_than`, `stt`, `thuoc` (khóa cha, với nhánh), `can_chon_nhanh`. |
| `bi_danh` | **[mới]** Khóa cũ vẫn nhận và khóa chuẩn tương ứng. |

Khóa `--cau-hoi` (18 loại, theo V10 mục VI): `cong-viec`, `tim-viec`, `luong-thuong`, `kinh-doanh`, `tinh-cam`, `hon-nhan`, `tien-bac`, `no-nan`, `thi-cu`, `giay-to`, `benh-tat`, `kien-tung`, `tim-do`, `nha-dat`, `xuat-hanh`, `hop-tac`, `tin-tuc`, `nhieu-muc-tieu`. Nhánh: xem bảng ở `SKILL.md`, mục 2. Ngoài bảng: `cha-me`, `con-cai`, `anh-em`, `ban-than`. Khóa cũ: `cau-tai` (là `tien-bac`), `cong-danh` (là `cong-viec`), `van-thu` (là `giay-to`), `tim-do-mat` (là `tim-do`). Danh sách hiện hành in ở `--help`.

## 9. `he_dung_than` **[mới]**

Có khi truyền `--dung-than`, hoặc `--cau-hoi` thuộc loại có đúng một dụng thần chính. Còn lại là `null` (kèm một dòng trong `canh_bao`).

| Khóa | Ý nghĩa |
|---|---|
| `can_cu` | "dung-than" (theo `--dung-than`) hoặc "cau-hoi" (theo loại câu hỏi). |
| `loai_cau_hoi` | Khóa chuẩn của loại câu hỏi, hoặc `null`. |
| `ghi_chu` | Nhắc rằng engine chỉ gợi ý. |
| `dung_than`, `nguyen_than`, `ky_than`, `cuu_than`, `nhan_than` | Năm vai. Nhàn thần ở đây là lục thân được dụng thần sinh ra (nhàn thần tiết khí). |

Mỗi vai:

| Khóa | Ý nghĩa |
|---|---|
| `luc_than`, `ngu_hanh` | Lục thân của vai và hành tương ứng. |
| `hao` | Vị trí các hào quẻ chủ mang lục thân đó. Từ 2 vị trí trở lên là lưỡng hiện. Rỗng là không hiện. |
| `hao_dong` | Các vị trí trong `hao` đang động. |
| `hao_bien` | Vị trí các hào động mà hào biến mang lục thân đó. |
| `phuc` | `null`, hoặc khi vai không hiện mà có phục thần: mảng `{ chi, duoi_hao, muc }`. |
| `quan_he` | Quan hệ với dụng thần (không có ở `dung_than`). |
| `theo_hao`, `cung_luc_than_o_hao` | Chỉ có ở `dung_than` khi dụng thần là "Thế" hoặc "Ứng": hệ lập theo lục thân của hào đó; `cung_luc_than_o_hao` là các hào khác cùng lục thân. |

Hội đồng: `he_dung_than` chỉ để Dụng Thần Sư đối chiếu. Xem nhanh: dùng làm hệ dụng, nguyên, kỵ, cừu, nhàn sau khi đã chốt dụng thần.

## 10. `quy_uoc` **[mới]**

| Khóa | Giá trị | Ý nghĩa |
|---|---|---|
| `gio` | "dong-ho" (mặc định) hoặc "mat-troi" | Thang giờ tính trụ ngày, trụ giờ. |
| `doi_ngay` | "23:00" (mặc định) hoặc "00:00" | Mốc đổi ngày. |
| `thang` | "tiet-khi" (mặc định) hoặc "am-lich" | Cách lấy nguyệt kiến và số tháng Mai Hoa. |
| `nam_mai_hoa` | "lap-xuan" (mặc định) hoặc "am-lich" | Cách lấy can chi năm và số năm Mai Hoa. |
| `noi_gieo` | "mac-dinh-viet-nam" hoặc "da-nhap" | Không nhập nơi gieo thì dùng múi giờ Việt Nam UTC+7. |
| `ngay_lap_que` | ngày dương lịch | Ngày dùng để tính trụ ngày. Gieo trong 23:00 đến 23:59 với mốc đổi ngày 23:00 thì đây là ngày hôm sau. |
| `am_lich_lap_que` | `ngay`, `thang`, `nam`, `nhuan`, `can_chi_nam` | Âm lịch Việt Nam của `ngay_lap_que`. Số ngày Mai Hoa lấy ở đây. |
| `thang_tiet_khi` | `thu_tu`, `chi` | Thứ tự tháng tiết khí (tháng Dần là 1) và chi tháng. |
| `giai_thich` | các câu tiếng Việt | Diễn giải từng quy ước; có thể chép cho người dùng. |

`thang_tiet_khi_sap_toi` (khóa cấp ngoài cùng, cạnh `quy_uoc`): mảng 14 tháng tiết khí tính từ tháng đang diễn ra, mỗi phần tử có `thang` (can chi tháng), `chi`, `tiet_lenh` (tên tiết mở đầu tháng), `bat_dau` (ngày giờ dương lịch theo múi giờ nơi gieo, dạng "YYYY-MM-DD HH:mm"), `dang_dien_ra`. Tháng kết thúc ở `bat_dau` của phần tử kế tiếp. Dùng để quy đổi ứng kỳ theo tháng sang dương lịch. Giá trị `null` khi chạy với `--thang am-lich`.

## 11. `lich`

Trích từ lớp lịch (`lich/1`): `khau_kinh` (`doi_ngay`, `gio_tinh_tru`, `ngay_tinh_tru_ngay`, `tz_lich_am`, `nam_thang_theo`), `dia_diem`, `duong_lich`, `am_lich`, `gio_mat_troi_thuc`, `tu_tru`, `tiet_lenh_truoc`, `tiet_lenh_sau` (có `cach_phut`), `canh_bao` (mảng object `ma`, `noi_dung`), `phuong_an_phu`.

Cần đọc kỹ:

- Không nhập nơi gieo: `dia_diem.mac_dinh` là `true`, `gio_mat_troi_thuc` là `null`, kinh độ trong `dia_diem` chỉ là giá trị đặt chỗ. **[mới]**
- `lich.tu_tru` là tứ trụ của lớp lịch (tháng theo tiết khí, năm đổi ở Lập Xuân). Can chi quẻ thật sự dùng nằm ở `dau_vao.can_chi`, `nhat_than`, `nguyet_kien`; hai nơi khác nhau khi dùng `--thang am-lich` hoặc `--nam am-lich`.
- `lich.canh_bao` có `khau_kinh_gio_ty` (gieo trong giờ Tý), `gan_ranh_canh_gio`, hoặc cảnh báo gần tiết lệnh: nhật thần, nguyệt kiến hoặc giờ chi có thể khác. Câu chữ của lớp lịch viết cho giờ sinh; ở đây hiểu là giờ gieo. Với Mai Hoa theo thời gian, giờ chi đổi thì cả quẻ đổi.
- `lich.phuong_an_phu` (ví dụ `doi_ngay_00`, `doi_ngay_23`, `gio_dong_ho`, `gio_mat_troi`) có `khac_mac_dinh: true`: in sẵn tứ trụ theo quy ước kia. Nói cho người dùng biết; nếu họ chọn quy ước đó thì chạy lại với cờ tương ứng (`--doi-ngay 00`, `--gio mat-troi`).
- `tiet_lenh_truoc.cach_phut` nhỏ (gần 0): nguyệt kiến vừa đổi; nếu người dùng nhớ giờ gieo không chắc thì nguyệt kiến có thể khác.

## 12. Khối văn bản `--van-ban` **[mới]**

`--van-ban` in cùng dữ liệu ở dạng văn bản, bắt đầu bằng dòng "=== DỮ LIỆU QUẺ ===", kết thúc bằng "=== HẾT DỮ LIỆU QUẺ ===". Các khối theo thứ tự: QUẺ GỐC (6 hào, phục thần), QUẺ BIẾN (cung, loại, 6 hào), HÀO ĐỘNG, THỜI GIAN, Tuần Không, Tam Hợp Cục, Phản Ngâm và Phục Ngâm, Tam Hình, Lục Hại, Thần Sát, VƯỢNG SUY THEO HÀO, NỘI QUÁI VÀ NGOẠI QUÁI, QUẺ HỖ, HÀO BIẾN, TRƯỜNG SINH THEO NHẬT THẦN, VƯỢNG TƯỚNG HƯU TÙ TỬ THEO NGUYỆT LỆNH, LỤC HỢP VÀ LỤC XUNG GIỮA CÁC HÀO, GỢI Ý DỤNG THẦN THEO LOẠI CÂU HỎI, HỆ DỤNG NGUYÊN KỴ CỪU NHÀN, CÁCH LẬP QUẺ, QUY ƯỚC LỊCH, LỊCH THÁNG TIẾT KHÍ, CẢNH BÁO, CHÚ GIẢI.

Trong khối văn bản: "Hào Sơ" là hào 1, "Hào Thượng" là hào 6; "T" là Thế, "Ư" là Ứng; nhãn trong ngoặc vuông ở dòng hào là `vuong_suy.muc`. Mục "NỘI QUÁI, NGOẠI QUÁI" in tên quái thượng, quái hạ của quẻ gốc và quẻ biến, cùng nguồn với `que_chu.thuong_quai`, `que_chu.ha_quai`, `que_bien.thuong_quai`, `que_bien.ha_quai` trong JSON.
