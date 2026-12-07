# Đọc JSON `bat-tu/1`

Nguồn: viết mới cho skill này (07/12/2026), đối chiếu mã `lib/bat-tu/index.js`, `lib/bat-tu/tu-dien.js`, `lib/bat-tu/README.md`, `docs/03_lop-lich.md` và đầu ra thật của `cli/bat-tu.js`. Khi mã lớp 1 đổi, sửa tệp này theo.

Quy ước: `a.b[i]` là đường dẫn trường; chỉ số mảng đếm từ 0. "Bản gọn" là đầu ra mặc định (dưới 30 KB). "Bản đầy đủ" là khi chạy thêm `--json-day-du` (khoảng 80 KB trở lên: ghi ra tệp rồi lọc phần cần, không in thẳng).

Cách in: JSON hợp lệ, in kiểu gọn. Mảng hoặc đối tượng ngắn nằm trên một dòng, phần còn lại thụt 1 dấu cách mỗi cấp. Luôn đọc bằng bộ phân tích JSON, không dựa vào vị trí dòng.

## Khóa cấp cao

| Khóa | Nội dung |
|---|---|
| `schema_version` | Luôn `"bat-tu/1"` |
| `dau_vao` | `che_do` (`ngay_gio` hoặc `tu_tru`), `gioi_tinh`, `nam_xem`, `moc_nam_xem` (năm xem quy về 01/07 12:00 giờ Việt Nam). Chế độ `tu_tru` có thêm `tu_tru`, `nam_sinh`, `tuoi_khoi_van` |
| `nguon` | `engine`: tên, phiên bản engine và cách đưa tứ trụ vào (chế độ `ngay_gio`: tứ trụ do lớp lịch Việt Nam tính rồi đưa vào engine qua cổng nhập tứ trụ; chế độ `tu_tru`: người dùng nhập thẳng). `lich`: lớp lịch đã dùng, `null` ở chế độ `tu_tru` |
| `lich` | Kết quả lớp lịch (`lich/1`); `null` ở chế độ nhập tứ trụ |
| `tu_tru` | Chi tiết 4 trụ `nam`, `thang`, `ngay`, `gio` |
| `nhat_chu` | `can`, `ngu_hanh`, `am_duong` của can ngày |
| `ngu_hanh_dem` | Đếm hành trên 4 thiên can và bản khí 4 địa chi (8 chữ) |
| `cung_phu` | `thai_nguyen`, `menh_cung`, `than_cung`, `thai_tuc`: mỗi mục có `can_chi`, `nap_am` |
| `than_sat` | Thống kê thần sát (danh sách nằm ở từng trụ) |
| `khoi_van` | Tuổi và ngày khởi vận |
| `dai_van` | 10 đại vận (bản đầy đủ: 12, mỗi vận có thêm `luu_nien`) |
| `luu_nien` | Năm xem; `null` nếu không có `--nam-xem` |
| `tieu_van` | Chỉ ở bản đầy đủ: danh sách can chi tiểu vận |
| `phan_ban` | Phán bàn Manh Phái của engine |
| `canh_bao` | Mảng cảnh báo `{ma, noi_dung}` |
| `phuong_an_phu` | Các cách lập khác (giờ Tý, giờ đồng hồ, ngày kề khi sát mốc đổi ngày); `{}` nếu không có |

Lỗi: thay cho các khóa trên là `loi: {ma, noi_dung, chi_tiet?}`, mã thoát 2.

## `lich` (chế độ ngày giờ)

