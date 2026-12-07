# huyen-hoc-ai

Bộ công cụ và skill cho AI luận **Bát Tự, Tử Vi, Kinh Dịch** theo chuẩn Việt Nam, chia hai lớp:

1. **Lớp tính toán (`lib/`, `cli/`)**: code tất định, cùng đầu vào luôn ra cùng kết quả; không đọc đồng hồ máy, không gọi mạng, không gọi AI. Âm lịch Việt Nam (thuật toán Hồ Ngọc Đức), tiết khí so theo thời điểm tuyệt đối, múi giờ lịch sử theo vùng, giờ mặt trời thực theo nơi sinh.
2. **Lớp luận (`skills/`)**: 3 skill cho AI. AI chỉ luận trên JSON lớp 1 trả về, không tự nhẩm can chi, an sao hay lập quẻ.

## Yêu cầu

Node.js 21 trở lên. Không cần `npm install`.

## Dùng nhanh (dòng lệnh)

```bash
node cli/lich.js     --date 1990-06-15 --time 08:05 --city "Hà Nội"
node cli/bat-tu.js   --date 1990-06-15 --time 08:05 --city "Hà Nội" --gender nam --nam-xem 2026
node cli/tu-vi.js    --date 1990-06-15 --time 08:05 --city "Hà Nội" --gender nam --nam-xem 2026
node cli/kinh-dich.js --phuong-phap mai-hoa-thoi-gian --date 2024-02-10 --time 12:00 --city "Hà Nội"
```

Mỗi lệnh có `--help`. Đầu ra là JSON tiếng Việt có `schema_version`, mảng `canh_bao` và `phuong_an_phu` (giờ Tý, giờ đồng hồ khác giờ mặt trời, tháng nhuận).

## Cài skill cho Claude Code (Windows)

```powershell
powershell -ExecutionPolicy Bypass -File scripts\cai-skill.ps1
```

Script tạo junction `~/.claude/skills/{bat-tu,tu-vi,kinh-dich}` trỏ về thư mục `skills/` của repo, không ghi đè thư mục có sẵn. Cập nhật repo bằng `git pull` là skill cập nhật theo. Gỡ: `cmd /c rmdir "%USERPROFILE%\.claude\skills\bat-tu"` (không dùng `Remove-Item -Recurse` trên junction vì có thể xóa luôn nội dung repo).

Mỗi skill gọi công cụ qua `skills/<môn>/chay.js`; tệp này tự tìm đường dẫn thật nên chạy đúng khi cài bằng junction.

## Kiểm thử

```bash
npm test
```

## Tài liệu

- `docs/01_thiet-ke-he-thong.md`: thiết kế, quyết định đã chốt.
- `docs/02_thang-am-lich-vn-khac-tq.md`: các tháng âm lịch Việt Nam khác Trung Quốc 1968 đến 2100.
- `docs/03_lop-lich.md`: lớp lịch, nguồn, điểm cần xác nhận.
- `docs/04_tu-vi.md`: Tử Vi trường phái Việt, khác biệt với Trung Châu, điểm cần chuyên gia.
- `lib/bat-tu/README.md`, `lib/kinh-dich/README.md`.

## Giấy phép bên thứ ba

- `vendor/zhenyi-bazi/`: Zhenyi-bazi v2.0.2, MIT, ZhenYi (xem `vendor/zhenyi-bazi/LICENSE`, `NGUON.md`).
- `lib/tu-vi/`: quy tắc an sao chuyển từ lasotuvi (doanguyen), MIT (xem `lib/tu-vi/LICENSE-lasotuvi.txt`).

Kết quả chỉ mang tính tham khảo, không thay cho tư vấn y tế, pháp lý, tài chính.
