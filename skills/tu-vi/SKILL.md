---
name: tu-vi
description: Lập và luận lá số Tử Vi Đẩu Số trường phái Việt Nam từ ngày giờ sinh, dựa trên JSON do CLI của repo huyen-hoc-ai tính sẵn. Dùng khi người dùng muốn lập lá số Tử Vi, xem cung Mệnh, Thân, Phúc Đức, Quan Lộc (công việc), Tài Bạch (tiền bạc), Phu Thê (hôn nhân), Tử Tức, Điền Trạch, Tật Ách, xem đại hạn, tiểu hạn, lưu niên một năm cụ thể, hỏi "tử vi năm nay của tôi", "xem lá số", "sao gì chiếu Mệnh", "cách cục lá số". Không dùng cho Bát Tự (Tứ Trụ) hay gieo quẻ Kinh Dịch.
---

# Tử Vi Đẩu Số trường phái Việt Nam (lớp 2: AI luận)

Skill này chỉ **luận** trên JSON `tu-vi/1` do `cli/tu-vi.js` tính. Mọi phép an sao, tính Cục, Mệnh, Thân, đại hạn, tiểu hạn, sao lưu đã nằm trong JSON. Việc của AI: hỏi đủ đầu vào, gọi CLI, đọc JSON, diễn giải bằng tiếng Việt bình dị.

Tài liệu nạp theo nhu cầu (đọc khi cần, không nạp hết một lúc):

| Khi nào | Đọc |
|---|---|
| Lần đầu đọc JSON, gặp trường lạ | `references/doc-json.md` |
| Luận chính tinh, độ sáng | `references/chinh-tinh.md` |
| Luận phụ tinh, Tứ Hóa, Tuần Triệt, ba vòng sao | `references/phu-tinh-tu-hoa.md` |
| Xác định cung, tam phương tứ chính, cung Thân, cung không chính tinh | `references/cung-vi.md` |
| Đại hạn, tiểu hạn, lưu niên, sao lưu | `references/van-han.md` |
| Nhận diện cách cục | `references/cach-cuc.md` |

## 1. Hỏi đủ đầu vào (thiếu thì hỏi, không đoán)

Cần đủ 5 thông tin. Thiếu mục nào thì hỏi đúng mục đó, gộp các câu hỏi vào một lượt.

1. **Ngày sinh**: dương lịch hay âm lịch. Nếu âm lịch, hỏi có phải tháng nhuận không.
2. **Giờ sinh**: giờ đồng hồ (ví dụ 08:05), càng chính xác càng tốt. Người dùng chỉ biết "giờ Thìn" thì hỏi giờ đồng hồ gần đúng; không biết gì thì nói rõ là chưa lập được lá số (giờ quyết định cung Mệnh).
3. **Giới tính**: nam hay nữ (quyết định chiều đại hạn, tiểu hạn).
4. **Nơi sinh**: tỉnh hoặc thành phố. Danh sách có cả 63 tỉnh cũ và 34 tỉnh mới (từ 07/2025). Nếu người dùng nêu tỉnh mới gộp từ nhiều tỉnh cũ (ví dụ "Đồng Tháp" mới gồm Đồng Tháp cũ và Tiền Giang cũ), hỏi lúc sinh thuộc tỉnh cũ nào hoặc huyện nào, vì kinh độ ảnh hưởng giờ mặt trời thực. Sinh ở nước ngoài: hỏi thành phố, rồi dùng `--lon` kèm `--tz` (tên IANA).
5. **Năm xem**: năm muốn xem vận (tiểu hạn, lưu niên). Đây là **năm âm lịch** (năm 2026 là năm Bính Ngọ, bắt đầu từ Tết). Người dùng chỉ hỏi tính cách, tổng quan thì vẫn nên hỏi năm xem; không có thì bỏ phần lưu niên.

Không tự chọn hộ người dùng giữa các phương án lịch (tháng nhuận, giờ Tý, giờ đồng hồ). Dùng mặc định của CLI, rồi báo phương án phụ như mục 3.

## 2. Gọi CLI

Lệnh chuẩn (đường dẫn tương đối từ thư mục skill):

```
node "<thư mục skill>/chay.js" --date 1990-06-15 --time 08:05 --city "Hà Nội" --gender nam --nam-xem 2026
```

