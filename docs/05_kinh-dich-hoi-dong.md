# Kinh Dịch: quy ước theo P và chuyển hội đồng 8 sư phụ

Ngày lập: 08/12/2026. Anh duyệt ("ok làm đi, đổi ngày lúc 23h như bản cũ"). Nhánh làm việc: `kinh-dich-hoi-dong`.

Căn cứ:
- Trả lời của P (người luận quẻ anh tham vấn) đêm 07/12/2026: Lục Hào lấy nguyệt kiến theo tiết khí; Mai Hoa lập theo thời gian cũng lấy tháng theo tiết khí, số ngày là ngày âm lịch; giờ lấy giờ đồng hồ; Mai Hoa thường lập bằng 2 số bất kỳ, ít khi lập theo giờ.
- Hai báo cáo đối chiếu (07/12/2026): khung luận 8 sư phụ so với skill mới; engine cũ (repo `luan-que-kinh-dich`, commit `dd29def`) so với engine mới trên 500 quẻ Lục Hào và 200 quẻ Mai Hoa.

## 1. Quy ước lịch riêng cho Kinh Dịch (mặc định mới của `cli/kinh-dich.js`)

| Mục | Mặc định mới | Tùy chọn | Căn cứ |
|---|---|---|---|
| Thang giờ | Giờ đồng hồ | `--gio mat-troi` | P |
| Đổi ngày | 23:00 (giờ Tý thuộc ngày hôm sau) | `--doi-ngay 00` | Anh chốt, giống bản cũ |
| Nguyệt kiến Lục Hào | Tiết khí | `--thang am-lich` (tái hiện bản cũ: số tháng âm, tháng nhuận dùng số tháng trước, can tháng theo năm âm) | P |
| Số tháng Mai Hoa theo thời gian | Tháng tiết khí (tháng Dần là 1 ... tháng Sửu là 12) | `--thang am-lich` | P |
| Số ngày Mai Hoa | Ngày âm lịch Việt Nam; khi đổi ngày 23:00 và gieo trong 23:00 đến 23:59 thì lấy ngày âm lịch của hôm sau | | P; bản cũ |
| Số năm Mai Hoa | Chi năm đổi ở Lập Xuân | `--nam am-lich` (đổi ở mùng 1 Tết) | Chốt ngày 08/12/2026 (anh giao tự chốt): tháng đã tính theo tiết khí (P chốt), nên năm cũng đổi ở Lập Xuân để năm và tháng cùng một hệ; đổi năm ở Tết thì giữa Tết và Lập Xuân sẽ có "tháng Chạp của năm mới" hoặc "tháng Giêng của năm cũ" |
| Nơi gieo | Không bắt buộc khi dùng giờ đồng hồ: mặc định múi giờ Việt Nam (UTC+7). `--gio mat-troi` thì bắt buộc `--city` hoặc `--lon` | | Bản cũ không hỏi nơi gieo |

Các mặc định của Bát Tự và Tử Vi (giờ mặt trời thực, đổi ngày 00:00) KHÔNG đổi. Không sửa `lib/lich/`: quy ước trên thực hiện ở `cli/kinh-dich.js` và `lib/kinh-dich/` bằng cách gọi API sẵn có của `lib/lich` (kể cả gọi thêm cho ngày hôm sau để lấy ngày âm lịch).

JSON thêm khối `quy_uoc` ghi rõ quẻ đang tính theo quy ước nào:

```json
"quy_uoc": { "gio": "dong-ho", "doi_ngay": "23:00", "thang": "tiet-khi", "nam_mai_hoa": "lap-xuan", "noi_gieo": "mac-dinh-viet-nam" }
```

## 2. Bổ sung engine `lib/kinh-dich/` (schema nâng lên `kinh-dich/2`, giữ mọi trường cũ)

