# Thiết kế hệ thống huyen-hoc-ai

Ngày lập: 07/12/2026. Anh duyệt: repo riêng tư `andyluu93/huyen-hoc-ai`, 3 skill riêng (Bát Tự, Tử Vi, Kinh Dịch) dùng chung lớp lịch.

## Nguyên tắc

1. **Hai lớp tách bạch.** Lớp 1 (code) tính toán tất định: cùng đầu vào luôn ra cùng đầu ra, không đọc đồng hồ máy, không gọi mạng, không gọi AI. Lớp 2 (skill cho AI) chỉ luận trên JSON lớp 1 trả về; cấm AI tự nhẩm can chi, tiết khí, an sao, lập quẻ.
2. **Chuẩn Việt Nam.** Âm lịch Việt Nam (thuật toán Hồ Ngọc Đức), múi giờ lịch sử theo vùng, tiết khí so theo thời điểm tuyệt đối (UTC), giờ mặt trời thực theo kinh độ nơi sinh.
3. **Không phụ thuộc gói ngoài lúc chạy.** JavaScript ESM thuần, Node.js >= 20, chạy `node cli/<mon>.js` không cần `npm install`. Thư viện bên thứ ba (Zhenyi-bazi, iztro) được vendor kèm LICENSE trong `vendor/`.
4. **Đầu ra JSON tiếng Việt có `schema_version`**, không chứa chữ Hán, không có trường thời gian chạy (`generated_at`).
5. **Mọi điểm chưa chắc phải hiện ra trong JSON** (mảng `canh_bao`), ví dụ giờ sinh sát ranh giới canh giờ hoặc tiết khí, múi giờ lịch sử chưa xác nhận.

## Quyết định đã chốt (anh duyệt 07/12/2026)

1. **Giờ Tý:** mặc định đổi ngày lúc 00:00; người sinh 23:00 đến 00:59 luôn được in thêm phương án đổi ngày lúc 23:00 để AI hỏi sự kiện quá khứ rồi chốt.
2. **Loại giờ:** mặc định dùng giờ mặt trời thực theo kinh độ nơi sinh; khi giờ đồng hồ và giờ mặt trời thực rơi vào hai canh giờ khác nhau thì in cả hai phương án.
3. **Đóng gói:** một repo, 3 skill riêng (Bát Tự, Tử Vi, Kinh Dịch), repo riêng tư.

## Cấu trúc thư mục

```
huyen-hoc-ai/
├── lib/
│   ├── lich/          # lớp lịch dùng chung (giai đoạn 1)
│   ├── bat-tu/        # bọc engine Zhenyi + chuẩn hóa VN (giai đoạn 2)
│   ├── kinh-dich/     # engine Lục Hào, Mai Hoa (giai đoạn 2)
│   └── tu-vi/         # bọc iztro + cấu hình trường phái VN (giai đoạn 3)
├── vendor/            # mã bên thứ ba, giữ nguyên LICENSE
├── cli/               # lich.js, bat-tu.js, kinh-dich.js, tu-vi.js
├── skills/
│   ├── bat-tu/SKILL.md (+ references/)
│   ├── tu-vi/SKILL.md
│   └── kinh-dich/SKILL.md
├── tests/             # node --test; bộ ca chuẩn có nguồn
└── docs/
```

## Lớp lịch `lib/lich/` (giai đoạn 1): API

Tất cả hàm thuần, nhận số, trả object; thời điểm biểu diễn bằng Julian Day (UT) hoặc ISO có offset.

