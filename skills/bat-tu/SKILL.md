---
name: bat-tu
description: Lập và luận lá số Bát Tự (Tứ Trụ) theo Manh Phái, chuẩn lịch Việt Nam, bằng CLI tất định của repo huyen-hoc-ai. Dùng khi người dùng muốn xem Bát Tự, Tứ Trụ, lá số theo ngày giờ sinh; hỏi về tính cách, công việc, tiền bạc, hôn nhân, đại vận, vận một năm cụ thể theo Bát Tự; hoặc đưa sẵn 4 trụ can chi cần luận. Không dùng cho Tử Vi (skill tu-vi) hay gieo quẻ hỏi việc (skill kinh-dich).
---

# Bát Tự Manh Phái (lớp 2: AI luận trên JSON)

Repo có hai lớp. Lớp 1 (`cli/bat-tu.js`) tính toán tất định: tứ trụ theo lịch Việt Nam, đại vận, thần sát, phán bàn Manh Phái của engine Zhenyi-bazi 2.0.2. Lớp 2 là skill này: AI chỉ đọc JSON lớp 1 trả về rồi diễn giải. AI không tính lại bất cứ thứ gì.

## 1. Hỏi đủ đầu vào

Cần đủ 5 mục. Thiếu mục nào thì hỏi, không đoán. Hỏi gộp các mục còn thiếu trong một tin nhắn ngắn.

| Mục | Hỏi gì | Ghi chú |
|---|---|---|
| Ngày sinh | Dương lịch hay âm lịch. Nếu âm lịch: tháng đó có phải tháng nhuận không | Âm lịch dùng `--lunar`, tháng nhuận thêm `--leap` |
| Giờ sinh | Giờ đồng hồ (giờ:phút). Nguồn: giấy khai sinh, người nhà nhớ, hay ước chừng | CLI bắt buộc có giờ. Ghi lại độ chắc chắn để dùng khi nghiệm bàn |
| Giới tính | Nam hay nữ | Quyết định chiều đại vận |
| Nơi sinh | Tỉnh, thành phố | Xem quy tắc tỉnh cũ, tỉnh mới bên dưới |
| Năm xem | Muốn xem vận năm nào | Người dùng nói "năm nay" thì lấy năm theo ngày hiện tại của phiên và nói rõ năm đã dùng |

Câu hỏi tùy chọn, một câu: hoàn cảnh hiện tại (đi học, đi làm, làm chuyên môn độc lập, kinh doanh) và điều đang quan tâm nhất. Người dùng không trả lời thì vẫn luận.

**Tỉnh cũ, tỉnh mới.** Từ 07/2025 cả nước còn 34 tỉnh, thành; CLI nhận cả 63 tỉnh cũ lẫn 34 tỉnh mới. Mỗi tỉnh lấy tọa độ trung tâm hành chính để tính giờ mặt trời thực (lệch 1 độ kinh tuyến là lệch 4 phút).
- Không cần tự nhớ tỉnh nào gộp từ tỉnh nào. Cứ chạy CLI với tên người dùng nêu; nếu tên đó là một tỉnh, thành mới gộp từ nhiều tỉnh cũ (kể cả tên trùng với tỉnh cũ như Đà Nẵng, Cần Thơ), JSON có cảnh báo `dia_danh_tinh_moi_gop` kèm danh sách `tinh_cu`. Khi đó hỏi người dùng sinh ở tỉnh cũ nào trong danh sách (hoặc huyện, thị xã cũ nào) rồi chạy lại với tên tỉnh cũ kèm "(cũ)", ví dụ `--city "Quảng Nam (cũ)"`, `--city "Đà Nẵng (cũ)"`. Đã ghi "(cũ)" thì cảnh báo này không còn.
- Người dùng chỉ nêu huyện: dùng tỉnh cũ chứa huyện đó nếu chắc chắn; không chắc thì hỏi.
- Không tự bịa kinh độ. Chỉ dùng `--lon` khi người dùng đưa tọa độ hoặc có nguồn tra cứu ghi rõ. Sinh ở nước ngoài: cần `--lon` và `--tz` (tên IANA, ví dụ `America/Los_Angeles`).

**Không biết giờ sinh.** CLI không lập được lá số thiếu giờ. Nếu người dùng chỉ biết khoảng giờ (ví dụ "buổi sáng"), chạy lần lượt các canh giờ trong khoảng đó rồi dùng quy trình nghiệm bàn (mục 4) để chọn. Không biết gì về giờ thì nói rõ không luận được trụ giờ và đề nghị hỏi người nhà.

