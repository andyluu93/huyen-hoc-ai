# 06. Văn phong, bản ngắn trong chat, bản chuyên sâu, tự kiểm

## Phạm vi của tệp này

Đầu ra mặc định của skill là **bản đời sống xuất tệp HTML**, quy định ở `07_ban-doi-song-html.md` (11 mục, lưu trong `bao_cao/`, có mục Màu sắc với ô màu kèm mã). Tệp 06 không quy định bản mặc định. Tệp này chỉ gồm:

1. Văn phong dùng chung cho mọi bản (mục 1).
2. Khung của **bản ngắn trong chat**, dùng khi người dùng nói rõ muốn ngắn (mục 2).
3. Khung của **bản chuyên sâu**, dùng khi người dùng yêu cầu luận kỹ (mục 3).
4. Cách trình bày nghiệm bàn và mốc quá khứ (mục 4).
5. Bảng tự kiểm dùng chung cho mọi bản, kể cả bản HTML (mục 7).

Chỗ nào tệp này và tệp 07 nói khác nhau về bản HTML thì theo tệp 07.

## Nguồn gốc

- Chuyển và sửa từ `references/06-output-template-and-qa.md` (khung 14 mục, checklist 10 điểm) và `references/08-ung-dung-doi-song-va-html.md` (bản đời sống dễ hiểu, xuất HTML) của repo `bat-tu-manh-phai` (repo riêng của chủ repo này).
- Phần này là quy ước biên soạn, không phải tri thức Manh Phái.
- Đã sửa khi chuyển:
  - Khung 14 mục chỉ dùng cho bản chuyên sâu; thêm khung 5 mục cho bản ngắn trong chat. Bản mặc định là bản HTML ở tệp 07.
  - Bỏ hướng ngồi, chất liệu, vật phẩm và lịch 12 tháng kiểu "đèn giao thông": engine không có luật cho các mục này, và CLI không xuất lưu nguyệt. Màu sắc giữ theo cách của tệp 07 (có ghi "tham khảo, độ tin cậy thấp").
  - Bỏ câu "giữ ví dụ trung tính, linh hoạt để ai đọc cũng thấy đúng" (mâu thuẫn với yêu cầu không nói chung chung, dễ thành hiệu ứng Barnum).
  - Mục "Nghiệm bàn" đổi từ AI tự kể quá khứ sang hỏi người dùng sự kiện rồi đối chiếu `phuong_an_phu`.

## 1. Văn phong (mọi bản)

- Tiếng Việt bình dị, câu ngắn, như một người cố vấn điềm đạm. Không chèn chữ Hán, không rải thuật ngữ trong câu chính; thuật ngữ và đường dẫn trường JSON để ở phần "Căn cứ".
- Mỗi nhận định phải mọc ra từ lá số này. Cấm câu ai đọc cũng thấy đúng, ví dụ "nên giữ sức khỏe, ngủ đủ giấc", "bên ngoài cứng rắn nhưng bên trong mềm yếu", "có lúc hướng ngoại, có lúc hướng nội". Không có căn cứ riêng thì bỏ câu đó.
- Có hoàn cảnh người dùng thì gắn ví dụ vào hoàn cảnh đó. Không có thì nói theo cấu trúc lá số và ghi rõ chưa biết hoàn cảnh; không viết mập mờ cho vừa mọi người.
- Tín hiệu bất lợi: viết là xu hướng và việc nên làm. Không hù dọa, không nịnh.
- Không ghi "chắc chắn", "nhất định", "100%".

Mẫu khối căn cứ (dưới mỗi mục; trong bản HTML là khối `details.can-cu`):

```
Căn cứ: chủ công "Thực Thương tiết tú", Tiết dụng, Thành lập, chủ yếu quy chủ (phan_ban.chu_cong); Can ngày Tân làm vào Can giờ Nhâm (chu_the, doi_tuong).
```

**Vị trí nêu cảnh báo và phương án phụ:**

| Bản | Vị trí |
|---|---|
| Bản HTML (mặc định) | Một khung `<div class="luu-y">` ngay trong mục Tóm tắt, mỗi khi `canh_bao` không rỗng hoặc có `phuong_an_phu` với `khac_mac_dinh: true`. Chi tiết từng cảnh báo nằm ở mục Lá số (tệp 07 mục 3) |
| Bản ngắn, bản chuyên sâu | Ở mục đầu tiên của bài |