- `lich.dau_vao`: ngày, giờ người dùng nhập, `loai_ngay` (`duong_lich` hoặc âm lịch), `thanh_pho`.
- `lich.khau_kinh`: `doi_ngay` (`00:00` mặc định hoặc `23:00`), `gio_tinh_tru` (`mat-troi` mặc định hoặc `dong-ho`), `ngay_tinh_tru_ngay` (có thể khác ngày trên đồng hồ khi dùng giờ mặt trời), `tz_lich_am`, `nam_thang_theo`.
- `lich.dia_diem`: `id`, `ten`, `nhan` (`cũ`, `mới`, `cũ và mới`), `trung_tam`, `kinh_do`, `vi_do`, `vung` (`bac` hoặc `nam`).
- `lich.duong_lich`, `lich.am_lich` (`ngay`, `thang`, `nam`, `nhuan`, `can_chi_nam_am`, `chuoi`): âm lịch Việt Nam của ngày trên đồng hồ.
- `lich.mui_gio`: `iana`, `offset`, `chua_chac` (múi giờ lịch sử chưa chắc).
- `lich.gio_mat_troi_thuc`: `gio_mat_troi_thuc`, `lech_so_voi_dong_ho_phut`. Trụ ngày, trụ giờ mặc định tính theo giờ này.
- `lich.tu_tru`: 4 trụ dạng ngắn (`can`, `chi`, `ten`); trùng với `tu_tru` cấp cao.
- `lich.tiet_khi`: tiết khí trước, sau, tiết lệnh trước, sau (giờ địa phương và UT, `cach_phut`).
- `lich.khoang_cach`: `ranh_canh_gio_phut`, `ranh_doi_ngay_phut`, `tiet_khi_gan_nhat_phut`, `tiet_lenh_gan_nhat_phut`. Số nhỏ là giờ sinh nằm sát ranh. `ranh_doi_ngay_phut` là số phút từ giờ dùng tính trụ (giờ mặt trời thực hoặc giờ đồng hồ, theo `khau_kinh.gio_tinh_tru`) tới mốc đổi ngày của khẩu kính đang dùng (00:00, hoặc 23:00 khi chạy `--doi-ngay 23`); dưới 15 phút thì có cảnh báo `gan_ranh_doi_ngay` và `phuong_an_phu.ngay_ke`.

Năm can chi đổi ở Lập Xuân, tháng đổi ở tiết lệnh, không theo mùng 1 Tết hay mùng 1 âm lịch. Khi người dùng hỏi "sao tuổi tôi là năm X", giải thích bằng trường này, không tự tính.

## `tu_tru.<trụ>` (trụ là `nam`, `thang`, `ngay`, `gio`)

| Trường | Ý nghĩa |
|---|---|
| `ten`, `can`, `chi` | Can chi của trụ |
| `ngu_hanh_can` | Hành của thiên can trụ này (Mộc, Hỏa, Thổ, Kim, Thủy). Hành của địa chi đọc ở `tang_can[0].ngu_hanh` (bản khí) |
| `thap_than_can`, `thap_than_chi` | Thập thần của can và của bản khí chi so với nhật chủ. Ở trụ ngày, `thap_than_can` là "Nhật Chủ" |
| `tang_can[]` | Các can ẩn trong chi: `can`, `loai` (Bản khí, Trung khí, Dư khí), `ngu_hanh`, `thap_than`. `tang_can[0]` là bản khí |
| `nap_am` | Nạp âm của trụ |
| `truong_sinh_nhat_chu` | Nhật chủ ở chi của trụ này đang ở giai đoạn nào trong 12 trường sinh |
| `tu_toa` | Can của chính trụ này ngồi trên chi của nó ở giai đoạn nào |
| `tuan_khong` | Hai chi tuần không tính theo can chi của trụ này |
| `than_sat[]` | Thần sát gắn với trụ này theo bộ quy tắc của engine |

Lưu ý: "Không Vong" trong `than_sat` là thần sát của engine; `tuan_khong` là hai chi trống của tuần chứa trụ. Hai trường khác nhau, không trộn.

## `than_sat`

`so_ten_tim_thay` là số tên thần sát khác nhau xuất hiện trên 4 trụ. `bo_quy_tac.so_quy_tac` (78) và `bo_quy_tac.so_ten` (59) là cỡ bộ quy tắc của engine. Khi nói số thần sát, dùng đúng các số này. README của engine quảng cáo "200+ thần sát"; con số đó không khớp dữ liệu được vendor nên không dùng.

## `khoi_van`

