# Mai Hoa Dịch Số: lập quẻ và luận thể dụng

Nguồn: tri thức phổ biến của Mai Hoa Dịch Số (Thiệu Khang Tiết, bản lưu truyền); cách lập quẻ theo `docs/05_kinh-dich-hoi-dong.md` mục 1, 2 (căn cứ: trả lời của P ngày 07/12/2026 và bản cũ `luan-que-kinh-dich`), đối chiếu `lib/kinh-dich/index.js`, `lib/kinh-dich/quy-uoc-lich.js` bản đang làm ngày 08/12/2026. Phần thể dụng, quái khí, quẻ hỗ, quẻ biến là quy tắc phổ biến, không chuyển từ protocol V10 (V10 chỉ dành cho Lục Hào).

## 1. Cách engine lập quẻ

Thứ tự ưu tiên khi lập quẻ Mai Hoa: hỏi 2 số trước; lập theo thời gian là lựa chọn phụ.

- `mai-hoa-so` (cách chính): người dùng cho 2 số bất kỳ. Số đầu ra thượng quái, số sau ra hạ quái (chia 8 lấy dư); hào động = (tổng hai số + số chi giờ) chia 6. Nhập 3 số thì số thứ ba chia 6 ra hào động, không cộng số giờ. Số bằng 0: phép chia dư 0, engine lấy 8 (quái Khôn) hoặc 6 (hào Thượng) như bản cũ và ghi một dòng `canh_bao`, không báo lỗi.
- `day-so`: người dùng cho một dãy chữ số liền nhau (từ 2 chữ số). Dãy chia đôi; số chữ số lẻ thì nửa sau dài hơn một chữ số. Tổng chữ số nửa đầu ra thượng quái, tổng chữ số nửa sau ra hạ quái (chia 8), tổng hai nửa chia 6 ra hào động; không cộng số giờ. Tổng bằng 0 thì lấy 8.
- `mai-hoa-thoi-gian` (lựa chọn phụ): thượng quái = (số chi năm + số tháng + số ngày) chia 8 lấy dư; hạ quái = (tổng trên + số chi giờ) chia 8; hào động = tổng đó chia 6. Mặc định:
  - Số tháng là thứ tự tháng tiết khí: tháng Dần là 1, tháng Sửu là 12. Không dùng số tháng âm lịch, nên không còn vướng tháng nhuận.
  - Số ngày là ngày âm lịch Việt Nam của ngày lập quẻ. Với mốc đổi ngày 23:00, gieo trong 23:00 đến 23:59 thì lấy ngày âm lịch của hôm sau.
  - Số năm là số của chi năm, năm đổi ở Lập Xuân. Đây là chốt tạm, chờ chuyên gia xác nhận.
  - Giờ là giờ đồng hồ.
  - Cờ đổi: `--thang am-lich` (số tháng âm lịch như bản cũ; tháng nhuận dùng số tháng trước nó, có `canh_bao`), `--nam am-lich` (năm đổi ở mùng 1 Tết), `--gio mat-troi`, `--doi-ngay 00`.
- Dư 0 lấy 8 (quái) hoặc 6 (hào). Số chi: Tý 1 đến Hợi 12. Số Tiên Thiên: Càn 1, Đoài 2, Ly 3, Chấn 4, Tốn 5, Khảm 6, Cấn 7, Khôn 8.
- Từng bước tính in ở `cach_lap.phep_tinh`; quy ước đã dùng in ở `cach_lap.quy_uoc` và `quy_uoc`. Khi trình bày, chép lại các dòng này, không tự tính lại.

Điểm chưa chốt, gặp thì nói cho người dùng biết: có cộng số giờ vào hào động khi chỉ có hai số hay không (engine hiện có cộng, `phep_tinh.hao_dong` ghi rõ); mốc đổi năm của Mai Hoa theo thời gian (Lập Xuân hay mùng 1 Tết).

Giờ chi quyết định quẻ ở `mai-hoa-thoi-gian` và ở `mai-hoa-so` nhập hai số. Nếu `lich.canh_bao` có `khau_kinh_gio_ty` hoặc `gan_ranh_canh_gio`, quẻ có thể khác hẳn: hỏi người dùng chốt giờ gieo, và nói rõ đang luận theo quy ước nào (đọc `quy_uoc`).

## 2. Thể và Dụng

Engine chưa xuất trường thể dụng; người luận xác định từ `hao_dong` (luôn có đúng 1 hào động với Mai Hoa):

