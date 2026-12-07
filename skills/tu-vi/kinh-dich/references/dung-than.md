# Chọn dụng thần (Lục Hào)

Nguồn: tri thức phổ biến của Tăng San Bốc Dịch, Bốc Phệ Chính Tông; phần lớn bảng dưới đây chuyển từ protocol V10 "Đại Sư Lục Hào Tự Chọn Dụng Thần" (`luan-que-kinh-dich/src/ai/reasoning-protocol.ts`, mục V đến IX) và prompt "Dụng Thần Sư" của repo cũ. Bảng `BANG_DUNG_THAN` của engine nằm trong mục "Cần chuyên gia xác nhận" của `lib/kinh-dich/README.md` (nhất là bệnh tật, kiện tụng, thi cử).

## 1. Thứ tự làm

1. Phân tích câu hỏi: chủ thể (hỏi cho mình hay cho ai), việc hỏi, mục tiêu (kết quả, thời điểm, rủi ro), mốc thời gian, biến số then chốt.
2. Tách khối nếu câu hỏi có nhiều ý. Mỗi khối một dụng thần. Ví dụ "việc có thuận và lương có tăng": khối 1 Quan Quỷ, khối 2 Thê Tài. Mỗi khối chạy CLI với `--cau-hoi` tương ứng (cùng thời điểm, cùng hào) hoặc đọc `goi_y_dung_than.bang_tra`.
3. Lấy `goi_y_dung_than.de_xuat` làm phương án mặc định. Chọn khác thì phải ghi rõ: "Chọn X thay cho Y của bảng tra vì ...".
4. Định hào đại diện (mục 3, 4), rồi lập hệ dụng, nguyên, kỵ, cừu (mục 5).

## 2. Bảng chọn theo loại câu hỏi

Cột "Khóa CLI" là giá trị `--cau-hoi`. Cột "Phụ trợ" là lục thân, hào nên xét thêm (theo V10), không phải dụng thần chính.

| Việc hỏi | Khóa CLI | Dụng thần chính | Phụ trợ |
|---|---|---|---|
| Tiền bạc, lợi nhuận, buôn bán, đòi nợ | `cau-tai` | Thê Tài | Tử Tôn là nguồn sinh tài, khách hàng; Huynh Đệ là cạnh tranh, hao tài; Ứng là người nợ, đối tác |
| Lương thưởng | `cau-tai` | Thê Tài | Quan Quỷ là công việc tạo ra tiền; Phụ Mẫu là hợp đồng |
| Công việc, chức vụ, xin việc | `cong-danh` | Quan Quỷ | Phụ Mẫu là offer, hợp đồng; Ứng là nhà tuyển dụng; Huynh Đệ là người tranh vị trí |
| Thi cử, văn bằng | `thi-cu` | Phụ Mẫu (bài thi, văn bằng) hoặc Quan Quỷ (đỗ đạt, danh vị) | Thế là người thi; Tử Tôn vượng động khắc Quan cần lưu ý |
| Giấy tờ, hợp đồng, visa, nhà cửa, xe | `van-thu` | Phụ Mẫu | Quan Quỷ là cơ quan xét duyệt; Ứng là bên kia |
| Cha mẹ, thầy, bề trên | `cha-me` | Phụ Mẫu | |
| Con cái, học trò, vật nuôi | `con-cai` | Tử Tôn | |
| Anh chị em, bạn bè, đồng nghiệp, đối thủ | `anh-em` | Huynh Đệ | Thế Ứng để xem thái độ |
| Nam hỏi vợ, người yêu | `hon-nhan-nam` | Thê Tài | Thế Ứng là trục quan hệ; Phụ Mẫu là hôn thú; Huynh Đệ là người thứ ba |
| Nữ hỏi chồng, người yêu | `hon-nhan-nu` | Quan Quỷ | Như trên |
| Bệnh tật | `benh-tat` | Tử Tôn (thuốc, thầy thuốc, khả năng khỏi), Quan Quỷ (bệnh) | Thế là thân người hỏi; người bệnh là người khác thì lấy lục thân theo quan hệ |
| Kiện tụng, tranh chấp | `kien-tung` | Quan Quỷ, Thế | Ứng là đối phương; Phụ Mẫu là hồ sơ; Tử Tôn là bên giải cứu |
| Tìm đồ mất | `tim-do-mat` | Thê Tài | Giấy tờ, xe thì Phụ Mẫu; thú nuôi thì Tử Tôn; xét phục tàng, tuần không, Huyền Vũ |
| Bản thân, xuất hành, bình an | `ban-than` | Thế | Đi vì việc gì thì thêm lục thân của việc đó |

Không rõ giới tính hoặc hỏi về mối quan hệ chung: lấy Thế (mình) và Ứng (người kia) làm trục, dùng Tài hay Quan khi xác định được vai.

