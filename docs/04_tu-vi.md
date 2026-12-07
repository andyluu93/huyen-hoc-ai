# Tử Vi Đẩu Số trường phái Việt Nam `lib/tu-vi/` (giai đoạn 3)

Ngày lập: 07/12/2026. JavaScript ESM thuần, Node.js >= 20, không phụ thuộc gói lúc chạy. Chạy test: `node --test "tests/tu-vi/*.test.js"`.

## Module và API

| Tệp | Nội dung |
|---|---|
| `lib/tu-vi/du-lieu.js` | Bảng tra: danh mục 109 sao (giữ `saoID` của lasotuvi để đối chiếu), độ sáng, nạp âm, Cục, Tứ Hóa hai trường phái, Khôi Việt, Quan Phúc, Lưu Hà, Thiên Trù, Triệt |
| `lib/tu-vi/an-sao.js` | `anSao({canNam, chiNam, thang, ngay, gio, gioiTinh, truongPhai})` trả vị trí mọi sao; `anSaoLuuNien(canXem, chiXem, truongPhai)`; `canCung`, `napAm`, `dichCung` |
| `lib/tu-vi/index.js` | `lapLaSoTuSo(...)` lập lá số từ ngày âm đã biết; `lapLaSoTuVi(dv)` nhận thời điểm sinh, gọi `lapLich` của lớp lịch rồi an sao, trả JSON `schema_version: "tu-vi/1"` |
| `lib/tu-vi/LICENSE-lasotuvi.txt` | Giấy phép MIT của lasotuvi, giữ nguyên văn |
| `cli/tu-vi.js` | CLI; đọc cờ bằng `lib/lich/cli-dau-vao.js` (`docDoiSo`, `dauVaoLich`) |

CLI: `node cli/tu-vi.js --date 1990-06-15 --time 08:05 --city "Hà Nội" --gender nu --nam-xem 2026`. Cờ: `--date`, `--time` (bắt buộc), `--gender nam|nu` (bắt buộc), `--city` hoặc `--lon` kèm `--tz`/`--vung`, `--lunar`, `--leap`, `--nam-xem`, `--truong-phai viet|trung-chau`, `--thang-nhuan chia-doi|thang-thuong|thang-sau`, `--doi-ngay 00|23`, `--gio mat-troi|dong-ho`. Lỗi trả JSON có khóa `loi`, mã thoát 2.

## Quy ước

1. **Ngày và giờ đưa vào an sao** lấy từ lớp lịch theo quyết định đã chốt: canh giờ theo giờ mặt trời thực tại kinh độ nơi sinh, giờ Tý đổi ngày lúc 00:00. Ngày âm dùng an sao là ngày âm lịch Việt Nam của ngày tính trụ ngày (`lich.khau_kinh.ngay_tinh_tru_ngay`), nên khi giờ mặt trời thực rơi sang ngày khác ngày trên đồng hồ thì ngày âm theo giờ mặt trời thực, có cảnh báo `ngay_am_an_sao_khac_ngay_dong_ho`.
2. **Năm sinh** là năm âm lịch Việt Nam (đổi tại mùng 1 Tết theo lịch Việt Nam, không phải Lập Xuân). Ví dụ 25/01/1985 là ngày 5 tháng Giêng Ất Sửu theo lịch Việt Nam; lịch Trung Quốc cho ngày 5 tháng Chạp Giáp Tý.
3. **Tháng nhuận** (`thang_nhuan`):
   - `chia-doi` (mặc định): ngày 1 đến 15 tính như tháng trước (cùng số tháng), từ ngày 16 tính như tháng sau. Cách này cho kết quả trùng iztro với `fixLeap = true`.
   - `thang-thuong`: tính như tháng thường cùng số. Đây là cách lasotuvi làm (bỏ qua cờ nhuận).
   - `thang-sau`: cả tháng tính như tháng sau.
   Sinh tháng nhuận luôn có cảnh báo `thang_nhuan` và các cách còn lại được an thêm trong `phuong_an_phu` nếu cho lá số khác. Tháng dùng an sao ảnh hưởng cung Mệnh, Thân và các sao an theo tháng (Tả Phù, Hữu Bật, Tam Thai, Bát Tọa, Thiên Hình, Thiên Riêu, Thiên Y, Thiên Giải, Địa Giải, Đẩu Quân).
