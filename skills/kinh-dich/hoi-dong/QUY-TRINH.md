# Quy trình hội đồng sư phụ (Lục Hào)

Tệp này dành cho AI chính, người điều phối. AI chính không tự luận quẻ: chỉ lấy dữ liệu, gọi từng sư phụ đúng thứ tự, chuyển bài nguyên văn, rồi trình bày bài của Đại Sư.

Luồng giữ đúng `src/ai/agents/orchestrator.ts` của repo `luan-que-kinh-dich` (commit `dd29def`): 5 pha, 8 sư phụ. Từ ngày 08/12/2026 thêm sư phụ thứ 9 là Tượng Pháp Sư, chạy ở pha 2 (song song với 3 sư phụ pha 2), nên hội đồng có 11 lượt.

## 1. Trước khi chạy

1. Có đủ đầu vào theo `SKILL.md`, mục 1: câu hỏi, 6 hào (hoặc số, với quẻ Mai Hoa muốn luận thêm lớp Lục Hào), ngày giờ gieo.
2. Xét giới hạn an toàn ở `SKILL.md`, mục 8. Câu hỏi thuộc diện không luận thì dừng, không chạy hội đồng.
3. Báo trước cho người dùng: hội đồng chạy 11 lượt qua 9 sư phụ nên lâu hơn bản xem nhanh (một lượt). Người dùng muốn nhanh thì chuyển sang "xem nhanh" ở `SKILL.md`, mục 5.
4. Tạo thư mục phiên trong thư mục tạm của phiên làm việc, ví dụ `<thư mục tạm>/kinh-dich-hoi-dong_<yymmdd-HHmm>/`. Mọi tệp ở mục 3 nằm trong thư mục này. Thư mục tạm có thể bị hệ thống dọn; người dùng muốn giữ thì hỏi nơi lưu rồi chép sang.

## 2. Lấy dữ liệu quẻ

Chạy engine hai lần với cùng đầu vào, một lần lấy văn bản, một lần lấy JSON:

```
node "<thư mục skill>/chay.js" --phuong-phap luc-hao --hao "duong,am,duong-dong,am,am-dong,duong" --date 2026-12-08 --time 9:30 --cau-hoi tien-bac --van-ban
node "<thư mục skill>/chay.js" --phuong-phap luc-hao --hao "duong,am,duong-dong,am,am-dong,duong" --date 2026-12-08 --time 9:30 --cau-hoi tien-bac
```

- Bản `--van-ban` là khối "=== DỮ LIỆU QUẺ ===". Lưu nguyên văn vào `00_du-lieu-que.txt`.
- Bản JSON lưu vào `00_que.json`. Dùng để đọc `loi`, `canh_bao`, `quy_uoc`, và để trình bày quẻ cho người dùng. Ý nghĩa trường: `references/doc-json.md`.
- Lỗi luôn in dạng JSON có khóa `loi`. Đọc `loi.noi_dung`, sửa đầu vào, chạy lại. Không tự lập quẻ thay.
- `--cau-hoi`: chọn khóa theo bảng 18 loại ở `SKILL.md`, mục 2. Loại có nhánh (tình cảm, hôn nhân, thi cử, bệnh tật, nhà đất, xuất hành, hợp tác, tin tức, tìm đồ) thì chọn đúng nhánh, để engine lập được khối "HỆ DỤNG NGUYÊN KỴ CỪU NHÀN". Câu hỏi nhiều ý: dùng khóa của ý chính. Không khớp loại nào thì bỏ cờ này. Đây chỉ là gợi ý của engine; Dụng Thần Sư vẫn tự chọn Dụng Thần.
- Cờ lịch chỉ thêm khi người dùng yêu cầu khác mặc định (`SKILL.md`, mục 3).
- Khối văn bản đã có sẵn mục "NỘI QUÁI, NGOẠI QUÁI" của quẻ gốc và quẻ biến (Tượng Quái Sư cần mục này). Không thêm, không sửa gì vào tệp.
- Ghi câu hỏi vào `00_cau-hoi.txt`: nguyên văn câu hỏi của người dùng, kèm các thông tin người dùng đã cho và cần để chọn Dụng Thần (hỏi cho mình hay cho ai, giới tính khi hỏi tình cảm, mốc thời gian). Không thêm suy đoán của AI chính.
- Câu hỏi có mốc thời gian theo dương lịch: khối "LỊCH THÁNG TIẾT KHÍ" trong dữ liệu đã cho ngày bắt đầu từng tháng tiết khí để các sư phụ quy đổi ứng kỳ. AI chính không tự tính thêm.
- Sau bước này không sửa, không cắt, không chạy lại hai tệp trên. Cả 11 lượt dùng chung một dữ liệu quẻ và một câu hỏi.

