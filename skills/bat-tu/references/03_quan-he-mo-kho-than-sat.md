# 03. Hợp, xung, xuyên, hình, phá, mộ khố, thần sát

## Nguồn gốc

- Chuyển và rút gọn từ `references/03-xing-chong-chuan-mu.md` của repo `bat-tu-manh-phai` (repo riêng của chủ repo này).
- Tri thức phổ biến trong tài liệu Manh Phái: quan hệ tác động quan trọng hơn vượng suy; kề nhau mạnh hơn cách trụ; bốn chi Thìn Tuất Sửu Mùi là mộ khố; xuyên (lục hại) được coi trọng; xung có thể mở kho.
- Quy ước biên soạn của bản cũ (chưa đối chiếu sách gốc trong phiên này): 5 sắc thái của hợp, 3 sắc thái của xung, bảng tượng của từng cặp xuyên, danh sách thần sát trọng yếu.
- Đã sửa khi chuyển:
  - Bỏ mục "ám hợp chuẩn Dần Sửu, Ngọ Hợi, Mão Thân": engine không xuất ám hợp giữa hai địa chi, nên AI không được nêu.
  - Bỏ "Manh Phái không luận tràn lan 200 thần sát": engine có 78 quy tắc, 59 tên.
  - Tượng sức khỏe, tai nạn của từng cặp xuyên bị bỏ khỏi phần dùng để viết báo cáo; chỉ giữ tượng việc, quan hệ.
  - Thêm bảng nhãn engine để AI dùng đúng tên.

## 1. Chỉ dùng quan hệ có trong JSON

Nguồn duy nhất: `phan_ban.quan_he_nguyen_cuc` (nguyên cục), `phan_ban.tue_van.dan_dong` và bản đầy đủ `phan_ban.tue_van.quan_he_tue_van` (vận, năm). Ghi đúng nhãn engine:

| Nhãn engine | Ghi chú khi diễn giải |
|---|---|
| Thiên can ngũ hợp, Địa chi lục hợp, Tam hợp, Hợp | Xem 5 sắc thái của hợp (mục 3) |
| Can chi ám hợp | Can và chi **cùng một trụ** ám hợp (ví dụ Nhâm Ngọ, Đinh Hợi). Không phải ám hợp giữa hai chi |
| Xung | Xem 3 sắc thái của xung (mục 4) |
| Xuyên (hại) | Mục 5 |
| Hình, Tam hình, Phá | Mục 6 |
| Đồng chữ (phục ngâm) | Hai chữ giống nhau ở hai trụ. Nhấn mạnh chủ đề của trụ đó, viết là xu hướng lặp lại, không phán biến cố |
| Thông lộc, Bán lộc (ứng viên) | Can và lộc ở trụ khác thông khí (tệp 01) |
| Nhập mộ (ứng viên), Nhập mộ, Đại diện mộ khí (ứng viên) | Mục 2 |
| Tàng can thấu xuất, Tàng can hiện hình, Đại diện dư khí (ứng viên) | Can ẩn trong chi lộ ra hoặc có đại diện ở thiên can |

Không có trong JSON thì không nêu: ám hợp giữa hai chi, tự hình, phản ngâm, ám xung. Người dùng hỏi về các khái niệm này thì giải thích lý thuyết và nói rõ engine không kiểm, không áp vào lá số.

## 2. Mộ khố (Thìn, Tuất, Sửu, Mùi)

| Chi | Kho của | Tính chất |
|---|---|---|
| Thìn | Thủy | Thổ ẩm |
| Tuất | Hỏa | Thổ khô nóng |
| Sửu | Kim | Thổ lạnh ẩm |
| Mùi | Mộc | Thổ khô ấm |

Diễn giải (khi JSON có "Nhập mộ" hoặc đường làm công loại Mộ dụng):
1. Chữ vào kho đang mạnh, có gốc: gọi là khố, nơi cất của cải, quyền. Kho cần xung hoặc hình để mở.
2. Chữ vào kho yếu, đơn độc: gọi là mộ, bị khóa, mất tác dụng.
3. Tài, Quan phía ngoài vào kho phía mình (chi ngày, chi giờ): tượng gom tài nguyên về mình. Thể của mình vào kho phía ngoài mà không mở: tượng bị ràng buộc.
4. Xung kho trong nguyên cục không tự động là đã mở kho; cần vận, năm dẫn động.
5. Engine để nhiều quan hệ mộ ở mức "ứng viên". Viết là "có khả năng", không khẳng định.

## 3. Năm sắc thái của hợp (quy ước bản cũ)

