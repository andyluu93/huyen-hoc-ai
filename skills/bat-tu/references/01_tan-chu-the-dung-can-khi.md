# 01. Tân Chủ, Thể Dụng, căn khí, ý hướng thập thần

## Nguồn gốc

- Chuyển và rút gọn từ `references/01-bin-zhu-ti-yong.md` của repo `bat-tu-manh-phai` (repo riêng của chủ repo này).
- Tri thức phổ biến trong tài liệu Manh Phái: phân Tân (khách, phía ngoài) và Chủ (phía mình), Thể (ta và công cụ của ta) và Dụng (thứ ta muốn lấy), không định tốt xấu bằng thân vượng nhược, thiên can là hư, địa chi là thực, lộc và nguyên thân.
- Quy ước biên soạn của bản cũ (chưa đối chiếu sách gốc trong phiên này): bảng 5 tầng Tân Chủ, thứ tự tầng căn khí, danh sách ý hướng của từng thập thần.
- Đã sửa khi chuyển: bỏ lời khẳng định tuyệt đối ("chắc chắn", "tuyệt đối không thành công"); thêm đối chiếu với trường JSON; quy định ưu tiên kết quả engine khi khác với suy luận theo bảng.

## Quy tắc dùng tệp này

Tệp này giúp diễn giải trường JSON, không dùng để tự phán bàn. Khi suy luận theo bảng dưới khác với `phan_ban` của engine, theo engine và có thể nêu điểm khác như một lưu ý.

## 1. Tân Chủ theo tầng

Tân Chủ là quan hệ theo ngữ cảnh, không phải nhãn cố định.

| Tầng | Phía mình (Chủ) | Phía ngoài (Tân) | Dùng khi luận |
|---|---|---|---|
| 1 | Can ngày | 7 chữ còn lại | Ý chí cá nhân hướng về đâu |
| 2 | Trụ ngày | Trụ năm, tháng, giờ | Bản thân và gia đình riêng |
| 3 (chuẩn của engine) | Trụ ngày + trụ giờ | Trụ năm + trụ tháng | Của mình, hậu vận, con cái so với gia đình gốc, xã hội, cơ quan, thị trường |
| 4 | Nguyên cục | Đại vận, lưu niên | Cấu trúc gốc so với bối cảnh thời vận |
| 5 | Chi ngày (cung vợ chồng) là nửa chủ nửa khách | Các trụ khác tác động vào chi ngày | Người phối ngẫu ở trong nhà nhưng từ ngoài vào |

Engine dùng tầng 3: `quy_thuoc` và `huong_lam_cong` trong `phan_ban` đã tính theo tầng này.

Gợi ý diễn giải (xu hướng, không phải luật cứng):
1. **Tài, Quan ở phía mình** có làm công thu giữ: dễ thành của mình. Ở phía mình mà không làm công: có trước mắt nhưng chưa chắc giữ lâu.
2. **Tài, Quan ở phía ngoài**: là tài nguyên của xã hội, tổ chức. Muốn thành của mình thì phía mình phải làm công (hợp về, chế, thu vào mộ khố, hóa về). Xem `quy_thuoc.ket_qua`.
3. **Phía mình bị phía ngoài phá**: chữ của mình (lộc, ấn, chi ngày) bị xung, xuyên mà không có cứu thì dễ hao tổn, bị chèn ép. Chỉ nói khi quan hệ đó có trong `quan_he_nguyen_cuc`.

## 2. Thể và Dụng

Trong Manh Phái, "Dụng" là thứ muốn lấy, khác "Dụng Thần" của Tử Bình.

- Thiên về Thể: nhật chủ, lộc, dương nhận, Tỷ Kiên, Kiếp Tài, Chính Ấn, Thiên Ấn (bản thân, sức lực, học thức, vốn, đồng đội, chỗ dựa).
- Thiên về Dụng: Chính Tài, Thiên Tài, Chính Quan, Thất Sát (tiền, tài sản, khách hàng, chức vụ, quyền, người phối ngẫu).
- Trung gian: Thực Thần (thiên về Thể: tài hoa, kỹ năng), Thương Quan (có thể là công cụ sắc bén hoặc là Dụng).

