# Vượng suy, động biến: đọc và diễn giải

Nguồn: tri thức phổ biến của Tăng San Bốc Dịch, Bốc Phệ Chính Tông; định nghĩa, thứ tự ưu tiên, thang cát hung chuyển từ protocol V10 (mục I, III, X đến XIV, XXV, XXVII) và prompt "Ngũ Hành Vượng Suy Sư", "Thần Sát Sư" của repo `luan-que-kinh-dich` (commit `dd29def`). Cách tính điểm đọc từ `lib/kinh-dich/phan-tich.js`. Nguyên văn V10 mục XXVII (phản ngâm, phục ngâm, tam hình, lục hại) nằm ở `v10/05_muc-27-phan-ngam-phuc-ngam-tam-hinh-phi-phuc-luc-hai.md`.

Tài liệu này dùng cho bản xem nhanh. Trong hội đồng, sư phụ làm theo prompt riêng và quy tắc ở `../hoi-dong/chung.md`.

## 1. Nguyên tắc: chỉ đọc, không tính lại

Protocol cũ bảo AI "vẫn phải kiểm tra lại" vượng suy. Nay bỏ quy tắc đó: engine đã tính nguyệt phá, nhật xung, ám động, nhật phá, nhập mộ, tuần không (giả, chân), hồi đầu, hóa tiến thoái, hóa không, hóa phá, hóa tuyệt, hóa mộ, Trường Sinh. AI:

- Trích nguyên văn `vuong_suy.muc`, `trang_thai`, `chi_tiet` và các cờ của hào; không tự chấm điểm lại, không tự cộng trừ.
- Thấy kết quả có vẻ ngược sách: nêu nghi vấn, ghi "theo JSON engine", không sửa số trong im lặng.
- Ngũ hành sinh khắc giữa hai trường `ngu_hanh` đã có trong JSON (ví dụ hào Thế Thổ, hào Ứng Mộc) được phép nêu theo vòng cố định: Kim sinh Thủy, Thủy sinh Mộc, Mộc sinh Hỏa, Hỏa sinh Thổ, Thổ sinh Kim; Kim khắc Mộc, Mộc khắc Thổ, Thổ khắc Thủy, Thủy khắc Hỏa, Hỏa khắc Kim. Đây là tra bảng, không phải tính lại trạng thái.
- Tam hình, lục hại, lục hợp và lục xung giữa các hào: từ `kinh-dich/2` engine đã tính, nằm ở `tam_hinh`, `luc_hai`, `hop_xung_hao` (khối văn bản: "Tam Hình", "Lục Hại", "LỤC HỢP, LỤC XUNG GIỮA CÁC HÀO"). Chỉ dùng tổ hợp dữ liệu có ghi; không tự dò thêm tổ hợp khác. Cách đọc ở mục 7.

## 2. Hai thang vượng suy

Dữ liệu có hai thang, ghi rõ đang nói thang nào:

| Thang | Trường | Các mức | Nguồn gốc |
|---|---|---|---|
| Theo nguyệt lệnh | `hao[].nguyet_lenh` (cả `bien.nguyet_lenh`, `phuc_than[].nguyet_lenh`) | Vượng, Tướng, Hưu, Tù, Tử | Thang trong sách: chỉ so hành của hào với hành của chi tháng |
| Tổng hợp của engine | `hao[].vuong_suy.muc`, `diem` | Rất vượng, Vượng, Suy, Vô khí | Quy ước nội bộ: cộng trừ điểm theo nguyệt, nhật, hào động, hào biến, mộ, không |

Nghĩa 5 mức theo nguyệt lệnh: Vượng là cùng hành với tháng; Tướng là được tháng sinh; Hưu là sinh cho tháng; Tù là khắc tháng; Tử là bị tháng khắc (cùng bảng với quái khí ở `mai-hoa.md`, mục 4). Tháng Thìn, Tuất, Sửu, Mùi engine lấy lệnh là Thổ. Engine đã tính sẵn: chỉ đọc, không tự tra lại.