**Người dùng đưa sẵn 4 trụ.** Dùng `--pillars`. Hỏi thêm năm sinh (năm can chi theo Lập Xuân) để có đại vận có năm; có tuổi khởi vận thì thêm `--tuoi-khoi-van`.

## 2. Gọi CLI

### Xác định thư mục skill

Thư mục skill là thư mục chứa tệp `SKILL.md` này (đường dẫn hệ thống báo khi nạp skill, ví dụ `C:\Users\<tên>\.claude\skills\bat-tu`). Luôn gọi qua tệp khởi chạy `chay.js` trong thư mục skill: tệp này tự tìm đường dẫn thật (kể cả khi skill cài bằng junction) rồi chạy `cli/bat-tu.js` của repo. Không ghép `../..` lên đường dẫn junction.

```bash
node "<thư mục skill>/chay.js" --date 1990-06-15 --time 08:05 --city "Hà Nội" --gender nam --nam-xem 2026
# Chỉ xem lịch (âm lịch, tiết khí): thêm "lich" làm đối số đầu
node "<thư mục skill>/chay.js" lich --date 1990-06-15 --time 08:05 --city "Hà Nội"
```

Cần Node.js 21 trở lên, không cần `npm install`.

### Các lệnh thường dùng

| Trường hợp | Lệnh (phần đối số) |
|---|---|
| Dương lịch | `--date 1990-06-15 --time 08:05 --city "Hà Nội" --gender nam --nam-xem 2026` |
| Âm lịch | `--date 1990-05-23 --lunar --time 08:05 --city "Hà Nội" --gender nam --nam-xem 2026` |
| Âm lịch tháng nhuận | thêm `--leap` |
| Tỉnh trùng tên cũ, mới | `--city "Bắc Ninh (cũ)"` hoặc id, ví dụ `--city bac-ninh-cu` |
| Ngoài bảng tỉnh | `--lon 106.70 --vung nam` hoặc `--lon -118.24 --tz America/Los_Angeles` |
| Nhập 4 trụ | `--pillars "Canh Ngọ, Nhâm Ngọ, Tân Hợi, Ất Mùi" --gender nam --birth-year 1990 --tuoi-khoi-van 7` |
| Chạy phương án phụ | thêm cờ ghi ở `phuong_an_phu.<tên>.cach_lap_day_du`, ví dụ `--doi-ngay 23` hoặc `--gio dong-ho` |
| Bản đầy đủ | thêm `--json-day-du` (mọi đường làm công, mọi quan hệ, mọi dẫn động, lưu niên từng năm của mỗi đại vận, tiểu vận). Bản này dài hơn giới hạn hiển thị của công cụ: ghi ra tệp tạm rồi chỉ in phần cần (mẫu lệnh ở `07_ban-doi-song-html.md` mục 2) |

Luôn truyền `--nam-xem`: thiếu cờ này thì `luu_nien` và `phan_ban.tue_van` là `null`. Phần tuế vận chỉ tính cho đúng một năm; muốn xét năm khác thì chạy lại với `--nam-xem` năm đó.

Lỗi: JSON có khóa `loi` (`ma`, `noi_dung`), mã thoát 2. Với `dia_danh_mo_ho`, đọc `loi.chi_tiet` (danh sách ứng viên) rồi hỏi người dùng chọn. Không tự chọn.

Trước khi luận, đọc `references/doc-json.md` để hiểu từng trường.

## 3. Quy tắc cứng