## 3. Mười một lượt và tệp của từng lượt

| Lượt | Pha | Sư phụ | Tệp prompt (trong `hoi-dong/`) | Cách chạy | Lưu bài vào (thư mục phiên) |
|---|---|---|---|---|---|
| 1 | 1 | Dụng Thần Sư | `01_dung-than-su.md` | tuần tự | `01_dung-than-su.md` |
| 2 | 2 | Tượng Quái Sư | `02_tuong-quai-su.md` | song song với lượt 3, 4, 5 | `02_tuong-quai-su.md` |
| 3 | 2 | Ngũ Hành Vượng Suy Sư | `03_ngu-hanh-vuong-suy-su.md` | song song với lượt 2, 4, 5 | `03_ngu-hanh-vuong-suy-su.md` |
| 4 | 2 | Thần Sát Sư | `04_than-sat-su.md` | song song với lượt 2, 3, 5 | `04_than-sat-su.md` |
| 5 | 2 | Tượng Pháp Sư | `09_tuong-phap-su.md` | song song với lượt 2, 3, 4 | `05_tuong-phap-su.md` |
| 6 | 3 | Cát Sĩ vòng 1 | `05_cat-si.md`, khối "Prompt vòng 1" | tuần tự | `06_cat-si-vong-1.md` |
| 7 | 3 | Hung Sĩ vòng 1 | `06_hung-si.md`, khối "Prompt vòng 1" | tuần tự | `07_hung-si-vong-1.md` |
| 8 | 3 | Cát Sĩ vòng 2 | `05_cat-si.md`, khối "Prompt vòng 2" | tuần tự | `08_cat-si-vong-2.md` |
| 9 | 3 | Hung Sĩ vòng 2 | `06_hung-si.md`, khối "Prompt vòng 2" | tuần tự | `09_hung-si-vong-2.md` |
| 10 | 4 | Quyết Đoán Sư | `07_quyet-doan-su.md` | tuần tự | `10_quyet-doan-su.md` |
| 11 | 5 | Đại Sư | `08_dai-su.md` | tuần tự | `11_dai-su.md` |

Lưu ý: tệp prompt đánh số theo sư phụ (01 đến 09; Tượng Pháp Sư thêm sau nên mang số 09), tệp bài đánh số theo lượt (01 đến 11).

## 4. Mỗi lượt nhận gì

Lượt nào cũng nhận dữ liệu quẻ và câu hỏi. Phần nhận thêm theo đúng `orchestrator.ts`:

| Lượt | Nhận thêm bài của |
|---|---|
| 1 | không có |
| 2, 3, 4, 5 | lượt 1 |
| 6 | lượt 1 đến 5 |
| 7 | lượt 1 đến 5; Cát Sĩ vòng 1 (lượt 6) |
| 8 | lượt 1 đến 5; Cát Sĩ vòng 1 (lượt 6); Hung Sĩ vòng 1 (lượt 7) |
| 9 | lượt 1 đến 5; Cát Sĩ vòng 1 nối vòng 2 (lượt 6, 8); Hung Sĩ vòng 1 (lượt 7) |
| 10 | lượt 1 đến 5; Cát Sĩ vòng 1 nối vòng 2 (lượt 6, 8); Hung Sĩ vòng 1 nối vòng 2 (lượt 7, 9) |
| 11 | như lượt 10, thêm Quyết Đoán Sư (lượt 10) |

Bốn sư phụ pha 2 không nhận bài của nhau. Tệp prompt đã đặt sẵn đúng các chỗ đánh dấu cho từng lượt, kể cả dòng nối "## Vòng 2: Phản biện" giữa hai vòng. Không thêm, không bớt chỗ nào.

