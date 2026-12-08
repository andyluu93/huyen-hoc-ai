---
name: kinh-dich
description: Gieo quẻ và luận quẻ Kinh Dịch theo Lục Hào nạp giáp và Mai Hoa Dịch Số, chuẩn lịch Việt Nam. Dùng khi người dùng muốn gieo quẻ, xin quẻ, lập quẻ theo số, lập quẻ theo thời gian, nhập kết quả gieo 3 đồng xu, hoặc nhờ luận một quẻ cho câu hỏi cụ thể (tiền bạc, công việc, thi cử, giấy tờ, tình cảm, tìm đồ, xuất hành). Lục Hào mặc định xem nhanh (một lượt, tám góc nhìn, có tượng pháp), tự chuyển sang hội đồng 9 sư phụ (11 lượt) khi việc hệ trọng, quẻ lưng chừng hoặc người dùng yêu cầu. Mọi can chi, hào, trạng thái lấy từ dữ liệu của CLI `kinh-dich.js`; AI không tự lập quẻ, không tự tính vượng suy.
---

# Kinh Dịch: Lục Hào và Mai Hoa

Skill lớp 2 của repo `huyen-hoc-ai`. Lớp 1 (`cli/kinh-dich.js`) lập quẻ, nạp giáp, tính trạng thái, xuất JSON `kinh-dich/2` hoặc khối văn bản "=== DỮ LIỆU QUẺ ===" (cờ `--van-ban`). Skill này chỉ luận trên dữ liệu đó.

Tài liệu (đọc khi cần, không cần đọc hết mỗi lần):

| File | Khi nào đọc |
|---|---|
| `hoi-dong/QUY-TRINH.md` | Luận Lục Hào bằng hội đồng 9 sư phụ (khi nào dùng: mục 5). Đọc trước khi chạy |
| `hoi-dong/chung.md`, `hoi-dong/01_...` đến `09_...` | Quy tắc chung (xem nhanh cũng dùng phần "QUY TẮC CỨNG VỀ DỮ LIỆU") và prompt của từng sư phụ |
| `references/tuong-phap/00_muc-luc.md` | Bảng tượng (quái, hào vị, Lục Thân, Lục Thần, địa chi, trạng thái) và cách ghép tượng thành sự việc |
| `hoi-dong/hoi-them-dai-su.md` | Người dùng hỏi tiếp sau khi hội đồng luận xong |
| `references/doc-json.md` | Ý nghĩa từng trường JSON. Đọc lần đầu dùng skill |
| `references/dung-than.md` | Chọn dụng thần, lưỡng hiện, phục tàng, nhàn thần tiết khí (bản xem nhanh) |
| `references/vuong-suy-dong-bien.md` | Diễn giải vượng suy, động biến, hình hại hợp xung, quẻ đặc biệt, thang cát hung |
| `references/ung-ky.md` | Nêu mốc thời gian |
| `references/mai-hoa.md` | Quẻ lập theo Mai Hoa: thể dụng, quẻ hỗ, quẻ biến |
| `references/64-que-tuong.md` | Ý tượng ngắn của 64 quẻ |
| `references/v10/00_muc-luc.md` | Nguyên văn 6 mục của protocol V10 (bảng dụng thần 18 loại, lưỡng hiện, phục tàng, phản phục ngâm, tam hình, phi phục, lục hại, nhàn thần tiết khí) |

## 1. Hỏi đủ đầu vào

Hỏi từng câu, chỉ hỏi phần còn thiếu.

1. **Câu hỏi**: một việc, có đối tượng rõ, có mốc thời gian (ví dụ "Trong tháng này khoản tiền đối tác nợ có về không?"). Câu hỏi chung chung ("vận tôi thế nào") thì đề nghị thu hẹp. Có nhiều ý thì tách thành từng khối, mỗi khối một dụng thần.
2. **Loại câu hỏi**: quy về một khóa `--cau-hoi` theo bảng ở mục 2. Hỏi tình cảm, hôn nhân thì cần biết người hỏi là nam hay nữ.
3. **Phương pháp**:
   - Lục Hào (`luc-hao`): người dùng gieo 3 đồng xu 6 lần, hoặc đã có kết quả gieo.
   - Mai Hoa: hỏi 2 số trước. Người dùng nghĩ tới việc cần hỏi rồi cho 2 số bất kỳ (`mai-hoa-so`; cho 3 số cũng được). Người dùng đưa một dãy chữ số liền nhau thì dùng `day-so`.
   - Mai Hoa lập theo thời gian (`mai-hoa-thoi-gian`) là lựa chọn phụ: chỉ dùng khi người dùng yêu cầu, hoặc không muốn cho số.
