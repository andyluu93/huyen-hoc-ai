# Lớp lịch `lib/lich/` (giai đoạn 1)

Ngày lập: 07/12/2026. JavaScript ESM thuần, Node.js >= 20, không dùng gói ngoài. Chạy test: `npm test`.

## Module và API

| Module | Hàm chính | Ghi chú |
|---|---|---|
| `thien-van.js` | `jdnTuNgay`, `ngayTuJdn`, `jdTuUT`, `deltaT`, `kinhDoMatTroiBieuKien(jde)`, `kinhDoMatTroiUT(jdUT)`, `timThoiDiemKinhDo`, `phuongTrinhThoiGian(jdUT)` | VSOP87 rút gọn (Meeus Appendix III), FK5, nutation, quang sai, ΔT Espenak và Meeus |
| `am-lich.js` | `duongSangAm(y,m,d,tz)`, `amSangDuong(y,m,d,nhuan,tz)`, `thangNhuan(namAm,tz)`, `soNgayThangAm`, `tzLichAm(namDuong, vung)` | Thuật toán Hồ Ngọc Đức; `amSangDuong` trả `null` khi ngày âm không tồn tại |
| `tiet-khi.js` | `thoiDiemTietKhi(nam, chiSo)` trả JD UT, `danhSachTietKhi(nam)`, `tietKhiQuanh(jdUT)`, `tietLenhQuanh(jdUT)` | `chiSo` 0 là Tiểu Hàn (285°), 2 là Lập Xuân, 23 là Đông Chí; chỉ số chẵn là tiết lệnh |
| `mui-gio.js` | `offsetLichSu(ngayGio, muiGio)`, `isoDiaPhuong(msUTC, muiGio)` | `muiGio`: `'bac'`, `'nam'`, tên IANA hoặc số giờ cố định |
| `gio-mat-troi.js` | `gioMatTroiThuc(jdUT, kinhDo)` | LMT = UT + kinh độ/15; giờ thực = LMT + phương trình thời gian |
| `can-chi.js` | `canChiNam(jdUT)`, `canChiThang(jdUT)`, `canChiNgay(jdn)`, `canChiGio(phut, canNgay)` | Tên Hán Việt có dấu |
| `dia-danh.js` + `dia-danh.json` | `timDiaDanh(ten)`, `tinhCuGopThanh(muc)` | 63 tỉnh cũ, 34 tỉnh mới, mục đặc biệt Vĩnh Linh; trùng tên thì `ketQua = null` và trả `ungVien`. `timDiaDanh` trả thêm `loc` (`cu`, `moi` hoặc `null`: hậu tố "(cũ)", "(mới)" người dùng đã ghi). `tinhCuGopThanh` trả danh sách tỉnh cũ của một tỉnh mới gộp từ nhiều tỉnh (trường `sap_nhap_tu`) |
| `index.js` | `lapLich(dauVao)` | Ghép tất cả, trả JSON `schema_version: "lich/1"`; CLI `cli/lich.js` gọi hàm này |
| `cli-dau-vao.js` | `docDoiSo(argv, them)`, `dauVaoLich(ds, {batBuocGio})`, `HUONG_DAN_NHAP_THOI_DIEM` | Bộ đọc cờ dùng chung cho `cli/lich.js`, `cli/bat-tu.js`, `cli/kinh-dich.js` |

CLI: `node cli/lich.js --date 1990-06-15 --time 08:05 --city "Hà Nội"`. Xem `--help`. Lỗi trả JSON có khóa `loi` và mã thoát 2.

## Khẩu kính đang dùng