Chỗ đánh dấu và tệp nguồn:

| Chỗ đánh dấu | Thay bằng nguyên văn tệp |
|---|---|
| `{{DU_LIEU_QUE}}` | `00_du-lieu-que.txt` |
| `{{CAU_HOI}}` | `00_cau-hoi.txt` |
| `{{KET_QUA_DUNG_THAN_SU}}` | `01_dung-than-su.md` |
| `{{KET_QUA_TUONG_QUAI_SU}}` | `02_tuong-quai-su.md` |
| `{{KET_QUA_NGU_HANH_VUONG_SUY_SU}}` | `03_ngu-hanh-vuong-suy-su.md` |
| `{{KET_QUA_THAN_SAT_SU}}` | `04_than-sat-su.md` |
| `{{KET_QUA_TUONG_PHAP_SU}}` | `05_tuong-phap-su.md` |
| `{{KET_QUA_CAT_SI_VONG_1}}` | `06_cat-si-vong-1.md` |
| `{{KET_QUA_HUNG_SI_VONG_1}}` | `07_hung-si-vong-1.md` |
| `{{KET_QUA_CAT_SI_VONG_2}}` | `08_cat-si-vong-2.md` |
| `{{KET_QUA_HUNG_SI_VONG_2}}` | `09_hung-si-vong-2.md` |
| `{{KET_QUA_QUYET_DOAN_SU}}` | `10_quyet-doan-su.md` |

## 5. Cách gọi một lượt

Mỗi lượt gọi một subagent mới bằng công cụ Agent (loại đa dụng). Không dùng lại subagent của lượt trước, để mỗi sư phụ chỉ thấy đúng phần mình được nhận.

Prompt của subagent gồm ba phần, theo thứ tự:

1. Lời dẫn cố định (trong mẫu bên dưới).
2. Quy tắc chung: khối `~~~text` trong `chung.md`, nguyên văn.
3. Prompt của sư phụ: khối `~~~text` của lượt đó, nguyên văn, đã thay mọi chỗ đánh dấu. Phần "Nguồn và thay đổi" ở đầu tệp sư phụ chỉ là ghi chú, không đưa vào prompt.

Quy tắc khi chuyển bài:

- Chuyển nguyên văn. Không tóm tắt, không rút gọn, không sửa chính tả, không đổi thứ tự, không thêm nhận xét của AI chính vào bài của sư phụ.
- Bài nhận về lưu nguyên văn vào tệp ở mục 3 trước khi gọi lượt sau.
- Pha 2: gọi cả 4 subagent (lượt 2, 3, 4, 5) trong cùng một lượt công cụ để chạy song song. Chờ đủ 4 bài rồi mới sang pha 3.
- Các lượt còn lại chạy tuần tự: lượt trước xong và đã lưu thì mới gọi lượt sau.
- Trước khi gọi: prompt không còn chuỗi `{{`.
- Sau khi nhận: bài phải đúng vai, có đủ các heading của khung đầu ra trong prompt, không phải lời hỏi lại hay lời từ chối. Không đạt thì coi là lượt lỗi (mục 6).

Có hai cách đưa nội dung cho subagent. Dùng cách B khi subagent đọc và ghi được tệp; còn lại dùng cách A.

### Cách A: ghép nguyên văn vào prompt

Mẫu hoàn chỉnh (ví dụ lượt 2, Tượng Quái Sư). Phần trong ngoặc nhọn là chỗ AI chính dán nguyên văn:

```
Bạn nhận vai một sư phụ trong Hội đồng Lục Hào. Làm đúng phần PROMPT CỦA SƯ PHỤ bên dưới.
QUY TẮC CHUNG áp dụng cho mọi sư phụ; khi hai phần khác nhau thì theo QUY TẮC CHUNG.
Chỉ trả về bài viết của sư phụ theo đúng khung đầu ra. Không lời chào, không lời dẫn, không tóm tắt thêm, không hỏi lại.
Không dùng công cụ nào để lập quẻ hay tính lại. Không gọi subagent khác.

===== QUY TẮC CHUNG =====
<nguyên văn khối ~~~text của hoi-dong/chung.md>

===== PROMPT CỦA SƯ PHỤ =====
<nguyên văn khối ~~~text của hoi-dong/02_tuong-quai-su.md, trong đó:
 {{DU_LIEU_QUE}} đã thay bằng nguyên văn 00_du-lieu-que.txt,
 {{CAU_HOI}} đã thay bằng nguyên văn 00_cau-hoi.txt,
 {{KET_QUA_DUNG_THAN_SU}} đã thay bằng nguyên văn 01_dung-than-su.md>
```

