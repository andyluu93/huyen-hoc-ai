# Chọn dụng thần (Lục Hào)

Tài liệu cho bản xem nhanh. Trong hội đồng, việc chọn dụng thần do Dụng Thần Sư làm theo prompt riêng (`../hoi-dong/01_dung-than-su.md`).

Nguồn: protocol V10 "Đại Sư Lục Hào Tự Chọn Dụng Thần" (repo `luan-que-kinh-dich`, `src/ai/reasoning-protocol.ts`, commit `dd29def`), mục V đến IX, XXVII, XXVIII, và prompt "Dụng Thần Sư" của repo cũ. Nguyên văn các mục V, VI, VII, VIII, XXVII, XXVIII nằm ở `v10/` (mục lục: `v10/00_muc-luc.md`). Tệp này chỉ tóm tắt và nối với trường JSON; khi cần chi tiết hoặc khi tóm tắt chưa rõ thì đọc nguyên văn.

## 1. Thứ tự làm

1. Phân tích câu hỏi: chủ thể (hỏi cho mình hay cho ai), việc hỏi, mục tiêu (kết quả, thời điểm, rủi ro), mốc thời gian, biến số then chốt.
2. Tách khối nếu câu hỏi có nhiều ý. Mỗi khối một dụng thần. Ví dụ "việc có thuận và lương có tăng": khối 1 Quan Quỷ, khối 2 Thê Tài. Mỗi khối chạy CLI với `--cau-hoi` (hoặc `--dung-than`) tương ứng, cùng quẻ, cùng thời điểm.
3. Lấy `goi_y_dung_than.de_xuat` làm phương án mặc định. Khi `can_chon_nhanh` là `true` thì chọn nhánh theo trọng tâm câu hỏi (`de_xuat.nhanh`). Chọn khác bảng thì ghi rõ: "Chọn X thay cho Y của bảng tra vì ...", rồi chạy lại với `--dung-than X` để engine lập `he_dung_than`.
4. Định hào đại diện (mục 4, 5), rồi đọc hệ dụng, nguyên, kỵ, cừu, nhàn (mục 6).

## 2. Bảng 18 loại câu hỏi

Theo V10 mục VI (nguyên văn: `v10/02_muc-06-bang-dung-than-18-loai.md`). Cột "Khóa" là giá trị `--cau-hoi`; nhánh ghi trong ngoặc. Cột "Phụ trợ" là lục thân, hào nên xét thêm, không phải dụng thần chính; engine in sẵn ở `de_xuat.phu_tro`.