- Hào động 1, 2 hoặc 3: hạ quái (`que_chu.ha_quai`) là Dụng, thượng quái (`que_chu.thuong_quai`) là Thể.
- Hào động 4, 5 hoặc 6: thượng quái là Dụng, hạ quái là Thể.

Ngũ hành bát quái (bảng cố định, trùng `BAT_QUAI` trong `lib/kinh-dich/du-lieu.js`): Càn, Đoài thuộc Kim; Ly thuộc Hỏa; Chấn, Tốn thuộc Mộc; Khảm thuộc Thủy; Cấn, Khôn thuộc Thổ.

Quan hệ Thể Dụng (quẻ chủ, hiện trạng):

| Quan hệ | Ý nghĩa thường dùng |
|---|---|
| Dụng sinh Thể | Cát: có lợi đến, được giúp |
| Thể Dụng tỷ hòa (cùng hành) | Thuận, việc dễ thành |
| Thể khắc Dụng | Cát, việc thành nhưng phải bỏ sức, có thể chậm |
| Thể sinh Dụng | Hao tổn, mình phải bỏ ra nhiều |
| Dụng khắc Thể | Hung, bất lợi cho mình |

## 3. Quẻ hỗ, quẻ biến

- Quẻ hỗ (`que_ho.thuong_quai`, `que_ho.ha_quai`): diễn biến ở giữa. Xét từng quái hỗ sinh, khắc hay tỷ hòa với Thể.
- Quẻ biến (`que_bien`): kết cục. Quái biến là quái của `que_bien` ở cùng vị trí với Dụng (Dụng ở hạ thì lấy `que_bien.ha_quai`). Xét quái biến sinh hay khắc Thể.
- Thứ tự đọc: quẻ chủ (bắt đầu), quẻ hỗ (quá trình), quẻ biến (kết quả). Nhiều quái sinh Thể thì cát tăng; nhiều quái khắc Thể thì hung tăng.

## 4. Quái khí theo tháng

Engine chưa tính. Người luận tra bảng: so hành của quái Thể với `nguyet_kien.ngu_hanh`.

| Quan hệ với nguyệt kiến | Trạng thái |
|---|---|
| Cùng hành | Vượng |
| Nguyệt kiến sinh quái | Tướng |
| Quái sinh nguyệt kiến | Hưu |
| Quái khắc nguyệt kiến | Tù |
| Nguyệt kiến khắc quái | Tử |

Thể vượng, tướng thì chịu được khắc; Thể hưu, tù, tử mà bị Dụng khắc thì hung nặng hơn. Ghi rõ đây là tra bảng ngoài JSON.

## 5. Ứng kỳ trong Mai Hoa

Chỉ nêu khả năng (xem `ung-ky.md`, mục 1). Căn cứ thường dùng: thời điểm (ngày, tháng) mang hành sinh Thể hoặc trợ Thể khi kết quả cát; thời điểm mang hành khắc Thể khi kết quả hung. Phương pháp lấy số quái để định số ngày là một khả năng có trong sách phổ biến nhưng nhiều dị bản: nếu dùng, ghi là tham khảo.

## 6. Kết hợp lớp Lục Hào trên cùng quẻ

JSON Mai Hoa vẫn có `hao[]` nạp giáp, lục thân, vượng suy. Người dùng muốn thì luận thêm lớp Lục Hào trên cùng quẻ bằng hội đồng 8 sư phụ (`../hoi-dong/QUY-TRINH.md`, mục 10), hoặc bằng bản xem nhanh (chạy kèm `--cau-hoi`). Khi hai lớp cho kết luận khác nhau: nêu cả hai, nói rõ lớp nào là chính (với quẻ lập theo Mai Hoa, thể dụng là chính), không trộn thành một kết luận mơ hồ.

## 7. Tượng bát quái (gợi ý, viết gọn)

| Quái | Tượng chính |
|---|---|
| Càn | Trời, cha, người lãnh đạo, kim loại, tròn, cứng |
| Đoài | Đầm, thiếu nữ, miệng, lời nói, vui, khuyết |
| Ly | Lửa, trung nữ, mắt, văn thư, sáng, rỗng giữa |
| Chấn | Sấm, trưởng nam, chân, động, khởi, tiếng |
| Tốn | Gió, trưởng nữ, len lỏi, thương mại, dây, dài |
| Khảm | Nước, trung nam, tai, hiểm, ẩn, trôi |
| Cấn | Núi, thiếu nam, tay, dừng, cửa, chặn |
| Khôn | Đất, mẹ, bụng, đông người, chứa, mềm |
