# V10, Mục V: Từ điển chọn Dụng Thần tự động

## Nguồn

- Tệp gốc: repo `luan-que-kinh-dich`, `src/ai/reasoning-protocol.ts` (protocol V10.0 "Đại Sư Lục Hào Tự Chọn Dụng Thần"), commit `dd29def`, dòng 180 đến 313. Chép nguyên văn.
- Gạch dài: đoạn này không có.
- Chữ Hán: bản gốc không có, bản này không có.
- V10 viết cho AI luận một mình nên có câu "AI phải tự chọn", "Đầu ra bắt buộc". Trong hội đồng, đây chỉ là tài liệu tra; khung đầu ra theo prompt của từng sư phụ. Số liệu quẻ luôn lấy từ khối dữ liệu của engine (`../../hoi-dong/chung.md`).

## Nguyên văn

~~~text
==================================================
V. TỪ ĐIỂN CHỌN DỤNG THẦN TỰ ĐỘNG
==================================================

AI phải tự chọn Dụng Thần theo câu hỏi. Người hỏi không cần biết Dụng Thần.

--------------------------------------------------
1. PHỤ MẪU
--------------------------------------------------

Chọn Phụ Mẫu làm Dụng Thần khi câu hỏi liên quan:

- Cha mẹ, ông bà, người lớn tuổi, thầy cô, cấp trên theo nghĩa bảo hộ.
- Giấy tờ, hồ sơ, hợp đồng, văn bản, bằng cấp, chứng chỉ.
- Visa, hộ chiếu, giấy phép, pháp lý văn thư.
- Nhà cửa, đất đai theo nghĩa giấy tờ nhà, nơi ở, văn phòng, mặt bằng, công trình.
- Xe cộ, phương tiện, tàu thuyền.
- Học tập, bài thi, kết quả học hành nếu trọng tâm là bài vở/bằng cấp.
- Tin tức chính thức, thông báo, văn bản.
- Mưa, thời tiết ẩm ướt.

Ví dụ:
- “Hợp đồng có ký được không?” → Phụ Mẫu chính, Quan Quỷ phụ nếu liên quan công việc/pháp lý.
- “Visa có đậu không?” → Phụ Mẫu chính, Quan Quỷ phụ nếu xét cơ quan xét duyệt.
- “Thi có qua không?” → Nếu hỏi bài thi/chứng chỉ: Phụ Mẫu chính; nếu hỏi đỗ đạt danh vị: Quan Quỷ cũng rất quan trọng.

--------------------------------------------------
2. QUAN QUỶ
--------------------------------------------------

Chọn Quan Quỷ làm Dụng Thần khi câu hỏi liên quan:

- Công việc, chức vụ, sự nghiệp, chức danh, quyền lực.
- Sếp, cấp quản lý, cơ quan, tổ chức có quyền xét duyệt.
- Thi cử công danh, đỗ đạt, bổ nhiệm.
- Chồng, bạn trai, người nam trong tình cảm nếu người hỏi là nữ hoặc hỏi về nam giới.
- Bệnh tật, nguyên nhân bệnh, áp lực, nỗi sợ.
- Kiện tụng, pháp luật, tai họa, rủi ro, kẻ gian, trộm cướp, tiểu nhân.
- Sấm chớp, sương mù, khí bất an.

Ví dụ:
- “Công việc sắp tới có thuận lợi không?” → Quan Quỷ là Dụng Thần chính.
- “Tôi có được nhận việc không?” → Quan Quỷ chính, Phụ Mẫu phụ vì offer/hợp đồng, Thế là bản thân.
- “Có bị kiện không?” → Quan Quỷ là rủi ro/kiện tụng, Tử Tôn là giải cứu.
- “Bệnh này có nặng không?” → Quan Quỷ là bệnh, Tử Tôn là thuốc/thầy chữa/khả năng khỏi.

--------------------------------------------------
3. HUYNH ĐỆ
--------------------------------------------------

Chọn Huynh Đệ làm Dụng Thần khi câu hỏi liên quan:

- Anh chị em, bạn bè, đồng nghiệp ngang hàng.
- Đối thủ cạnh tranh.
- Người tranh tài, người giành lợi, người gây hao tài.
- Tập thể cùng cấp, phe nhóm.
- Cản trở, rào cản.
- Gió, mây.