1. **Năm, tháng can chi**: theo tiết khí, so trên thời điểm tuyệt đối (UT). Năm đổi tại Lập Xuân, tháng đổi tại 12 tiết lệnh.
2. **Trụ ngày, trụ giờ**: tính trên thang giờ chọn bằng `--gio` (mặc định `mat-troi`). Với `mat-troi`, cả ngày lẫn giờ lấy theo giờ mặt trời thực, nên ngày tính trụ có thể khác ngày trên đồng hồ (có cảnh báo `ngay_mat_troi_khac_ngay_dong_ho`). Với `dong-ho`, ngày là ngày dân dụng.
3. **Đổi ngày** (`--doi-ngay`): `00` (mặc định) giữ trụ ngày đến 23:59, khoảng 23:00 đến 23:59 là dạ Tý, can giờ khởi theo ngày hôm sau; `23` tính từ 23:00 sang ngày hôm sau.
4. **Âm lịch trong kết quả** là âm lịch của ngày dương trên đồng hồ, tz chọn theo `tzLichAm`: 8 trước 1968, 7 từ 1968; vùng `nam` 1968 đến 1975 dùng 7 kèm cảnh báo.
5. **Múi giờ**: miền Bắc `Asia/Bangkok`, miền Nam `Asia/Ho_Chi_Minh`, đọc offset lịch sử qua `Intl` (ICU 78.2, tzdata 2025c trên Node 25.6.1 của máy lập). Trước 1955 gắn cờ `chua_chac`. Giờ rơi vào khoảng đồng hồ bị nhảy hoặc lặp có ghi chú.
6. **Phương án phụ** (`phuong_an_phu`, theo "Quyết định đã chốt" ở `docs/01_thiet-ke-he-thong.md`, anh duyệt 07/12/2026):
   - Giờ Tý: mặc định đổi ngày 00:00. Khi giờ trên thang đang dùng rơi vào 23:00 đến 00:59, có thêm `phuong_an_phu.doi_ngay_23` (tứ trụ theo khẩu kính 23:00; nếu chọn `--doi-ngay 23` thì khóa là `doi_ngay_00`). Từ 00:00 đến 00:59 hai khẩu kính trùng trụ ngày, `khac_mac_dinh: false`.
   - Loại giờ: mặc định giờ mặt trời thực. Khi canh giờ (hoặc trụ ngày, trụ giờ) theo đồng hồ khác theo mặt trời thực, có thêm `phuong_an_phu.gio_dong_ho` (chọn `--gio dong-ho` thì khóa là `gio_mat_troi`).
   - Sát mốc đổi ngày: khi giờ trên thang đang dùng cách mốc đổi ngày của khẩu kính đang dùng (00:00, hoặc 23:00 với `--doi-ngay 23`) dưới 15 phút, có thêm `phuong_an_phu.ngay_ke`: tứ trụ nếu giờ sinh thật rơi sang bên kia mốc. Ngoài các trường chung còn có `gia_dinh` (giờ sinh thật lệch từ bao nhiêu phút, về phía nào) và `gio_dong_ho_goi_y` (một giờ đồng hồ, ngày dương lịch, nằm bên kia mốc, lệch tối thiểu cộng dư 1 phút, dùng để chạy lại). Trụ năm, trụ tháng của phương án này giữ theo thời điểm đã nhập. Với khẩu kính 00:00 và giờ rơi trước nửa đêm, `ngay_ke` trùng tứ trụ với `doi_ngay_23`.
   - Mỗi phương án ghi khẩu kính, ngày tính trụ ngày, tứ trụ, `khac_mac_dinh`. Không có phương án nào thì `phuong_an_phu` là `{}`.