Nếu loại câu hỏi không có trong bảng: không truyền `--cau-hoi`, tự chọn theo nghĩa lục thân dưới đây và ghi lý do.

## 3. Nghĩa lục thân, Thế, Ứng (tóm tắt)

- Phụ Mẫu: cha mẹ, bề trên che chở, giấy tờ, hợp đồng, văn bằng, nhà cửa, xe, tin tức chính thức.
- Quan Quỷ: công việc, chức vụ, cấp trên có quyền, cơ quan, chồng hoặc người yêu nam, bệnh, kiện tụng, tai họa, kẻ gian.
- Huynh Đệ: anh em, bạn ngang hàng, đối thủ, người tranh lợi, hao tài.
- Thê Tài: tiền, tài sản, hàng hóa, vợ hoặc người yêu nữ, nhân viên dưới quyền.
- Tử Tôn: con cái, học trò, vật nuôi, thuốc, thầy thuốc, niềm vui, khách hàng, lực giải tai (khắc Quan Quỷ).
- Thế: chính người hỏi, vị thế, khả năng của mình. Luôn xét cùng dụng thần.
- Ứng: đối phương, đối tác, nơi đến, hoàn cảnh bên ngoài.

## 4. Dụng thần xuất hiện nhiều lần (lưỡng hiện)

`de_xuat.lua_chon[].hao` có từ hai vị trí trở lên. Chọn hào đại diện theo thứ tự (V10, mục VII):

1. Hào động (`dong: true`).
2. Hào lâm Thế hoặc Ứng, nếu hợp câu hỏi.
3. Hào có "bệnh" rõ: tuần không, nguyệt phá, nhật phá, nhập mộ, ám động.
4. Hào có lực rõ (`vuong_suy.muc` cao hơn).
5. Hào gần hoặc có quan hệ trực tiếp với Thế.

Ghi: các hào cùng loại, hào được chọn, lý do, vai trò hào còn lại. Câu hỏi so sánh nhiều đối tượng thì mỗi hào có thể đại diện một đối tượng.

## 5. Dụng thần không hiện (phục tàng)

`de_xuat.lua_chon[].hao` rỗng và `phuc_than` có phần tử: lấy phục thần trong `phuc_than[]` cùng `luc_than`.

- Đọc `quan_he_phi_phuc`: Phi sinh phục là được che chở, dễ lộ; Phi khắc phục là bị áp chế; Phục sinh phi là tiết khí, khó chủ động; Phục khắc phi là có lực bứt ra nếu đủ vượng; Tỷ hòa thì tùy vượng suy.
- Đọc `vuong_suy.muc` của phục thần ("Phục hữu dụng" hay "Phục vô dụng") và `trang_thai`.
- Phục thần dùng được khi vượng, được nhật nguyệt sinh, hoặc phi thần yếu, bị xung khắc (nhãn "Phi thần suy yếu, phục dễ xuất"). Vô dụng khi hưu tù, bị nguyệt xung, bị phi thần vượng khắc, lâm không phá mà yếu.
- Nếu cả `hao` và `phuc_than` đều rỗng: báo dữ liệu không đủ, dùng Thế và Ứng, hạ độ tin cậy. Không tự dựng phục thần.

## 6. Hệ dụng, nguyên, kỵ, cừu, nhàn

- Nguyên thần, kỵ thần, cừu thần: lấy đúng từ `de_xuat.lua_chon[]` (`nguyen_than`, `ky_than`, `cuu_than`). Khi tự chọn dụng thần khác bảng, dùng vòng lục thân: lục thân sinh dụng là nguyên, khắc dụng là kỵ, sinh kỵ là cừu. Vòng sinh của lục thân: Phụ Mẫu sinh Huynh Đệ, Huynh Đệ sinh Tử Tôn, Tử Tôn sinh Thê Tài, Thê Tài sinh Quan Quỷ, Quan Quỷ sinh Phụ Mẫu.
- Tìm các hào mang từng lục thân đó trong `hao[]` (theo `luc_than`) và đọc trạng thái của chúng.
- Nhàn thần tiết khí (V10, mục XXVIII): lục thân được dụng thần sinh ra. Ví dụ dụng là Thê Tài thì Quan Quỷ tiết khí Tài. Phải xét kỹ khi hào đó vượng hoặc động, nhất là khi dụng thần đang suy. Công thức nhanh:
  - Dụng vượng, tiết khí yếu hoặc tĩnh: hao nhỏ.
  - Dụng vượng, tiết khí vượng hoặc động: thành nhưng hao nhiều (tiền, sức, thời gian).
  - Dụng suy, tiết khí vượng hoặc động: dụng bị rút lực, khó trọn.
  - Tiết khí động hóa thành kỵ hoặc cừu: việc phụ thành lực cản.
- Hào không thuộc các vai trên là nhàn thần; vẫn xét nếu động, lâm Thế Ứng.
