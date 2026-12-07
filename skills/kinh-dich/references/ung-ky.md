# Ứng kỳ: nêu khả năng, không khẳng định ngày

Nguồn: nguyên tắc ứng kỳ phổ biến trong Tăng San Bốc Dịch, Bốc Phệ Chính Tông; danh sách quy tắc chuyển từ protocol V10 (mục XV) và prompt "Quyết Đoán Sư" của repo `luan-que-kinh-dich`. Bảng xung, hợp, mộ dưới đây là bảng cố định, khớp hàm `chiXung`, `chiHop`, `chiMo` của `lib/kinh-dich/`.

## 1. Quy tắc cứng

- Engine không tính ứng kỳ. Mọi mốc là suy luận của người luận, nên phải viết ở dạng khả năng: "có khả năng ứng vào ngày Ngọ hoặc tháng Ngọ", kèm căn cứ.
- Nêu 1 đến 3 mốc, mỗi mốc có: dạng (ngày chi, tháng chi, hoặc khoảng thời gian), căn cứ (trường JSON và quy tắc), sự việc có thể xảy ra.
- Căn cứ chỉ thuộc các loại: nhật thần, nguyệt kiến, xung, hợp, xuất không (điền không, xung không), xung mộ, lâm trực (gặp đúng chi), phục thần xuất, tam hợp đủ cục.
- Không khẳng định một ngày dương lịch cụ thể. Nếu người dùng muốn biết "ngày Ngọ gần nhất là ngày nào", chỉ nêu khi đã kiểm bằng lớp lịch, ví dụ `node "<thư mục skill>/chay.js" lich --date 2026-12-10 --time 12:00 --city "Hà Nội"` và đọc `tu_tru.ngay`; vẫn ghi là mốc tham khảo.
- Mốc theo tháng (tháng Dần, tháng Mão...): quy đổi sang khoảng ngày dương lịch bằng `thang_tiet_khi_sap_toi` trong JSON (khối "LỊCH THÁNG TIẾT KHÍ" trong văn bản). Không tự tính ngày tiết khí. Quẻ chạy với `--thang am-lich` thì không có bảng này: chỉ nêu tên tháng.
- Cấm dạng mơ hồ không có căn cứ: "tuần sau", "sớm thôi".
- Ứng kỳ phải nằm trong mốc thời gian câu hỏi. Mốc người dùng hỏi là 1 tháng thì không đưa "tháng Tý" cách nửa năm làm mốc chính.

## 2. Bảng tra cố định

Lục xung: Tý Ngọ, Sửu Mùi, Dần Thân, Mão Dậu, Thìn Tuất, Tỵ Hợi.

Lục hợp: Tý Sửu, Dần Hợi, Mão Tuất, Thìn Dậu, Tỵ Thân, Ngọ Mùi.

Mộ của ngũ hành (Thổ theo Thủy, như engine): Thủy và Thổ mộ tại Thìn; Mộc mộ tại Mùi; Hỏa mộ tại Tuất; Kim mộ tại Sửu.

## 3. Quy tắc theo trạng thái (chỉ áp khi JSON có đúng trạng thái đó)

| Trạng thái (trường JSON) | Mốc có khả năng |
|---|---|
| Dụng thần tĩnh (`dong: false`) | Ngày hoặc tháng xung chi dụng thần (hào tĩnh gặp xung thì động); hoặc ngày lâm đúng chi đó |
| Dụng thần tĩnh đang bị hợp (`vuong_suy.chi_tiet` có "Nhật hợp" hoặc "Nguyệt hợp") | Ngày xung để tháo hợp |
| Dụng thần động | Ngày hoặc tháng hợp chi hào động, hoặc lâm trực chi hào động; hào biến tốt (`hoi_dau` "Hồi đầu sinh", "Hóa tiến") thì xét thêm ngày của chi hào biến |
| `tuan_khong: true` | Ngày xuất không: ngày lâm chính chi đó (điền không) hoặc ngày xung chi đó (xung không). "Giả không" có thể ứng sớm; "Chân không" thì chậm hoặc không thành |
| `nhap_mo` có giá trị | Ngày hoặc tháng xung chi mộ (mở mộ) |
| `nguyet_pha: true` | Qua tháng hiện tại; hoặc ngày, tháng lâm đúng chi đó (điền thực), hoặc được hợp |
| `nhat_pha: true` | Qua ngày phá; hoặc ngày được sinh, hợp |
| Phục thần (`phuc_than[]`) | Ngày, tháng xung phi thần; ngày lâm phục thần; ngày sinh phục thần; phục thần `tuan_khong` thì như dòng tuần không |
| `tam_hop_cuc[]` có cục | Ngày, tháng thuộc chi còn thiếu hoặc chi của cục |
| Kỵ thần động khắc dụng | Mốc rủi ro: ngày, tháng kỵ thần vượng hoặc lâm trực |
| Quẻ "Lục xung" | Việc diễn nhanh; quẻ "Lục hợp" thì chậm, kéo dài (bổ sung cho mốc, không thay mốc) |

## 4. Mẫu trình bày

```
Ứng kỳ (khả năng, không phải cam kết):
- Mốc 1: ngày Thân hoặc tháng Thân.
  Căn cứ: dụng thần Thê Tài ở hào 5 (vi_tri 5) chi Dần, tĩnh (dong = false), lâm tuần không (tuan_khong = true, trang_thai "Giả không"); Thân xung Dần là xung không.
  Có thể xảy ra: khoản tiền bắt đầu có tin.
- Mốc 2: ...
```

Trong mẫu trên, mọi chi, vị trí hào, trạng thái phải có thật trong JSON của quẻ đang luận.