- `huong` (thuận, nghịch) và `ly_do`.
- `tiet_lenh_moc`, `khoang_cach_ngay`: tiết lệnh dùng để đếm.
- `tu_binh`: cách tính kiểu Tử Bình (3 ngày = 1 năm), có `ngay_khoi_van_uoc_tinh`. **Chỉ để tham khảo**; đại vận trong JSON không theo số này.
- `manh_phai.tuoi_mu`: hư tuế khởi vận theo quy tắc Manh Phái của engine (kẹp 1 đến 10, `bi_kep`). Đây là số engine dùng.
- `hu_tue_dua_vao_engine`: hư tuế khởi vận thực tế đã truyền cho engine. Chế độ `ngay_gio`: bằng `manh_phai.tuoi_mu`. Chế độ `tu_tru`: bằng giá trị `--tuoi-khoi-van`, hoặc `null` nếu không nhập (khi đó đại vận không có năm, tuổi).
- `nam_khoi_van`: năm bắt đầu đại vận 1 (năm sinh dương lịch + hư tuế - 1). Hư tuế 1 thì `nam_khoi_van` chính là năm sinh.
- `quy_tac_giao_van`: giao vận theo hành nạp âm năm sinh, tiết khí, giờ trong ngày; `mo_ta` có câu giải thích sẵn.

## `dai_van[i]`

| Trường | Ý nghĩa |
|---|---|
| `thu_tu` | Thứ tự vận, bắt đầu từ 1. `dai_van[0].thu_tu` là 1 |
| `can_chi`, `thap_than_can`, `thap_than_chi`, `nap_am` | Can chi vận và thập thần |
| `tuoi_mu_bat_dau`, `nam_bat_dau` | Hư tuế và năm dương lịch bắt đầu |
| `giao_van` | Ngày giờ vào vận (theo tiết khí giờ Việt Nam) |
| `chuyen_chi_van` | Ngày chuyển từ can vận sang chi vận (5 năm sau) |
| `than_sat[]` | Thần sát của vận |
| `luu_nien[]` | Chỉ ở bản đầy đủ: từng năm trong vận, cùng cấu trúc với `luu_nien` cấp cao |

Chế độ nhập tứ trụ mà thiếu năm sinh hoặc tuổi khởi vận: `nam_bat_dau`, `tuoi_mu_bat_dau`, `giao_van` là `null`; không nói năm của vận.

`dai_van[0].giao_van` có thể đứng **trước ngày sinh** (có cảnh báo `giao_van_truoc_ngay_sinh`). Đây là hệ quả đúng của quy tắc engine, không phải lỗi: khi hư tuế khởi vận là 1, đại vận 1 tính từ chính năm sinh, còn ngày giao vận lấy theo quy tắc hành nạp âm năm sinh (`khoi_van.quy_tac_giao_van`: một tiết khí cố định trong năm), nên mốc của năm sinh có thể rơi trước ngày sinh. Cách nói: người này ở trong đại vận 1 ngay từ lúc sinh; không nói "giao vận ngày ..." cho mốc đó. Mốc đổi vận đầu tiên có thật là `dai_van[0].chuyen_chi_van`.

## `luu_nien` (năm xem)

`nam`, `can_chi`, `tuoi_mu`, `dai_van` (can chi đại vận đang hành), `giai_doan` ("Can vận X" hoặc "Chi vận Y"), `nam_giao_van` (năm có giao vận hoặc chuyển chi vận), `thap_than_can`, `thap_than_chi`, `nap_am`, `than_sat`. Năm ngoài các đại vận đã lập thì có `ghi_chu` và `dai_van: null`.

Khi `nam_giao_van` là `true`: trong năm đó vận đổi ở ngày `giao_van` hoặc `chuyen_chi_van`. Engine lấy mốc 01/07 để chọn vận đang hành; nói rõ nửa đầu năm và nửa sau năm có thể khác.

## `phan_ban`

Kết quả của `BlindJudgmentEngine` (`phien_ban_engine`, `phien_ban_quy_tac`). Engine chạy quy tắc tất định, không do AI sinh.

### Đường làm công: `chu_cong`, `thu_cong`, `tuong_phap`, `cac_duong_lam_cong[]`

Cùng cấu trúc:

| Trường | Ý nghĩa và giá trị |
|---|---|
| `ma`, `ma_luat` | Mã đường làm công và mã luật của engine (để trích căn cứ) |
| `ten` | Tên cấu trúc, ví dụ "Thực Thương tiết tú", "Ấn chế Thực Thương", "Mộc thành thế chế Tài" |
| `loai` | Chế dụng, Hợp dụng, Hóa dụng, Sinh dụng, Tiết dụng, Mộ dụng, Làm công phức hợp, Tượng pháp bổ trợ |
| `trang_thai` | Thành lập; Thành lập có điều kiện; Mới ở mức ý hướng; Bị phá; Không thành lập |
| `cap`, `diem_xep_hang` | Thứ bậc trong cùng lá số (`L0` đến `L5`, điểm). Không quy ra tiền, chức |
| `chu_the[]` | Chữ làm công (ví dụ "Can ngày Tân", "Chi giờ Thìn", "Tàng can 1 của chi ngày Nhâm") |
| `doi_tuong[]` | Chữ bị tác động |
| `ket_qua[]` | Chỉ có khi nơi nhận kết quả khác `doi_tuong` (ví dụ thu vào mộ khố) |
| `quy_thuoc.ket_qua` | Quy chủ hoàn toàn; Chủ yếu quy chủ; Chủ và khách cùng hưởng; Chủ yếu thuộc khách (Tân vị); Thuộc khách (Tân vị); Quy thuộc chưa rõ |
| `quy_thuoc.do_tin_cay` | Cao, Trung bình, Thấp |
| `huong_lam_cong` | Nội bộ chủ vị làm công; Thuận hướng: chủ vị chế, thu khách vị; Nghịch hướng: khách vị hướng về chủ vị; Khách vị làm công; Chưa rõ hướng |
| `chinh_phan` | Chính cục; Phản cục; Nửa chính nửa phản; Chưa định chính phản |

- `chu_cong`: đường làm công chính (đệ nhất chủ công). Có thể `null`.
- `thu_cong`: đường làm công thứ hai.
- `dong_chu_cong`: `true` khi có hai chủ công ngang nhau.
- `tuong_phap`: đường tượng pháp; `null` khi không có hoặc khi chủ công đã là tượng pháp bổ trợ.
- `so_duong_lam_cong`: `tong`, `thanh_lap`, `co_dieu_kien`.
- `cac_duong_lam_cong`: bản gọn chỉ giữ tối đa 4 đường đã thành lập hoặc có điều kiện, không lặp chủ công, thứ công. Bản đầy đủ in tất cả.
- `ghi_chu` (`phan_ban.ghi_chu`): một câu cố định nhắc giới hạn của phán bàn (engine quy tắc tất định; tuế vận chỉ tái hiện chủ công của nguyên cục; ghi chú tự do của engine bị bỏ). Không phải dữ liệu của lá số, không trích làm căn cứ.

Vị trí: trong engine, phía mình (chủ vị) là trụ ngày và trụ giờ; phía ngoài (khách vị, "Tân vị") là trụ năm và trụ tháng.

### `quan_he_nguyen_cuc[]`

Mỗi mục: `ma`, `loai`, `nut[]` (các chữ tham gia), `ke_nhau` (hai trụ kề nhau; `null` khi không áp dụng).

Các nhãn có thể gặp: Thiên can ngũ hợp, Địa chi lục hợp, Tam hợp, Hợp, Can chi ám hợp (can và chi cùng một trụ), Xung, Xuyên (hại), Hình, Phá, Đồng chữ (phục ngâm), Thông lộc, Bán lộc (ứng viên), Nhập mộ (ứng viên), Nhập mộ, Đại diện dư khí (ứng viên), Đại diện mộ khí (ứng viên), Tàng can thấu xuất, Tàng can hiện hình. Bản gọn bỏ Sinh, Khắc; bản đầy đủ có thêm Sinh, Khắc, Đồng hành.

Tam hình (Dần Tỵ Thân, Sửu Tuất Mùi) in là "Tam hình". Gặp nhãn tiếng Anh thô nào khác thì báo đó là nhãn chưa dịch của engine, không tự diễn giải.

Engine **không** xuất: ám hợp giữa hai địa chi (Ngọ Hợi, Dần Sửu, Mão Thân), tự hình (hai chi Thìn, Ngọ, Dậu, Hợi giống nhau được ghi là "Đồng chữ (phục ngâm)"), phản ngâm. Không tự thêm.

### `can_khi[]` (gốc của 4 thiên can)