Hợp không có một nghĩa. Chọn theo ngữ cảnh, ghi rõ là cách đọc của AI:
1. Hợp giữ: giữ được Tài, Quan, người (kết hôn, giữ tài sản, giữ chức).
2. Hợp động: chữ đang tĩnh bị kéo động (khởi việc mới, có cơ hội).
3. Hợp trói: chữ đang làm công bị giữ chân (việc bị chậm).
4. Hợp đi: chữ bị kéo khỏi chỗ (đổi việc, chia tay, hoặc loại được trở ngại).
5. Hợp mà tổn: bề ngoài hợp, bên trong hành khắc nhau (hợp tác mà chịu thiệt).

## 4. Ba sắc thái của xung (quy ước bản cũ)

1. Xung mở: mở kho đang đóng, hoặc giải hợp đang trói chữ làm công. Thường thuận.
2. Xung động: chữ tĩnh bị lay (di chuyển, đổi nhà, đổi việc).
3. Xung phá: xung gãy gốc, xung vỡ lộc, xung hỏng chữ làm công. Viết là giai đoạn cần thận trọng, không phán đổ vỡ.

## 5. Xuyên (lục hại)

Manh Phái coi trọng xuyên: tác động từ bên trong, bất ngờ, dễ làm rạn quan hệ. Sáu cặp: Tý Mùi, Sửu Ngọ, Dần Tỵ, Mão Thìn, Thân Hợi, Dậu Tuất.

Diễn giải theo chỗ bị chạm (chỉ khi JSON có "Xuyên (hại)" hoặc "Xuyên dẫn động"):
- Xuyên chữ bị chế (đối tượng): một kiểu chế nhanh, sắc nhưng phải trả giá.
- Xuyên lộc, xuyên gốc của nhật chủ: nguồn thu, nền tảng dễ lung lay ở năm dẫn động; khuyên chủ động dự phòng.
- Xuyên chi ngày (cung vợ chồng): dễ có khúc mắc ngầm; khuyên trao đổi thẳng, giữ ranh giới. Không phán ly hôn.

## 6. Hình, phá

- Tý Mão: engine ghi là "Phá". Diễn giải: rạn nứt trật tự, thị phi trong quan hệ.
- Tam hình Dần Tỵ Thân, Sửu Tuất Mùi: biến động mạnh về việc, di chuyển, giấy tờ; Sửu Tuất Mùi còn là hình mở ba kho. Chỉ nói khi JSON có.
- Hai chi giống nhau (Thìn Thìn, Ngọ Ngọ, Dậu Dậu, Hợi Hợi): engine ghi "Đồng chữ (phục ngâm)", không ghi tự hình. Dùng đúng nhãn engine.

## 7. Thần sát

Nguồn: `tu_tru.*.than_sat`, `dai_van[i].than_sat`, `luu_nien.than_sat`. Bộ quy tắc của engine: 78 quy tắc, 59 tên (`than_sat.bo_quy_tac`). Thần sát chỉ bổ trợ tượng, không thắng cấu trúc làm công. Ưu tiên nhóm gắn với thể, cung vị:

- **Lộc Thần:** thân thể, nguồn sống, việc ổn định. Lộc ở phía mình không bị xung, xuyên trong JSON là nền ổn.
- **Dương Nhận:** quyết đoán, dám làm; có chế thì thành năng lực, không chế mà chạm Tài hoặc chi ngày thì dễ tranh chấp.
- **Không Vong (thần sát) và `tuan_khong`:** chữ rơi vào trống thì lực giảm, chậm thành; thường đợi năm gặp đúng chi đó hoặc xung tới. Cách nói năm: xem tệp 05 mục 7 (điền thực).
- **Dịch Mã:** di chuyển, đi xa, đổi việc, buôn bán lưu thông.
- **Đào Hoa, Hồng Diễm Sát:** sức hút, giao tiếp, nghệ thuật, tình cảm. Ở trụ ngày, giờ dễ ứng tình cảm; ở trụ năm, tháng dễ ứng danh tiếng, giao tiếp.
- **Hoa Cái, Thái Cực Quý Nhân:** học thuật, tôn giáo, nghệ thuật, tính độc lập.
- **Cô Thần, Quả Tú, Âm Sai Dương Thác, Cô Loan Sát:** chỉ là tín hiệu phụ cho chuyện vợ chồng muộn hoặc trắc trở; chỉ nhắc khi chi ngày và sao phối ngẫu cùng cho tín hiệu. Một thần sát đơn lẻ không đủ để nói về hôn nhân.

Thần sát có nhiều dị bản giữa các trường phái (ghi chú của engine ở `than_sat.ghi_chu`). Không bổ sung thần sát từ trí nhớ.