4. **Giờ**: 1 là Tý, 12 là Hợi.
5. **Âm dương nam nữ**: theo âm dương của can năm. Dương nam, âm nữ: đại hạn, vòng Bác Sĩ, vòng Tràng Sinh đi thuận; âm nam, dương nữ đi nghịch. Tiểu hạn: nam thuận, nữ nghịch.
6. **Tứ Hóa** (`truong_phai`): `viet` theo lasotuvi (ghi chú trong mã: an theo 10 câu của cụ Thiên Lương, sách "Số tử vi dưới mắt khoa học"); `trung-chau` khác ở can Canh và Nhâm, lấy theo bảng mặc định của iztro 2.6.5.

   | Can | `viet` (Lộc, Quyền, Khoa, Kỵ) | `trung-chau` |
   |---|---|---|
   | Canh | Thái Dương, Vũ Khúc, Thiên Đồng, Thái Âm | Thái Dương, Vũ Khúc, Thái Âm, Thiên Đồng |
   | Nhâm | Thiên Lương, Tử Vi, Thiên Phủ, Vũ Khúc | Thiên Lương, Tử Vi, Tả Phù, Vũ Khúc |

   Tám can còn lại hai bảng trùng nhau. Bảng `viet` đã kiểm lại trong `App.py` của lasotuvi (nhánh `canNam == 7` và `canNam == 9`).
7. **Lưu niên** chỉ tính khi truyền `--nam-xem`; không đọc đồng hồ máy. Gồm: can chi năm xem, tuổi âm, đại hạn đang chạy, cung tiểu hạn, 9 sao lưu (Thái Tuế, Tang Môn, Bạch Hổ, Thiên Khốc, Thiên Hư, Lộc Tồn, Kình Dương, Đà La, Thiên Mã) và Tứ Hóa lưu. lasotuvi không có phần này; sao lưu an theo cùng quy tắc của sao gốc, thay can chi năm sinh bằng can chi năm xem, gắn `do_tin_cay: "trung_binh"`.
8. **Phương án phụ**: với mỗi phương án lớp lịch liệt kê trong `lich.phuong_an_phu` (đổi ngày 23:00 khi sinh giờ Tý; giờ đồng hồ khi khác canh giờ với giờ mặt trời thực), an thêm lá số dạng tóm lược (ngày âm, giờ, Cục, Mệnh, Thân, Tứ Hóa, chính tinh từng cung). Phương án cho cùng ngày âm và giờ với lá số chính ghi `giong_la_so_chinh: true`.

## Đầu ra `tu-vi/1` (các khóa chính)

`dau_vao`, `lich` (kết quả lớp lịch `lich/1`, bỏ `canh_bao` vì đã gộp lên trên), `dau_vao_an_sao` (ngày dương dùng tính, ngày âm, tz lịch âm, chi giờ), `nam_am`, `thang_am`, `thang_nhuan`, `thang_tinh_an_sao`, `cach_tinh_thang_nhuan`, `ngay_am`, `gio_sinh`, `gioi_tinh`, `am_duong_nam_nu`, `truong_phai`, `ban_menh` (nạp âm), `cuc` (kèm quan hệ sinh khắc với Bản Mệnh), `cung_menh`, `cung_than` (kèm cung chức Thân cư), `chieu_dai_han`, `chieu_tieu_han`, `tu_hoa`, `tuan`, `triet`, `cung` (12 cung xếp từ Tý tới Hợi), `luu_nien`, `phuong_an_phu`, `canh_bao`, `nguon`.

Mỗi cung: `dia_chi`, `can`, `can_chi`, `hanh_cung`, `ten_cung`, `la_cung_than`, `chinh_tinh` (tên, ngũ hành, độ sáng miếu/vượng/đắc/bình/hãm), `phu_tinh` (có `do_tin_cay`, `ghi_chu` nếu chưa chắc), `tu_hoa`, `trang_sinh`, `bac_si`, `thai_tue`, `tuan`, `triet`, `dai_han` (`tu`, `den`, tuổi âm), `tieu_han_nam` (chi của năm có tiểu hạn tại cung này).

Không có trường thời gian chạy, không có chữ Hán.

## Nguồn (ngày tra 07/12/2026)

- **lasotuvi** của doanguyen, giấy phép MIT, `https://github.com/doanguyen/lasotuvi`, commit `ace8379a3ea033674e8a9096f5b98a9e2041eace` (06/08/2021). Quy tắc an sao chuyển từ `App.py` (hàm `lapDiaBan`), `AmDuong.py`, `DiaBan.py`, `Sao.py`, `ThienBan.py`. Giấy phép giữ ở `lib/tu-vi/LICENSE-lasotuvi.txt`.
- **iztro** của SylarLong, giấy phép MIT, `https://github.com/SylarLong/iztro`, gói npm phiên bản 2.6.5. Chỉ cài ở thư mục tạm ngoài repo để đối chiếu; không đưa vào repo.
- Lớp lịch `lib/lich/` (âm lịch Việt Nam theo thuật toán Hồ Ngọc Đức, xem `docs/03_lop-lich.md`).