`nut`, `trang_thai` (Có gốc; Gốc yếu; Không gốc (hư thấu)), `suc` (Gốc trực tiếp mạnh; Đắc khí mạnh; Đắc khí trung bình; Đắc khí yếu; Chỉ có ngoại viện; Không có trợ lực), `du_luc_phat_cong` (đủ sức làm công hay không), `so_goc_truc_tiep`, `so_ngoai_vien`. Bản đầy đủ thêm `nut_goc_truc_tiep`, `nut_ho_tro`.

Engine không cộng dồn điểm gốc; gốc tại chỗ và ngoại viện ở trụ khác tách riêng. Đừng tự cộng.

`can_khi` chỉ có đúng 4 phần tử, ứng với 4 thiên can của năm, tháng, ngày, giờ (`nut` là "Can năm ...", "Can tháng ...", "Can ngày ...", "Can giờ ..."). Không có mục cho địa chi hay tàng can. Trong `can_khi` không có trường hành; hành của từng thiên can đọc ở `tu_tru.<trụ>.ngu_hanh_can` (can ngày còn có ở `nhat_chu.ngu_hanh`).

### `khi_the`

`diem_ngu_hanh` (điểm 5 hành của engine, khác `ngu_hanh_dem`), `the_troi` (`null` nếu không có hành nào thành thế; nếu có: `hanh[]`, `diem`, `hanh_bi_che`, `do_tin_cay`), `so_nhom_the`.

### `tue_van` (chỉ có khi truyền `--nam-xem`)

| Trường | Ý nghĩa |
|---|---|
| `nam_xem`, `co_du_lieu` | Năm xem; `co_du_lieu: false` thì không luận tuế vận |
| `dai_van` | Vận đang hành: `thu_tu`, `can_chi`, `nam_bat_dau`, `tuoi_mu_bat_dau`, `dang_hanh` (Can vận X hoặc Chi vận Y) |
| `luu_nien` | `nam`, `can_chi` |
| `dai_han` | Đại hạn theo trụ (ví dụ "Đại hạn trụ ngày") và `tuoi_mu_hien_tai` |
| `hieu_ung` | Thân phận được dẫn động; Trạng thái thay đổi; Kích hoạt; Bối cảnh giai đoạn; Trung tính; Chưa xác định |
| `so_dan_dong`, `dan_dong[]` | Tổng số dẫn động và danh sách. Bản gọn in tối đa 8 mục; khi phải cắt thì giữ trước các mục `pham_vi` "Đủ điều kiện ứng kỳ lớn", rồi các mục tầng Lưu niên, rồi phần còn lại (các mục được giữ vẫn theo thứ tự gốc của engine) |
| `dan_dong_bi_cat` | `true` khi `dan_dong` của bản gọn đã bị cắt (ít hơn `so_dan_dong`): chạy lại năm đó với `--json-day-du` để xem hết. Bản đầy đủ luôn `false` |
| `tai_hien_trang_thai` | State Replay: `co_du_lieu`, `chu_cong_goc`, `giai_doan[]` mỗi tầng (Đại vận, Lưu niên) có `trang_thai`, `da_tiep_quan`, `so_thay_doi`. `co_du_lieu: false` (lá số không có chủ công để tái hiện) thì `giai_doan` rỗng, không luận trạng thái chủ công theo năm. `tai_hien_trang_thai` có thể là `null` |
| `quan_he_tue_van[]` | Chỉ ở bản đầy đủ: quan hệ giữa vận, năm và nguyên cục. Mỗi mục: `tang` (Đại vận, Lưu niên), `loai` (cùng bộ nhãn với `quan_he_nguyen_cuc`, có cả Sinh, Khắc và các nhãn đáo vị), `nut` (chữ của nguyên cục bị chạm) |
| `ghi_chu` | Câu cố định: không xuất lưu nguyệt, năm xem quy về mốc 01/07; bên trong engine ranh lưu niên và ngày giao vận theo tiết khí giờ Bắc Kinh. Dùng để viết mục Giới hạn, không phải dữ liệu của lá số |

