# 06. Khung báo cáo, văn phong, tự kiểm

## Nguồn gốc

- Chuyển và sửa từ `references/06-output-template-and-qa.md` (khung 14 mục, checklist 10 điểm) và `references/08-ung-dung-doi-song-va-html.md` (bản đời sống dễ hiểu, xuất HTML) của repo `bat-tu-manh-phai` (repo riêng của chủ repo này).
- Phần này là quy ước biên soạn, không phải tri thức Manh Phái.
- Đã sửa khi chuyển:
  - Bản mặc định rút còn 5 mục; khung đầy đủ chỉ dùng khi người dùng yêu cầu chuyên sâu.
  - Bỏ yêu cầu bắt buộc nêu màu sắc kèm mã Hex, hướng ngồi, chất liệu và lịch 12 tháng kiểu "đèn giao thông": engine không có luật cho các mục này, và CLI không xuất lưu nguyệt.
  - Bỏ câu "giữ ví dụ trung tính, linh hoạt để ai đọc cũng thấy đúng" (mâu thuẫn với yêu cầu không nói chung chung, dễ thành hiệu ứng Barnum).
  - Mục "Nghiệm bàn" đổi từ AI tự kể quá khứ sang hỏi người dùng sự kiện rồi đối chiếu `phuong_an_phu`.
  - Bỏ quy chuẩn HTML chi tiết; chỉ xuất tệp khi người dùng yêu cầu.

## 1. Văn phong

- Tiếng Việt bình dị, câu ngắn, như một người cố vấn điềm đạm. Không chèn chữ Hán, không rải thuật ngữ trong câu chính; thuật ngữ và đường dẫn trường JSON để ở phần "Căn cứ".
- Mỗi nhận định phải mọc ra từ lá số này. Cấm câu ai đọc cũng thấy đúng, ví dụ "nên giữ sức khỏe, ngủ đủ giấc", "bên ngoài cứng rắn nhưng bên trong mềm yếu", "có lúc hướng ngoại, có lúc hướng nội". Không có căn cứ riêng thì bỏ câu đó.
- Có hoàn cảnh người dùng thì gắn ví dụ vào hoàn cảnh đó. Không có thì nói theo cấu trúc lá số và ghi rõ chưa biết hoàn cảnh; không viết mập mờ cho vừa mọi người.
- Tín hiệu bất lợi: viết là xu hướng và việc nên làm. Không hù dọa, không nịnh.
- Không ghi "chắc chắn", "nhất định", "100%".

Mẫu khối căn cứ (dưới mỗi mục):

```
Căn cứ: chủ công "Thực Thương tiết tú", Tiết dụng, Thành lập, chủ yếu quy chủ (phan_ban.chu_cong); Can ngày Tân làm vào Can giờ Nhâm (chu_the, doi_tuong).
```

## 2. Bản mặc định (5 mục)

1. **Lá số và độ tin cậy.** Tứ trụ một dòng (`tu_tru.*.ten`), nơi sinh và giờ đã dùng (`lich.dia_diem.ten`, `lich.gio_mat_troi_thuc`), khẩu kính (`lich.khau_kinh`). Nêu mọi `canh_bao` bằng lời thường. Có `phuong_an_phu` khác mặc định thì nói rõ và mời nghiệm bàn (mục 4 dưới).
2. **Trục chính của lá số.** Chủ công, thứ công nói bằng lời thường: người này "làm nên chuyện" bằng cách nào, thành quả về ai, chính hay phản cục.
3. **Tính cách, công việc, tiền bạc.** 3 đến 5 nhận định, mỗi nhận định một căn cứ. Hướng nghề 3 đến 5 gợi ý.
4. **Thời vận.** Đại vận đang hành (can vận hay chi vận, đến khi nào), năm xem: chủ đề nổi lên, dẫn động đáng chú ý (chỉ những mục `pham_vi` "Đủ điều kiện ứng kỳ lớn"), trạng thái chủ công năm đó.
5. **Việc nên làm và lưu ý.** 3 việc nên ưu tiên, 3 điều nên tránh, đều gắn với lá số. Cuối cùng là câu miễn trừ.

Độ dài gợi ý: 400 đến 800 chữ. Cuối bài gợi ý: "Muốn xem kỹ phần nào (công việc, hôn nhân, các năm tới) hoặc bản chuyên sâu, anh/chị nói thêm."

## 3. Bản chuyên sâu (khi người dùng yêu cầu)

Chạy thêm `--json-day-du`. Các mục:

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

## 4. Nghiệm bàn

Quy trình đầy đủ ở `SKILL.md` mục 4. Tóm tắt cách trình bày:

- Mời: "Giờ sinh của anh/chị nằm sát ranh nên lá số có hai khả năng: [tứ trụ mặc định] và [tứ trụ phương án phụ]. Anh/chị cho biết 2 đến 3 sự kiện lớn đã qua kèm năm (cưới, đổi việc, chuyển nhà, sinh con, mất người thân) để chọn lá số đúng hơn."
- Không kể trước kiểu "năm 2015 anh chắc đã đổi việc". Không dùng câu hỏi gợi ý dẫn dắt.
- Trình bày kết quả: bảng sự kiện, năm, phương án nào có dẫn động chạm đúng cung, kết luận "nghiêng về phương án X (khớp m trên n sự kiện)".

## 5. Màu sắc, hướng, không gian (chỉ khi người dùng hỏi)

Engine không có luật về màu, hướng, chất liệu. Nếu người dùng hỏi:
- Ghi rõ ở đầu: "Phần này là tham khảo, độ tin cậy thấp, không phải kết quả của engine."
- Căn cứ duy nhất được dùng: hành của chữ làm công trong `phan_ban.chu_cong.chu_the` (hành của can, chi lấy từ `tu_tru.*.tang_can[].ngu_hanh` hoặc `nhat_chu.ngu_hanh`). Gợi ý nhóm màu theo quy ước phổ biến của ngũ hành (Mộc xanh lá, Hỏa đỏ, Thổ vàng nâu, Kim trắng xám, Thủy đen xanh đậm), nêu tên màu, không đưa mã Hex.
- Không gợi ý hướng ngồi, chất liệu, vật phẩm; không chọn màu theo nạp âm năm sinh.

## 6. Xuất tệp

Chỉ khi người dùng yêu cầu. Mặc định Markdown. Báo cáo chứa thông tin cá nhân: không lưu vào trong repo; hỏi người dùng nơi lưu.

## 7. Tự kiểm (trước khi gửi)

1. Mọi can chi, năm, đại vận, thần sát, quan hệ trong bài đều có trong JSON vừa chạy (đúng đầu vào, đúng năm xem).
2. Không dùng thân vượng nhược, Dụng Thần, Hỷ Thần, Kỵ Thần.
3. Mỗi nhận định lớn có căn cứ: chữ nào, trụ nào, vai trò gì, quan hệ gì, trường JSON nào.
4. Đã tách can vận và chi vận.
5. Đã phân biệt mộ và khố, xung mở và xung phá; mục "ứng viên" viết là chưa chắc.
6. Không có ám hợp hai chi, tự hình, phản ngâm, thần sát ngoài JSON; không "200+"; nguồn engine ghi đúng.
7. Không để một thần sát đơn lẻ lật kết luận.
8. Không chữ Hán, không nhãn kỹ thuật tiếng Anh còn sót.
9. Không phán chết, tai nạn chắc chắn, ly hôn chắc chắn, số tiền; sức khỏe, pháp lý, đầu tư ghi là tham khảo.
10. Đã nói cảnh báo, phương án phụ; không có câu ai đọc cũng đúng; có câu miễn trừ.