Hai thang có thể lệch nhau, ví dụ hào "Hưu" theo nguyệt lệnh nhưng "Rất vượng" ở thang tổng hợp vì được nhật sinh và hồi đầu sinh. Khi lệch, nêu cả hai và nói lý do theo `chi_tiet`. Không tự lập một thang thứ ba.

### Thang điểm là quy ước nội bộ

`vuong_suy.diem` là thang điểm kế thừa từ repo cũ, không có trong sách (`lib/kinh-dich/README.md`, mục "Cần chuyên gia xác nhận", điểm 4). Khi trình bày:

- Dùng `muc` và `chi_tiet` làm căn cứ; điểm chỉ dùng để so hào này mạnh hơn hào kia.
- Ghi một lần trong bài: "Mức vượng suy theo thang nội bộ của engine, không phải thuật ngữ trong sách."
- Không nói "điểm 7 nên chắc chắn thành".

Ngưỡng mức (hào quẻ chủ): điểm lớn hơn 5 là "Rất vượng"; từ 1 đến 5 là "Vượng"; từ -4 đến 0 là "Suy"; từ -5 trở xuống là "Vô khí". Phục thần: điểm dương là "Phục hữu dụng", còn lại "Phục vô dụng".

Các khoản điểm engine dùng (để hiểu `chi_tiet`, không để tính lại): Lâm nguyệt +4; đồng hành, nguyệt sinh +3; nguyệt khắc -4; nguyệt hợp +2; nguyệt phá -5; tương tự với nhật thần (nhật hợp +2, không có "nhật phá" cho hào động); ám động +5; nhật phá -10; hồi đầu sinh +8; hồi đầu khắc -10; hóa tiến +6; hóa thoái -4; nhập mộ -15 hoặc nhập khố -2; chân không -3; mỗi hào động khác sinh +2, khắc -2.

## 3. Thứ tự ưu tiên khi luận (V10, mục I và XI)

1. Câu hỏi thực tế.
2. Dụng thần.
3. Thế, Ứng.
4. Nguyệt kiến (khí lớn), nhật thần (khí gần). Lực: nguyệt kiến, rồi nhật thần, rồi hào động, rồi hào tĩnh; nhưng hào động đúng trọng tâm có thể kích hoạt sự việc rất mạnh.
5. Hào động, hào biến.
6. Tuần không, nguyệt phá, nhật phá, mộ, tuyệt.
7. Sinh khắc, hợp xung, tam hợp.
8. Lục thân, lục thần, hào vị, địa chi, ngũ hành.
9. Tượng quẻ tổng thể.
10. Thần sát.

Các tầng mâu thuẫn: ưu tiên dụng thần, nhật nguyệt, hào động. Thần sát, lục thần chỉ thêm tượng, không đảo kết luận.

## 4. Diễn giải từng nhãn