### Cách B: truyền bằng tệp

Subagent tự đọc tệp nên không có bước chép lại, ít sai sót hơn. Mẫu hoàn chỉnh (ví dụ lượt 7, Hung Sĩ vòng 1). Mọi đường dẫn ghi tuyệt đối:

```
Bạn nhận vai một sư phụ trong Hội đồng Lục Hào. Làm lần lượt:

1. Đọc hết tệp <thư mục skill>/hoi-dong/chung.md. Khối ~~~text trong tệp là QUY TẮC CHUNG.
2. Đọc hết tệp <thư mục skill>/hoi-dong/06_hung-si.md. Khối ~~~text dưới tiêu đề "Prompt vòng 1" là PROMPT CỦA SƯ PHỤ. Phần "Nguồn và thay đổi" và khối của vòng khác chỉ là ghi chú, bỏ qua.
3. Trong PROMPT CỦA SƯ PHỤ, mỗi chỗ đánh dấu là nguyên văn một tệp. Đọc hết từng tệp:
   {{DU_LIEU_QUE}} = <thư mục phiên>/00_du-lieu-que.txt
   {{CAU_HOI}} = <thư mục phiên>/00_cau-hoi.txt
   {{KET_QUA_DUNG_THAN_SU}} = <thư mục phiên>/01_dung-than-su.md
   {{KET_QUA_TUONG_QUAI_SU}} = <thư mục phiên>/02_tuong-quai-su.md
   {{KET_QUA_NGU_HANH_VUONG_SUY_SU}} = <thư mục phiên>/03_ngu-hanh-vuong-suy-su.md
   {{KET_QUA_THAN_SAT_SU}} = <thư mục phiên>/04_than-sat-su.md
   {{KET_QUA_TUONG_PHAP_SU}} = <thư mục phiên>/05_tuong-phap-su.md
   {{KET_QUA_CAT_SI_VONG_1}} = <thư mục phiên>/06_cat-si-vong-1.md
4. Làm đúng PROMPT CỦA SƯ PHỤ. Khi hai phần khác nhau thì theo QUY TẮC CHUNG.
5. Ghi bài hoàn chỉnh vào <thư mục phiên>/07_hung-si-vong-1.md (UTF-8). Tệp chỉ gồm bài viết của sư phụ: không lời chào, không lời dẫn, không tóm tắt thêm, không hỏi lại.
6. Trả về ngắn gọn: dòng "ĐÃ GHI: <đường dẫn tệp>" và danh sách các heading của bài. Không chép lại bài. Riêng lượt 11 (Đại Sư): trả về đúng nguyên văn bài.

Không dùng công cụ nào để lập quẻ hay tính lại. Không gọi subagent khác. Không đọc tệp nào ngoài danh sách trên và mục "Tài liệu tra" dưới đây (không đọc tệp khác trong thư mục phiên).

Tài liệu tra khi cần (không bắt buộc đọc): <đường dẫn các tệp references/v10 của sư phụ này, theo references/v10/00_muc-luc.md; riêng Tượng Pháp Sư là các tệp references/tuong-phap/ ghi ở đầu tệp 09_tuong-phap-su.md, trong đó 07_cach-ghep.md là bắt buộc đọc; sư phụ không có tệp tra thì bỏ dòng này>
```

Với cách B, danh sách ở bước 3 chỉ gồm đúng các chỗ đánh dấu có trong khối prompt của lượt đó (bảng ở mục 4). AI chính kiểm tệp bài đã được ghi, không rỗng, và danh sách heading trả về khớp khung đầu ra của prompt; nếu subagent trả về bài mà chưa ghi tệp thì AI chính ghi nguyên văn bài đó vào tệp. AI chính không cần đọc bài của lượt 1 đến 10 (để đỡ tốn ngữ cảnh); chỉ đọc khi cần kiểm lỗi hoặc khi người dùng muốn xem.