| STT | Việc hỏi | Khóa (nhánh) | Dụng thần chính | Phụ trợ |
|---|---|---|---|---|
| 1 | Công việc, sự nghiệp | `cong-viec` | Quan Quỷ | Thế, Ứng; Phụ Mẫu là hợp đồng, giấy tờ; Thê Tài là lương thưởng; Huynh Đệ là cạnh tranh; Tử Tôn là tâm lý muốn nghỉ, làm giảm Quan Quỷ |
| 2 | Tìm việc, phỏng vấn | `tim-viec` | Quan Quỷ | Phụ Mẫu là hồ sơ, thư mời, hợp đồng; Ứng là nhà tuyển dụng; Thế là mình. Hỏi "có nhận được thư mời không" thì Quan Quỷ và Phụ Mẫu đều quan trọng |
| 3 | Lương thưởng, thu nhập | `luong-thuong` | Thê Tài | Quan Quỷ là công việc tạo ra tiền; Phụ Mẫu là giấy tờ lương; Huynh Đệ là hao tài, bị chia phần |
| 4 | Kinh doanh, buôn bán | `kinh-doanh` | Thê Tài (hỏi lợi nhuận) | Tử Tôn là nguồn sinh tài, khách hàng, sản phẩm; Huynh Đệ là đối thủ, chi phí; Phụ Mẫu là mặt bằng, giấy phép; Quan Quỷ là rủi ro pháp lý |
| 5 | Tình cảm | `tinh-cam` (`tinh-cam-nam`, `tinh-cam-nu`) | Nam hỏi nữ: Thê Tài. Nữ hỏi nam: Quan Quỷ. Không rõ giới hoặc hỏi quan hệ hai bên: trục Thế và Ứng, dùng thêm Tài, Quan khi xác định được vai | Phụ Mẫu là hôn thú, gia đình; Huynh Đệ là người cạnh tranh; Tử Tôn là vui vẻ, yếu tố giảm áp lực Quan Quỷ |
| 6 | Hôn nhân | `hon-nhan` (`hon-nhan-nam`, `hon-nhan-nu`) | Thê Tài hoặc Quan Quỷ theo giới, tình huống | Bắt buộc xét Thế, Ứng; Phụ Mẫu là hôn thú, cha mẹ hai bên; Huynh Đệ là người thứ ba, hao tài. Tài hoặc Quan gặp Không, Phá, Mộ, Tuyệt cần luận kỹ |
| 7 | Tiền bạc, tài sản | `tien-bac` | Thê Tài | Tử Tôn là nguyên thần của Tài; Huynh Đệ là kỵ thần của Tài; Quan Quỷ là áp lực, nợ; Phụ Mẫu là giấy tờ tài sản |
| 8 | Nợ nần, đòi tiền | `no-nan` | Thê Tài | Ứng là người nợ; Huynh Đệ là hao tổn, bị giữ lại; Phụ Mẫu là giấy vay nợ. Tài phục tàng hoặc Tuần Không thì tiền khó thấy ngay |
| 9 | Thi cử, học tập | `thi-cu` (`thi-cu-bai-vo`, `thi-cu-do-dat`) | Học lực, bài vở, chứng chỉ: Phụ Mẫu. Đỗ đạt, danh vị, được nhận: Quan Quỷ | Tử Tôn là năng lực thể hiện, nhưng có thể khắc Quan làm giảm danh vị; Thế là người thi |
| 10 | Giấy tờ, visa, hợp đồng | `giay-to` | Phụ Mẫu | Quan Quỷ là cơ quan xét duyệt; Ứng là bên đối diện; Thê Tài là phí. Phụ Mẫu gặp Không, Phá, Mộ cần chú ý |
| 11 | Sức khỏe, bệnh tật | `benh-tat` (`benh-nang-khong`, `chua-khoi-khong`) | Hỏi "bệnh nặng không": Quan Quỷ. Hỏi "chữa có khỏi không": Tử Tôn và Thế, Quan Quỷ là đối tượng bị khắc | Quan Quỷ là bệnh; Tử Tôn là thuốc, bác sĩ, khả năng khỏi; Thế là thân người hỏi. Xét kỹ Bạch Hổ, Đằng Xà, Mộ, Tuyệt, Phá, Không |
| 12 | Kiện tụng, pháp lý | `kien-tung` | Quan Quỷ (việc kiện, pháp luật, áp lực). V10 không ghi chữ "dụng thần chính" cho loại này; engine lấy Quan Quỷ làm trục | Phụ Mẫu là hồ sơ, bằng chứng; Tử Tôn là người hoặc bằng chứng giải cứu; Ứng là đối phương; Huynh Đệ là người tranh chấp |
| 13 | Mất đồ, tìm đồ | `tim-do` (`tim-do-giay-to`, `tim-do-xe`, `tim-do-thu-cung`) | Tiền, tài sản, đồ có giá trị: Thê Tài. Giấy tờ, xe: Phụ Mẫu. Thú cưng: Tử Tôn | Hào vị, địa chi, lục thần để định vị; phục tàng, Tuần Không, Huyền Vũ rất quan trọng |
| 14 | Nhà cửa, đất đai | `nha-dat` (`nha-dat-giay-to`, `nha-dat-mua-ban`, `nha-dat-noi-o`) | Giấy tờ: Phụ Mẫu. Giá trị, lợi nhuận mua bán: Thê Tài. Nơi ở có tốt không: Phụ Mẫu cùng Thế, hào 2, hào 4 | Câu Trần, hành Thổ, mộ khố, nguyệt kiến rất quan trọng |
| 15 | Đi xa, xuất hành | `xuat-hanh` (`xuat-hanh-cong-viec`, `xuat-hanh-kiem-tien`, `xuat-hanh-hoc-giay-to`, `xuat-hanh-an-toan`) | Đi vì công việc: Quan Quỷ. Đi kiếm tiền: Thê Tài. Đi học, visa: Phụ Mẫu. Hỏi an toàn: Thế, Ứng, Phụ Mẫu (phương tiện), Quan Quỷ (tai họa) | Dịch Mã, xung, hào động, quẻ Du hồn rất quan trọng |
| 16 | Hợp tác, đối tác | `hop-tac` (`hop-tac-kiem-tien`, `hop-tac-hop-dong`, `hop-tac-cong-viec`) | Theo mục tiêu: kiếm tiền là Thê Tài; ký hợp đồng là Phụ Mẫu; công việc, chức vụ là Quan Quỷ | Ứng là đối phương. Thế và Ứng sinh hợp là tốt, xung khắc là bất lợi; Huynh Đệ vượng dễ tranh lợi |
| 17 | Tin tức, người đi xa | `tin-tuc` (`tin-tuc-cha-me`, `tin-tuc-anh-em`, `tin-tuc-con-cai`, `tin-tuc-chong`, `tin-tuc-vo`) | Theo người được hỏi: cha mẹ là Phụ Mẫu; anh em, bạn bè là Huynh Đệ; con cái là Tử Tôn; chồng là Quan Quỷ; vợ là Thê Tài | Phụ Mẫu là tin tức, thư tín; Ứng là người hoặc nơi xa. Dịch Mã, Du hồn, Quy hồn, Tuần Không, xung hợp quyết định thời điểm |
| 18 | Nhiều mục tiêu trong một câu | `nhieu-muc-tieu` | Tách khối, mỗi khối một dụng thần riêng | Không dùng một dụng thần cho tất cả |