7. **Khoảng cách** (`khoang_cach`, đơn vị phút, làm tròn 1 chữ số thập phân): `ranh_canh_gio_phut`, `ranh_doi_ngay_phut` (từ giờ dùng tính trụ tới mốc đổi ngày của khẩu kính đang dùng, đo vòng qua nửa đêm, lấy phía gần hơn), `tiet_khi_gan_nhat_phut`, `tiet_lenh_gan_nhat_phut`.
8. **Cảnh báo** (`canh_bao`, mỗi mục có `ma` và `noi_dung`): cách ranh canh giờ dưới 15 phút (`gan_ranh_canh_gio`), cách mốc đổi ngày dưới 15 phút (`gan_ranh_doi_ngay`, kèm `phuong_an_phu.ngay_ke`), cách tiết lệnh hoặc trung khí dưới 15 phút, canh giờ theo đồng hồ khác theo mặt trời, múi giờ chưa chắc, lịch âm miền Nam 1968 đến 1975, địa danh khớp gần đúng hoặc vùng hỗn hợp (Quảng Trị), tỉnh mới gộp từ nhiều tỉnh cũ (`dia_danh_tinh_moi_gop`), giờ Tý 23:00 đến 00:59, thiếu giờ sinh, năm ngoài 1900 đến 2100.
   - `dia_danh_tinh_moi_gop`: phát khi tên nhập khớp một mục có `moi: true` và `sap_nhap_tu` từ 2 tỉnh trở lên, kể cả mục mang nhãn "cũ và mới" (ví dụ Đà Nẵng mới gồm Đà Nẵng và Quảng Nam). Mục cảnh báo có thêm trường `tinh_cu` (mảng tên tỉnh, thành cũ). Người dùng ghi rõ hậu tố "(cũ)" thì không cảnh báo. Tọa độ vẫn lấy theo trung tâm của mục đã khớp; muốn theo tỉnh cũ thì chạy lại với `--city "<tên tỉnh cũ> (cũ)"`.

## Độ chính xác đã kiểm

| Hạng mục | Kết quả | Nguồn đối chiếu |
|---|---|---|
| 240 tiết khí 2019 đến 2028 | lệch lớn nhất 0,68 phút | HKO (ghi tới phút) |
| 84 phân chí của 21 năm mẫu 1900 đến 2050 | lệch lớn nhất 0,72 phút | USNO (ghi tới phút) |
| Phân chí 2060 đến 2100 | lệch tới 1,95 phút | USNO; chênh do mô hình ΔT ngoại suy khác nhau, không đo được sai số thật |
| Lập Xuân 2024 | 04/02/2024 08:27:05 UT | HKO 16:27 HKT; bảng thiết kế 15:27 giờ Việt Nam |
| Kinh độ Mặt Trời 1992-10-13 0h TD | lệch 0,12" so với 199°54'21,818" | Meeus ví dụ 25.b |
| Phương trình thời gian cùng thời điểm | 13 phút 42,7 giây | Meeus ví dụ 28.a (13 phút 42,6 giây) |
| Âm lịch | Tết 1968, 1985, 2007, 2030, 2053; nhuận 1987, 2004; khứ hồi 1000 ngày ngẫu nhiên tz 7 và tz 8; tổng ngày mỗi năm âm 1901 đến 2100 | Bảng thiết kế; bài của Hồ Ngọc Đức |
| Can chi ngày | 18/02/1912 và 01/10/1949 là Giáp Tý, 31/12/1592 là Giáp Thân | Wikipedia "Sexagenary cycle" |

## Nguồn tham khảo (ngày tra 07/12/2026)