| Nhãn (trường JSON) | Ý nghĩa khi luận |
|---|---|
| "Giả không" | Lâm tuần không nhưng có lực: việc tạm chưa hiện, đến lúc xuất không thì dùng được. |
| "Chân không" | Lâm không mà suy: việc rỗng, khó thành, hoặc rất chậm. |
| `nguyet_pha` / "Nguyệt phá" | Tổn lực nặng trong tháng này. Là dụng thần thì bất lợi; là kỵ thần thì rủi ro bị phá, có lợi cho mình. |
| "Ám động" (`am_dong`) | Hào tĩnh có lực bị nhật xung hoặc nguyệt xung (theo P), phát động ngầm, việc đến bất ngờ. |
| "Nhật phá" (`nhat_pha`) | Hào tĩnh yếu bị nhật xung, tổn nặng. |
| "Nhật xung hào động" | Engine chỉ gắn nhãn, chưa phân "xung tán" hay "xung khởi" (README, điểm 6). Nêu cả hai khả năng, không tự chốt. |
| "Nhập mộ (Nhật mộ / Động mộ / Hóa mộ)" | Bị giam, bế tắc, chờ xung mộ mới mở. |
| "Nhập khố (...)" | Gặp mộ khi đang có lực: thu giữ, tích lại, chưa phải bế tắc nặng. |
| `bien.hoi_dau` "Hồi đầu sinh" | Hào biến quay lại sinh hào động: xu hướng sau tốt cho hào đó. |
| `bien.hoi_dau` "Hồi đầu khắc" | Hào biến khắc hào động: xu hướng sau xấu cho hào đó. |
| `bien.hoa_tien_thoai` "Hóa tiến" / "Hóa thoái" | Tiến: phát triển, tăng; thoái: lui, giảm, đổi ý. |
| `bien.hoa_khong` | Hóa vào không: kết quả hụt, hứa mà chưa thực. |
| `bien.hoa_pha` | Hóa vào nguyệt phá: kết quả bị phá trong tháng. |
| `bien.hoa_tuyet` | Hóa vào tuyệt địa: đứt mạch, hết lực. |
| `bien.hoa_mo` | Hóa vào mộ: bị giam, trì trệ. |
| `bien.hoa_xung` | Hào gốc và hào biến xung nhau (cũng ghi vào `phan_ngam` cấp hào): đảo chiều, bất ổn. |
| `bien.hoa_hop` | Hợp lại, ràng buộc, kéo dài. |
| `truong_sinh` | Tượng sinh lực theo nhật thần: Trường Sinh, Lâm Quan, Đế Vượng là có khí; Mộ, Tuyệt, Tử là yếu hoặc bị giam. Dùng bổ sung, không thay `vuong_suy`. |

## 5. Quẻ đặc biệt (V10, mục X; `que_chu.loai`, `phan_ngam`, `phuc_ngam`)

- Du hồn: phiêu động, bất định, xa cách. Quy hồn: quay về, khép vòng, bảo thủ.
- Lục xung: nhanh, xung đột, khó bền. Lục hợp: chậm, ràng buộc, hòa hợp, kéo dài.
- Phản ngâm: lặp lại, đảo chiều, thành rồi bại. Ngoại quái phản ngâm thì bên kia loạn; nội quái thì mình loạn; cả hai thì trong ngoài bất an.
- Phục ngâm: tắc, dậm chân tại chỗ, "động như không động". Dụng thần vượng thì việc dai dẳng; suy thì bế tắc.

Chỉ nêu loại có thật trong JSON. Không có thì ghi "quẻ thường".

## 6. Tam hợp cục

Đọc `tam_hop_cuc[]`. Cục có ngũ hành `ngu_hanh`: sinh dụng thần thì trợ lực lớn; khắc dụng thần thì áp lực lớn; sinh kỵ thần thì rủi ro được nuôi; khắc kỵ thần thì rủi ro bị chế. Engine dùng điều kiện tối thiểu một hào động (README, điểm 5); trường phái khác đòi nhiều hơn, nên khi cục quyết định kết luận thì ghi điều đó.

## 7. Hình, hại, hợp, xung giữa các hào

Đọc `tam_hinh[]`, `luc_hai[]`, `hop_xung_hao[]` (ý nghĩa trường: `doc-json.md`, mục 7). Chỉ luận tổ hợp có trong dữ liệu. Với mỗi tổ hợp, nói rõ nó chạm vào dụng thần, kỵ thần, Thế hay Ứng (xem `thanh_phan`, `nguon`), và có hào động tham gia không (`co_hao_dong`).

Ý nghĩa (V10 mục XII và XXVII):