## Kiểm thử

| Tệp | Nội dung | Nguồn kỳ vọng |
|---|---|---|
| `tests/tu-vi/lasotuvi.test.js` | 16 lá số (đủ 10 can, 5 cục, hai giới): vị trí cả 109 sao, độ sáng hai chiều, cung Mệnh, Thân, Cục, Bản Mệnh, tên 12 cung, đại hạn, tiểu hạn, Tuần, Triệt | `tests/tu-vi/fixtures/ky-vong-lasotuvi.json`, sinh bằng `tao-ky-vong-lasotuvi.py` chạy lasotuvi trên Python 3.12.6 |
| `tests/tu-vi/iztro.test.js` | 62 lá số: Mệnh, Thân, Cục, 14 chính tinh, vòng Tràng Sinh, Lộc Tồn, vòng Bác Sĩ, Thái Tuế, Tuần, Triệt, các phụ tinh không khác phái, Tứ Hóa hai bảng; kiểm các sao khác phái lệch đúng quy tắc | `tests/tu-vi/fixtures/ky-vong-iztro.json`, sinh bằng `tao-ky-vong-iztro.mjs` |
| `tests/tu-vi/cli.test.js` | Sinh 25/01/1985 (năm âm Việt Nam), tháng 2 nhuận 2023 (đối chiếu iztro `fixLeap`), tất định, lưu niên, trường phái, giờ Tý, sao độ tin cậy thấp, lỗi đầu vào | Ghi trong từng ca |

Kết quả ngày 07/12/2026: 46 ca test, đạt cả 46.

## Khác biệt với lasotuvi (có chủ ý)

1. **Thai và Dưỡng**: lasotuvi an Thai ở Tràng Sinh lùi 1 cung, Dưỡng lùi 2 cung (theo chiều vòng), ngược thứ tự vòng Tràng Sinh (Tuyệt, Thai, Dưỡng, Tràng Sinh). Ở đây an theo thứ tự vòng: Dưỡng ngay trước Tràng Sinh, Thai trước Dưỡng. Cách này khớp iztro trên cả 62 lá số. Test lasotuvi kiểm đúng phép đổi chỗ này.
2. **Độ sáng**: lasotuvi dùng chung đối tượng sao giữa các lần lập lá số và chỉ gán độ sáng khi bảng có giá trị, nên trong một tiến trình chạy nhiều lá số có thể mang độ sáng cũ sang. Ở đây độ sáng tra trực tiếp từ bảng, sao không có giá trị thì không ghi.
3. **Mệnh chủ, Thân chủ**: lasotuvi tra bảng địa chi bằng chỉ số can năm; chưa chuyển sang, chờ xác nhận quy tắc.
4. Tên sao viết hoa chữ đầu mỗi từ ("Tử Vi" thay "Tử vi"); tên nạp âm giữ cách viết của lasotuvi ("Giáng Hạ Thủy", "Tòng Bá Mộc", "Lộ Bàn Thổ", "Truyền Trung Thủy", "Xoa Xuyến Kim"), chỉ đổi chữ hoa.

## Khác biệt giữa bản Việt (lasotuvi) và iztro đã thấy

Đếm trên 62 lá số của `ky-vong-iztro.json`:

| Hạng mục | Số lá số lệch | Mô tả |
|---|---|---|
| Mệnh, Thân, Cục, 14 chính tinh, vòng Tràng Sinh, Lộc Tồn, vòng Bác Sĩ, Thái Tuế, Triệt | 0 | Khớp hoàn toàn |
| Tuần | 0 | iztro đánh dấu một cung (cùng âm dương với năm), lasotuvi ghi cả cặp hai cung; cung của iztro luôn nằm trong cặp |
| Kình Dương, Đà La, Thiên Mã, Xương Khúc, Tả Hữu, Không Kiếp, Long Trì, Phượng Các, Hồng Loan, Thiên Hỷ, Khốc Hư, Cô Quả, Tam Thai, Bát Tọa, Ân Quang, Thiên Quan, Thiên Phúc, Thiên Tài, Thiên Thọ, Hoa Cái, Đào Hoa, Thai Phụ, Phong Cáo, Thiên Đức, Nguyệt Đức, Giải Thần, Thiên Hình, Thiên Riêu, Thiên Thương, Thiên Sứ | 0 | Khớp |
| Tứ Hóa can Canh, Nhâm | 12 | Đúng bảng ở mục Quy ước 6 |
| Thiên Khôi, Thiên Việt | 18 | lasotuvi đảo Khôi và Việt ở can Đinh, Mậu, Canh, Nhâm (ví dụ can Canh: lasotuvi Khôi ở Mùi, Việt ở Sửu; iztro Khôi ở Sửu, Việt ở Mùi) |
| Hỏa Tinh, Linh Tinh | 33 và 31 | lasotuvi: nhóm Tỵ Dậu Sửu khởi Hỏa ở Tuất, Linh ở Mão; chiều đếm theo âm dương nam nữ, Hỏa và Linh đi ngược nhau. iztro: nhóm Tỵ Dậu Sửu khởi Hỏa ở Mão, Linh ở Tuất; cả hai đếm thuận theo giờ |
| Phá Toái | 44 | lasotuvi: Tý Ngọ Mão Dậu ở Dậu, Dần Thân Tỵ Hợi ở Tỵ. iztro: Tý Ngọ Mão Dậu ở Tỵ, Dần Thân Tỵ Hợi ở Dậu. Thìn Tuất Sửu Mùi cùng ở Sửu |
| Thiên Quý | 51 | lasotuvi an đối Ân Quang qua trục Sửu Mùi; iztro an theo cách khác |
| Thiên Trù | 9 (đều can Quý) | lasotuvi ở Tuất, iztro ở Hợi |
| Độ sáng chính tinh | 607 trên 868 lượt so | iztro dùng thang 7 mức (miếu, vượng, đắc, lợi, bình, bất, hãm) và bảng khác; không so bắt buộc |

## Điểm cần chuyên gia xác nhận

1. **Tuần, Triệt**: Tuần ghi cả hai cung của cặp (theo lasotuvi), iztro chỉ ghi một cung; cần chốt cách trình bày và cách luận khi chỉ một cung bị Tuần.
2. **Thiên Mã**: an theo chi năm (Dần Ngọ Tuất ở Thân...). Khớp iztro. Độ sáng Thiên Mã chỉ có ở Dần, Tỵ trong bảng lasotuvi; cần xác nhận có ghi đắc ở Thân, Hợi hay không.
3. **Sao lưu niên**: danh sách 9 sao lưu và cách an (Lưu Tang Môn, Lưu Bạch Hổ theo Lưu Thái Tuế; Lưu Khốc Hư, Lưu Thiên Mã theo chi năm xem; Lưu Lộc Tồn, Kình, Đà, Tứ Hóa lưu theo can năm xem) chưa có nguồn Việt Nam đối chiếu.
4. **Lưu Hà, Thiên Trù**: lasotuvi ghi sách cụ Thiên Lương không đề cập; Thiên Trù can Quý lệch iztro. Gắn `do_tin_cay: "thap"`.
5. **Thiên Giải**: lasotuvi đếm từ Thân, nhảy cung theo tháng; còn băn khoăn có nhảy cung hay không. Gắn `do_tin_cay: "thap"`.
6. **Ân Quang, Thiên Quý**: lasotuvi chọn an theo Văn Xương, Thiên Quý đối Ân Quang qua trục Sửu Mùi, và tự ghi còn băn khoăn; Ân Quang khớp iztro trên cả 62 lá số, Thiên Quý lệch ở 51 trên 62. Gắn `do_tin_cay: "thap"`.
7. **Khôi Việt, Hỏa Linh, Phá Toái**: khác iztro như bảng trên; cần xác nhận đây là quy tắc sách Việt hay sai sót của lasotuvi.
8. **Tháng nhuận**: mặc định `chia-doi` là lựa chọn của dự án; lasotuvi dùng `thang-thuong`. Tháng 12 nhuận tính sang tháng Giêng nhưng giữ năm âm cũ: cần xác nhận.
9. **Bảng `trung-chau`**: lấy từ bảng mặc định của iztro; tên phái gọi theo yêu cầu dự án, chưa đối chiếu sách Trung Châu phái.
10. **Giờ Tý**: mặc định đổi ngày 00:00 nên người sinh 23:00 đến 23:59 giữ ngày âm hôm đó; nhiều người xem Tử Vi tại Việt Nam tính sang ngày hôm sau. Phương án đổi ngày 23:00 luôn được an thêm trong `phuong_an_phu`.
11. **Độ sáng phụ tinh** (Kình, Đà, Hỏa, Linh, Xương, Khúc, Không, Kiếp, Hóa Kỵ, Đại Hao, Tiểu Hao, Khốc, Hư, Thiên Mã, Thiên Hình, Thiên Riêu) lấy nguyên bảng lasotuvi, chưa đối chiếu sách.