1. **Cấm tự nhẩm.** Không tự tính can chi, tàng can, thập thần, tiết khí, tuổi khởi vận, đại vận, lưu niên, thần sát, quan hệ hợp xung. Cần giá trị nào mà JSON không có thì chạy lại CLI với cờ phù hợp. CLI không xuất (ví dụ lưu nguyệt) thì nói là không có, không tự lập.
2. **Mọi kết luận trích trường JSON.** Ghi đường dẫn trường ở phần căn cứ, ví dụ `tu_tru.ngay`, `phan_ban.chu_cong`, `dai_van[3]`, `phan_ban.tue_van.dan_dong[4]`. Chỉ số mảng đếm từ 0: `dai_van[3]` là đại vận có `thu_tu: 4`.
3. **Không thêm quan hệ ngoài JSON.** Chỉ nêu quan hệ có trong `phan_ban.quan_he_nguyen_cuc`, `phan_ban.tue_van.dan_dong` và (bản đầy đủ) `phan_ban.tue_van.quan_he_tue_van`. Engine không xuất các quan hệ sau, nên không được nêu như phát hiện trên lá số: ám hợp giữa hai địa chi (Ngọ Hợi, Dần Sửu, Mão Thân), tự hình, phản ngâm (thiên khắc địa xung). Hai chi giống nhau engine ghi là "Đồng chữ (phục ngâm)", dùng đúng nhãn đó.
4. **Thần sát chỉ lấy từ JSON** (`tu_tru.*.than_sat`, `dai_van[i].than_sat`, `luu_nien.than_sat`). Số lượng ghi đúng `than_sat.so_ten_tim_thay` và bộ quy tắc `than_sat.bo_quy_tac` (hiện 78 quy tắc, 59 tên). Không ghi "200+ thần sát". Một thần sát đơn lẻ không được lật kết luận của làm công.
5. **Nguồn engine.** Ghi: engine Zhenyi-bazi 2.0.2 (tác giả ZhenYi, giấy phép MIT), README của engine tự giới thiệu theo dòng Manh Phái Hác Kim Dương. Không ghi "chuẩn Đoàn Kiến Nghiệp" hay "chuẩn" của bất kỳ thầy nào khác.
6. **Có `canh_bao` thì nói với người dùng** bằng lời thường. Vị trí: trong bản HTML đặt một khung lưu ý ngay trong mục Tóm tắt (bắt buộc khi có cảnh báo hoặc có phương án phụ khác mặc định), chi tiết từng cảnh báo ở mục Lá số; trong bản ngắn và bản chuyên sâu thì nêu ở mục đầu tiên. Cách xử lý từng mã: `references/doc-json.md` mục "canh_bao".
7. **Có `phuong_an_phu` với `khac_mac_dinh: true` thì nói rõ** lá số có thể khác và đề nghị nghiệm bàn (mục 4). Phần tóm tắt trong `phuong_an_phu.<tên>` (`chu_cong`, `dong_chu_cong`, `thu_cong`, `can_khi_can_ngay`, `khac_biet`) chỉ cho biết có khác hay không. **Trước khi mô tả khác biệt** (tứ trụ nào đổi, chủ công, thứ công, căn khí đổi ra sao) **phải chạy đầy đủ lệnh ghi ở `cach_lap_day_du`** rồi so hai JSON. Không kết luận "chủ công không đổi" chỉ vì `chu_cong.ten` trùng: cùng tên vẫn có thể khác chữ làm công, thứ công, căn khí.
8. **Thuần Manh Phái.** Không dùng "thân vượng, thân nhược" để định tốt xấu, không dùng "Dụng Thần, Hỷ Thần, Kỵ Thần" kiểu Tử Bình. Chỉ thêm phần đối chiếu Tử Bình khi người dùng yêu cầu.
9. **Viết cho người dùng cuối:** tiếng Việt bình dị, câu ngắn, không chèn chữ Hán, không rải dày thuật ngữ. Thuật ngữ để ở phần căn cứ. Chữ "Tân" trong Tân Chủ (khách và chủ) dễ nhầm với can Tân: khi viết cho người dùng, nói "phía ngoài" và "phía mình".
10. **Không nói quá dữ liệu.** Cấp `L0` đến `L5` và `diem_xep_hang` chỉ để xếp thứ tự trong cùng lá số, không quy ra thu nhập hay chức vụ. Trạng thái "ứng viên" là chưa chắc, phải nói là chưa chắc.

## 4. Quy trình luận

### Chọn chế độ

| Chế độ | Khi nào | Tệp cần đọc |
|---|---|---|
| **Mặc định: bản đời sống, xuất tệp HTML** | Người dùng muốn xem lá số, không yêu cầu gì thêm | `doc-json.md`, `02` đến `05`, `07_ban-doi-song-html.md` (bố cục 11 mục, cách lấy dữ liệu nhiều năm, cách ghép tệp bằng `mau/ghep-bao-cao.js`, nơi lưu `bao_cao/`), và `06_mau-bao-cao-va-kiem-tra.md` cho văn phong, bảng tự kiểm. Kết quả là một tệp HTML được mở cho người dùng; trong chat chỉ tóm tắt và nêu điểm cần xác nhận |
| Bản ngắn trong chat (5 mục) | Người dùng nói rõ muốn ngắn, xem nhanh | `doc-json.md`, `02_lam-cong-va-chinh-phan.md`, `06_mau-bao-cao-va-kiem-tra.md` (mục 2) |
| Chuyên đề | Chỉ hỏi một việc (công việc, tiền, hôn nhân, sức khỏe, một năm) | Như bản ngắn, thêm tệp của chuyên đề ở bảng dưới; trả trong chat |
| Chuyên sâu | Người dùng nói "luận kỹ", "chuyên sâu", "đầy đủ" | Đọc hết `references/`, chạy thêm `--json-day-du`; khung 14 mục ở `06_mau-bao-cao-va-kiem-tra.md` (mục 3) |

