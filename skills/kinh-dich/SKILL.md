---
name: kinh-dich
description: Gieo quẻ và luận quẻ Kinh Dịch theo Lục Hào nạp giáp và Mai Hoa Dịch Số, chuẩn lịch Việt Nam. Dùng khi người dùng muốn gieo quẻ, xin quẻ, lập quẻ theo thời gian, lập quẻ theo số, nhập kết quả gieo 3 đồng xu, hoặc nhờ luận một quẻ cho câu hỏi cụ thể (tiền bạc, công việc, thi cử, giấy tờ, tình cảm, tìm đồ, xuất hành). Mọi can chi, hào, trạng thái lấy từ JSON của CLI `kinh-dich.js`; AI không tự lập quẻ, không tự tính vượng suy.
---

# Kinh Dịch: Lục Hào và Mai Hoa

Skill lớp 2 của repo `huyen-hoc-ai`. Lớp 1 (`cli/kinh-dich.js`) lập quẻ, nạp giáp, tính trạng thái, xuất JSON `kinh-dich/1`. Skill này chỉ luận trên JSON đó.

Tài liệu tra cứu (đọc khi cần, không cần đọc hết mỗi lần):

| File | Khi nào đọc |
|---|---|
| `references/doc-json.md` | Ý nghĩa từng trường JSON. Đọc lần đầu dùng skill |
| `references/dung-than.md` | Chọn dụng thần, lưỡng hiện, phục tàng, nhàn thần tiết khí |
| `references/vuong-suy-dong-bien.md` | Diễn giải vượng suy, động biến, quẻ đặc biệt, thang cát hung |
| `references/ung-ky.md` | Nêu mốc thời gian |
| `references/mai-hoa.md` | Quẻ lập theo Mai Hoa: thể dụng, quẻ hỗ, quẻ biến |
| `references/64-que-tuong.md` | Ý tượng ngắn của 64 quẻ |

## 1. Hỏi đủ đầu vào

Hỏi từng câu, chỉ hỏi phần còn thiếu.

1. **Câu hỏi**: một việc, có đối tượng rõ, có mốc thời gian (ví dụ "Trong tháng này khoản tiền đối tác nợ có về không?"). Câu hỏi chung chung ("vận tôi thế nào") thì đề nghị thu hẹp. Có nhiều ý thì tách thành từng khối, mỗi khối một dụng thần.
2. **Loại câu hỏi** để chọn dụng thần, quy về khóa `--cau-hoi`: `cau-tai`, `cong-danh`, `thi-cu`, `van-thu`, `cha-me`, `con-cai`, `anh-em`, `hon-nhan-nam`, `hon-nhan-nu`, `benh-tat`, `kien-tung`, `tim-do-mat`, `ban-than`. Hỏi tình cảm thì cần biết người hỏi là nam hay nữ. Không khớp khóa nào thì bỏ `--cau-hoi` và tự chọn theo `references/dung-than.md`.
3. **Phương pháp**:
   - `luc-hao`: người dùng gieo 3 đồng xu 6 lần (hoặc đã có kết quả gieo).
   - `mai-hoa-thoi-gian`: lập quẻ theo thời điểm khởi tâm hỏi.
   - `mai-hoa-so`: người dùng đưa 2 hoặc 3 số nguyên dương.
4. **Thời điểm và nơi gieo**: ngày, giờ (giờ:phút), tỉnh thành. Lấy từ người dùng. Không tự đọc đồng hồ máy, trừ khi người dùng đồng ý dùng thời điểm hiện tại; khi đó đọc giờ hệ thống một lần, báo lại cho người dùng ngày giờ cụ thể đã dùng, vẫn hỏi nơi gieo.

### Quy ước gieo 3 đồng xu (Lục Hào)

Trước khi gieo, người dùng chọn một mặt của đồng xu làm mặt **ngửa**, mặt kia là **sấp**, giữ nguyên suốt 6 lần. Tính ngửa = 3, sấp = 2, cộng ba đồng:

| Kết quả một lần gieo | Tổng | Hào | Giá trị `--hao` |
|---|---|---|---|
| 3 ngửa | 9 | Dương động (lão dương) | `duong-dong` |
| 2 ngửa 1 sấp | 8 | Âm tĩnh (thiếu âm) | `am` |
| 1 ngửa 2 sấp | 7 | Dương tĩnh (thiếu dương) | `duong` |
| 3 sấp | 6 | Âm động (lão âm) | `am-dong` |

Ghi lần gieo thứ nhất là **hào 1 (dưới cùng)**, lần thứ sáu là hào 6. Nhận kết quả xong, đọc lại 6 hào cho người dùng xác nhận trước khi chạy CLI. Đây là một quy ước phổ biến (đếm theo số 6, 7, 8, 9); trường phái khác có thể đảo mặt, nên người dùng đã quen quy ước khác thì hỏi rõ rồi quy đổi về bảng trên.

## 2. Gọi CLI

Luôn gọi qua tệp khởi chạy `chay.js` trong thư mục skill (thư mục chứa file SKILL.md này). Tệp này tự tìm đường dẫn thật của skill (kể cả khi cài bằng junction) rồi chạy `cli/kinh-dich.js` của repo; không ghép `../..` lên đường dẫn junction.