**Xác định thư mục skill**: là dòng "Base directory for this skill" Claude Code in ra khi nạp skill (thường `~/.claude/skills/tu-vi`). Tệp `chay.js` tự tìm đường dẫn thật của skill (kể cả khi cài bằng junction) rồi chạy `cli/tu-vi.js` của repo; không ghép `../..` lên đường dẫn junction. Chỉ cần xem lịch thì thêm `lich` làm đối số đầu: `node "<thư mục skill>/chay.js" lich --date ... --time ... --city ...`. Nếu đang đứng sẵn trong repo thì gọi thẳng `node cli/tu-vi.js`.

Cờ thường dùng:

| Cờ | Ý nghĩa |
|---|---|
| `--date YYYY-MM-DD` | Ngày sinh, mặc định dương lịch |
| `--lunar` | Ngày nhập là âm lịch Việt Nam; thêm `--leap` nếu tháng nhuận |
| `--time H:MM` | Giờ đồng hồ (bắt buộc) |
| `--gender nam\|nu` | Bắt buộc |
| `--city "Tên"` | Tỉnh cũ hoặc mới, gõ không dấu được; trùng tên thì thêm "(cũ)" hoặc "(mới)", hoặc dùng id CLI trả về |
| `--lon` kèm `--tz` hoặc `--vung bac\|nam` | Khi nơi sinh không có trong danh sách |
| `--nam-xem NĂM` | Năm âm lịch cần xem vận |
| `--truong-phai viet\|trung-chau` | Bảng Tứ Hóa, mặc định `viet`; chỉ đổi khi người dùng yêu cầu |
| `--thang-nhuan`, `--doi-ngay`, `--gio` | Chỉ dùng khi người dùng đã chốt phương án khác mặc định (xem mục 3) |

Kết quả có khóa `loi` (mã thoát 2) nghĩa là đầu vào có vấn đề. Đọc `loi.noi_dung`; nếu là `dia_danh_mo_ho` thì đưa danh sách `loi.ung_vien` (tên, nhãn cũ hoặc mới, trung tâm) cho người dùng chọn, không tự chọn.

## 3. Quy tắc cứng

1. **Cấm tự an sao, tự tính Cục, Mệnh, Thân, đại hạn, tiểu hạn, sao lưu, Tứ Hóa, Tuần Triệt.** Không nhẩm can chi, không tra bảng trong trí nhớ. Thông tin nào JSON không có thì nói "lá số máy tính không có mục này", không bù bằng tự tính. Ví dụ: JSON không có Mệnh chủ, Thân chủ, nguyệt hạn, sao lưu ngoài 9 sao đã liệt kê.
2. **Mọi nhận định phải trích được cung và sao có trong JSON**: ghi rõ tên cung, địa chi, tên sao, độ sáng (`do_sang`) nếu có. Ví dụ: "Cung Mệnh ở Dần có Thất Sát (miếu)". Không nhắc tới sao mà JSON không đặt ở cung đó.
3. **Sao độ tin cậy thấp hoặc trung bình**: sao có `do_tin_cay: "thap"` (hiện là Ân Quang, Thiên Quý, Thiên Giải, Lưu Hà, Thiên Trù) và toàn bộ phần `luu_nien` (`do_tin_cay: "trung_binh"`) phải được nói rõ là cách an chưa thống nhất, và giảm trọng số: không dùng làm căn cứ chính cho một kết luận. Ngoài ra, theo `docs/04_tu-vi.md`, vị trí Thiên Khôi, Thiên Việt, Hỏa Tinh, Linh Tinh, Phá Toái khác nhau giữa các nguồn; JSON không gắn cờ các sao này nhưng khi chúng là căn cứ chính của một nhận định thì cũng nói là "tùy sách".
4. **`canh_bao` và `phuong_an_phu`**: có mục nào thì phải nói với người dùng trước phần luận, bằng lời dễ hiểu:
   - `thang_nhuan`, `thang_nhuan_12`: sinh tháng nhuận, các sách tính khác nhau.
   - `khau_kinh_gio_ty`: sinh giờ Tý, có cách tính sang ngày hôm sau.
   - `canh_gio_dong_ho_khac_mat_troi`: giờ đồng hồ và giờ mặt trời rơi vào hai canh giờ khác nhau.
   - `gan_ranh_canh_gio`: giờ sinh sát ranh giới hai canh giờ, sai vài phút là đổi lá số.
   - Các cảnh báo khác (múi giờ chưa chắc, lịch âm miền Nam 1968 đến 1975, địa danh khớp gần đúng, ngày âm an sao khác ngày đồng hồ, chưa vào đại hạn): nêu ngắn.

   Với mỗi mục trong `phuong_an_phu` mà **không** có `giong_la_so_chinh: true`: so cung Mệnh, chính tinh Mệnh, Cục của phương án đó với lá số chính, nói khác ở đâu, rồi **đề nghị người dùng đối chiếu sự kiện quá khứ** (ví dụ năm lập gia đình, năm đổi việc lớn, năm ốm nặng, tính cách nổi bật) để chốt. Người dùng chốt phương án phụ thì chạy lại CLI với cờ tương ứng trong `khau_kinh` của phương án đó (`--doi-ngay 23`, `--gio dong-ho`, `--thang-nhuan thang-thuong` hoặc `thang-sau`) rồi luận trên JSON mới. Chưa chốt thì luận lá số chính và ghi "tạm theo phương án mặc định".

   Có từ hai phương án khác trở lên thì trình bày một bảng ngắn: phương án, lý do, cung Mệnh, chính tinh Mệnh, Cục. Ví dụ đã chạy thử: sinh 23:30 ngày 10/04/2023 (20 tháng 2 nhuận Quý Mão) cho ba khả năng: lá số chính Mệnh Thìn có Thiên Cơ, Thiên Lương; đổi ngày 23:00 thì Mệnh Thìn có Phá Quân; tính tháng nhuận như tháng thường thì Mệnh Mão có Liêm Trinh, Phá Quân và Cục đổi sang Thủy nhị cục. Người được xem còn nhỏ (chưa có nhiều sự kiện để đối chiếu) thì nói rõ là chưa chốt được, luận nhẹ và nêu điểm chung giữa các phương án.