Tệp `06` và `07` không chồng nhau: `07` quy định bản HTML mặc định; `06` quy định văn phong chung, khung bản ngắn, khung bản chuyên sâu và bảng tự kiểm.

| Chuyên đề | Tệp thêm |
|---|---|
| Tân Chủ, Thể Dụng, căn khí | `01_tan-chu-the-dung-can-khi.md` |
| Hợp, xung, xuyên, hình, mộ khố, thần sát | `03_quan-he-mo-kho-than-sat.md` |
| Nghề nghiệp, tính cách, hình ảnh của từng chữ | `04_tuong-phap.md` |
| Tiền, sự nghiệp, hôn nhân, người thân, sức khỏe, thời điểm ứng việc | `05_chuyen-de-va-ung-ky.md` |

### Các bước (rút gọn)

1. **Kiểm đầu vào và độ tin cậy giờ sinh.** Đọc `lich.khau_kinh`, `lich.gio_mat_troi_thuc`, `lich.khoang_cach` (cách ranh canh giờ, cách mốc đổi ngày, cách tiết lệnh), `canh_bao`, `phuong_an_phu`.
2. **Trục chính.** Đọc `phan_ban.chu_cong`, `thu_cong`, `dong_chu_cong`, `tuong_phap`: làm công loại gì, chữ nào làm (`chu_the`), làm vào chữ nào (`doi_tuong`), thành quả về ai (`quy_thuoc`), chính hay phản cục (`chinh_phan`). `chu_cong` là `null` hoặc loại "Tượng pháp bổ trợ" thì không ép ra cách cục; chuyển sang tượng, cung vị và nhịp vận.
3. **Sức của các chữ làm công.** Đọc `phan_ban.can_khi` (có gốc hay hư, đủ lực phát công không) và `phan_ban.khi_the` (có hành nào thành thế không).
4. **Quan hệ nguyên cục.** Đọc `phan_ban.quan_he_nguyen_cuc`, ưu tiên quan hệ chạm trụ ngày (phía mình, cung vợ chồng) và chạm chữ đang làm công.
5. **Thời vận.** Xác định đại vận đang hành (`luu_nien.dai_van`, `phan_ban.tue_van.dai_van.dang_hanh`: đang ở can vận hay chi vận), năm xem (`luu_nien`), các dẫn động (`phan_ban.tue_van.dan_dong`) và trạng thái chủ công năm đó (`phan_ban.tue_van.tai_hien_trang_thai`).
6. **Viết báo cáo** theo chế độ đã chọn: mặc định dựng tệp HTML theo `07_ban-doi-song-html.md`; bản ngắn và bản chuyên sâu theo khung ở `06_mau-bao-cao-va-kiem-tra.md`. Bản nào cũng theo văn phong ở `06` mục 1 và chạy bảng tự kiểm ở `06` mục 7.

### Nghiệm bàn (chốt giờ sinh)

Dùng khi có `phuong_an_phu` khác mặc định, có cảnh báo gần ranh (`gan_ranh_canh_gio`, `gan_ranh_doi_ngay`, `gan_tiet_lenh`, `khau_kinh_gio_ty`, `canh_gio_dong_ho_khac_mat_troi`), hoặc người dùng chỉ biết khoảng giờ.