| Tổ hợp | Ý nghĩa khi luận |
|---|---|
| Lục hợp | Hợp tác, ràng buộc, trì hoãn, lưu luyến. Dụng thần được hợp tốt thì có người giữ, có kết nối; dụng thần bị hợp trói thì việc chậm, khó thoát; kỵ thần bị hợp thì rủi ro bị giữ lại nhưng cũng kéo dài. |
| Lục xung | Biến động, xung đột, chia tách, nhanh. Dụng thần bị xung phá thì bất ổn; kỵ thần bị xung phá thì rủi ro tan. |
| Tam hình | Hình phạt, đau đớn, tranh chấp, nội thương. Hỏi bệnh, kiện tụng, tình cảm thì rất đáng chú ý. Hào Thế hoặc dụng thần gặp hình: tới ngày mang chi hình đó dễ ứng việc xấu. Trong tổ hợp có hào tuần không thì chờ xuất không; có hào nhập khố thì chờ xung khố; có hào hưu tù thì chờ lúc hào đó được sinh vượng. |
| Lục hại | Ngấm ngầm bất lợi, hại sau lưng, khó nói rõ; kèm Huyền Vũ, Đằng Xà càng cần cảnh giác. Thường ít ứng nghiệm rõ như hình, xung, khắc. Dụng thần suy, hưu tù mà bị kỵ thần mang chi tương hại thì thành họa ngầm; dụng thần vượng thì chỉ là rắc rối nhỏ. |

Lưu ý khi đọc dữ liệu:

- Tam hình có `du_bo: false` là mới có 2 trên 3 chi: ghi là "chưa đủ bộ", không luận như tam hình đủ bộ.
- `khong_tinh_hao_bien` là `null` (tam hình) hoặc `false` (lục hại): tổ hợp chỉ thành khi tính cả hào biến. Nêu điều này khi dùng làm căn cứ.
- `hop_xung_hao` có `co_hao_dong: false`: hai hào đều tĩnh. V10 mục XII không tách riêng trường hợp này; khi dùng làm căn cứ thì nói rõ là hợp, xung giữa hai hào tĩnh.
- Thứ tự ưu tiên ở mục 3 vẫn giữ: hình, hại, hợp, xung đứng sau dụng thần, nhật nguyệt, hào động.

## 8. Lục thần và hào vị (tượng phụ)

- Thanh Long: hỷ, tin tốt. Chu Tước: lời nói, giấy tờ, cãi vã. Câu Trần: chậm, đất đai, vướng. Đằng Xà: lo, rối, dây dưa. Bạch Hổ: mạnh, áp lực, thương tổn, bệnh, pháp lý. Huyền Vũ: mờ ám, bí mật, mất mát.
- Hào vị: hào 1 khởi đầu, nền móng; hào 2 nội bộ, nhà; hào 3 ngưỡng chuyển; hào 4 bên ngoài, cửa; hào 5 trung tâm, lãnh đạo; hào 6 kết thúc, xa.

Không kết luận chỉ bằng lục thần hoặc thần sát.

## 9. Thang cát hung (V10, mục XXV)

| Mức | Điều kiện điển hình |
|---|---|
| Đại cát | Dụng vượng, được nhật nguyệt sinh, nguyên mạnh, kỵ yếu hoặc bị chế, hào động trợ dụng |
| Cát | Dụng có lực, có sinh trợ, trở ngại vượt được |
| Bán cát bán hung | Dụng và kỵ đều có lực; kết quả phụ thuộc hành động, thời điểm |
| Hung | Dụng suy, bị khắc, phá, không, mộ, tuyệt; kỵ vượng động khắc dụng |
| Hung hóa cát | Ban đầu xấu, nhưng kỵ hóa thoái, hóa không, bị khắc, hoặc dụng được cứu |
| Cát hóa hung | Ban đầu tốt, nhưng dụng hóa thoái, phá, tuyệt, không, hoặc kỵ động mạnh về sau |

Luôn ghi vì sao chọn mức đó, trích trường JSON. Dụng vượng mà bị nhàn thần tiết khí mạnh thì không kết luận đơn giản là "cát": nói rõ thành nhưng hao gì (`dung-than.md`, mục 6).