| Module | Hàm | Mô tả |
|---|---|---|
| `am-lich.js` | `duongSangAm(y,m,d,tz)`, `amSangDuong(y,m,d,nhuan,tz)` | Thuật toán Hồ Ngọc Đức, tham số `tz` (giờ của kinh tuyến lập lịch). Hàm bao `tzLichAm(namDuong, vung)` chọn 8 cho năm trước 1968, 7 từ 1968; vùng `nam` giai đoạn 1968 đến 1975 cần xác nhận (mặc định 7, ghi cảnh báo) |
| `tiet-khi.js` | `thoiDiemTietKhi(nam, chiSo)` trả JD UT; `danhSachTietKhi(nam)` | Thuật toán thiên văn (Meeus, có nhiễu động và ΔT), sai số mục tiêu dưới 2 phút trong 1900 đến 2100. Đối chiếu bằng bảng chuẩn có nguồn |
| `mui-gio.js` | `offsetLichSu(ngayGio, vung)` | Dùng `Intl` với `Asia/Bangkok` cho miền Bắc (bắc vĩ tuyến 17) và `Asia/Ho_Chi_Minh` cho miền Nam; trả offset phút và cờ `chua_chac` cho giai đoạn trước 1955 |
| `gio-mat-troi.js` | `gioMatTroiThuc(jdUT, kinhDo)` | Giờ địa phương trung bình + phương trình thời gian |
| `can-chi.js` | `canChiNam/Thang/Ngay/Gio(...)` | Năm, tháng theo tiết khí (Lập Xuân, các tiết lệnh) so trên UT; ngày theo JD địa phương; giờ theo khẩu kính truyền vào (`doi_ngay`: `00:00` hoặc `23:00`) |
| `dia-danh.js` + `dia-danh.json` | `timDiaDanh(ten)` | 63 tỉnh cũ + 34 tỉnh mới (từ 07/2025) và các thành phố chính; khớp không dấu; có nhiều ứng viên thì trả danh sách, không tự chọn; mỗi mục có kinh độ, vĩ độ, vùng múi giờ |

CLI `cli/lich.js --date 1990-06-15 --time 08:05 --city "Hà Nội"` trả JSON: dương lịch, âm lịch VN (có tháng nhuận), offset múi giờ đã dùng, giờ mặt trời thực, tứ trụ can chi, tiết khí gần nhất trước và sau (giờ VN và UT), khoảng cách tới ranh giới canh giờ và tiết khí, `canh_bao`.

## Bộ test chuẩn tối thiểu (giai đoạn 1)

| Ca | Kỳ vọng | Nguồn |
|---|---|---|
| Mùng 1 Tết Ất Sửu | 21/01/1985 (lịch VN); lịch TQ 20/02/1985 | Wikipedia "Vietnamese calendar" |
| Mùng 1 Tết Đinh Hợi | 17/02/2007 (VN), 18/02/2007 (TQ) | RFA 07/02/2007; Nhân Dân |
| Tết 1968 | 29/01/1968 (miền Bắc, UTC+7) | Wikipedia |
| Tết 2030, 2053 | VN sớm hơn TQ 1 ngày | Nhân Dân |
| Năm 1987 | VN nhuận tháng 7 (TQ nhuận tháng 6) | So thuật toán HND tz=7 với tz=8 |
| Lập Xuân 2024 | 04/02/2024 15:27 giờ VN (08:27 UT) | Đài thiên văn; đối chiếu tối thiểu 2 nguồn |
| Sinh 04/02/2024 15:40 Hà Nội | Năm Giáp Thìn, tháng Bính Dần | Suy từ Lập Xuân |
| Sinh 15/06/1970 00:30 Hà Nội | Offset +07:00 | tzdata Asia/Bangkok |
| Sinh 15/06/1970 00:30 Sài Gòn | Offset +08:00 | tzdata Asia/Ho_Chi_Minh |

Thêm: so khớp toàn bộ ngày mùng 1 các tháng 1900 đến 2100 giữa `amSangDuong(tz=7)` và một bản port HND độc lập (ví dụ dữ liệu từ lunar-vn) nếu có; liệt kê các tháng lịch VN khác lịch TQ để làm tài liệu.

## Giai đoạn sau (tóm tắt)

- **Giai đoạn 2:** Bát Tự: vendor `engine/dist` của Zhenyi-bazi v2.0.2 (MIT), đưa vào ngày dương đã quy về đúng thời điểm và offset, truyền `options.now` theo `--year`, xuất JSON gọn tiếng Việt. Kinh Dịch: chuyển `src/engine` của repo `luan-que-kinh-dich` sang JS, sửa lỗi tháng tiết khí, bổ sung quẻ hỗ, Tuyệt, Hóa Không/Phá, tuần không hào biến; test đủ 64 quẻ đối chiếu ichingshifa.
- **Giai đoạn 3:** Tử Vi: vendor iztro (MIT), nạp bảng Tứ Hóa theo sách Việt, đưa ngày âm lịch VN vào; đối chiếu lasotuvi.
- **Giai đoạn 4:** 3 skill, mỗi skill: hỏi đủ đầu vào, gọi CLI, luận theo quy trình, trích dẫn trường JSON, giới hạn an toàn.