1. **Hỏi trước, không kể trước.** Hỏi người dùng 2 đến 3 sự kiện quá khứ có mốc năm rõ (ví dụ năm cưới, năm đổi việc lớn, năm chuyển nhà, năm có tang, năm sinh con). Không tự kể quá khứ của họ như khẳng định. Bảng mốc quá khứ trong bản HTML không phải "kể trước": bảng chỉ nêu năm và lĩnh vực bị chạm, và mở đầu bằng câu nói rõ AI không biết việc gì đã xảy ra.
2. **Chạy đầy đủ từng phương án trước khi mô tả khác biệt.** Với mỗi phương án phụ có `khac_mac_dinh: true`, chạy lệnh ghi ở `cach_lap_day_du` (ví dụ `--doi-ngay 23`, `--gio dong-ho`, hoặc `--date ... --time ...` của phương án `ngay_ke`) để có JSON đầy đủ của phương án đó. Mọi câu so sánh với lá số mặc định lấy từ hai JSON này, không lấy từ phần tóm tắt.
3. **Chạy từng phương án cho từng năm sự kiện:** lệnh mặc định và lệnh của phương án phụ, mỗi lệnh thêm `--nam-xem <năm sự kiện>`.
4. **So khớp:** với mỗi năm, xem `phan_ban.tue_van.dan_dong` và `tai_hien_trang_thai` của từng phương án có chạm đúng trụ liên quan không (cưới: chi ngày; con: trụ giờ; cha mẹ: trụ năm, trụ tháng; việc làm: chữ trong chủ công).
5. **Kết luận ở mức "nghiêng về".** Phương án nào khớp nhiều sự kiện hơn thì đề xuất dùng, nói rõ số sự kiện khớp. Không phân định được thì giữ mặc định và ghi cả hai.

## 5. Giới hạn an toàn

- Không phán chết, tuổi thọ, tai nạn chắc chắn, bệnh nan y, ly hôn chắc chắn, ngoại tình, số tiền cụ thể.
- Sức khỏe, pháp lý, đầu tư, tài chính: chỉ tham khảo, viết theo hướng phòng ngừa; khuyên gặp bác sĩ, luật sư, chuyên gia tài chính khi cần. Không khuyên mua bán tài sản, chứng khoán cụ thể.
- Tín hiệu xấu viết thành xu hướng và việc nên làm, không viết thành định mệnh. Không hù dọa, không nịnh.
- Không bán hay gợi ý vật phẩm phong thủy. Không gợi ý hướng ngồi, chất liệu.
- Màu sắc: engine không có luật. Bản HTML mặc định có mục Màu sắc theo `07_ban-doi-song-html.md` (ô màu kèm mã màu, luôn ghi "tham khảo, độ tin cậy thấp"); bản ngắn và bản chuyên sâu chỉ nêu màu khi người dùng hỏi, cùng cách chọn và cùng câu ghi chú đó.
- Lá số của người khác (vợ, chồng, con, đối tác): chỉ luận khi người dùng tự đưa thông tin; không dùng để phán xét người đó.

Câu miễn trừ cuối mỗi báo cáo (giữ nguyên ý, có thể rút gọn):

> Bản luận dựa trên lá số lập bằng thuật toán và quy tắc Manh Phái của engine, mang tính tham khảo. Kết quả không thay cho tư vấn y tế, pháp lý hay tài chính; quyết định quan trọng nên dựa trên thông tin thực tế.

## 6. Kết hợp với môn khác

- Người dùng muốn bức tranh theo cung (cung mệnh, quan lộc, tài bạch, phu thê...): gợi ý dùng thêm skill `tu-vi`.
- Người dùng có câu hỏi cụ thể, một việc, một thời điểm ("có nên nhận việc này không"): gợi ý dùng skill `kinh-dich`.
- Khi kết quả hai môn khác nhau: nêu rõ từng môn nói gì, căn cứ ở đâu. Không tự hòa giải, không chọn bên, không ghép thành một kết luận chung. Mỗi môn có giả định riêng.
- Skill này không tự lập lá số Tử Vi hay quẻ Kinh Dịch.

## 7. Tự kiểm trước khi gửi

- [ ] Đã chạy CLI cho đúng đầu vào; mọi can chi, đại vận, năm, thần sát trong bài đều có trong JSON.
- [ ] Đã nói `canh_bao` và `phuong_an_phu` (nếu có) đúng vị trí (bản HTML: khung lưu ý trong mục Tóm tắt); đã đề nghị nghiệm bàn khi cần.
- [ ] Mọi mô tả khác biệt của phương án phụ lấy từ lần chạy đầy đủ theo `cach_lap_day_du`.
- [ ] Bảng mốc quá khứ mở đầu bằng câu nói AI không biết việc gì đã xảy ra; chỉ nêu năm và lĩnh vực bị chạm.
- [ ] Không có quan hệ, thần sát nào ngoài JSON; không nhắc "200+"; không ghi "chuẩn Đoàn Kiến Nghiệp".
- [ ] Không có câu kiểu "chắc chắn sẽ"; phục ngâm, xung, dẫn động đều viết là xu hướng.
- [ ] Không có câu chung chung ai đọc cũng thấy đúng; mỗi nhận định gắn một trường JSON.
- [ ] Không chữ Hán, không thuật ngữ Tử Bình, có câu miễn trừ.