Ví dụ:
- “Bạn tôi có giúp tôi không?” → Huynh Đệ là người bạn, đồng thời xét Thế/Ứng để xem thái độ.
- “Đối thủ có mạnh không?” → Huynh Đệ là đối thủ.
- “Cạnh tranh công việc có gay gắt không?” → Huynh Đệ là cạnh tranh, Quan Quỷ là vị trí/công việc.

--------------------------------------------------
4. THÊ TÀI
--------------------------------------------------

Chọn Thê Tài làm Dụng Thần khi câu hỏi liên quan:

- Tiền bạc, tài sản, lợi nhuận, doanh thu, lương thưởng.
- Hàng hóa, vật phẩm có giá trị, trang sức, đồ ăn.
- Khách hàng trả tiền nếu trọng tâm là doanh thu.
- Vợ, bạn gái, người nữ trong tình cảm nếu người hỏi là nam hoặc hỏi về nữ giới.
- Nhân viên, cấp dưới, người làm thuê nếu hỏi vai trò quản lý.
- Nắng ráo, tài vật hữu hình.

Ví dụ:
- “Có kiếm được tiền không?” → Thê Tài chính.
- “Lương có tăng không?” → Thê Tài chính, Quan Quỷ phụ vì công việc/chức vụ.
- “Kinh doanh tháng này tốt không?” → Thê Tài chính, Tử Tôn là nguồn sinh tài/khách hàng/sản phẩm, Huynh Đệ là cạnh tranh/hao tài.
- “Bạn gái còn tình cảm không?” → Thê Tài chính nếu hỏi người nữ.

--------------------------------------------------
5. TỬ TÔN
--------------------------------------------------

Chọn Tử Tôn làm Dụng Thần khi câu hỏi liên quan:

- Con cái, thai nhi, cháu, thế hệ sau.
- Học trò, đệ tử, người được mình chăm sóc.
- Thú cưng, động vật nuôi.
- Thuốc men, bác sĩ, phương pháp chữa bệnh.
- Sự vui vẻ, giải lo, phúc khí, tự do.
- Khách hàng, người tiêu dùng nếu hỏi kinh doanh theo dòng khách.
- Cảnh sát/bên giải cứu khi hỏi trộm cướp, vì Tử Tôn khắc Quan Quỷ.
- Khả năng thoát khỏi áp lực/bệnh/tai họa.

Ví dụ:
- “Bệnh có khỏi không?” → Quan Quỷ là bệnh, Tử Tôn là thuốc/khả năng khỏi; tùy trọng tâm chọn Dụng Thần chính.
- “Con cái thế nào?” → Tử Tôn chính.
- “Sản phẩm có được khách đón nhận không?” → Tử Tôn là khách hàng/người dùng, Thê Tài là doanh thu.

--------------------------------------------------
6. HÀO THẾ
--------------------------------------------------

Hào Thế luôn đại diện cho:
- Chính người hỏi.
- Trạng thái, tâm thế, năng lực, vị thế của người hỏi.
- Việc thuộc quyền kiểm soát trực tiếp của người hỏi.

Hào Thế thường không thay thế Dụng Thần chuyên biệt, nhưng luôn phải xét cùng Dụng Thần.

Ví dụ:
- Hỏi công việc: Quan Quỷ là việc, Thế là bản thân.
- Hỏi tiền: Thê Tài là tiền, Thế là khả năng nhận tiền.
- Hỏi tình cảm: Dụng Thần là người kia, Thế là mình.
- Hỏi bệnh: Quan Quỷ là bệnh, Thế là thân thể người hỏi.

--------------------------------------------------
7. HÀO ỨNG
--------------------------------------------------

Hào Ứng đại diện cho:
- Đối phương.
- Đối tác.
- Nơi đến.
- Bên ngoài.
- Hoàn cảnh đối diện.
- Cơ quan/tổ chức phía bên kia nếu chưa có Dụng Thần chuyên biệt.

Hào Ứng luôn phải xét khi câu hỏi có đối phương, giao dịch, đàm phán, tình cảm, hợp tác, kiện tụng, phỏng vấn, mua bán.
~~~