4. **Thời điểm gieo**: ngày và giờ đồng hồ (giờ:phút). Lấy từ người dùng. Không tự đọc đồng hồ máy, trừ khi người dùng đồng ý dùng thời điểm hiện tại; khi đó đọc giờ hệ thống một lần và báo lại ngày giờ đã dùng.
5. **Nơi gieo**: không bắt buộc hỏi. Mặc định là múi giờ Việt Nam (UTC+7). Chỉ hỏi khi người dùng gieo ở múi giờ khác, hoặc muốn tính theo giờ mặt trời thực.

### Quy ước gieo 3 đồng xu (Lục Hào)

Trước khi gieo, người dùng chọn một mặt của đồng xu làm mặt **ngửa**, mặt kia là **sấp**, giữ nguyên suốt 6 lần. Tính ngửa = 3, sấp = 2, cộng ba đồng:

| Kết quả một lần gieo | Tổng | Hào | Giá trị `--hao` |
|---|---|---|---|
| 3 ngửa | 9 | Dương động (lão dương) | `duong-dong` |
| 2 ngửa 1 sấp | 8 | Âm tĩnh (thiếu âm) | `am` |
| 1 ngửa 2 sấp | 7 | Dương tĩnh (thiếu dương) | `duong` |
| 3 sấp | 6 | Âm động (lão âm) | `am-dong` |

Ghi lần gieo thứ nhất là **hào 1 (dưới cùng)**, lần thứ sáu là hào 6. Nhận kết quả xong, đọc lại 6 hào cho người dùng xác nhận trước khi chạy CLI. Đây là một quy ước phổ biến (đếm theo số 6, 7, 8, 9); trường phái khác có thể đảo mặt, nên người dùng đã quen quy ước khác thì hỏi rõ rồi quy đổi về bảng trên.

## 2. Bảng 18 loại câu hỏi

Bảng theo protocol V10 mục VI (nguyên văn ở `references/v10/02_muc-06-bang-dung-than-18-loai.md`). Loại có nhánh thì chọn nhánh khi đã rõ trọng tâm; để khóa chung thì engine chỉ liệt kê ứng viên, không lập hệ dụng thần.

