# Vận hạn: đại hạn, tiểu hạn, lưu niên, sao lưu

Tri thức phổ thông của Tử Vi Việt Nam (tham khảo cách hiểu phổ biến trong sách của cụ Thái Thứ Lang, cụ Thiên Lương), không chép nguyên văn. Mọi vị trí hạn và sao lưu lấy từ JSON; AI không tự tính.

## Đại hạn (10 năm)

- Mỗi cung giữ một đại hạn 10 năm, ghi ở `cung[].dai_han` (`tu`, `den` là tuổi âm). Đại hạn đầu ở cung Mệnh, bắt đầu từ tuổi bằng số Cục (`cuc.so`). Chiều đi ghi ở `chieu_dai_han`.
- Đại hạn đang chạy trong năm xem: `luu_nien.dai_han`.
- Cách luận phổ biến: coi cung đại hạn như "cung Mệnh của 10 năm đó". Xem chính tinh, độ sáng, phụ tinh, Tứ Hóa gốc, Tuần Triệt tại cung đại hạn, cộng **tam phương tứ chính của cung đại hạn** (xem `cung-vi.md`).
- Đại hạn đi vào cung có tên chức nào thì chủ đề đó thường nổi bật trong 10 năm (ví dụ đại hạn ở cung Quan Lộc: công việc là trọng tâm). Đây là cách nói phổ biến, không tuyệt đối.
- Đối chiếu đại hạn với Mệnh gốc: Mệnh tốt gặp đại hạn xấu thì khó khăn nhẹ hơn; Mệnh yếu gặp đại hạn tốt thì vẫn có cơ hội.
- Một số trường phái còn đặt lại tên 12 cung theo đại hạn (đại hạn Mệnh, đại hạn Tài...) hoặc dùng Tứ Hóa theo can cung đại hạn. JSON không có các phần này: **không tự tính**, nếu người dùng hỏi thì nói lá số máy tính chưa hỗ trợ.

## Tiểu hạn (1 năm)

- Cung tiểu hạn năm xem: `luu_nien.tieu_han`. Trong từng cung, `tieu_han_nam` cho biết năm chi nào tiểu hạn rơi vào cung đó (dùng để trả lời "năm Tỵ tiểu hạn ở đâu" mà không cần chạy lại, nhưng tốt nhất vẫn chạy lại CLI với `--nam-xem` đúng năm).
- Chiều tiểu hạn: nam thuận, nữ nghịch (`chieu_tieu_han`).
- Cách luận: cung tiểu hạn cho biết chủ đề nổi bật trong năm; xem sao tại cung và tam phương tứ chính của nó, rồi đặt trong bối cảnh đại hạn. Đại hạn là nền, tiểu hạn là chi tiết: đại hạn tốt mà tiểu hạn xấu thì khó khăn ngắn và nhẹ; ngược lại thì thuận lợi ngắn.

## Lưu niên và sao lưu

- `luu_nien.nam`, `can_chi`, `tuoi_am`: năm âm lịch xem. Năm âm bắt đầu từ Tết, nên các tháng đầu năm dương lịch thường còn thuộc năm âm trước: nói rõ với người dùng nếu họ hỏi về tháng 1, tháng 2 dương lịch.
- `luu_nien.sao_luu` có 9 sao:

| Sao lưu | Ý nghĩa phổ thông khi rơi vào cung |
|---|---|
| Lưu Thái Tuế | Cung được "kích hoạt" trong năm, việc của cung đó nổi lên; ở Mệnh hoặc tiểu hạn thì năm nhiều chuyện phải lo |
| Lưu Tang Môn, Lưu Bạch Hổ | Việc buồn, tranh chấp, hao tổn; nói như "nên cẩn trọng", không phán tang sự |
| Lưu Thiên Khốc, Lưu Thiên Hư | Buồn phiền, lo lắng, hao hụt |
| Lưu Lộc Tồn | Lộc trong năm ở cung đó |
| Lưu Kình Dương, Lưu Đà La | Va chạm, trì trệ trong năm ở cung đó |
| Lưu Thiên Mã | Di chuyển, thay đổi trong năm |

- `luu_nien.tu_hoa_luu`: Tứ Hóa theo can năm xem. Lưu Hóa Lộc: cung có thuận lợi trong năm; Lưu Hóa Kỵ: cung cần lưu ý.
- **Độ tin cậy trung bình** (`luu_nien.do_tin_cay`): danh sách và cách an sao lưu chưa có nguồn Việt Nam đối chiếu (`docs/04_tu-vi.md`, điểm cần chuyên gia 3). Khi luận phải nói một câu như "phần sao lưu năm nay tính theo quy tắc phổ biến, các sách chưa thống nhất, nên chỉ xem như gợi ý". Không dựa riêng vào sao lưu để kết luận việc lớn.

## Trình tự luận một năm

1. Nêu đại hạn đang chạy (cung, tuổi từ đến) và nét chính của 10 năm đó.
2. Nêu cung tiểu hạn và sao tại đó, tam phương tứ chính.
3. Xem các điểm trùng: cung tiểu hạn hoặc cung Mệnh có Lưu Thái Tuế, Lưu Hóa Kỵ, Lưu Kình Đà, Lưu Tang Hổ không; có Lưu Lộc Tồn, Lưu Hóa Lộc ở Tài Bạch, Quan Lộc không.
4. Kết luận theo chủ đề (công việc, tiền bạc, gia đình, sức khỏe) dưới dạng xu hướng và việc nên làm, kèm câu nhắc độ tin cậy.

## Những gì JSON chưa có

- Nguyệt hạn (từng tháng), nhật hạn: không tính. Người dùng hỏi "tháng nào tốt" thì nói lá số máy tính chưa có phần tháng; có thể gợi ý skill `kinh-dich` cho câu hỏi việc cụ thể.
- Lưu đại hạn theo phép phi hóa, sao lưu ngoài 9 sao trên (ví dụ lưu Văn Xương, lưu Khôi Việt): không tự an.

## Lưu ý về chưa vào đại hạn

Có cảnh báo `chua_vao_dai_han` (tuổi năm xem nhỏ hơn tuổi bắt đầu đại hạn đầu) thì `luu_nien.dai_han` là `null`. Cách hiểu phổ biến: trẻ nhỏ chưa vào đại hạn thì xem theo cung Mệnh và tiểu hạn, nhiều sách cho rằng phúc của cha mẹ ảnh hưởng lớn. Nói ngắn, không phán.