Ngoài 18 loại, engine còn nhận: `cha-me` (Phụ Mẫu), `con-cai` (Tử Tôn), `anh-em` (Huynh Đệ), `ban-than` (Thế). Khóa cũ vẫn nhận: `cau-tai`, `cong-danh`, `van-thu`, `tim-do-mat`.

Nếu loại câu hỏi không có trong bảng: không truyền `--cau-hoi`, tự chọn theo nghĩa lục thân ở mục 3 (nguyên văn đầy đủ: `v10/01_muc-05-tu-dien-chon-dung-than.md`) và ghi lý do.

## 3. Nghĩa lục thân, Thế, Ứng (tóm tắt)

- Phụ Mẫu: cha mẹ, bề trên che chở, giấy tờ, hợp đồng, văn bằng, nhà cửa, xe, tin tức chính thức.
- Quan Quỷ: công việc, chức vụ, cấp trên có quyền, cơ quan, chồng hoặc người yêu nam, bệnh, kiện tụng, tai họa, kẻ gian.
- Huynh Đệ: anh em, bạn ngang hàng, đối thủ, người tranh lợi, hao tài.
- Thê Tài: tiền, tài sản, hàng hóa, vợ hoặc người yêu nữ, nhân viên dưới quyền.
- Tử Tôn: con cái, học trò, vật nuôi, thuốc, thầy thuốc, niềm vui, khách hàng, lực giải tai (khắc Quan Quỷ).
- Thế: chính người hỏi, vị thế, khả năng của mình. Luôn xét cùng dụng thần.
- Ứng: đối phương, đối tác, nơi đến, hoàn cảnh bên ngoài.

## 4. Dụng thần xuất hiện nhiều lần (lưỡng hiện)

`de_xuat.lua_chon[].hao` (hoặc `he_dung_than.dung_than.hao`) có từ hai vị trí trở lên. Chọn hào đại diện theo thứ tự (V10 mục VII, nguyên văn: `v10/03_muc-07-luong-hien.md`):

1. Hào động (`dong: true`).
2. Hào lâm Thế hoặc Ứng, nếu hợp câu hỏi.
3. Hào có "bệnh" rõ: tuần không, nguyệt phá, nhật phá, mộ, tuyệt, ám động.
4. Hào được nhật, nguyệt sinh vượng hoặc có lực rõ (`vuong_suy.muc` cao hơn).
5. Hào gần hoặc có quan hệ trực tiếp với Thế.
6. Hào vị phù hợp với bối cảnh.
7. Lục thần phù hợp với sự việc.

Ghi: các hào cùng loại, hào được chọn, lý do, vai trò hào còn lại. Câu hỏi so sánh nhiều đối tượng thì mỗi hào có thể đại diện một đối tượng.

## 5. Dụng thần không hiện (phục tàng)