```
node "<thư mục skill>/chay.js" --phuong-phap luc-hao --hao "duong,am,duong-dong,am,am-dong,duong" --date 2024-02-10 --time 09:30 --city "Hà Nội" --cau-hoi cau-tai
node "<thư mục skill>/chay.js" --phuong-phap mai-hoa-thoi-gian --date 2024-02-10 --time 12:00 --city "Hà Nội"
node "<thư mục skill>/chay.js" --phuong-phap mai-hoa-so --so "12,35" --date 2024-02-10 --time 12:00 --city "Hà Nội"
```

- `--hao`: 6 giá trị từ hào 1 lên, cách nhau dấu phẩy.
- Tùy chọn lịch: `--gio dong-ho` (mặc định engine dùng giờ mặt trời thực theo kinh độ), `--doi-ngay 23`, `--lunar`, `--lon`/`--tz`. Xem `--help`.
- Kết quả có khóa `loi`: đọc `loi.noi_dung`, sửa đầu vào, chạy lại. Không tự lập quẻ thay.
- Câu hỏi nhiều khối: chạy lại cùng hào, cùng thời điểm với `--cau-hoi` khác cho từng khối.
- Trước khi luận, đọc `canh_bao` và `lich.canh_bao`, `lich.phuong_an_phu`. Có `phuong_an_phu` với `khac_mac_dinh: true` (ví dụ giờ đồng hồ và giờ mặt trời thực khác canh giờ) thì báo người dùng; với Mai Hoa theo thời gian, giờ chi đổi là quẻ đổi, phải hỏi chốt khẩu kính rồi mới luận.

## 3. Quy tắc cứng

1. **Chỉ dùng JSON.** Mọi nhận định về hào, can chi, lục thân, lục thần, Thế Ứng, vượng suy, tuần không, nguyệt phá, nhật phá, ám động, nhập mộ, hóa không, hóa phá, hóa tuyệt, hóa mộ, hồi đầu, tiến thoái, Trường Sinh, phục thần, tam hợp, phản ngâm, phục ngâm, thần sát phải trích từ trường JSON tương ứng, ghi kèm vị trí (ví dụ "hào 3, chi Hợi, `vuong_suy.muc` Vô khí, `nhap_mo` Nhập mộ (Nhật mộ)").
2. **Cấm tự tính lại.** Không tự nạp giáp, không tự xếp lục thân, không tự chấm lại vượng suy, không "kiểm tra lại" kết quả engine bằng nhẩm tay. Thấy nghi vấn thì nêu là nghi vấn, vẫn luận theo JSON. Quan hệ engine không tính (tam hình, lục hại, xung hợp giữa các hào tĩnh) không dùng làm căn cứ. Được phép tra bảng cố định: ngũ hành sinh khắc giữa hai trường `ngu_hanh` có sẵn, bảng xung hợp mộ trong `references/ung-ky.md`, ngũ hành bát quái trong `references/mai-hoa.md`; khi tra bảng thì nói rõ.
3. **Thang điểm vượng suy là quy ước nội bộ** của engine (kế thừa repo cũ, không có trong sách). Dùng `muc` và `chi_tiet` làm căn cứ, điểm chỉ để so sánh; ghi rõ điều này một lần trong bài luận.
4. **Dụng thần**: dùng `goi_y_dung_than.de_xuat`. Chọn khác thì nêu lý do bằng một câu. Bảng gợi ý dụng thần đang chờ chuyên gia xác nhận (`lib/kinh-dich/README.md`), nhất là bệnh tật, kiện tụng, thi cử.
5. **Ứng kỳ** chỉ nêu dạng khả năng kèm căn cứ (nhật thần, nguyệt kiến, xung, hợp, xuất không, xung mộ). Không khẳng định một ngày cụ thể. Xem `references/ung-ky.md`.
6. **Không bịa**: hào, thần sát, phục thần, quẻ đặc biệt không có trong JSON thì không nhắc như thật. Trường rỗng thì ghi "không có".
7. **Không phán tuyệt đối**: không "chắc chắn thành", "chắc chắn bại". Luận theo xu hướng, có độ tin cậy.

## 4. Quy trình luận Lục Hào

Suy luận trong một lượt, lần lượt qua bảy góc nhìn (chuyển từ mô hình 8 sư phụ của repo cũ, gộp lại):