| STT | Loại câu hỏi | Khóa `--cau-hoi` | Nhánh | Dụng thần chính |
|---|---|---|---|---|
| 1 | Công việc, sự nghiệp | `cong-viec` | | Quan Quỷ |
| 2 | Tìm việc, phỏng vấn | `tim-viec` | | Quan Quỷ; hỏi thư mời nhận việc thì Phụ Mẫu cùng quan trọng |
| 3 | Lương thưởng, thu nhập | `luong-thuong` | | Thê Tài |
| 4 | Kinh doanh, buôn bán | `kinh-doanh` | | Thê Tài (khi hỏi lợi nhuận) |
| 5 | Tình cảm | `tinh-cam` | `tinh-cam-nam`, `tinh-cam-nu` | Nam hỏi về người nữ: Thê Tài. Nữ hỏi về người nam: Quan Quỷ. Chưa rõ: trục Thế và Ứng |
| 6 | Hôn nhân | `hon-nhan` | `hon-nhan-nam`, `hon-nhan-nu` | Thê Tài hoặc Quan Quỷ theo giới; bắt buộc xét Thế, Ứng |
| 7 | Tiền bạc, tài sản | `tien-bac` | | Thê Tài |
| 8 | Nợ nần, đòi tiền | `no-nan` | | Thê Tài; Ứng là người nợ |
| 9 | Thi cử, học tập | `thi-cu` | `thi-cu-bai-vo`, `thi-cu-do-dat` | Bài vở, chứng chỉ: Phụ Mẫu. Đỗ đạt, danh vị: Quan Quỷ |
| 10 | Giấy tờ, visa, hợp đồng | `giay-to` | | Phụ Mẫu |
| 11 | Sức khỏe, bệnh tật | `benh-tat` | `benh-nang-khong`, `chua-khoi-khong` | Hỏi bệnh nặng không: Quan Quỷ. Hỏi chữa có khỏi không: Tử Tôn và Thế |
| 12 | Kiện tụng, pháp lý | `kien-tung` | | Quan Quỷ |
| 13 | Mất đồ, tìm đồ | `tim-do` | `tim-do-giay-to`, `tim-do-xe`, `tim-do-thu-cung` | Tiền, tài sản, đồ có giá trị: Thê Tài. Giấy tờ, xe: Phụ Mẫu. Thú cưng: Tử Tôn |
| 14 | Nhà cửa, đất đai | `nha-dat` | `nha-dat-giay-to`, `nha-dat-mua-ban`, `nha-dat-noi-o` | Giấy tờ: Phụ Mẫu. Mua bán: Thê Tài. Nơi ở: Phụ Mẫu cùng Thế, hào 2, hào 4 |
| 15 | Đi xa, xuất hành | `xuat-hanh` | `xuat-hanh-cong-viec`, `xuat-hanh-kiem-tien`, `xuat-hanh-hoc-giay-to`, `xuat-hanh-an-toan` | Theo mục tiêu: Quan Quỷ, Thê Tài, Phụ Mẫu; hỏi an toàn thì xét Thế |
| 16 | Hợp tác, đối tác | `hop-tac` | `hop-tac-kiem-tien`, `hop-tac-hop-dong`, `hop-tac-cong-viec` | Ứng là đối phương; dụng thần theo mục tiêu |
| 17 | Tin tức, người đi xa | `tin-tuc` | `tin-tuc-cha-me`, `tin-tuc-anh-em`, `tin-tuc-con-cai`, `tin-tuc-chong`, `tin-tuc-vo` | Theo người được hỏi; Phụ Mẫu là tin tức |
| 18 | Nhiều mục tiêu trong một câu | `nhieu-muc-tieu` | | Tách khối, mỗi khối một dụng thần |

Ngoài 18 loại còn có: `cha-me`, `con-cai`, `anh-em`, `ban-than`. Khóa cũ vẫn nhận: `cau-tai`, `cong-danh`, `van-thu`, `tim-do-mat`. Danh sách khóa hiện hành in ở `node "<thư mục skill>/chay.js" --help`. Không khớp loại nào thì bỏ `--cau-hoi`.

## 3. Gọi CLI và quy ước lịch

Luôn gọi qua tệp khởi chạy `chay.js` trong thư mục skill (thư mục chứa file SKILL.md này). Tệp này tự tìm đường dẫn thật của skill (kể cả khi cài bằng junction) rồi chạy `cli/kinh-dich.js` của repo; không ghép `../..` lên đường dẫn junction.

```
node "<thư mục skill>/chay.js" --phuong-phap luc-hao --hao "duong,am,duong-dong,am,am-dong,duong" --date 2026-12-08 --time 9:30 --cau-hoi tien-bac
node "<thư mục skill>/chay.js" --phuong-phap mai-hoa-so --so "12,35" --date 2026-12-08 --time 9:30
node "<thư mục skill>/chay.js" --phuong-phap day-so --day-so "0912345678" --date 2026-12-08 --time 9:30
node "<thư mục skill>/chay.js" --phuong-phap mai-hoa-thoi-gian --date 2026-12-08 --time 9:30
```

- `--hao`: 6 giá trị từ hào 1 lên, cách nhau dấu phẩy.
- `--van-ban`: in khối văn bản "=== DỮ LIỆU QUẺ ===" thay cho JSON. Hội đồng dùng khối này.
- `--dung-than`: dụng thần do người luận chọn ("Thê Tài", "Quan Quỷ", "Phụ Mẫu", "Huynh Đệ", "Tử Tôn", "Thế", "Ứng"); engine lập hệ dụng, nguyên, kỵ, cừu, nhàn thần theo đó, ưu tiên hơn `--cau-hoi`.
- Kết quả có khóa `loi`: đọc `loi.noi_dung`, sửa đầu vào, chạy lại. Không tự lập quẻ thay.
- Câu hỏi nhiều khối: chạy lại cùng quẻ, cùng thời điểm với `--cau-hoi` (hoặc `--dung-than`) của từng khối.

Quy ước lịch riêng của Kinh Dịch (Bát Tự, Tử Vi không dùng các mặc định này):

