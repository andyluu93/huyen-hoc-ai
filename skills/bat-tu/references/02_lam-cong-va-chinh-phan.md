# 02. Làm công, Tặc Bổ, hiệu suất, chính phản cục, quy thuộc

## Nguồn gốc

- Chuyển và rút gọn từ `references/02-zuo-gong-structure.md` của repo `bat-tu-manh-phai` (repo riêng của chủ repo này).
- Tri thức phổ biến trong tài liệu Manh Phái: lá số được đọc qua "làm công" (chữ nào dùng công cụ gì để lấy thứ gì), các dạng chế, hóa, sinh tiết, hợp, mộ; khái niệm Tặc thần, Bổ thần; công thần và phế thần; chính cục, phản cục; thành quả về ai.
- Quy ước biên soạn của bản cũ (chưa đối chiếu sách gốc trong phiên này): thứ tự 6 bước nhập thủ, bảng xếp hạng hiệu suất 4 bậc, các ví dụ nghề nghiệp đi kèm từng cấu trúc.
- Đã sửa khi chuyển: kết quả làm công lấy từ `phan_ban` của engine, không tự dò lại; bỏ ám hợp giữa hai địa chi (engine không xuất); bỏ các câu khẳng định tuyệt đối về giàu sang, đổ vỡ.

## Quy tắc dùng tệp này

Engine đã chạy dò đường làm công. AI dùng tệp này để **giải thích** kết quả bằng lời thường, không chọn lại chủ công. Nếu thấy cách đọc theo tệp này khác engine, ghi là lưu ý ở phần căn cứ, kết luận vẫn theo engine.

## 1. Thứ tự nhìn lá số (để diễn giải)

Dùng thứ tự này để sắp xếp lời giải thích, không để thay engine:

1. Can ngày có hợp không (thiên can ngũ hợp chạm "Can ngày" trong `quan_he_nguyen_cuc`).
2. Can ngày có sinh ra Thực Thương ở can tháng, can giờ không.
3. Toàn cục có thành thế không (`khi_the.the_troi`).
4. Chi ngày đang làm gì với các chi khác. Khi chi ngày làm công lớn, công của chi ngày là chính; hợp của can ngày chỉ là ý hướng bề mặt.
5. Lộc, Tỷ Kiếp, Ấn ở phía mình có làm công không. Chỉ dựa vào lộc, Kiếp đơn lẻ thường là làm bằng sức lực, tầng bậc khó lớn.
6. Không có đường làm công nổi bật (`chu_cong` là `null`, hoặc loại "Tượng pháp bổ trợ", hoặc trạng thái chỉ "Mới ở mức ý hướng"): không ép ra cách cục; chuyển sang tượng (tệp 04), cung vị và nhịp vận.

## 2. Năm dạng làm công (khớp trường `loai`)

| `loai` | Nghĩa đời thường | Ví dụ tên cấu trúc |
|---|---|---|
| Chế dụng | Dùng công cụ của mình khống chế thứ muốn lấy; thường hiệu quả mạnh | Thực Thương chế Sát, Thương Quan chế Quan, Tỷ Kiếp chế Tài, Ấn chế Thực Thương, Tài chế Ấn, X thành thế chế Y |
| Hóa dụng | Chuyển áp lực thành uy tín, chức danh qua một chữ đứng giữa | Sát Ấn tương sinh, Quan Ấn tương sinh |
| Sinh dụng, Tiết dụng | Dùng tài năng, sản phẩm tạo giá trị; ôn hòa, ít đối đầu | Thực Thương sinh Tài, Thực Thương tiết tú |
| Hợp dụng | Lấy bằng kết nối, liên minh, đàm phán | Chủ vị hợp Tài, Chủ vị hợp Quan, Thương Quan hợp Sát |
| Mộ dụng | Thu vào kho rồi chờ mở kho | X nhập khố Y (ứng viên) |
| Làm công phức hợp | Kết hợp nhiều dạng | |