| Trường mới | Nội dung | Nguồn quy tắc |
|---|---|---|
| `que_bien.hao[]` | Đủ 6 hào của quẻ biến: `vi_tri`, `am_duong`, `can`, `chi`, `ngu_hanh`, `luc_than` (theo cung quẻ chủ), `the_ung` | Bản cũ in đủ 6 hào quẻ biến |
| `tam_hinh[]` | Nhóm tam hình, tương hình, tự hình giữa các chi của 6 hào, hào biến, nhật thần, nguyệt kiến: `nhom`, `loai`, `thanh_phan[]` (mỗi phần tử ghi nguồn: hào mấy, hào biến mấy, nhật, nguyệt), `du_bo` | Chuyển từ `src/engine/tam-hinh-luc-hai-calculator.ts` của repo cũ; test khớp bản cũ |
| `luc_hai[]` | Cặp lục hại: `cap`, `thanh_phan[]` | Như trên |
| `hop_xung_hao[]` | Lục hợp, lục xung giữa các hào trong quẻ (kể cả với hào biến): `loai`, `hao[]`, `co_hao_dong` | Bảng cố định; V10 mục XII |
| `hao[].nguyet_lenh` | Một trong 5 mức Vượng, Tướng, Hưu, Tù, Tử của hành hào theo nguyệt kiến | Bảng mùa cố định; sư phụ Ngũ Hành cũ dùng 5 mức |
| `he_dung_than` | Khi có `--cau-hoi` hoặc `--dung-than <lục thân>`: dụng, nguyên, kỵ, cừu, nhàn (tiết khí) thần, mỗi vai có `luc_than`, `hao[]` (vị trí hiện), `phuc` (nếu chỉ phục) | V10 mục IX, XXVIII |
| Phương pháp `day-so` | Chuỗi chữ số chia đôi như bản cũ (nửa đầu, nửa sau, tổng); tổng bằng 0 quy thành 8 | Bản cũ "Dãy số" |
| `mai-hoa-so` | Giữ: 2 số + giờ, hoặc 3 số; phần tử bằng 0 quy theo bản cũ thay vì báo lỗi | Bản cũ "Bốc Tâm" |

Bảng gợi ý dụng thần (`--cau-hoi`): mở rộng từ 13 khóa lên đủ 18 loại câu hỏi của V10 mục VI (thêm nhà đất, xuất hành theo mục tiêu, hợp tác đối tác, tin tức người đi xa; bệnh tật phân nhánh "bệnh nặng không" và "chữa khỏi không"; kiện tụng theo V10), mỗi loại có dụng chính và các phụ trợ. Chỗ nào engine cũ khác V10 thì theo V10.

`lib/kinh-dich/xuat-van-ban.js`: hàm `xuatVanBan(json)` dựng khối văn bản `=== DỮ LIỆU QUẺ ===` theo đúng khuôn `serializeQue` của bản cũ (`src/ai/agents/prompts/shared.ts:55-188`), có sửa lỗi dòng HÀO ĐỘNG lệch một vị trí của bản cũ, và thêm các khối mới ở cuối (Quẻ Hỗ, Hóa Không/Phá/Mộ/Tuyệt, Trường Sinh, Vượng Tướng Hưu Tù Tử theo nguyệt lệnh, Lục hợp/Lục xung giữa hào, Hệ Dụng Nguyên Kỵ Cừu Nhàn, Quy ước lịch, Cảnh báo). CLI: `--van-ban` in khối này thay cho JSON.

Không làm "chế độ tái hiện lỗi cũ" (Thế Ứng Quán và Bác, phục ngâm quẻ tĩnh, Tướng Tinh, vượng suy thiếu đồng hành...).

## 3. Hội đồng 8 sư phụ trong `skills/kinh-dich/hoi-dong/`

Luồng giữ đúng `src/ai/agents/orchestrator.ts` của bản cũ: 5 pha, 10 lượt.

| Lượt | Pha | Sư phụ | Chạy | Nhận |
|---|---|---|---|---|
| 1 | 1 | Dụng Thần Sư | tuần tự | dữ liệu quẻ + câu hỏi |
| 2, 3, 4 | 2 | Tượng Quái Sư, Ngũ Hành Vượng Suy Sư, Thần Sát Sư | song song | + kết quả Dụng Thần Sư |
| 5 | 3 | Cát Sĩ vòng 1 | tuần tự | + 4 sư phụ |
| 6 | 3 | Hung Sĩ vòng 1 | tuần tự | + Cát v1 |
| 7 | 3 | Cát Sĩ vòng 2 | tuần tự | + Hung v1 |
| 8 | 3 | Hung Sĩ vòng 2 | tuần tự | + Cát v2 |
| 9 | 4 | Quyết Đoán Sư | tuần tự | + toàn bộ tranh luận |
| 10 | 5 | Đại Sư | tuần tự | + tất cả |