| Mục | Mặc định | Cờ đổi |
|---|---|---|
| Thang giờ | Giờ đồng hồ | `--gio mat-troi` (bắt buộc có `--city` hoặc `--lon`) |
| Đổi ngày | 23:00, giờ Tý thuộc ngày hôm sau | `--doi-ngay 00` |
| Nguyệt kiến; số tháng Mai Hoa theo thời gian | Theo tiết khí (tháng Dần là 1, tháng Sửu là 12) | `--thang am-lich` (tái hiện bản cũ: theo số tháng âm lịch) |
| Số ngày Mai Hoa theo thời gian | Ngày âm lịch Việt Nam của ngày lập quẻ; gieo trong 23:00 đến 23:59 thì lấy ngày âm lịch của hôm sau | |
| Năm (can chi năm, số năm Mai Hoa) | Đổi ở Lập Xuân | `--nam am-lich` (đổi ở mùng 1 Tết) |
| Nơi gieo | Không bắt buộc; mặc định múi giờ Việt Nam UTC+7 | `--city "Tên"`, hoặc `--lon` kèm `--tz` |

- Chỉ thêm cờ đổi khi người dùng yêu cầu. Khi đổi, nói rõ đang luận theo quy ước nào.
- JSON có khối `quy_uoc` ghi quẻ đang tính theo quy ước nào; khối văn bản có mục "QUY ƯỚC LỊCH". Đọc trước khi luận.
- Mốc đổi năm ở Lập Xuân đã chốt ngày 08/12/2026 để năm khớp với tháng tiết khí (`docs/05_kinh-dich-hoi-dong.md`, mục 1). Lập quẻ Mai Hoa theo thời gian vào khoảng giữa mùng 1 Tết và Lập Xuân: nói rõ quẻ tính năm theo Lập Xuân; người dùng quen tính theo Tết thì chạy lại với `--nam am-lich`.
- Trước khi luận, đọc `canh_bao` và `lich.canh_bao`. Gieo trong giờ Tý (23:00 đến 00:59) hoặc sát ranh canh giờ, sát tiết lệnh: báo người dùng. Với Mai Hoa theo thời gian, giờ chi đổi là quẻ đổi; phải hỏi chốt giờ rồi mới luận.

## 4. Quy tắc cứng

1. **Chỉ dùng dữ liệu của engine** (JSON hoặc khối văn bản). Mọi nhận định về hào, can chi, lục thân, lục thần, Thế Ứng, vượng suy, tuần không, nguyệt phá, nhật phá, ám động, nhập mộ, hóa không, hóa phá, hóa tuyệt, hóa mộ, hồi đầu, tiến thoái, Trường Sinh, phục thần, tam hợp, tam hình, lục hại, lục hợp, lục xung, phản ngâm, phục ngâm, thần sát phải trích từ dữ liệu, ghi kèm vị trí (ví dụ "hào 3, chi Hợi, `vuong_suy.muc` Vô khí, `nhap_mo` Nhập mộ (Nhật mộ)").
2. **Cấm tự tính lại.** Không tự nạp giáp, không tự xếp lục thân, không tự chấm lại vượng suy, không "kiểm tra lại" kết quả engine bằng nhẩm tay. Thấy nghi vấn thì nêu là nghi vấn, vẫn luận theo dữ liệu. Tam hình, lục hại, lục hợp và lục xung giữa các hào nay có trong dữ liệu (`tam_hinh`, `luc_hai`, `hop_xung_hao`): chỉ dùng tổ hợp dữ liệu có ghi, không tự dò thêm. Được phép tra bảng cố định: ngũ hành sinh khắc giữa hai trường `ngu_hanh` có sẵn, bảng xung hợp mộ trong `references/ung-ky.md`, ngũ hành bát quái trong `references/mai-hoa.md`; khi tra bảng thì nói rõ.
3. **Thang điểm vượng suy là quy ước nội bộ** của engine (kế thừa repo cũ, không có trong sách). Dùng `muc` và `chi_tiet` làm căn cứ, điểm chỉ để so sánh; ghi rõ điều này một lần trong bài luận. Thang 5 mức Vượng, Tướng, Hưu, Tù, Tử theo nguyệt lệnh (`hao[].nguyet_lenh`) là thang trong sách; nêu kèm khi cần.
4. **Dụng thần**: engine chỉ gợi ý (`goi_y_dung_than.de_xuat`, `he_dung_than`). Hội đồng: Dụng Thần Sư tự chọn theo bảng 18 loại. Xem nhanh: dùng `de_xuat`; chọn khác thì nêu lý do bằng một câu, và có thể chạy lại với `--dung-than` để engine lập hệ theo dụng thần đã chọn.
5. **Ứng kỳ** chỉ nêu dạng khả năng kèm căn cứ (nhật thần, nguyệt kiến, xung, hợp, xuất không, xung mộ). Không khẳng định một ngày cụ thể. Xem `references/ung-ky.md`.
6. **Không bịa**: hào, thần sát, phục thần, quẻ đặc biệt, tổ hợp không có trong dữ liệu thì không nhắc như thật. Trường rỗng thì ghi "không có".
7. **Không phán tuyệt đối**: không "chắc chắn thành", "chắc chắn bại". Luận theo xu hướng, có độ tin cậy.