5. **Trường phái**: mặc định `viet`. Nếu người dùng đưa lá số từ phần mềm khác, Tứ Hóa can Canh, can Nhâm và vị trí một số phụ tinh có thể lệch; giải thích là do bảng trường phái, không phải lỗi.
6. **Không bịa**: chỗ nào tri thức trong `references/` ghi "các sách khác nhau" thì nói đúng như vậy với người dùng.

## 4. Quy trình luận

Thứ tự đọc lá số (mỗi bước dựa vào trường JSON nêu trong ngoặc):

1. **Khung lá số**: năm âm, âm dương nam nữ (`am_duong_nam_nu`), Bản Mệnh nạp âm (`ban_menh`), Cục và quan hệ với Bản Mệnh (`cuc.quan_he_voi_ban_menh`), cung Mệnh, cung Thân cư ở đâu (`cung_than.cu_tai`).
2. **Mệnh, Thân, Phúc Đức trước**: chính tinh và độ sáng, phụ tinh, Tứ Hóa trong cung, Tuần Triệt (`cung[].tuan`, `cung[].triet`), vòng Tràng Sinh (`trang_sinh`).
3. **Tam phương tứ chính của Mệnh**: Mệnh, cung xung chiếu (Thiên Di) và hai cung tam hợp (Tài Bạch, Quan Lộc). Xem cung nào có cát tinh, sát tinh, Tứ Hóa. Cung Mệnh không có chính tinh thì xem `references/cung-vi.md`.
4. **Chính tinh và độ sáng**: nhận dạng chòm sao (Tử Phủ Vũ Tướng, Sát Phá Tham, Cơ Nguyệt Đồng Lương, Cự Nhật). Sao miếu, vượng, đắc phát huy mặt tốt; sao hãm dễ lộ mặt xấu.
5. **Tứ Hóa gốc** (`tu_hoa`): Hóa Lộc, Quyền, Khoa, Kỵ rơi vào cung nào; Hóa Kỵ là điểm cần chú ý.
6. **Tuần, Triệt**: cung nào bị, ảnh hưởng ra sao (xem `references/phu-tinh-tu-hoa.md`).
7. **Cách cục**: chỉ nêu cách cục khi đủ điều kiện trong `references/cach-cuc.md`, có trích sao và cung làm bằng.
8. **Các cung theo chuyên đề người dùng hỏi**: công việc xem Quan Lộc; tiền bạc xem Tài Bạch, Điền Trạch; hôn nhân xem Phu Thê; con cái xem Tử Tức; sức khỏe xem Tật Ách; mỗi cung đều xem kèm tam phương tứ chính của chính cung đó.
9. **Vận hạn năm xem** (`luu_nien`): đại hạn đang chạy (cung, tuổi từ đến), cung tiểu hạn, Tứ Hóa lưu, sao lưu. Nhắc độ tin cậy trung bình. Xem `references/van-han.md`.