`dan_dong[i]`: `tang` (Đại vận, Lưu niên), `loai` (Hợp dẫn động, Xung dẫn động, Xuyên dẫn động, Phá dẫn động, Hình dẫn động, Thân phận đáo vị, Đáo vị, Dẫn động xuyên giai đoạn, Thân phận dẫn động xuyên giai đoạn), `the_dao_vi` (khi là đáo vị: Đồng chi đáo vị, Đồng can đáo vị, Thông lộc đáo vị, Nguyên thân đáo vị, Tàng can thấu xuất, Tàng can hiện hình, hoặc nhãn quan hệ khác), `nut` (chữ trong nguyên cục bị chạm), `pham_vi` (Cấp giai đoạn; Đủ điều kiện ứng kỳ lớn; Chỉ là manh mối ứng kỳ; Chỉ để định vị thời gian).

- `dan_dong[i].nut` có thể là `null`: dẫn động đó không gắn với một chữ cụ thể của nguyên cục. Gặp ở loại "Dẫn động xuyên giai đoạn" và "Thân phận dẫn động xuyên giai đoạn": chữ của lưu niên tác động vào nửa đại vận đang không hành (can vận hoặc chi vận), làm nửa đó được dẫn động sớm hoặc dẫn động lại; đích là chữ của đại vận chứ không phải chữ của nguyên cục. Không tự gán chữ cho các mục này.
- `pham_vi` theo tầng (đối chiếu mã engine): dẫn động tầng Đại vận luôn là "Cấp giai đoạn". Dẫn động tầng Lưu niên là "Đủ điều kiện ứng kỳ lớn" khi đại vận đang hành đã chạm trực tiếp chữ của chủ công (bằng thân phận đáo vị, bằng quan hệ trực tiếp như hợp, xung, xuyên, phá, hình, đồng chữ, hoặc được State Replay xác nhận); ngược lại là "Chỉ là manh mối ứng kỳ".

`tai_hien_trang_thai.giai_doan[i].trang_thai`: Duy trì nguyên cục; Được tăng cường (ứng viên); Có biến động, cần trọng tài ngữ cảnh (ứng viên); Giai đoạn đã tiếp quản chủ công; Cấu trúc biến hóa (ứng viên).

Cách đọc `giai_doan` (đối chiếu mã State Replay của engine):

- Tái hiện dồn theo tầng: tầng Lưu niên gộp mọi thay đổi của tầng Đại vận cộng với của năm xem. `so_thay_doi` cũng là số dồn (kể cả các thay đổi chỉ là bối cảnh sinh khắc), không dùng để so mạnh yếu.
- `da_tiep_quan` chỉ được engine tính cho **tầng Đại vận**: `true` khi đại vận có thay đổi trực tiếp lên chủ công (đáo vị vào chữ của chủ công, xung hoặc hợp tác động, tổn hại cấu trúc, mộ khố động, tam hợp hoặc hội cục mới, sức gốc của chữ làm công đổi). `false` ở tầng Đại vận nghĩa là vận chưa trực tiếp chạm chủ công, nên dẫn động ở lưu niên chỉ là tín hiệu vừa phải.
- Ở **tầng Lưu niên**, `da_tiep_quan` luôn là `false` và không mang nghĩa gì. Tầng Lưu niên có `trang_thai` "Giai đoạn đã tiếp quản chủ công" kèm `da_tiep_quan: false` là bình thường: tính dồn tới năm đó đã có chữ đáo vị vào đúng chữ của chủ công (hoặc một phép hợp gặp chữ đang bị xung trong nguyên cục) và không có thay đổi nào nặng hơn. Không dùng tổ hợp này để kết luận "đại vận đã tiếp quản"; việc đó chỉ đọc ở `da_tiep_quan` của tầng Đại vận.
- `trang_thai` và `da_tiep_quan` là hai phép đo khác nhau: tầng Đại vận có thể "Duy trì nguyên cục" mà `da_tiep_quan: true`.

Không có lưu nguyệt. Người dùng hỏi theo tháng thì nói rõ CLI chưa xuất lưu nguyệt.

## `canh_bao[]`