## 5. Luận Lục Hào

### Chọn cách luận

Mặc định **xem nhanh** (mục dưới). Chạy **hội đồng sư phụ** (`hoi-dong/QUY-TRINH.md`) khi có một trong các điều sau:

1. Người dùng yêu cầu hội đồng, hoặc nói "luận kỹ", "luận sâu".
2. Việc hệ trọng: tiền lớn, sức khỏe, kiện tụng, hôn nhân, quyết định khó đảo ngược. Hỏi người dùng một câu nếu chưa rõ việc có hệ trọng không.
3. Bản xem nhanh vừa luận ra mức "Bán cát bán hung", hoặc độ tin cậy từ 5/10 trở xuống. Khi đó trình bày bản xem nhanh trước, nói rõ quẻ đang lưng chừng, rồi đề nghị chạy hội đồng (khoảng 20 đến 25 phút).

Căn cứ: ngày 08/12/2026 so 4 lần xem nhanh với hội đồng trên 2 quẻ. Quẻ rõ ràng: cùng mức cát hung, cùng dụng thần, cùng lý do. Quẻ lưng chừng: hướng đi và mốc thời gian giống nhau nhưng tên mức cát hung lệch một bậc, kể cả giữa hai lần xem nhanh (`docs/05_kinh-dich-hoi-dong.md`, mục 8).

### Hội đồng sư phụ

Đọc và làm đúng `hoi-dong/QUY-TRINH.md`. Tóm tắt:

- 9 sư phụ, 5 pha, 11 lượt: Dụng Thần Sư; rồi Tượng Quái Sư, Ngũ Hành Vượng Suy Sư, Thần Sát Sư, Tượng Pháp Sư chạy song song; rồi Cát Sĩ và Hung Sĩ tranh luận 2 vòng; rồi Quyết Đoán Sư; cuối cùng là Đại Sư.
- Mỗi lượt là một subagent riêng, nhận dữ liệu quẻ (`--van-ban`), câu hỏi và bài nguyên văn của các lượt trước.
- Báo trước cho người dùng: hội đồng chạy 11 lượt nên lâu hơn bản xem nhanh.
- Trình bày bài của Đại Sư, kèm đường dẫn bài từng sư phụ và 3 câu hỏi gợi ý.
- Người dùng hỏi tiếp: dùng `hoi-dong/hoi-them-dai-su.md`, không chạy lại hội đồng.

### Xem nhanh: một lượt, tám góc nhìn

Xem nhanh vẫn phải luận đủ, chỉ gọn hơn: một lượt suy luận, đi qua tám góc nhìn gộp từ hội đồng, rồi trình bày theo mục 7 để người dùng ra quyết định được ngay. Dùng chung quy tắc dữ liệu với hội đồng: đọc thêm khối "QUY TẮC CỨNG VỀ DỮ LIỆU" trong `hoi-dong/chung.md` (bảng tra cố định, bảng giờ chi, quy ước lịch, tượng pháp, nói thẳng).