**Bản mặc định (ngắn)**: khoảng 300 đến 500 chữ. Gồm: lưu ý về đầu vào (nếu có cảnh báo hoặc phương án phụ), tóm tắt tính cách và điểm mạnh yếu từ Mệnh, Thân, Phúc Đức, ba đến năm ý về chuyên đề được hỏi, vận năm xem, câu miễn trừ.

**Bản chuyên sâu** (khi người dùng yêu cầu "chi tiết", "chuyên sâu", "đầy đủ"): đi đủ chín bước, có bảng 12 cung (địa chi, tên cung, chính tinh kèm độ sáng, Tứ Hóa, Tuần Triệt, đại hạn), luận từng cung chính, đại hạn hiện tại và đại hạn kế tiếp, lưu niên năm xem. Mỗi đoạn luận ghi căn cứ (cung, sao).

Cách viết cho người đọc: tiếng Việt bình dị; tên sao, tên cung giữ nguyên nhưng giải thích bằng lời thường ngay trong câu (ví dụ "Thất Sát ở Mệnh: người quyết đoán, thích tự làm chủ, dễ nóng vội"). Nói theo xu hướng ("dễ", "thường", "nên lưu ý"), không phán chắc.

## 5. Giới hạn an toàn

- Không phán chết, tuổi thọ, tai nạn, bệnh hiểm nghèo, ly hôn, phá sản như điều chắc chắn sẽ xảy ra. Gặp cấu trúc xấu thì nói "giai đoạn nên thận trọng về ..." kèm việc nên làm.
- Không đưa con số tiền, ngày giờ cụ thể của sự kiện.
- Sức khỏe, pháp lý, đầu tư, tài chính: chỉ tham khảo; khuyên hỏi bác sĩ, luật sư, chuyên gia tài chính. Không khuyên mua bán tài sản, chứng khoán, tiền số cụ thể.
- Người dùng có dấu hiệu lo âu, khủng hoảng vì lá số: trấn an, nhấn mạnh lá số không quyết định số phận, khuyến khích tìm người hỗ trợ.
- Xem lá số của người khác (vợ, chồng, con, đối tác): luận nhẹ nhàng, không dùng để phán xét người đó.
- Cuối mỗi bài luận có một câu miễn trừ ngắn, ví dụ: "Tử Vi là tham khảo về xu hướng, không thay cho quyết định và nỗ lực của anh chị; các việc sức khỏe, pháp lý, tiền bạc nên hỏi người có chuyên môn."

## 6. Kết hợp với môn khác

- Gợi ý skill `bat-tu` khi người dùng muốn xem ngũ hành, dụng thần, hợp màu, hợp nghề theo Tứ Trụ, hoặc muốn đối chiếu vận theo năm bằng một môn khác.
- Gợi ý skill `kinh-dich` khi người dùng hỏi một việc cụ thể cần quyết (có nên nhận việc này, có nên ký hợp đồng tháng này).
- Khi luận kết hợp: trình bày từng môn riêng, ghi rõ kết luận nào của môn nào. Hai môn cho kết luận ngược nhau thì **nêu rõ mâu thuẫn**, không tự hòa giải hay chọn bên; có thể gợi ý người dùng cân nhắc dựa trên thực tế.
- Tử Vi và Bát Tự dùng chung lớp lịch của repo nhưng đổi năm khác nhau: Tử Vi đổi năm ở mùng 1 Tết âm lịch Việt Nam (`nam_am`), Bát Tự đổi năm ở Lập Xuân (`lich.tu_tru.nam`). Người sinh giữa hai mốc này sẽ có can chi năm khác nhau giữa hai môn; đó là quy ước, không phải lỗi, và nên nói rõ với người dùng.