| `ma` | Nói với người dùng | Việc cần làm |
|---|---|---|
| `gan_ranh_canh_gio` | Giờ sinh sát ranh hai canh giờ, lệch vài phút là đổi trụ giờ | Hỏi nguồn giờ sinh; đề nghị nghiệm bàn |
| `gan_ranh_doi_ngay` | Giờ dùng tính trụ cách mốc đổi ngày (00:00, hoặc 23:00 khi dùng `--doi-ngay 23`) dưới 15 phút; lệch vài phút là đổi trụ ngày, tức đổi cả nhật chủ | Có `phuong_an_phu.ngay_ke`; hỏi nguồn giờ sinh; chạy lệnh ở `cach_lap_day_du` rồi nghiệm bàn |
| `gan_tiet_lenh`, `gan_trung_khi` | Sinh sát thời điểm đổi tiết; trụ tháng (có khi cả trụ năm) có thể khác | Đề nghị nghiệm bàn; nói kết luận về trụ tháng kém chắc |
| `canh_gio_dong_ho_khac_mat_troi` | Giờ đồng hồ và giờ mặt trời rơi vào hai canh giờ khác nhau | Có `phuong_an_phu.gio_dong_ho`; nghiệm bàn |
| `ngay_mat_troi_khac_ngay_dong_ho` | Theo giờ mặt trời, ngày tính trụ khác ngày trên đồng hồ | Giải thích ngắn; nghiệm bàn nếu người dùng nghi ngờ |
| `khau_kinh_gio_ty` | Sinh giờ Tý; có hai cách đổi ngày | Có `phuong_an_phu.doi_ngay_23`; nghiệm bàn |
| `mui_gio_chua_chac` | Múi giờ lịch sử năm đó chưa chắc | Nói giờ quy đổi có thể lệch |
| `lich_am_mien_nam_1968_1975` | Âm lịch miền Nam giai đoạn này có thể khác miền Bắc | Nếu người dùng nhập âm lịch: hỏi lại ngày dương |
| `dia_danh_khop_gan_dung`, `dia_danh_vung_hon_hop` | Tên tỉnh khớp gần đúng, hoặc vùng có hai múi giờ | Xác nhận lại nơi sinh |
| `dia_danh_tinh_moi_gop` | Tên nơi sinh là một tỉnh, thành mới (từ 07/2025) gộp từ nhiều tỉnh cũ; tọa độ đang lấy theo trung tâm mới. Mục này có thêm trường `tinh_cu` (mảng tên các tỉnh, thành cũ) | Hỏi người dùng sinh ở tỉnh cũ nào trong `tinh_cu`, chạy lại với `--city "<tên tỉnh cũ> (cũ)"`. Đã ghi "(cũ)" thì không còn cảnh báo |
| `ngoai_pham_vi_kiem_chung` | Năm ngoài 1900 đến 2100 | Nói độ chính xác lịch chưa được kiểm |
| `sinh_truoc_lap_xuan_nam_duong` | Sinh đầu năm dương lịch nhưng trước Lập Xuân | Giải thích tuổi can chi theo Lập Xuân |
| `tuoi_khoi_van_bi_kep` | Tuổi khởi vận bị engine giới hạn về 1 hoặc 10 | Nói mốc đại vận kém chắc |
| `giao_van_truoc_ngay_sinh` | Mốc giao vận của đại vận 1 đứng trước ngày sinh (hư tuế khởi vận 1: đại vận 1 tính từ năm sinh) | Không phải lỗi. Nói người này ở trong đại vận 1 từ lúc sinh; không nêu ngày `dai_van[0].giao_van` như một mốc đổi vận. Xem mục `dai_van[i]` |
| `ngay_giao_van_khac_engine` | Ngày giao vận theo giờ Việt Nam lệch một ngày so với engine | Chỉ quan trọng khi năm xem trùng năm đó; nói ngày giao vận có thể lệch một ngày |
| `nhap_tu_tru`, `thieu_nam_sinh`, `thieu_tuoi_khoi_van` | Nhập thẳng 4 trụ nên không kiểm được giờ sinh; có thể thiếu năm vận | Không nói năm của vận khi trường là `null` |
| `thieu_gio_sinh` | Thiếu giờ | Không xảy ra ở `bat-tu.js` (CLI báo lỗi `thieu_gio`) |

## `phuong_an_phu`

Khóa có thể có:

| Khóa | Khi nào có | Lệnh ở `cach_lap_day_du` |
|---|---|---|
| `doi_ngay_23` (hoặc `doi_ngay_00` khi đang chạy `--doi-ngay 23`) | Giờ dùng tính trụ rơi vào giờ Tý (23:00 đến 00:59) | `--doi-ngay 23` (hoặc `--doi-ngay 00`) |
| `gio_dong_ho` (hoặc `gio_mat_troi` khi đang chạy `--gio dong-ho`) | Giờ đồng hồ và giờ mặt trời thực cho canh giờ hoặc trụ ngày, trụ giờ khác nhau | `--gio dong-ho` (hoặc `--gio mat-troi`) |
| `ngay_ke` | Giờ dùng tính trụ cách mốc đổi ngày dưới 15 phút (`lich.khoang_cach.ranh_doi_ngay_phut`): lá số nếu giờ sinh thật rơi sang ngày kề | `--date ... --time ...` theo `gio_dong_ho_goi_y` |

Mỗi mục có:

| Trường | Ý nghĩa |
|---|---|
| `khau_kinh`, `ngay_tinh_tru_ngay`, `tu_tru` (4 trụ) | Khẩu kính và tứ trụ của phương án |
| `khac_mac_dinh` | Tứ trụ có khác lá số mặc định không |
| `chu_cong`, `thu_cong` | Tóm tắt `ten`, `loai`, `trang_thai` của chủ công, thứ công theo phương án đó; `null` khi không có đường tương ứng hoặc khi `khac_mac_dinh` là `false` |
| `dong_chu_cong` | Như `phan_ban.dong_chu_cong` của phương án; `null` khi `khac_mac_dinh` là `false` |
| `can_khi_can_ngay` | `trang_thai`, `du_luc_phat_cong` của can ngày theo phương án (như phần tử "Can ngày" trong `phan_ban.can_khi`); `null` khi `khac_mac_dinh` là `false` |
| `khac_biet[]` | Danh sách câu ngắn nêu điểm khác so với mặc định: trụ nào đổi, chủ công và thứ công đổi hay không (kể cả trường hợp cùng tên nhưng khác chữ làm công, chữ bị tác động), đồng chủ công, căn khí can ngày. Rỗng khi `khac_mac_dinh` là `false` |
| `cach_lap_day_du` | Lệnh để chạy lại lá số đầy đủ theo phương án đó |
| `gio_dung_tinh` | Chỉ ở `gio_dong_ho`, `gio_mat_troi`: giờ trên thang giờ kia |
| `gia_dinh`, `gio_dong_ho_goi_y` | Chỉ ở `ngay_ke`: giả định về giờ sinh thật (lệch bao nhiêu phút, về phía nào) và một giờ đồng hồ (ngày dương lịch) nằm bên kia mốc đổi ngày, dùng để chạy lại |

**Tóm tắt này chỉ để nhận biết có khác hay không.** `chu_cong.ten` trùng với mặc định chưa có nghĩa là chủ công không đổi: xem `khac_biet`, rồi chạy lệnh ở `cach_lap_day_du` để có JSON đầy đủ trước khi mô tả khác biệt cho người dùng (quy tắc 7 của `SKILL.md`).

Sinh sát nửa đêm theo khẩu kính 00:00, `ngay_ke` và `doi_ngay_23` có thể cho cùng tứ trụ (cùng trụ ngày hôm sau, giờ Tý): đó là hai lý do khác nhau dẫn tới cùng một lá số.

`khac_mac_dinh: false` (ví dụ sinh 00:00 đến 00:59, hai cách đổi ngày cho cùng trụ ngày) thì chỉ nhắc ngắn, không cần nghiệm bàn.

## Ví dụ trích căn cứ

- "Nhật chủ Tân Kim (`nhat_chu`), ngồi trên Hợi, chi ngày là Thương Quan (`tu_tru.ngay.thap_than_chi`)."
- "Trục chính là Thực Thương tiết tú, Tiết dụng, thành lập, chủ yếu quy chủ (`phan_ban.chu_cong`)."
- "Năm 2026 là năm Bính Ngọ, đang ở can vận Bính của đại vận Bính Tuất (`luu_nien`, `phan_ban.tue_van.dai_van`)."