Tệp:
- `hoi-dong/QUY-TRINH.md`: cách điều phối. Mỗi lượt là một subagent riêng (công cụ Agent), nhận: tệp prompt của sư phụ, khối dữ liệu quẻ (`--van-ban`), câu hỏi, kết quả các lượt trước nguyên văn. Pha 2 gọi 3 subagent trong cùng một lượt công cụ. Nền tảng không có subagent: chạy tuần tự trong một ngữ cảnh, mỗi sư phụ một mục riêng, vẫn đủ 10 lượt và đúng thứ tự. Kết quả từng lượt lưu vào thư mục tạm của phiên để lượt sau đọc.
- `hoi-dong/chung.md` (từ `shared.ts`: hướng dẫn ngôn ngữ, quy tắc multi khối) cộng quy tắc cứng "chỉ dùng số liệu engine" và giới hạn an toàn của `SKILL.md`.
- `hoi-dong/01_dung-than-su.md` ... `08_dai-su.md`: chuyển NGUYÊN VĂN prompt cũ (vai, nhiệm vụ, checklist, khung đầu ra, luật cấm, giới hạn số từ). Chỉ sửa các chỗ bắt AI tự tính, theo danh sách ở mục 4. Mỗi tệp ghi nguồn (tệp và commit cũ) và liệt kê các dòng đã sửa.
- `hoi-dong/hoi-them-dai-su.md`: từ `council-follow-up-service.ts` (6 quy tắc phạm vi).
- `references/v10/`: các mục V, VI, VII, VIII, XXVII, XXVIII của V10 chép nguyên văn làm tài liệu tra cho sư phụ (bảng dụng thần 18 loại, lưỡng hiện, phục tàng, phản phục ngâm, tam hình, phi phục, lục hại, nhàn thần tiết khí). "Phục khắc Phi": theo mục XXVII (cách Dụng Thần Sư cũ đang dùng), ghi chú mâu thuẫn với mục VIII.
- Đại Sư giữ 3 câu hỏi gợi ý cuối bài (bỏ marker kỹ thuật `[[SUGGESTED_QUESTIONS]]`, trình bày thành mục "Câu hỏi gợi ý").

`SKILL.md`:
- Lục Hào: mặc định luận bằng hội đồng 8 sư phụ; "xem nhanh" (một lượt, 7 góc nhìn) khi người dùng nói muốn nhanh.
- Mai Hoa: hỏi 2 số trước (cách P dùng); lập theo thời gian là lựa chọn phụ; luận theo `references/mai-hoa.md`. Người dùng muốn thì chạy thêm lớp Lục Hào bằng hội đồng trên cùng quẻ.
- Cập nhật quy ước lịch mục 1, bỏ bắt buộc hỏi nơi gieo.
- Báo trước cho người dùng: hội đồng chạy 10 lượt, lâu hơn bản xem nhanh.

## 4. Chỗ sửa tối thiểu trong prompt cũ

1. Mọi chỗ "tự kiểm tra lại vượng suy", "tự suy Hóa Không/Phá/Tuyệt", "tự tách nội ngoại quái": đổi thành đọc đúng khối dữ liệu tương ứng; nghi ngờ thì nêu nghi vấn, không tính lại.
2. `ngu-hanh-vuong-suy-su`: bảng 6 hào ghi cả hai thang: 5 mức theo nguyệt lệnh (trường `nguyet_lenh`) và mức tổng hợp của engine (Rất vượng, Vượng, Suy, Vô khí); tam hình, lục hại, lục hợp, lục xung đọc từ dữ liệu.
3. `than-sat-su`: Nhập Tuyệt đọc khối Trường Sinh; Hóa Không, Phá, Mộ, Tuyệt đọc khối hào biến.
4. `dung-than-su`: bảng dụng thần giữ 18 loại; vượng suy phục thần đọc từ dữ liệu; hệ Dụng Nguyên Kỵ Cừu Nhàn đối chiếu khối `he_dung_than` (sư phụ vẫn tự chọn dụng thần theo bảng, engine chỉ gợi ý).
5. Thêm vào `chung.md`: ghi chú "thang điểm vượng suy là quy ước của engine"; quy ước lịch đọc ở khối Quy ước.
6. Không đổi: khung đầu ra, giới hạn số từ, luật cấm tách vai, tranh luận 2 vòng, ba vấn đề cốt lõi, tỷ lệ % cát hung, mục "Đối chiếu góc nhìn các sư phụ".

## 5. Kiểm

