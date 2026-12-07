# 12 cung và tam phương tứ chính

Tri thức phổ thông của Tử Vi Việt Nam (tham khảo cách hiểu phổ biến trong sách của cụ Thái Thứ Lang, cụ Thiên Lương), không chép nguyên văn. Tên cung lấy từ `cung[].ten_cung` của JSON; không tự xếp cung.

## Thứ tự 12 cung

Trên lá số, từ cung Mệnh đi ngược chiều địa chi lần lượt là: Mệnh, Huynh Đệ, Phu Thê, Tử Tức, Tài Bạch, Tật Ách, Thiên Di, Nô Bộc, Quan Lộc, Điền Trạch, Phúc Đức, Phụ Mẫu. (Đi thuận chiều địa chi từ Mệnh thì gặp Phụ Mẫu, Phúc Đức, Điền Trạch...) Chỉ dùng để kiểm, luôn đọc tên cung trong JSON.

## Ý nghĩa từng cung

| Cung | Xem về |
|---|---|
| Mệnh | Bản chất, tính cách, năng lực, khung số cả đời |
| Huynh Đệ | Anh chị em, bạn thân ngang hàng |
| Phu Thê | Vợ chồng, người yêu, cách sống chung |
| Tử Tức | Con cái, học trò, cấp dưới thân cận; cũng được xem về sinh nở |
| Tài Bạch | Cách kiếm tiền, giữ tiền, thái độ với tiền |
| Tật Ách | Sức khỏe, điểm yếu cơ thể theo cách nói của sách, tai ương nhỏ (chỉ tham khảo, không chẩn đoán) |
| Thiên Di | Ra ngoài, đi xa, môi trường xã hội, cách người ngoài nhìn mình |
| Nô Bộc | Bạn bè, đồng nghiệp, cấp dưới, người giúp việc |
| Quan Lộc | Công việc, sự nghiệp, học hành, địa vị |
| Điền Trạch | Nhà cửa, đất đai, tài sản cố định, gia đạo |
| Phúc Đức | Phúc của dòng họ, đời sống tinh thần, sự an vui, tuổi thọ theo sách |
| Phụ Mẫu | Cha mẹ, cấp trên, giấy tờ, học vấn thuở nhỏ |

## Cung Thân

- `cung_than.cu_tai` cho biết Thân đóng ở cung chức nào; chỉ có thể là Mệnh, Phúc Đức, Quan Lộc, Thiên Di, Tài Bạch, Phu Thê.
- Cách hiểu phổ biến: Mệnh nói về bẩm sinh và nửa đời đầu, Thân nói về cách sống, điều mình theo đuổi và nửa đời sau (nhiều sách nói từ khoảng 30 tuổi). Thân cư ở cung nào thì đời người thường gắn nặng với việc của cung đó: Thân cư Quan Lộc thì trọng sự nghiệp, Thân cư Tài Bạch thì trọng tiền bạc, Thân cư Phu Thê thì gắn nhiều với gia đình vợ chồng, Thân cư Thiên Di thì hay ra ngoài, Thân cư Phúc Đức thì trọng đời sống tinh thần và dòng họ, Thân Mệnh đồng cung thì tính cách nhất quán, ít đổi khác.

## Tam phương tứ chính

Muốn xét một cung X, luôn xem cả bốn cung:

1. Cung X (chính cung).
2. Cung xung chiếu: cung đối diện, cách X sáu cung.
3. Hai cung tam hợp: cách X bốn cung về hai phía.

Bốn nhóm tam hợp theo địa chi: **Thân Tý Thìn**, **Dần Ngọ Tuất**, **Tỵ Dậu Sửu**, **Hợi Mão Mùi**.
Sáu cặp xung chiếu: **Tý Ngọ**, **Sửu Mùi**, **Dần Thân**, **Mão Dậu**, **Thìn Tuất**, **Tỵ Hợi**.

Ví dụ cố định theo tên cung (đúng với mọi lá số):

| Cung xét | Xung chiếu | Tam hợp |
|---|---|---|
| Mệnh | Thiên Di | Tài Bạch, Quan Lộc |
| Phúc Đức | Tài Bạch | Phu Thê, Thiên Di |
| Quan Lộc | Phu Thê | Mệnh, Tài Bạch |
| Tài Bạch | Phúc Đức | Mệnh, Quan Lộc |
| Phu Thê | Quan Lộc | Phúc Đức, Thiên Di |
| Tử Tức | Điền Trạch | Phụ Mẫu, Nô Bộc |
| Điền Trạch | Tử Tức | Tật Ách, Huynh Đệ |
| Tật Ách | Phụ Mẫu | Điền Trạch, Huynh Đệ |
| Thiên Di | Mệnh | Phúc Đức, Phu Thê |

Bảng trên là quan hệ tính bằng phép đếm cung, AI được phép dùng để biết phải đọc những cung nào; nội dung sao vẫn đọc từ JSON. Khi nêu "sao X chiếu Mệnh" phải ghi rõ sao X đang ở cung nào.

Trọng số thường dùng: chính cung mạnh nhất, rồi xung chiếu, rồi tam hợp. Sao ở hai cung kề hai bên (giáp) có ảnh hưởng phụ; nhiều sách nhắc các cách giáp như Tả Hữu giáp, Xương Khúc giáp, Kình Đà giáp.

**Nhị hợp (lục hợp)**: Tý Sửu, Dần Hợi, Mão Tuất, Thìn Dậu, Tỵ Thân, Ngọ Mùi. Một số sách dùng thêm quan hệ này; chỉ dùng làm tham khảo phụ.

## Cung vô chính diệu

Cung có `chinh_tinh` rỗng. Cách phổ biến ở Việt Nam: **mượn chính tinh của cung xung chiếu** để luận, nhưng sức yếu hơn so với chính tinh đóng tại cung. Khi luận:

- Nói rõ "cung này không có chính tinh, luận mượn sao từ cung đối diện ở [địa chi]".
- Xem kỹ phụ tinh tại cung và Tuần Triệt; nhiều sách cho rằng Mệnh vô chính diệu gặp Tuần hoặc Triệt, hoặc có cát tinh như Xương Khúc, Tả Hữu, thì lại tốt hơn.
- Mệnh vô chính diệu thường được mô tả là người dễ thích nghi, chịu ảnh hưởng môi trường, đời đầu ít chỗ dựa. Mức độ các sách nói khác nhau: nói như xu hướng.

## Can cung, hành cung

- `hanh_cung` là hành của địa chi cung. Một số người xem so hành cung Mệnh với Bản Mệnh (`ban_menh.hanh`) và hành chính tinh để xem sinh khắc. Đây là bước phụ; sách không thống nhất về trọng số.
- `can_chi` của cung dùng trong một số phép phi hóa (Tứ Hóa theo can cung) của trường phái khác; skill **không** tự phi hóa vì JSON không cung cấp.
