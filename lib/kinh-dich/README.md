# lib/kinh-dich

Engine Lục Hào và Mai Hoa, JavaScript ESM thuần, Node.js >= 20, không phụ thuộc gói ngoài. Engine không tự tính lịch: can chi, nguyệt kiến, âm lịch nhận từ lớp `lib/lich/`. Chuyển từ `src/engine/` của repo `luan-que-kinh-dich` (TypeScript), dựng lại bảng 64 quẻ bằng thuật toán Bát cung thay cho bảng chép tay.

## API

```js
import { lapQue, BANG_DUNG_THAN, SCHEMA_VERSION } from './lib/kinh-dich/index.js';

lapQue({
  phuong_phap: 'luc-hao' | 'mai-hoa-thoi-gian' | 'mai-hoa-so',
  hao: ['duong', 'am', 'duong-dong', 'am-dong', ...],    // Lục Hào: 6 giá trị, hào 1 (dưới cùng) trước
  so: [a, b] | [a, b, c],                                // Mai Hoa theo số
  can_chi: {
    nam:   { can, chi },   // tùy chọn, chỉ ghi lại
    thang: { can, chi },   // bắt buộc: nguyệt kiến theo tiết khí
    ngay:  { can, chi },   // bắt buộc
    gio:   { can, chi },   // tùy chọn
  },
  am_lich: { nam_chi, thang, ngay, thang_nhuan? },        // chỉ Mai Hoa theo thời gian dùng
  gio_chi: 'Ngọ',                                        // Mai Hoa; mặc định lấy can_chi.gio.chi
  loai_cau_hoi: 'cau-tai',                               // tùy chọn, khóa trong BANG_DUNG_THAN
  cong_so_gio: true,                                     // Mai Hoa theo số, hai số: có cộng số giờ vào hào động
});
```

Tên can chi Hán Việt có dấu: Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý; Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi (nhận cả "Tị"). Đầu vào sai thì ném `Error` có thông điệp tiếng Việt.

Đầu ra (`schema_version: "kinh-dich/1"`), các khóa chính:

| Khóa | Nội dung |
|---|---|
| `cach_lap` | Phương pháp, quy ước, phép tính Mai Hoa từng bước |
| `nhat_than`, `nguyet_kien`, `tuan_khong` | Can chi, ngũ hành ngày, tháng; hai chi tuần không theo ngày |
| `que_chu`, `que_bien`, `que_ho` | Tên, mã, thượng hạ quái, cung, ngũ hành cung, thế hệ, Thế, Ứng, loại (Lục xung, Lục hợp, Du hồn, Quy hồn) |
| `hao_dong` | Vị trí hào động |
| `hao[]` | Từng hào quẻ chủ: âm dương, động, Thế Ứng, can, chi, ngũ hành, lục thân, lục thần, tuần không, nguyệt phá, nhật xung, ám động, nhật phá, nhập mộ, Trường Sinh theo nhật thần, vượng suy; `bien` cho hào động: can chi, lục thân (theo cung quẻ chủ), tuần không, hóa không, hóa phá, hóa tuyệt, hóa mộ, hồi đầu sinh khắc, hóa tiến thoái, hóa xung, hóa hợp, Trường Sinh |
| `phuc_than[]` | Lục thân vắng, chi phục, hào phi thần, quan hệ phi phục, tuần không, nguyệt phá, vượng suy |
| `tam_hop_cuc[]` | Cục, hành, nguồn của từng chi |
| `phan_ngam[]`, `phuc_ngam[]` | Cấp quái và cấp hào |
| `than_sat[]` | Tên, căn cứ, chi, hào mang chi đó |
| `goi_y_dung_than` | Bảng tra, đề xuất theo `loai_cau_hoi` (dụng, nguyên, kỵ, cừu thần, hào hoặc phục thần) |
| `canh_bao[]` | Điểm cần người luận lưu ý |

Không có trường thời gian chạy; cùng đầu vào luôn ra cùng đầu ra.

## Quy ước

- Bát cung Kinh Phòng: Nhất thế đến Ngũ thế đổi lần lượt hào 1 đến hào 5 của quẻ thuần; Du hồn trả lại hào 4 của Ngũ thế; Quy hồn trả nội quái về quái gốc. Thế: 6, 1, 2, 3, 4, 5, 4, 3; Ứng cách Thế 3 hào.
- Lục thân của hào biến tính theo ngũ hành cung quẻ chủ. `que_bien` ghi cung, Thế Ứng riêng của quẻ biến để tham khảo.
- Phục thần: lục thân vắng trong quẻ chủ, lấy từ quẻ thuần của cung tại cùng vị trí hào. Khớp bảng phục thần của repo cũ ở cả 64 quẻ.
- Mai Hoa theo thời gian: thượng quái = (số năm chi + tháng âm + ngày âm) chia 8; hạ quái = (tổng trên + số giờ chi) chia 8; hào động = tổng đó chia 6; dư 0 lấy 8 hoặc 6. Số chi Tý 1 đến Hợi 12.
- Mai Hoa theo số: số đầu ra thượng quái, số sau ra hạ quái; hào động là (tổng hai số + số giờ) chia 6, hoặc số thứ ba chia 6 nếu có.
- Trường Sinh: chỉ xét ngũ hành, Thổ theo Thủy (sinh tại Thân, mộ Thìn, tuyệt Tỵ).
- Ám động, nhật phá chỉ xét hào tĩnh bị nhật xung; hào động bị nhật xung ghi "Nhật xung hào động".
- Vượng suy: cùng hành với nhật, nguyệt (khác chi) được cộng như đồng hành, trừ khi hai chi xung nhau (ví dụ Thìn gặp tháng Tuất chỉ tính nguyệt phá). Điểm số là thang nội bộ kế thừa từ repo cũ, chỉ để xếp mức, không phải quy tắc trong sách.
- Tam hợp cục: đủ 3 chi từ hào quẻ chủ, hào biến, nhật thần, nguyệt kiến và có ít nhất một hào động tham gia.
- Phản ngâm quái: quái hóa thành quái đối xung theo Hậu Thiên (Càn Tốn, Khảm Ly, Chấn Đoài, Cấn Khôn); phục ngâm quái: quái đổi nhưng nạp chi giữ nguyên (Càn và Chấn). Cấp hào: biến chi xung hoặc trùng chi gốc.
- Thần sát: Quý Nhân, Lộc, Dương Nhận, Văn Xương theo can ngày; Dịch Mã, Đào Hoa, Hoa Cái, Tướng Tinh, Kiếp Sát, Tai Sát, Mưu Tinh theo nhóm tam hợp của chi ngày; Thiên Y, Thiên Hỷ theo nguyệt kiến.