- `npm test` đạt hết; test mới: quy ước lịch (ví dụ 10/02/2026, 23:30 hai cách đổi ngày, Mai Hoa tháng tiết khí so với tháng âm), tam hình và lục hại khớp engine cũ trên bộ ca mẫu, 6 hào quẻ biến, dãy số, bảng 18 loại, `xuatVanBan`.
- Chạy thử hội đồng trọn 10 lượt trên một quẻ mẫu, lưu kết quả để anh đọc.

## 6. Điều chỉnh sau lần chạy thử ngày 08/12/2026

Quẻ mẫu: Lục Hào `duong,am,duong-dong,am,am-dong,duong`, gieo 09:30 ngày 08/12/2026, `--cau-hoi tien-bac` (Sơn Hỏa Bí biến Phong Lôi Ích). Chạy đủ 10 lượt, mỗi lượt một subagent, truyền bằng tệp (cách B). Các sư phụ báo lại những chỗ dữ liệu và prompt còn thiếu; đã sửa như sau:

| Vấn đề sư phụ báo | Cách xử lý |
|---|---|
| Câu hỏi có hạn theo tháng dương lịch nhưng dữ liệu không có căn cứ quy đổi sang tháng tiết khí, trong khi quy tắc chung cấm tự tính lịch | Engine thêm `thang_tiet_khi_sap_toi` (14 tháng tiết khí từ tháng đang diễn ra, có ngày giờ bắt đầu); khối văn bản thêm mục "LỊCH THÁNG TIẾT KHÍ"; `chung.md` điểm 7 cho phép quy đổi mốc tháng bằng khối này |
| Hào động, lâm Nguyệt Kiến mà mang nhãn "Chân không", "Vô khí" (ngược quy tắc trong sách) | Giữ cách chấm kế thừa repo cũ (phân theo điểm tại lúc xét). Thêm chú giải vào khối "CHÚ GIẢI": hào động hoặc Vượng, Tướng theo nguyệt lệnh mà mang nhãn Chân không thì người luận nêu cả hai cách đọc và giảm độ chắc. Đưa vào danh sách chờ chuyên gia xác nhận |
| Không rõ "Nhập khố" khác "Nhập mộ" thế nào; Tam Hình có tính Phục Thần không; Thần Sát "lâm" hào nào | Thêm 2 dòng chú giải vào khối "CHÚ GIẢI" |
| Giới hạn số từ của từng prompt lệch với mức chung 600 đến 1000 | `chung.md` điểm 11: theo giới hạn của từng sư phụ; quẻ lưỡng hiện, nhiều hào động, nhiều Khối được dài hơn tối đa một phần ba |
| Hai phe suy luận về các tháng sau thời điểm gieo, engine không tính trạng thái hào cho tháng tương lai | `chung.md` điểm 12: được suy luận bằng bảng sinh khắc và khối "LỊCH THÁNG TIẾT KHÍ", phải ghi rõ là suy luận, độ chắc thấp hơn |
| Dữ liệu không ghi cung và loại (Lục hợp, Lục xung, Du hồn, Quy hồn) của quẻ biến | Khối "QUẺ BIẾN" thêm dòng "Cung và loại của quẻ biến" (lấy từ `que_bien.cung`, `the_he`, `loai` đã có trong JSON) |
| AI chính nhận lại nguyên văn 10 bài thì tốn ngữ cảnh | `QUY-TRINH.md` cách B: subagent ghi tệp rồi chỉ trả về dòng xác nhận và danh sách heading; AI chính chỉ đọc bài của Đại Sư |
| `QUY-TRINH.md` còn bước AI chính chép tay nội quái, ngoại quái | Bỏ; engine đã in mục "NỘI QUÁI, NGOẠI QUÁI" |

Chưa xử lý (ghi nhận): khối "OUTPUT FORMAT" của Quyết Đoán Sư thiếu dòng "Nhàn Thần tiết khí" so với "PHẦN 4" (lỗi có sẵn trong prompt gốc, giữ nguyên văn); luật Lưỡng Hiện chưa có dòng phân xử khi hai hào cùng động và cùng có bệnh.

## 7. Quy tắc chấm điểm P xác nhận ngày 08/12/2026

Sau hai lần chạy hội đồng (quẻ mẫu và một quẻ hỏi giá cả trong ngày), các sư phụ cùng nêu 3 chỗ engine chấm khác sách. Anh hỏi P; P trả lời ngày 08/12/2026 như sau, engine đã sửa theo (`lib/kinh-dich/phan-tich.js`, test `tests/kinh-dich/quy-tac-p.test.js`):

