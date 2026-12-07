# Mục lục tài liệu tra V10

Thư mục này chép nguyên văn 6 mục của protocol V10.0 "Đại Sư Lục Hào Tự Chọn Dụng Thần" (repo `luan-que-kinh-dich`, `src/ai/reasoning-protocol.ts`, commit `dd29def`). Đây là tài liệu tra cho sư phụ trong hội đồng và cho bản xem nhanh. Prompt của từng sư phụ đã có sẵn luật lõi; chỉ mở tệp ở đây khi cần chi tiết hơn.

## Tệp

| Tệp | Mục V10 | Dòng gốc | Nội dung |
|---|---|---|---|
| `01_muc-05-tu-dien-chon-dung-than.md` | V | 180 đến 313 | Nghĩa 5 Lục Thân, hào Thế, hào Ứng khi chọn Dụng Thần; ví dụ |
| `02_muc-06-bang-dung-than-18-loai.md` | VI | 314 đến 458 | Bảng Dụng Thần chính và phụ trợ cho 18 loại câu hỏi |
| `03_muc-07-luong-hien.md` | VII | 459 đến 486 | Thứ tự chọn hào đại diện khi Dụng Thần xuất hiện nhiều lần |
| `04_muc-08-phuc-tang.md` | VIII | 487 đến 513 | Dụng Thần không hiện: Phục Thần, Phi Thần, ứng kỳ của Phục Thần |
| `05_muc-27-phan-ngam-phuc-ngam-tam-hinh-phi-phuc-luc-hai.md` | XXVII | 1271 đến 1278 | Phản Ngâm, Phục Ngâm, Tam Hình, Phi Thần và Phục Thần, Lục Hại |
| `06_muc-28-nhan-than-tiet-khi.md` | XXVIII | 1279 đến 1503 | Nhàn Thần tiết khí Dụng Thần: cách xác định, khi nào xét kỹ, logic cát hung, công thức nhanh |

## Sư phụ nào tra tệp nào

| Sư phụ | Tệp nên tra | Dùng cho |
|---|---|---|
| Dụng Thần Sư | `01`, `02`, `03`, `04`, `05` (phần 4), `06` (phần 1, 2, 6) | Chọn Dụng Thần theo loại câu hỏi; Lưỡng Hiện; Phục Tàng và quan hệ Phi Phục; lập Nhàn Thần tiết khí |
| Tượng Quái Sư | `05` (phần 1, 2) | Ý nghĩa quẻ và hào Phản Ngâm, Phục Ngâm |
| Ngũ Hành Vượng Suy Sư | `05` (phần 3, 5), `06` (phần 3, 4) | Tam Hình, Lục Hại; khi nào Nhàn Thần tiết khí phải xét kỹ |
| Thần Sát Sư | `04`, `05` (phần 4) | Phục Thần dùng được hay vô dụng |
| Cát Sĩ, Hung Sĩ | không có tệp riêng | Lập luận dựa trên bài của 4 sư phụ trước |
| Quyết Đoán Sư | `04` (điểm 7), `06` (phần 7, 8, 9, 10) | Ứng kỳ của Phục Thần; công thức nhanh và câu kiểm phản biện về Nhàn Thần tiết khí |
| Đại Sư | không tra | Prompt cấm thêm thông tin ngoài bài của các sư phụ trước |

Bảng trên xếp theo nội dung prompt của từng sư phụ. Đây là gợi ý tra cứu, không phải luật mới.

## Lưu ý khi dùng

1. Mâu thuẫn "Phục khắc Phi". Mục VIII ghi: "Dụng Thần muốn phá vỏ, có lực bứt ra nếu đủ vượng". Mục XXVII ghi: "Gọi là Xuất bạo, điềm xấu đến rất nhanh". Hội đồng theo mục XXVII, vì prompt Dụng Thần Sư cũ đang dùng cách này (Phục khắc Phi: "xuất bạo", xấu đến nhanh). Dòng của mục VIII giữ nguyên văn để đối chiếu, không dùng để luận. Ba quan hệ còn lại (Phi sinh Phục, Phục sinh Phi, Phi khắc Phục) hai mục không mâu thuẫn.
2. V10 viết cho AI luận một mình, nên có các câu "AI phải tự chọn Dụng Thần", "Đầu ra bắt buộc". Trong hội đồng, chỉ Dụng Thần Sư chọn Dụng Thần; khung đầu ra theo prompt của từng sư phụ.
3. Số liệu quẻ luôn lấy từ khối dữ liệu của engine. V10 không thay quy tắc "chỉ đọc, không tính lại" trong `../../hoi-dong/chung.md`.
4. V10 viết chi "Tị"; engine viết "Tỵ". Cùng một chi.
5. Các tệp đã thay ký tự gạch dài bằng dấu hai chấm hoặc dấu phẩy (luật của chủ repo). Mục XXVII bản gốc dính liền một khối; bản ở đây chỉ chèn xuống dòng. Không đổi chữ nào khác.