1. **Dụng thần**: phân tích câu hỏi (chủ thể, việc, mục tiêu, mốc thời gian); chọn dụng thần; hào đại diện khi lưỡng hiện; phục thần khi không hiện; lập hệ dụng, nguyên, kỵ, cừu và nhàn thần tiết khí. Theo `references/dung-than.md`.
2. **Tượng quẻ**: `que_chu`, `que_ho`, `que_bien` (tên, ý tượng ở `references/64-que-tuong.md`), `que_chu.loai`, `phan_ngam`, `phuc_ngam`, hào vị của dụng thần, Thế, Ứng.
3. **Vượng suy**: đọc `nguyet_kien`, `nhat_than`, `vuong_suy` và `nguyet_lenh` của dụng, nguyên, kỵ, cừu, Thế, Ứng; dòng "Hào động X sinh/khắc" trong `chi_tiet`; `tam_hop_cuc`, `tam_hinh`, `luc_hai`, `hop_xung_hao`. Theo `references/vuong-suy-dong-bien.md`.
4. **Thần sát và động biến**: tuần không (giả, chân), nguyệt phá, nhật phá, ám động, nhập mộ; với hào động đọc `bien` (hồi đầu, tiến thoái, hóa không, phá, tuyệt, mộ, xung, hợp); `luc_than_thu`; `than_sat` (chỉ mục có `hao` không rỗng mới đáng nhắc). Tóm thành "bệnh" và "thuốc" của dụng thần.
5. **Tượng pháp**: đọc các hào liên quan (dụng thần, Thế, Ứng, kỵ thần, hào động) và quái có hào động thành sự việc cụ thể (người, việc, nơi chốn, bộ phận cơ thể, đồ vật) theo `references/tuong-phap/` (đọc `07_cach-ghep.md` trước, nhất là mục 2b). Đọc hào động và quái chứa hào động trước (neo hạng 1), rồi hào tĩnh mang tuần không, nguyệt phá, nhật phá, nhập mộ, ám động, cùng Dụng Thần và Thế (neo hạng 2). Chỉ giữ sự việc có từ hai tầng tượng trở lên cùng chỉ một hướng và không trái lý pháp; tối đa 5 sự việc (sức khỏe, nhà cửa: 6); ghi mức chắc.
6. **Phe cát**: liệt kê mọi căn cứ thuận cho dụng thần và Thế.
7. **Phe hung**: liệt kê mọi căn cứ nghịch, kể cả nhàn thần tiết khí.
8. **Quyết đoán**: cân hai phe theo thứ tự ưu tiên (dụng thần, nhật nguyệt, hào động trước; tượng, thần sát sau); chọn mức trong thang cát hung; nêu ứng kỳ; tự phản biện (phương án dụng thần thứ hai, trạng thái nào có thể đảo kết luận, dữ liệu còn thiếu, độ tin cậy trên 10).

Quẻ tĩnh (`hao_dong` rỗng, `que_bien` null): luận theo quẻ chủ, nhật nguyệt, ám động, nhật phá; ứng kỳ dựa vào xung, hợp, xuất không.

## 6. Luận Mai Hoa

Theo `references/mai-hoa.md`:

1. Chép `cach_lap.phep_tinh` để người dùng thấy quẻ ra từ đâu.
2. Xác định Thể, Dụng từ `hao_dong`; tra ngũ hành bát quái; quan hệ Thể Dụng ở quẻ chủ.
3. Quẻ hỗ (`que_ho`) cho quá trình; quái biến ở `que_bien` cho kết cục; mỗi quái sinh hay khắc Thể.
4. Quái khí của Thể theo `nguyet_kien.ngu_hanh` (tra bảng, ghi rõ ngoài JSON).
5. Tượng quẻ và tượng bát quái gắn vào câu hỏi.
6. Người dùng muốn thì chạy thêm lớp Lục Hào bằng hội đồng trên cùng quẻ (`hoi-dong/QUY-TRINH.md`, mục 10). Hai lớp khác nhau thì nêu cả hai; với quẻ lập theo Mai Hoa, thể dụng là lớp chính.

## 7. Mẫu trả lời (xem nhanh và Mai Hoa)

Bài của hội đồng trình bày theo `hoi-dong/QUY-TRINH.md`, mục 8. Xem nhanh và Mai Hoa trình bày theo thứ tự dưới đây: phần để quyết định đặt trước, phần kỹ thuật đặt sau.

**Phần A: để ra quyết định** (viết bằng lời thường, người không biết Lục Hào đọc vẫn hiểu; thuật ngữ nếu dùng thì nghĩa nằm ngay trong câu):