## Sửa so với repo cũ

| Lỗi cũ | Cách sửa |
|---|---|
| Tự tính tháng tiết khí theo ngày cố định | Không tự tính; nhận nguyệt kiến từ lớp lịch |
| Tuần không rỗng do Set spread khi dịch ES5 | Tính trực tiếp hai chi từ can chi ngày; test 4 ngày |
| Ám động áp cả hào động | Chỉ hào tĩnh |
| Tướng Tinh lấy chi kế tiếp chi ngày | Theo tam hợp: Thân Tý Thìn tại Tý, Dần Ngọ Tuất tại Ngọ, Tỵ Dậu Sửu tại Dậu, Hợi Mão Mùi tại Mão |
| Tam hợp không đòi hào động | Bắt buộc có hào động |
| Vượng suy bỏ sót cùng hành khác chi | Thêm mục đồng hành |
| Phục ngâm quẻ so quẻ chủ với quẻ biến (không bao giờ đúng khi có hào động) | So theo nạp chi từng quái |

Bổ sung: quẻ hỗ, tuần không của hào biến, hóa không, hóa phá, hóa tuyệt, Trường Sinh 12 cung, gợi ý dụng thần.

## Kiểm thử

```
node --test "tests/kinh-dich/*.test.js"
```

Trên Node 25 lệnh `node --test tests/kinh-dich/` coi đường dẫn thư mục là tệp và báo lỗi, nên dùng mẫu glob như trên (Node 21 trở lên hỗ trợ glob).

- `bat-cung.test.js`: 64 quẻ so với bảng tĩnh của ichingshifa (cung, ngũ hành cung, thế hệ, Thế, Ứng, can, chi, ngũ hành, lục thân từng hào) và với thuật toán tầm thế quyết, nhận cung quyết, danh sách lục xung, lục hợp của najia.
- `lap-que.test.js`: hai ca đã kiểm theo Tăng San Bốc Dịch (anh cung cấp ngày 07/12/2026) và ca cho từng phần bổ sung, sửa lỗi.
- `fixtures/bat-cung-ichingshifa.json` sinh bằng `fixtures/tao-bang-ky-vong.py` (đọc pickle với Unpickler chặn nạp lớp, không thực thi mã).

## Nguồn tham khảo

| Nguồn | Dùng cho | Ngày tra |
|---|---|---|
| ichingshifa, kentang2017, MIT, https://github.com/kentang2017/ichingshifa, commit 6526fe4, `src/ichingshifa/data.pkl` | Bảng kỳ vọng 64 quẻ | 07/12/2026 |
| najia, bopo, MIT, https://github.com/bopo/najia, commit 9cf1191, `najia/utils.py`, `najia/const.py` | Trọng tài Thế Ứng, cung, lục xung, lục hợp | 07/12/2026 |
| Repo `luan-que-kinh-dich`, `src/engine/` (của chủ repo) | Tên 64 quẻ, bảng phục thần đối chiếu, thần sát, thang điểm vượng suy | 07/12/2026 |
| Tăng San Bốc Dịch | Hai ca kiểm thử (anh đã đối chiếu) | Theo anh cung cấp 07/12/2026 |

Ghi nhận khi đối chiếu: bảng `世應排法` của ichingshifa ghi Tứ thế là Thế 4, Ứng 6; engine theo quy tắc Ứng cách Thế 3 hào (Ứng 1), khớp najia và ca Sơn Thủy Mông của Tăng San Bốc Dịch.

## Cần chuyên gia xác nhận

1. Bảng gợi ý dụng thần (`BANG_DUNG_THAN`), nhất là bệnh tật, kiện tụng, thi cử: soạn theo hiểu biết phổ thông, chưa đối chiếu từng chương Tăng San Bốc Dịch.
2. Thần sát có dị bản: Quý Nhân của Canh Tân (Ngọ Dần hay Sửu Mùi), Dương Nhận của can âm, Mưu Tinh, Thiên Y, Thiên Hỷ. Engine giữ theo repo cũ, trừ Tướng Tinh đã sửa.
3. Mai Hoa theo số: có cộng số giờ vào hào động khi chỉ có hai số hay không; xử lý tháng nhuận trong Mai Hoa theo thời gian (hiện dùng số tháng như tháng thường và ghi `canh_bao`).
4. Thang điểm vượng suy và các mức "Rất vượng, Vượng, Suy, Vô khí": quy ước nội bộ, không có trong sách.
5. Tam hợp cục: có đòi hai hào động trở lên, hay cho nhật nguyệt thay một chi, tùy trường phái; engine dùng điều kiện tối thiểu một hào động.
6. Hào động bị nhật xung: engine chỉ gắn nhãn, chưa phân "xung tán" hay "xung khởi".