`de_xuat.lua_chon[].hao` rỗng và `phuc_than` có phần tử (hoặc `he_dung_than.dung_than.phuc` khác `null`): lấy phục thần trong `phuc_than[]` cùng `luc_than`. Nguyên văn: `v10/04_muc-08-phuc-tang.md` và `v10/05_muc-27-...md`, phần 4.

- Đọc `quan_he_phi_phuc`: Phi sinh phục là rất tốt, có trợ giúp, dễ lộ; Phi khắc phục là bị khống chế, "có mà cũng như không"; Phục sinh phi là tiết khí, hao tổn; Tỷ hòa thì tùy vượng suy.
- Phục khắc phi: hai mục của V10 nói khác nhau. Mục VIII: có lực bứt ra nếu đủ vượng. Mục XXVII: "xuất bạo", điềm xấu đến rất nhanh. Skill này theo mục XXVII, giống hội đồng (`v10/00_muc-luc.md`, lưu ý 1).
- Đọc `vuong_suy.muc` của phục thần ("Phục hữu dụng" hay "Phục vô dụng"), `trang_thai`, `nguyet_lenh`. Luật lõi của V10: muốn dùng phục thần thì phục thần phải vượng tướng.
- Phục thần dùng được khi: lâm nhật nguyệt, tự vượng tướng, được phi thần sinh, được hào động sinh, phi thần bị nhật, nguyệt, hào động xung khắc, hoặc phi thần hưu tù, mộ, tuyệt, không, phá (nhãn "Phi thần suy yếu, phục dễ xuất"). Vô dụng khi: hưu tù vô khí, bị nguyệt xung khắc, bị phi thần vượng tướng khắc, nhập mộ hoặc tuyệt, hưu tù lại gặp tuần không, nguyệt phá. Căn cứ để chốt là dữ liệu của engine, không tự xét lại.
- Nếu cả `hao` và `phuc_than` đều rỗng: báo dữ liệu không đủ, dùng Thế và Ứng, hạ độ tin cậy. Không tự dựng phục thần.

## 6. Hệ dụng, nguyên, kỵ, cừu, nhàn

- Đọc `he_dung_than` (ý nghĩa trường: `doc-json.md`, mục 9): năm vai `dung_than`, `nguyen_than`, `ky_than`, `cuu_than`, `nhan_than`, mỗi vai có lục thân, hành, vị trí hào, hào động, hào biến, phục thần. `he_dung_than` là `null` thì chạy lại với `--dung-than` hoặc khóa nhánh.
- Khi không có `he_dung_than`: dùng `de_xuat.lua_chon[]` (`nguyen_than`, `ky_than`, `cuu_than`, `nhan_than`), hoặc vòng lục thân: lục thân sinh dụng là nguyên, khắc dụng là kỵ, sinh kỵ là cừu, được dụng sinh là nhàn thần tiết khí. Vòng sinh của lục thân: Phụ Mẫu sinh Huynh Đệ, Huynh Đệ sinh Tử Tôn, Tử Tôn sinh Thê Tài, Thê Tài sinh Quan Quỷ, Quan Quỷ sinh Phụ Mẫu.
- Đọc trạng thái của các hào thuộc từng vai trong `hao[]`.
- Nhàn thần tiết khí (V10 mục XXVIII, nguyên văn: `v10/06_muc-28-nhan-than-tiet-khi.md`): lục thân được dụng thần sinh ra. Ví dụ dụng là Thê Tài thì Quan Quỷ tiết khí Tài. Phải xét kỹ khi hào đó vượng hoặc động, nhất là khi dụng thần đang suy. Công thức nhanh:
  - Dụng vượng, tiết khí yếu hoặc tĩnh: hao nhỏ, không hại lớn.
  - Dụng vượng, tiết khí vượng hoặc động: thành nhưng hao nhiều (tiền, sức, thời gian).
  - Dụng suy, tiết khí yếu hoặc tĩnh: có hao nhưng chưa phải trọng tâm.
  - Dụng suy, tiết khí vượng hoặc động: dụng bị rút lực, mưu sự khó trọn.
  - Dụng suy, kỵ vượng, tiết khí vượng hoặc động: hung tăng, hao tổn rõ.
  - Tiết khí động hóa thành kỵ hoặc cừu: việc phụ thành lực cản.
- Hào không thuộc các vai trên là nhàn thần thường; vẫn xét nếu động, lâm Thế Ứng, hoặc có hợp xung đặc biệt.