1. **Trả lời thẳng**: một câu trả lời đúng điều người dùng hỏi (có hay không, tăng hay giảm, thành hay không thành, nên hay chưa nên), kèm mức cát hung, tỷ lệ cát và hung, độ tin cậy trên 10.
2. **Vì sao**: 2 đến 4 ý, mỗi ý một câu, nói điều quẻ cho thấy bằng hình ảnh dễ hình dung.
3. **Hình ảnh cụ thể quẻ cho thấy**: tối đa 5 sự việc (sức khỏe, nhà cửa: 6) từ góc tượng pháp (người, việc, nơi chốn, bộ phận...), neo hạng 1 đứng đầu rồi tới hạng 2 (`references/tuong-phap/07_cach-ghep.md` mục 2b), mỗi việc có mức chắc. Có sự việc xấu thì nói thẳng. Câu hỏi an toàn, sức khỏe, xuất hành: sự việc tổn thương neo vào hào động từ mức vừa trở lên phải nhắc lại ngay ở ý 1 (trả lời thẳng), kể cả khi mức chung là cát. Không có sự việc đủ chắc thì ghi vậy.
4. **Mốc thời gian**: 1 đến 3 mốc dạng khả năng, quy ra ngày hoặc giờ đồng hồ theo các bảng được phép (khối "LỊCH THÁNG TIẾT KHÍ", bảng giờ chi). Mỗi mốc nói việc gì có thể xảy ra.
5. **Nên làm, nên tránh**: hành động cụ thể, gắn với mốc thời gian nếu có. Không chung chung kiểu "hãy cẩn thận".
6. **Điều có thể làm kết luận sai**: điểm kém chắc nhất của quẻ (dụng thần phương án hai, trạng thái có hai cách đọc, dữ liệu còn thiếu). Quẻ lưng chừng thì đề nghị chạy hội đồng (mục 5).

**Phần B: căn cứ** (cho người muốn kiểm; gọn, mỗi ý có trích dữ liệu):

7. **Quẻ**: phương pháp, thời điểm, quy ước lịch đang dùng; quẻ chủ, quẻ biến, quẻ hỗ; nhật thần, nguyệt kiến, tuần không; hào động; cảnh báo nếu có.
8. **Dụng thần**: chọn gì, hào nào, vì sao; hệ nguyên, kỵ, cừu, nhàn.
9. **Phân tích**: tám góc nhìn ở mục 5 (hoặc các bước Mai Hoa ở mục 6), mỗi ý có trích dữ liệu.
10. Một dòng ghi chú: "Mức vượng suy theo thang nội bộ của engine; quẻ là công cụ tham khảo."

Bảng hào đầy đủ chỉ đưa khi người dùng muốn xem.

## 8. Giới hạn an toàn

- Không phán sinh tử, không đoán tuổi thọ, không kết luận bệnh nặng nhẹ thay chẩn đoán. Hỏi bệnh: luận ở mức tham khảo, khuyên gặp bác sĩ.
- Kiện tụng: không nói chắc thắng, chắc thua; khuyên hỏi luật sư.
- Đầu tư, mua bán chứng khoán, tiền mã hóa, vay nợ lớn: không khuyên mua bán cụ thể, không nói chắc lời lỗ; quẻ chỉ để phản tư.
- Không thay quyết định chuyên môn (y tế, pháp lý, tài chính, an toàn). Câu hỏi liên quan tự hại, hại người: không luận quẻ, hướng người dùng tới hỗ trợ phù hợp.
- Không gieo lại liên tục cho cùng một việc để "chọn quẻ đẹp"; người dùng hỏi lại cùng việc trong thời gian ngắn thì nhắc điều này.

## 9. Kết hợp với skill khác

- Câu hỏi về vận dài hạn (năm, đại vận, tính cách, nghề hợp) thì gợi ý skill `bat-tu` hoặc `tu-vi`; Kinh Dịch hợp với một việc cụ thể trong mốc gần.
- Khi người dùng đã có lá số Bát Tự, Tử Vi: có thể dùng làm bối cảnh, nhưng giữ riêng từng hệ. Nếu quẻ và lá số cho tín hiệu ngược nhau, nêu rõ mâu thuẫn, nói mỗi hệ dựa vào đâu, không ép về một kết luận.