## 6. Khi một lượt lỗi

- Lượt lỗi là lượt mà subagent báo lỗi, trả về rỗng, sai vai, hoặc thiếu khung đầu ra.
- Chạy lại đúng lượt đó bằng một subagent mới, cùng prompt. Không bỏ qua lượt, không viết thay sư phụ, không chạy tiếp lượt sau khi lượt trước chưa có bài đạt.
- Pha 2: chỉ chạy lại sư phụ bị lỗi, giữ bài của các sư phụ còn lại.
- Chạy lại 2 lần vẫn lỗi: dừng, báo người dùng lượt nào lỗi và lỗi gì, hỏi muốn thử tiếp hay chuyển sang xem nhanh. Không trình bày kết quả dở dang như một bài luận hoàn chỉnh.

## 7. Nền tảng không có subagent

Chạy tuần tự đủ 11 lượt trong một ngữ cảnh:

- Đúng thứ tự 1 đến 11. Pha 2 chạy lần lượt lượt 2, 3, 4, 5.
- Trước mỗi lượt, đọc lại `chung.md` và khối prompt của lượt đó. Viết bài của lượt thành một mục riêng, tiêu đề "## Lượt N: <tên sư phụ>".
- Luật tách vai: mỗi lượt chỉ làm đúng việc của sư phụ đó và giữ mọi điều "CẤM TUYỆT ĐỐI" trong prompt. Ví dụ: Dụng Thần Sư, Tượng Quái Sư, Ngũ Hành Vượng Suy Sư, Thần Sát Sư, Tượng Pháp Sư không phán cát hung; Cát Sĩ vòng 1 không phản biện Hung Sĩ.
- Mỗi lượt chỉ dựa vào dữ liệu quẻ, câu hỏi và đúng các bài nó được nhận theo bảng ở mục 4. Bốn lượt của pha 2 (lượt 2 đến 5) không dùng bài của nhau.
- Không quay lại sửa bài của lượt trước. Giữ giới hạn số từ của từng prompt.
- Nếu ghi được tệp thì vẫn lưu từng bài như mục 3.
- Xong 11 lượt thì trình bày theo mục 8.

## 8. Trình bày cho người dùng

1. Một đoạn ngắn về quẻ, lấy từ JSON: quẻ gốc, quẻ biến, hào động, nhật thần, nguyệt kiến, tuần không, quy ước lịch đang dùng (`quy_uoc`), cảnh báo nếu có.
2. Bài của Đại Sư (`11_dai-su.md`), nguyên văn, kể cả mục "Câu hỏi gợi ý" gồm 3 câu ở cuối. Bài thiếu mục này là lượt 11 lỗi: chạy lại lượt 11.
3. Mục "Xem bài từng sư phụ": liệt kê đường dẫn tuyệt đối của 10 tệp còn lại (lượt 1 đến 10) trong thư mục phiên.
4. Một dòng ghi chú: mức vượng suy theo thang quy ước của engine; quẻ là công cụ tham khảo.

Không chép bài của 10 lượt trước vào câu trả lời, trừ khi người dùng yêu cầu.

## 9. Người dùng hỏi tiếp

Dùng `hoi-them-dai-su.md`. Không chạy lại hội đồng, không gọi lại engine. Người dùng muốn hỏi việc khác thì gieo quẻ mới và chạy hội đồng từ đầu.

## 10. Quẻ Mai Hoa muốn luận thêm lớp Lục Hào

Lớp chính của quẻ Mai Hoa vẫn luận theo `references/mai-hoa.md`. Khi người dùng muốn thêm lớp Lục Hào bằng hội đồng trên cùng quẻ: chạy đúng quy trình này, thay lệnh ở mục 2 bằng lệnh lập quẻ Mai Hoa đã dùng (thêm `--cau-hoi` và `--van-ban`). Khi hai lớp cho kết luận khác nhau thì nêu cả hai, không trộn.