| Chỗ | P trả lời | Engine |
|---|---|---|
| Tuần Không | Hào lâm nguyệt kiến hoặc lâm nhật thần thì là Giả không | Lâm nguyệt, lâm nhật: Giả không, không trừ điểm. Các hào khác giữ cách phân theo điểm |
| Phục thần | Phục thần được tháng sinh, tháng vượng, phi thần bị Nguyệt phá: phục thần vượng, chờ ngày để dùng | Mức "Phục hữu dụng", ghi rõ "chờ ngày"; điểm giữ nguyên |
| Nhập mộ tại nhật thần | Xét nguyệt lệnh và hào động. Có sinh vượng thì dù nhập mộ cũng chờ thời xuất mộ để dùng. Hưu tù tại nguyệt lệnh và bị hào động tiết khí hoặc khắc chế thì bỏ | Có sinh vượng: "Nhập khố", trừ 2. Hưu tù bị tiết khắc: "Nhập mộ", trừ 15. Trường hợp khác: giữ cách phân theo điểm |

Mở rộng của engine, chờ P xác nhận: hồi đầu sinh tính như hào động sinh, hồi đầu khắc tính như bị khắc.

P trả lời lần 2 (cùng ngày, sau 5 câu hỏi thêm; P trả lời 3 câu trước, câu ám động kèm nhập mộ trả lời sau, câu mốc năm Mai Hoa P không trả lời, anh giao tự chốt: Lập Xuân, xem mục 1):

| Chỗ | P trả lời | Engine |
|---|---|---|
| Hào động gặp Tuần Không, không lâm nguyệt, lâm nhật | Được nhật nguyệt sinh vượng thì vẫn là Giả không. Về lý hào động vẫn có lực, nhưng Tuần Không là ứng kỳ: ví dụ kỵ thần Thân Kim tuần không động khắc dụng thần Dần Mộc thì hiện tại chưa xảy ra, chờ ngày Thân (xuất không) hoặc xung không mới khắc | Giữ điểm sinh khắc; ghi ngày chờ vào `chi_tiet` của hào bị tác động và của chính hào động |
| Nhập mộ tại nhật thần, Hưu Tù, không có hào động tác động | Tùy hào: Kim nhập mộ ở Sửu vừa mộ vừa được sinh trợ, có thể chờ; Mão Mộc nhập mộ ở Mùi thì bỏ | Nhật thần sinh hoặc trợ hào: Nhập khố, chờ xuất mộ; còn lại: Nhập mộ, bỏ |
| Hào trùng chi ngày mà ngày là mộ của nó | Là Lâm Nhật Kiến, không phải mộ. Mộ là tượng; về lý chỉ có sinh khắc xung hợp | Không tính nhập mộ cho hào lâm nhật |
| Hào vừa bị nhật xung vừa nhập mộ tại ngày đó (ví dụ hào Tuất gieo ngày Thìn) | Bị ngày xung là Ám động; nguyệt xung cũng là Ám động; chỉ cần hào vượng có lực | Hào tĩnh có lực bị nhật xung: Ám động, không tính nhập mộ tại ngày đó. Hào tĩnh bị nguyệt xung mà điểm sau nguyệt và nhật dương: Ám động (cộng 5) thay cho Nguyệt phá (trừ 5); yếu thì vẫn Nguyệt phá. Ngưỡng "điểm dương" do engine đặt, chờ P xác nhận |

Các trường hợp P chưa nêu ghi ở `lib/kinh-dich/README.md`, mục "Cần chuyên gia xác nhận", điểm 13 và 14.

## 8. So sánh xem nhanh với hội đồng, và cách chọn (08/12/2026)

Chạy xem nhanh 2 lần độc lập trên mỗi quẻ đã có bài hội đồng, dùng đúng dữ liệu hội đồng đã dùng (trước khi sửa 3 luật của P). Người chạy xem nhanh không đọc bài hội đồng.

| Quẻ | Hội đồng | Xem nhanh lần 1 | Xem nhanh lần 2 |
|---|---|---|---|
| Sơn Hỏa Bí biến Phong Lôi Ích, hỏi thu nhập quý 1/2027 | Hung nhẹ; 35/65; tin cậy 6/10 | Hung; 30/70; 6/10 | Hung; 30/70; 6/10 |
| Thủy Sơn Kiển biến Trạch Sơn Hàm, hỏi giá cả trong ngày | Hung nhẹ; 35/65; tin cậy 4/10 | Hung hóa cát; 45/55; 4/10 | Bán cát bán hung; 45/55; 5/10 |