## 2. Bản ngắn trong chat (5 mục)

Chỉ dùng khi người dùng nói rõ muốn ngắn, xem nhanh. Trả ngay trong chat, không tạo tệp.

1. **Lá số và độ tin cậy.** Tứ trụ một dòng (`tu_tru.*.ten`), nơi sinh và giờ đã dùng (`lich.dia_diem.ten`, `lich.gio_mat_troi_thuc`), khẩu kính (`lich.khau_kinh`). Nêu mọi `canh_bao` bằng lời thường. Có `phuong_an_phu` khác mặc định thì nói rõ và mời nghiệm bàn (mục 4 dưới).
2. **Trục chính của lá số.** Chủ công, thứ công nói bằng lời thường: người này "làm nên chuyện" bằng cách nào, thành quả về ai, chính hay phản cục.
3. **Tính cách, công việc, tiền bạc.** 3 đến 5 nhận định, mỗi nhận định một căn cứ. Hướng nghề 3 đến 5 gợi ý.
4. **Thời vận.** Đại vận đang hành (can vận hay chi vận, đến khi nào), năm xem: chủ đề nổi lên, dẫn động đáng chú ý (chỉ những mục `pham_vi` "Đủ điều kiện ứng kỳ lớn"), trạng thái chủ công năm đó.
5. **Việc nên làm và lưu ý.** 3 việc nên ưu tiên, 3 điều nên tránh, đều gắn với lá số. Cuối cùng là câu miễn trừ.

Độ dài gợi ý: 400 đến 800 chữ. Cuối bài gợi ý: "Muốn xem bản đầy đủ dạng tệp HTML, xem kỹ một phần (công việc, hôn nhân, các năm tới) hoặc bản chuyên sâu, anh/chị nói thêm."

## 3. Bản chuyên sâu (khi người dùng yêu cầu)

Chạy thêm `--json-day-du`. Mặc định xuất tệp HTML bằng cùng khung, cùng script ghép và cùng nơi lưu như tệp 07 (mỗi mục dưới đây là một `<section>`); người dùng muốn đọc ngay trong chat thì trả trong chat. Các mục:

1. Dữ liệu lập bàn: bảng 4 trụ (can chi, thập thần, tàng can, nạp âm, trường sinh, tuần không), khẩu kính, khởi vận (`khoi_van.manh_phai`, `nam_khoi_van`), cảnh báo, phương án phụ.
2. Nghiệm bàn: kết quả đối chiếu sự kiện người dùng kể (nếu đã làm), hoặc lời mời nghiệm bàn.
3. Khí thế, Tân Chủ, căn khí (`khi_the`, `can_khi`), Thể Dụng sơ bộ, liên thể nếu có (tệp 01).
4. Chủ công, thứ công, các đường làm công khác; hiệu suất; công thần và phế thần (tệp 02).
5. Quy thuộc, chính phản cục, tầng bậc diễn giải (không quy ra tiền).
6. Quan hệ nguyên cục, mộ khố, tuần không, thần sát trọng yếu (tệp 03), chỉ những mục có trong JSON.
7. Tượng tổng thể và tính cách (tệp 04).
8. Tiền bạc.
9. Công việc, hướng nghề.
10. Hôn nhân.
11. Người thân (chỉ phần có đủ căn cứ cung và sao).
12. Sức khỏe: chỉ tham khảo, phòng ngừa.
13. Đại vận (tóm các vận chính, tách can vận, chi vận) và năm xem; nhịp các năm tới nếu đã chạy.
14. Giới hạn độ tin cậy (giờ sinh, mục "ứng viên", mục độ tin cậy thấp) và 3 đến 5 việc nên làm. Câu miễn trừ.

Hỏi chuyên đề (chỉ hôn nhân, chỉ năm nay...): giữ mục 1, 4 (gọn), mục chuyên đề, mục 14.

## 4. Nghiệm bàn và mốc quá khứ

Quy trình đầy đủ ở `SKILL.md` mục 4. Tóm tắt cách trình bày:

- Mời: "Giờ sinh của anh/chị nằm sát ranh nên lá số có hai khả năng: [tứ trụ mặc định] và [tứ trụ phương án phụ]. Anh/chị cho biết 2 đến 3 sự kiện lớn đã qua kèm năm (cưới, đổi việc, chuyển nhà, sinh con, mất người thân) để chọn lá số đúng hơn."
- Không kể trước kiểu "năm 2015 anh chắc đã đổi việc". Không dùng câu hỏi gợi ý dẫn dắt.
- **Bảng mốc quá khứ của bản HTML không phải "kể trước".** Bảng chỉ nêu năm có tín hiệu của engine và lĩnh vực bị chạm, để người dùng tự đối chiếu. Bảng phải mở đầu bằng một câu nói rõ AI không biết việc gì đã xảy ra, ví dụ: "Phần này không biết việc gì đã xảy ra với anh/chị; bảng chỉ liệt kê các năm lá số có tín hiệu mạnh và lĩnh vực có thể liên quan." Không viết sự kiện cụ thể như một khẳng định. Cách lấy dữ liệu: tệp 07 mục 2 và mục 4.
- Trước khi nói phương án phụ khác mặc định ở điểm nào, phải chạy đầy đủ lệnh ở `phuong_an_phu.<tên>.cach_lap_day_du`. Tóm tắt trong `phuong_an_phu` (`chu_cong`, `thu_cong`, `can_khi_can_ngay`, `khac_biet`) chỉ để biết có khác hay không.
- Trình bày kết quả: bảng sự kiện, năm, phương án nào có dẫn động chạm đúng cung, kết luận "nghiêng về phương án X (khớp m trên n sự kiện)".

## 5. Màu sắc, hướng, không gian

Engine không có luật về màu, hướng, chất liệu. Quy tắc chọn màu nằm ở tệp 07 mục 4, áp dụng cho mọi bản:

- Bản HTML mặc định luôn có mục Màu sắc (ô màu kèm mã màu). Bản ngắn và bản chuyên sâu chỉ nêu màu khi người dùng hỏi; khi nêu thì dùng cùng căn cứ, có thể kèm mã màu.
- Ở mọi bản, ghi rõ ngay đầu phần: "Phần này là tham khảo, độ tin cậy thấp, không phải kết quả của engine."
- Căn cứ được dùng: hành của chữ làm công trong `phan_ban.chu_cong.chu_the` (hành của thiên can lấy từ `tu_tru.<trụ>.ngu_hanh_can`, hành của địa chi lấy từ `tu_tru.<trụ>.tang_can[0].ngu_hanh`).
- Không gợi ý hướng ngồi, chất liệu, vật phẩm; không chọn màu theo nạp âm năm sinh.

## 6. Xuất tệp và nơi lưu

- Bản HTML mặc định và bản chuyên sâu dạng tệp: theo tệp 07 mục 5 và mục 6 (lưu ở `bao_cao/` của repo, thư mục này đã nằm trong `.gitignore`; người dùng chỉ nơi khác thì theo người dùng).
- Bản ngắn: trả trong chat, không tạo tệp trừ khi người dùng yêu cầu.

## 7. Tự kiểm (trước khi gửi, mọi bản)

1. Mọi can chi, năm, đại vận, thần sát, quan hệ trong bài đều có trong JSON vừa chạy (đúng đầu vào, đúng năm xem).
2. Không dùng thân vượng nhược, Dụng Thần, Hỷ Thần, Kỵ Thần.
3. Mỗi nhận định lớn có căn cứ: chữ nào, trụ nào, vai trò gì, quan hệ gì, trường JSON nào.
4. Đã tách can vận và chi vận.
5. Đã phân biệt mộ và khố, xung mở và xung phá; mục "ứng viên" viết là chưa chắc.
6. Không có ám hợp hai chi, tự hình, phản ngâm, thần sát ngoài JSON; không "200+"; nguồn engine ghi đúng.
7. Không để một thần sát đơn lẻ lật kết luận.
8. Không chữ Hán, không nhãn kỹ thuật tiếng Anh còn sót.
9. Không phán chết, tai nạn chắc chắn, ly hôn chắc chắn, số tiền; sức khỏe, pháp lý, đầu tư ghi là tham khảo; phần màu sắc có câu "tham khảo, độ tin cậy thấp".
10. Đã nói cảnh báo, phương án phụ đúng vị trí (mục 1); mọi mô tả khác biệt của phương án phụ lấy từ lần chạy đầy đủ theo `cach_lap_day_du`; không có câu ai đọc cũng đúng; có câu miễn trừ.
11. Bảng mốc quá khứ (nếu có) mở đầu bằng câu nói AI không biết việc gì đã xảy ra, chỉ nêu năm và lĩnh vực bị chạm.