- Hồ Ngọc Đức, "Thuật toán tính âm lịch", bản lưu Wayback Machine ngày 26/01/2021 của `https://www.informatik.uni-leipzig.de/~duc/amlich/calrules.html` (trang gốc hiện trả 404); bản sao `https://xemamlich.uhm.vn/calrules.html`. Mã trong `am-lich.js` viết lại theo các hàm công bố ở đó.
- Jean Meeus, "Astronomical Algorithms", 2nd ed., Willmann-Bell, 1998: chương 7, 22, 25, 27, 28 và Appendix III. Hai giá trị ví dụ 25.b, 28.a dùng trong test chưa đối chiếu lại bản in trong phiên này.
- F. Espenak, J. Meeus, đa thức ΔT trong "Five Millennium Canon of Solar Eclipses" (NASA, 2006).
- Hong Kong Observatory, "Date and Time of the 24 Solar Terms", tệp `https://www.hko.gov.hk/en/gts/astronomy/data/files/24SolarTerms_<năm>.xml` (có các năm 2019 đến 2028). Dữ liệu lưu ở `tests/lich/du-lieu/hko-tiet-khi.json`.
- U.S. Naval Observatory, API `https://aa.usno.navy.mil/api/seasons?year=<năm>` (phiên bản 4.0.1). Dữ liệu lưu ở `tests/lich/du-lieu/usno-phan-chi.json`. Espenak, "Solstices and Equinoxes 2001 to 2100" (astropixels.com) dùng để đối chiếu thêm bằng tay.
- Wikipedia "Sexagenary cycle" (mốc can chi ngày).
- Nghị quyết 202/2025/QH15 ngày 12/06/2025 về sắp xếp đơn vị hành chính cấp tỉnh (danh sách 34 đơn vị theo bài Nhân Dân "Quốc hội thông qua Nghị quyết về sắp xếp đơn vị hành chính cấp tỉnh, cả nước còn 34 tỉnh, thành"). Trường `sap_nhap_tu` (tỉnh mới gộp từ những tỉnh cũ nào; 23 trên 34 đơn vị mới là đơn vị gộp) và `thuoc_tinh_moi` đã có sẵn trong `dia-danh.json` từ lúc lập dữ liệu (tệp ghi nguồn là nghị quyết này, ngày tra 07/12/2026). Cảnh báo `dia_danh_tinh_moi_gop` chỉ đọc lại trường có sẵn; khi thêm cảnh báo chưa đối chiếu lại từng dòng với văn bản nghị quyết.
- Tọa độ trung tâm hành chính: Wikidata thuộc tính P625, truy vấn SPARQL; mã QID ghi ở trường `nguon_toa_do` của từng mục.
- Tham khảo cách làm (không chép mã): `LocalPaipan.ts` của ZhenYi (MIT).

## Điểm còn cần xác nhận

1. Trung tâm hành chính của 7 tỉnh mới đổi trung tâm (Lào Cai, Bắc Ninh, Quảng Trị, Gia Lai, Tây Ninh, Đồng Tháp, An Giang) lấy theo bảng dự kiến của Nghị quyết 60-NQ/TW và báo chí; chưa đối chiếu văn bản chính thức về trụ sở.
2. Trung tâm Bà Rịa - Vũng Tàu đặt là Bà Rịa (Wikidata vẫn ghi Vũng Tàu); chênh kinh độ 0,03°, khoảng 7 giây giờ mặt trời.
3. Lịch âm miền Nam 1968 đến 1975 dùng tz 7 hay tz 8: chưa có nguồn.
4. Giờ chính thức miền Bắc trước 1955 và cả nước trước 1945: tzdata không phản ánh đủ; offset chỉ để tham khảo.
5. Mặc định `--gio mat-troi` và đổi ngày 00:00 đã được anh duyệt ngày 07/12/2026 (in kèm phương án phụ). Hai mặc định này áp dụng cho Bát Tự và Tử Vi. Riêng `cli/kinh-dich.js` dùng quy ước lập quẻ riêng (giờ đồng hồ, đổi ngày 23:00, tháng theo tiết khí): xem `docs/05_kinh-dich-hoi-dong.md`, mục 1. Quy ước dạ Tý (23:00 đến 23:59 can giờ theo ngày hôm sau) vẫn là quy ước của lớp lịch, trùng với engine Zhenyi.
6. Đối chiếu toàn bộ mùng 1 các tháng 1900 đến 2100 với một bản port HND độc lập (ví dụ lunar-vn) chưa làm vì không cài gói; hiện chỉ có các mốc nêu trên. Chưa có nguồn độc lập cho bảng `docs/02_thang-am-lich-vn-khac-tq.md`.
7. ΔT từ 2005 trở đi dùng đa thức dự báo của Espenak và Meeus (cho năm 2024 khoảng 74 giây); chưa đối chiếu với giá trị đo của IERS, sai số thêm ước cỡ vài giây.