Thể Dụng đổi theo từng đường làm công. Ví dụ: trong "Thực Thương sinh Tài", Thực Thương là công cụ, Tài là mục tiêu; trong "Ấn chế Thực Thương", Ấn là công cụ, Thực Thương lại là đối tượng bị chế. Với JSON: `chu_the` là phía công cụ, `doi_tuong` là phía mục tiêu.

**Liên thể.** Khi can ngày ngồi trên lộc của chính nó (Giáp Dần, Ất Mão, Bính Tỵ, Đinh Ngọ, Canh Thân, Tân Dậu, Nhâm Hợi, Quý Tý), trên ấn, hoặc trên thực thần cùng khí, can và chi ngày gắn liền như một thân. Nếu `quan_he_nguyen_cuc` có xung, xuyên chạm chi ngày đó thì coi là điểm cần lưu ý cho bản thân; viết thành xu hướng, không phán biến cố.

## 3. Ý hướng của thập thần

Một thập thần đổi nghĩa theo việc nó đang sinh, khắc, hợp ai (xem `ten` và `doi_tuong` của đường làm công chứa nó):

- **Thực Thần:** sinh Tài thì là cách kiếm tiền bằng sản phẩm, dịch vụ; chế Sát thì là kỹ năng chuyên sâu, kiểm soát rủi ro; tiết tú (không sinh, không chế) thì là nghệ thuật, giảng dạy, thưởng thức.
- **Thương Quan:** chế Quan thì là tự chủ, thách thức khuôn phép, kiểm tra, tranh biện; hợp Sát thì dùng tài trí thu phục quyền lực; sinh Tài thì là kinh doanh sáng tạo, công nghệ, truyền thông.
- **Thất Sát:** có chế hoặc có hóa thì là năng lực gánh áp lực, lãnh đạo, xử lý khủng hoảng; không chế không hóa mà áp sát nhật chủ thì là áp lực nặng.
- **Chính Ấn, Thiên Ấn:** hóa Sát thì biến áp lực thành uy tín, chức danh; chế Thực Thương thì quản lý bằng kỷ luật, quy trình; bị Tài khắc thì thực dụng, đổi chữ nghĩa, nhà đất lấy dòng tiền.
- **Tỷ Kiên, Kiếp Tài:** có Tài để chế và chế được thì quản lý đội nhóm, điều phối vốn; không có Tài hoặc chế không được thì cạnh tranh nội bộ, hợp tác dễ chia rẽ.

## 4. Hư thực và căn khí

1. **Thiên can là hư, địa chi là thực.** Can không có gốc (`can_khi[i].trang_thai` là "Không gốc (hư thấu)") chủ ý nghĩ, danh nghĩa, kế hoạch; thường cần vận hoặc năm đưa chi tương ứng tới mới thành việc thật. Tài, Quan ở chi là tài sản, quyền có thực.
2. **Thứ tự sức gốc** (mạnh đến yếu): gốc trực tiếp dưới chân (lộc, đế vượng, bản khí cùng trụ); trường sinh, mộ khố dưới chân; dư khí, trung khí; ngoại viện ở trụ khác (thông lộc từ trụ khác). Engine đã tách: `so_goc_truc_tiep` và `so_ngoai_vien`, kết luận ở `suc` và `du_luc_phat_cong`. Không tự cộng.
3. **Lộc và nguyên thân:** Giáp với Dần, Ất với Mão, Bính và Mậu với Tỵ, Đinh và Kỷ với Ngọ, Canh với Thân, Tân với Dậu, Nhâm với Hợi, Quý với Tý. Can ở một trụ có lộc ở chi trụ khác thì hai nơi thông khí; engine ghi là "Thông lộc" trong `quan_he_nguyen_cuc`. Chỉ dùng cặp có trong JSON.