Quẻ thứ nhất: cùng dụng thần, cùng hào đại diện, cùng lý do chính; mốc thời gian trùng phần lớn (hội đồng thêm một mốc ngoài hạn hỏi). Quẻ thứ hai: cùng hướng đi và cùng khung giờ, nhưng tên mức cát hung lệch một bậc, kể cả giữa hai lần xem nhanh.

Quy tắc chọn (anh duyệt ngày 08/12/2026, ghi ở `skills/kinh-dich/SKILL.md` mục 5): mặc định xem nhanh; chạy hội đồng khi người dùng yêu cầu, việc hệ trọng, hoặc xem nhanh ra "Bán cát bán hung" hay độ tin cậy từ 5/10 trở xuống. Xem nhanh thêm góc tượng pháp và trình bày phần để quyết định lên trước (`SKILL.md` mục 7). Mẫu mới chỉ có 2 quẻ: cần đo thêm khi có quẻ thật.

## 9. Kiểm tra mù lớp tượng pháp (08/12/2026)

Lấy quẻ đã có lời đoán của thầy và kết quả thực tế (trong `skills/kinh-dich/references/tuong-phap/08_que-mau.md`), dựng lại quẻ bằng CLI (tìm ngày có tháng, ngày can chi trùng), cho một lượt xem nhanh luận mà không được đọc lời đoán: chép bộ bảng tượng ra bản riêng đã xóa mọi dòng trích từ quẻ đang kiểm, cấm đọc `08_que-mau.md` và `90_phu-luc-nguyen-van.md`.

| Quẻ | Thực tế | Máy trúng | Máy trượt |
|---|---|---|---|
| Quẻ 2 (hỏi sức khỏe, chưa có luật neo) | Bếp gây hại; đau chân, cổ, eo; chóng mặt; ruồi bay trước mắt | Chân, eo, đầu, mắt, bếp nhưng ở mức thấp, vừa, lẫn trong 12 mục | Xếp cao nhầm tiêu hóa, tiết niệu |
| Quẻ 13 (hỏi xuất hành, chưa có luật neo) | Ngày Ất Dậu cầu gãy, bị thương chân | Có nêu thương ở chân (mục 8, mức vừa) | Kết luận "bình an", chọn ngày Dậu làm ngày tốt |
| Quẻ 3 (hỏi nhà ở, neo hào động) | Trần nhà tắm phồng; ống rò hỏng sàn gỗ; sát đường lớn; áp xe răng; té ngã; túi mật | Trần, mái hư thấm (mục 1) | Sàn gỗ (hào 2 tuần không, bị loại), đường lớn, răng, té, túi mật |
| Quẻ 5 (hỏi sức khỏe, neo hào động) | Gan, bàng quang, ho, vai, ngủ kém, dạ dày | Ho, họng (mức cao), gan (mức vừa) | Bàng quang, vai, ngủ kém và dạ dày (hào 3 tuần không, bị loại) |

Kết luận: mục xếp đầu thường đúng; máy lấy lại khoảng một phần ba chi tiết của thầy. Hai lỗi chính đã sửa:

- Sau quẻ 2 và 13: thêm luật neo vào hào động (sự việc neo vào hào động xếp đầu), luật an toàn (câu hỏi an toàn, sức khỏe, xuất hành phải nêu tổn thương neo vào hào động từ mức vừa trở lên, kể cả khi lý pháp nghiêng cát), giới hạn số sự việc.
- Sau quẻ 3 và 5: luật neo chia hai hạng. Hạng 1 là hào động và quái chứa hào động; hạng 2 là hào tĩnh mang tuần không, nguyệt phá, nhật phá, nhập mộ, ám động, cùng Dụng Thần và Thế. Câu hỏi sức khỏe, nhà cửa được nêu tới 6 sự việc. Ghi ở `references/tuong-phap/07_cach-ghep.md` mục 2b, `hoi-dong/09_tuong-phap-su.md`, `SKILL.md` góc 5.

Chưa kiểm lại 4 quẻ sau lần sửa thứ hai (bộ bảng đã có dòng trích từ chính các quẻ này nên không còn mù). Cần quẻ mới có kết quả thực tế để đo tiếp.