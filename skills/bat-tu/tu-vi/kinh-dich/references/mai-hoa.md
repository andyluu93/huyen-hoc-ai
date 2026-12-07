# Mai Hoa Dịch Số: lập quẻ và luận thể dụng

Nguồn: tri thức phổ biến của Mai Hoa Dịch Số (Thiệu Khang Tiết, bản lưu truyền); cách lập quẻ đọc từ `lib/kinh-dich/README.md` (mục Quy ước) và `lib/kinh-dich/index.js`. Phần thể dụng, quái khí, quẻ hỗ, quẻ biến là quy tắc phổ biến, không chuyển từ protocol V10 (V10 chỉ dành cho Lục Hào).

## 1. Cách engine lập quẻ

- `mai-hoa-thoi-gian`: thượng quái = (số chi năm âm + tháng âm + ngày âm) chia 8 lấy dư; hạ quái = (tổng trên + số chi giờ) chia 8; hào động = tổng đó chia 6; dư 0 lấy 8 (quái) hoặc 6 (hào). Số chi: Tý 1 đến Hợi 12. Âm lịch là âm lịch Việt Nam của ngày trên đồng hồ.
- `mai-hoa-so`: số đầu ra thượng quái, số sau ra hạ quái (chia 8); hào động = (tổng hai số + số chi giờ) chia 6, hoặc số thứ ba chia 6 nếu nhập ba số.
- Số Tiên Thiên: Càn 1, Đoài 2, Ly 3, Chấn 4, Tốn 5, Khảm 6, Cấn 7, Khôn 8.
- Từng bước tính in ở `cach_lap.phep_tinh`. Khi trình bày, chép lại các dòng này, không tự tính lại.

Điểm chưa chốt (README, "Cần chuyên gia xác nhận", điểm 3): có cộng số giờ vào hào động khi chỉ có hai số hay không (CLI hiện có cộng, `phep_tinh.hao_dong` ghi rõ); tháng nhuận dùng như tháng thường (có `canh_bao`). Gặp hai trường hợp này thì nói cho người dùng biết.

Giờ chi quyết định quẻ. Nếu `lich.canh_bao` có `canh_gio_dong_ho_khac_mat_troi` hoặc `gan_ranh_canh_gio`, quẻ có thể khác hẳn: hỏi người dùng dùng giờ đồng hồ hay giờ mặt trời thực (mặc định engine là mặt trời thực), chạy lại với `--gio dong-ho` nếu họ chọn giờ đồng hồ, và nói rõ đang luận theo khẩu kính nào.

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

JSON Mai Hoa vẫn có `hao[]` nạp giáp, lục thân, vượng suy. Có thể dùng thêm dụng thần Lục Hào (chạy kèm `--cau-hoi`) như lớp bổ sung. Khi hai lớp cho kết luận khác nhau: nêu cả hai, nói rõ lớp nào là chính (với quẻ lập theo Mai Hoa, thể dụng là chính), không trộn thành một kết luận mơ hồ.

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