Diễn giải nghề nghiệp từng cấu trúc (xu hướng, chọn theo hoàn cảnh người dùng):
- Thực Thương chế Sát: chuyên môn sâu giải bài toán khó, quản trị rủi ro, pháp lý, y khoa, kỹ thuật lõi.
- Thương Quan chế Quan: tự làm chủ, chuyên gia độc lập, kiểm tra, tranh biện. Chế không sạch thì dễ va chạm quy tắc.
- Tỷ Kiếp chế Tài: dùng sức, đội nhóm, quan hệ để nắm tài nguyên; thương mại, môi giới, điều phối vốn. Chế không gọn thì dễ tranh chấp chia lợi.
- Ấn chế Thực Thương: kỷ luật, học vấn, quy trình để quản lý người và ý tưởng; tổ chức lớn, đào tạo, quản trị.
- Tài chế Ấn: dùng tiền, tư duy thực dụng để nắm tài sản, giấy phép, nhà đất.
- Sát Ấn, Quan Ấn tương sinh: hợp tổ chức, hệ thống; hiệu quả phụ thuộc chữ Ấn đứng giữa có gốc không (`can_khi`).
- Thực Thương sinh Tài: tạo dòng tiền bằng sản phẩm, kỹ năng, thương hiệu; tầng bậc phụ thuộc Tài có về phía mình không (`quy_thuoc`).
- Thực Thương tiết tú: chuyên gia, nghệ thuật, giảng dạy, truyền thông, sáng tạo nội dung.
- Hợp dụng: kết nối, liên minh, hợp đồng; hợp kéo Tài, Quan từ phía ngoài về phía mình.
- Mộ dụng: tích lũy, kho; cần vận mở kho (xem tệp 03). Engine để ở mức "ứng viên" thì nói là chưa chắc.

## 3. Tặc thần, Bổ thần

Áp dụng khi `khi_the.the_troi` khác `null` (có hành thành thế và `hanh_bi_che`).

- Tặc thần: chữ thuộc `hanh_bi_che`, thứ cần bị chế.
- Bổ thần: phe thành thế đứng ra chế.
- Xu hướng: vận, năm đưa Tặc thần tới mà phe thế đủ lực chế thì thường là thời điểm đắc lợi; Tặc quá mạnh so với phe thế thì dễ trắc trở; có thế mà không có Tặc thì chờ vận đưa tới.
- Chỉ nói khi `dan_dong` hoặc `quan_he_tue_van` (bản đầy đủ) cho thấy vận, năm chạm đúng chữ đó. Không tự suy năm.

## 4. Hiệu suất và tầng bậc

Bảng hiệu suất của bản cũ (quy ước biên soạn, dùng để diễn giải, không để chấm điểm thay engine):

| Bậc | Cơ chế | Đặc điểm |
|---|---|---|
| 1 | Hợp chế | Thu phục êm, ít hao tổn |
| 2 | Xung chế, hình chế, mở kho | Lực mạnh, có bước ngoặt, nhiều biến động |
| 3 | Xuyên chế | Nhanh, sắc nhưng dễ để lại tổn thương |
| 4 | Khắc đơn thuần | Chậm, vất vả |

Ba điểm định tầng (diễn giải):
1. Chế sạch hay không sạch: đối tượng bị chế còn được chữ khác sinh trợ thì thành quả có tì vết.
2. Hướng làm công: `huong_lam_cong` nghịch hướng (phía ngoài đổ về phía mình) thường quy mô lớn hơn thuận hướng (tự mình đi lấy). Đây là quy ước của bản cũ; viết là xu hướng.
3. Công thần, phế thần: chữ nằm trong `chu_the`, `doi_tuong` của các đường làm công là công thần; chữ không tham gia đường nào là phế thần. Nhiều công thần, ít phế thần thì cục rõ ràng.

Cấp `L0` đến `L5`, `diem_xep_hang` chỉ dùng để so trong cùng lá số. Không quy ra thu nhập, chức vụ, "tỷ phú".

## 5. Chính cục, phản cục, quy thuộc

- `chinh_phan` là "Chính cục": ý hướng can ngày, việc làm của chi ngày, khí thế cùng chiều; nỗ lực đúng hướng dễ ra kết quả.
- "Phản cục": các phần kéo ngược nhau; dễ tự làm khó mình, lên rồi dễ chững. Viết thành điểm cần tự nhận biết, không phán sụp đổ.
- "Nửa chính nửa phản", "Chưa định chính phản": nói đúng như vậy, không tự chọn.

Quy thuộc (`quy_thuoc.ket_qua`), diễn giải:
- Quy chủ hoàn toàn, chủ yếu quy chủ: thành quả về tay mình, dễ tích lũy riêng.
- Chủ và khách cùng hưởng: hợp tác chia lợi, phụ thuộc hệ thống, đối tác.
- Chủ yếu thuộc khách, thuộc khách: công sức lớn nhưng thành quả phần nhiều thuộc tổ chức, gia đình, đối tác; hợp làm trong hệ thống hưởng lương, thưởng hơn là tự ôm rủi ro.
- Luôn kèm `quy_thuoc.do_tin_cay`. Độ tin cậy "Trung bình" hoặc "Thấp" thì nói là nhận định mềm.