1. **Dụng thần**: phân tích câu hỏi (chủ thể, việc, mục tiêu, mốc thời gian); chọn dụng thần; hào đại diện khi lưỡng hiện; phục thần khi không hiện; lập hệ dụng, nguyên, kỵ, cừu và nhàn thần tiết khí. Theo `references/dung-than.md`.
2. **Tượng**: `que_chu`, `que_ho`, `que_bien` (tên, ý tượng ở `references/64-que-tuong.md`), `que_chu.loai`, `phan_ngam`, `phuc_ngam`, hào vị của dụng thần, Thế, Ứng.
3. **Vượng suy**: đọc `nguyet_kien`, `nhat_than`, `vuong_suy` của dụng, nguyên, kỵ, cừu, Thế, Ứng; dòng "Hào động X sinh/khắc" trong `chi_tiet`; `tam_hop_cuc`. Theo `references/vuong-suy-dong-bien.md`.
4. **Thần sát và động biến**: tuần không (giả, chân), nguyệt phá, nhật phá, ám động, nhập mộ; với hào động đọc `bien` (hồi đầu, tiến thoái, hóa không, phá, tuyệt, mộ, xung, hợp); `luc_than_thu`; `than_sat` (chỉ mục có `hao` không rỗng mới đáng nhắc). Tóm thành "bệnh" và "thuốc" của dụng thần.
5. **Phe cát**: liệt kê mọi căn cứ thuận cho dụng thần và Thế.
6. **Phe hung**: liệt kê mọi căn cứ nghịch, kể cả nhàn thần tiết khí.
7. **Quyết đoán**: cân hai phe theo thứ tự ưu tiên (dụng thần, nhật nguyệt, hào động trước; tượng, thần sát sau); chọn mức trong thang cát hung; nêu ứng kỳ; tự phản biện (phương án dụng thần thứ hai, trạng thái nào có thể đảo kết luận, dữ liệu còn thiếu, độ tin cậy trên 10).

Quẻ tĩnh (`hao_dong` rỗng, `que_bien` null): luận theo quẻ chủ, nhật nguyệt, ám động, nhật phá; ứng kỳ dựa vào xung, hợp, xuất không.

## 5. Quy trình luận Mai Hoa

Theo `references/mai-hoa.md`:

1. Chép `cach_lap.phep_tinh` để người dùng thấy quẻ ra từ đâu.
2. Xác định Thể, Dụng từ `hao_dong`; tra ngũ hành bát quái; quan hệ Thể Dụng ở quẻ chủ.
3. Quẻ hỗ (`que_ho`) cho quá trình; quái biến ở `que_bien` cho kết cục; mỗi quái sinh hay khắc Thể.
4. Quái khí của Thể theo `nguyet_kien.ngu_hanh` (tra bảng, ghi rõ ngoài JSON).
5. Tượng quẻ và tượng bát quái gắn vào câu hỏi.
6. Có thể thêm lớp Lục Hào trên cùng quẻ (chạy kèm `--cau-hoi`); hai lớp khác nhau thì nêu cả hai.

## 6. Mẫu trả lời

1. **Kết luận ngắn**: mức cát hung, một câu lý do, lời khuyên nhanh.
2. **Quẻ**: phương pháp, thời điểm, nơi, khẩu kính giờ; quẻ chủ, quẻ biến, quẻ hỗ; nhật thần, nguyệt kiến, tuần không; hào động; `canh_bao` nếu có.
3. **Dụng thần**: chọn gì, hào nào, vì sao; hệ nguyên, kỵ, cừu.
4. **Phân tích**: bảy góc nhìn ở mục 4 (hoặc các bước Mai Hoa ở mục 5), mỗi ý có trích trường JSON.
5. **Ứng kỳ**: 1 đến 3 mốc dạng khả năng, có căn cứ.
6. **Phản biện và độ tin cậy**.
7. **Nên làm, nên tránh**.
8. Một dòng ghi chú: "Mức vượng suy theo thang nội bộ của engine; quẻ là công cụ tham khảo."

Viết dễ hiểu, giải thích thuật ngữ bằng ngữ cảnh. Bảng hào đầy đủ chỉ đưa khi người dùng muốn xem.

## 7. Giới hạn an toàn

- Không phán sinh tử, không đoán tuổi thọ, không kết luận bệnh nặng nhẹ thay chẩn đoán. Hỏi bệnh: luận ở mức tham khảo, khuyên gặp bác sĩ.
- Kiện tụng: không nói chắc thắng, chắc thua; khuyên hỏi luật sư.
- Đầu tư, mua bán chứng khoán, tiền mã hóa, vay nợ lớn: không khuyên mua bán cụ thể, không nói chắc lời lỗ; quẻ chỉ để phản tư.
- Không thay quyết định chuyên môn (y tế, pháp lý, tài chính, an toàn). Câu hỏi liên quan tự hại, hại người: không luận quẻ, hướng người dùng tới hỗ trợ phù hợp.
- Không gieo lại liên tục cho cùng một việc để "chọn quẻ đẹp"; người dùng hỏi lại cùng việc trong thời gian ngắn thì nhắc điều này.

## 8. Kết hợp với skill khác

- Câu hỏi về vận dài hạn (năm, đại vận, tính cách, nghề hợp) thì gợi ý skill `bat-tu` hoặc `tu-vi`; Kinh Dịch hợp với một việc cụ thể trong mốc gần.
- Khi người dùng đã có lá số Bát Tự, Tử Vi: có thể dùng làm bối cảnh, nhưng giữ riêng từng hệ. Nếu quẻ và lá số cho tín hiệu ngược nhau, nêu rõ mâu thuẫn, nói mỗi hệ dựa vào đâu, không ép về một kết luận.
