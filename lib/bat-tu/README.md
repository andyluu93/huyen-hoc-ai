# lib/bat-tu

Lớp Bát Tự: tứ trụ chuẩn Việt Nam từ `lib/lich/`, phán bàn Manh Phái bằng engine Zhenyi-bazi v2.0.2 (`vendor/zhenyi-bazi`, MIT). JavaScript ESM thuần, không đọc đồng hồ máy, không gọi mạng. Đầu ra `schema_version: "bat-tu/1"`, không còn chữ Hán.

## Cách bọc engine

1. Lớp lịch tính tứ trụ (tiết khí so trên UT, múi giờ lịch sử, giờ mặt trời thực, khẩu kính giờ Tý).
2. Tứ trụ đưa vào engine ở chế độ nhập tứ trụ (`LocalChartAdapter`), kèm năm sinh, giới tính và hư tuế khởi vận. Engine không tự tính âm lịch hay tiết khí để quyết định trụ.
3. `BlindJudgmentEngine.analyze(chart, { now })`: `now` lấy từ `--nam-xem` (mốc 01/07 12:00 giờ Việt Nam của năm đó). Không có năm xem thì truyền một mốc cố định rồi bỏ phần tuế vận; `generated_at` bị xóa.
4. Dịch sang Việt theo bảng trong `tu-dien.js`; tên cấu trúc ghép theo mẫu (`X制Y`, `X成势制Y`, `X入Z库候选`, nối `→`, `·`). Còn chữ Hán thì ném lỗi `con_chu_han`, không in.

## Khởi vận (`khoi-van.js`)

- Thuận nghịch: nam can năm dương, nữ can năm âm đi thuận (tới tiết lệnh sau); còn lại đi nghịch.
- `tu_binh`: khoảng cách UT tới tiết lệnh mốc; 3 ngày = 1 năm, 1 ngày = 4 tháng, 12 phút = 1 ngày.
- `manh_phai.tuoi_mu` (đưa vào engine): số ngày lịch tới ngày tiết lệnh (cùng thang giờ với trụ ngày) chia 3, dư 1 bỏ, dư 2 làm tròn lên, kẹp 1 đến 10. Đây là quy tắc `LocalPaipan.computeBlindQiyun` của engine, chỉ đổi nguồn tiết khí sang lớp lịch Việt Nam.
- Năm khởi vận = năm sinh dương lịch + hư tuế - 1; ngày giao vận theo quy tắc nạp âm của engine, ngày tiết khí tính lại theo giờ Việt Nam.

## API

```js
import { lapLich } from '../lich/index.js';
import { lapBatTu } from './index.js';
lapBatTu({ lich: lapLich({...}), gioiTinh: 'nam', namXem: 2027, dayDu: false });
lapBatTu({ tuTru: ['Canh Ngọ', 'Nhâm Ngọ', 'Tân Hợi', 'Ất Mùi'], namSinh: 1990, tuoiKhoiVan: 7, gioiTinh: 'nam' });
```

CLI: `node cli/bat-tu.js --help`. CLI in JSON kiểu gọn bằng `in-json.js` (mảng, đối tượng ngắn nằm trên một dòng; thụt 1 dấu cách), nhờ đó bản gọn giữ dưới 30 KB sau khi thêm trường. Khóa chính của bản gọn (dưới 30 KB): `lich`, `tu_tru` (tàng can, thập thần, nạp âm, trường sinh, tuần không, thần sát từng trụ), `nhat_chu`, `cung_phu`, `than_sat` (số tên tìm thấy, bộ 78 quy tắc, 59 tên), `khoi_van`, `dai_van` (10 vận), `luu_nien`, `phan_ban` (chủ công, thứ công, 4 đường làm công khác, quan hệ nguyên cục, căn khí, khí thế, tuế vận và State Replay), `canh_bao`, `phuong_an_phu`. `--json-day-du` thêm mọi đường làm công, mọi quan hệ, mọi dẫn động, lưu niên từng đại vận, 12 đại vận, tiểu vận.

Điểm cần biết khi đọc đầu ra:

- `phan_ban.tue_van.dan_dong` ở bản gọn giữ tối đa 8 mục; khi cắt thì ưu tiên mục "Đủ điều kiện ứng kỳ lớn", rồi tầng Lưu niên, rồi phần còn lại, và đặt `dan_dong_bi_cat: true`.
- `phuong_an_phu.<tên>` có tóm tắt `chu_cong`, `dong_chu_cong`, `thu_cong`, `can_khi_can_ngay` và `khac_biet[]` so với mặc định; muốn mô tả khác biệt phải chạy lại theo `cach_lap_day_du`.
- `dai_van[0].giao_van` có thể đứng trước ngày sinh khi hư tuế khởi vận là 1 (cảnh báo `giao_van_truoc_ngay_sinh`): engine tính đại vận 1 từ năm sinh và lấy ngày giao vận theo tiết khí của quy tắc nạp âm trong năm đó.
- `tu_tru.<trụ>.ngu_hanh_can`: hành của thiên can từng trụ.

## Kiểm thử

- `tests/bat-tu/bat-tu.test.js`: Lập Xuân 2024, Tết Ất Sửu 1985, Hà Nội 15/06/1970 00:30, giờ Tý, giờ đồng hồ khác giờ mặt trời, nhập tứ trụ, tất định, không chữ Hán, tuổi khởi vận (tự tính từ giờ tiết khí HKO, công thức ghi trong test).
- `tests/bat-tu/bo-sung.test.js`: sát mốc đổi ngày (`ngay_ke`), tóm tắt và `khac_biet` của phương án phụ, cắt dẫn động có ưu tiên, cảnh báo giao vận trước ngày sinh, `ngu_hanh_can`, kích thước bản gọn trên loạt lá số giả ngẫu nhiên, cách in JSON kiểu gọn.
- `tests/bat-tu/ghep-bao-cao.test.js`: script ghép báo cáo HTML của skill (ký tự `$`, thứ tự thuộc tính của `<section>`, section thiếu `id` hoặc `data-muc`).
- `tests/bat-tu/doi-chieu-zhenyi.test.js`: 5 ca TP.HCM sau 1975 không sát tiết lệnh, ranh canh giờ: lá số và kết quả phán bàn của phép bọc trùng hoàn toàn với chế độ ngày giờ của engine.

## Điểm chưa chắc

1. Tuổi khởi vận không có nguồn độc lập; ca kiểm thử là tự tính.
2. Hư tuế Manh Phái của engine đếm theo năm dương lịch; người sinh từ 01/01 tới trước Lập Xuân có cảnh báo `sinh_truoc_lap_xuan_nam_duong`.
3. Bên trong engine, ranh lưu niên, lưu nguyệt và cửa sổ giao vận vẫn theo tiết khí giờ Bắc Kinh; đầu ra in ngày giao vận theo giờ Việt Nam và cảnh báo khi hai bên lệch ngày.
4. Năm xem quy về mốc 01/07: với năm giao vận, đại vận đang hành phụ thuộc ngày giao vận so với mốc này. Lưu nguyệt không xuất.
5. Bản dịch thuật ngữ Manh Phái (Chế dụng, Tiết dụng, Tân vị, đáo vị...) cần chuyên gia rà.
