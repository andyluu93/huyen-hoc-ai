# Cách cục phổ biến

Danh sách **ngắn có chủ ý**: chỉ gồm các cách cục phổ biến, điều kiện rõ, kiểm được hoàn toàn bằng JSON. Tham khảo cách hiểu phổ biến trong sách Tử Vi Việt Nam (ví dụ sách của cụ Thái Thứ Lang, cụ Thiên Lương), không chép nguyên văn. Sách có hàng trăm cách cục khác với điều kiện chi tiết hơn; cách nào không có ở đây thì **không nêu**, trừ khi người dùng hỏi đích danh, và khi đó phải nói "cách này không nằm trong danh sách đã kiểm của skill".

## Quy tắc dùng

1. Chỉ nêu một cách cục khi **đủ mọi điều kiện** dưới đây, và phải trích bằng chứng: tên sao, cung, địa chi lấy từ JSON. Thiếu một điều kiện thì không nêu, hoặc nói "có dáng ... nhưng chưa đủ điều kiện".
2. "Tam phương tứ chính Mệnh" = cung Mệnh, Thiên Di, Tài Bạch, Quan Lộc (xem `cung-vi.md`). "Giáp Mệnh" = hai cung kề hai bên cung Mệnh (địa chi liền trước và liền sau).
3. Một cách cục tốt bị **giảm** khi trong cung chính của cách có Tuần hoặc Triệt, có Hóa Kỵ, hoặc có sát tinh hãm (Kình, Đà, Hỏa, Linh, Không, Kiếp với `do_sang: "hãm"`). Cách cục xấu được **giảm** khi gặp Tuần Triệt hoặc nhiều cát tinh. Nói mức giảm như xu hướng, sách không thống nhất mức độ.
4. Cách cục liên quan Hỏa Tinh, Linh Tinh, Thiên Khôi, Thiên Việt: vị trí các sao này khác nhau giữa các nguồn (`docs/04_tu-vi.md`), nên luôn kèm câu "vị trí sao này tùy sách".
5. Cách cục là một yếu tố, không thay cho việc đọc toàn bộ lá số.

## Danh sách

### 1. Tử Phủ đồng cung
- **Điều kiện**: Tử Vi và Thiên Phủ cùng trong `chinh_tinh` của cung Mệnh (cấu trúc này chỉ xảy ra ở Dần hoặc Thân).
- **Ý nghĩa phổ thông**: vững vàng, có tố chất lãnh đạo và giữ của, đời sống ổn định nếu có cát tinh hỗ trợ.
- **Lưu ý**: nhiều sách cho rằng cần Tả Hữu, Khôi Việt hoặc Lộc mới phát huy; gặp Không Kiếp hoặc Tuần Triệt thì giảm.

### 2. Tử Phủ Vũ Tướng
- **Điều kiện**: đủ bốn sao Tử Vi, Thiên Phủ, Vũ Khúc, Thiên Tướng trong tam phương tứ chính Mệnh.
- **Ý nghĩa**: hợp tổ chức, quản lý, tài chính, hành chính; trọng sự ổn định.

### 3. Sát Phá Tham
- **Điều kiện**: cung Mệnh có Thất Sát, Phá Quân hoặc Tham Lang trong `chinh_tinh` (ba sao luôn ở ba cung tam hợp nên sẽ hội đủ).
- **Ý nghĩa**: đời nhiều biến động, dám thay đổi, hợp môi trường cạnh tranh, kinh doanh, kỹ thuật, quân sự; thành bại đều rõ.
- **Lưu ý**: sao sáng và có cát tinh thì thiên về làm nên; sao hãm gặp sát tinh thì thăng trầm mạnh.

### 4. Cơ Nguyệt Đồng Lương
- **Điều kiện**: đủ bốn sao Thiên Cơ, Thái Âm, Thiên Đồng, Thiên Lương trong tam phương tứ chính Mệnh.
- **Ý nghĩa**: ổn định, cẩn thận, hợp công việc chuyên môn, hành chính, làm công ăn lương lâu dài. Câu sách hay dẫn đại ý là hợp làm việc cho cơ quan, tổ chức.

### 5. Cự Nhật đồng cung
- **Điều kiện**: Cự Môn và Thái Dương cùng trong `chinh_tinh` cung Mệnh (chỉ xảy ra ở Dần hoặc Thân).
- **Ý nghĩa**: ăn nói tốt, hợp nghề dùng lời nói (giảng dạy, luật, truyền thông), có danh tiếng. Thái Dương sáng thì tốt hơn; xem `do_sang` của Thái Dương trong JSON.

### 6. Nhật Nguyệt đồng cung
- **Điều kiện**: Thái Dương và Thái Âm cùng trong `chinh_tinh` cung Mệnh (chỉ xảy ra ở Sửu hoặc Mùi).
- **Ý nghĩa**: tính cách có hai mặt, linh hoạt, đa tài; nhiều sách cho rằng cần Tuần Triệt hoặc Xương Khúc, Khoa để tốt hơn. Mức độ tùy sách.

### 7. Nhật Nguyệt sáng sủa
- **Điều kiện**: Thái Dương và Thái Âm đều có `do_sang` là miếu, vượng hoặc đắc, và cả hai nằm trong tam phương tứ chính Mệnh.
- **Ý nghĩa**: sáng sủa, có danh, được người giúp.
- **Lưu ý**: sách cổ định nghĩa các cách "Nhật Nguyệt tịnh minh", "Nhật Nguyệt chiếu bích" chặt hơn theo từng vị trí; skill chỉ dùng điều kiện rộng ở trên và gọi là "Nhật Nguyệt sáng chiếu Mệnh", không gán tên cách cổ.

### 8. Vũ Tham đồng cung
- **Điều kiện**: Vũ Khúc và Tham Lang cùng trong `chinh_tinh` cung Mệnh hoặc Tài Bạch (chỉ xảy ra ở Sửu hoặc Mùi).
- **Ý nghĩa**: có chí làm giàu; sách phổ biến nói đại ý trẻ vất vả, về sau mới khá. Không nói mốc tuổi cụ thể như điều chắc chắn.

### 9. Hỏa Tham, Linh Tham
- **Điều kiện**: Tham Lang cùng cung với Hỏa Tinh (hoặc Linh Tinh) tại Mệnh, Tài Bạch hoặc Quan Lộc.
- **Ý nghĩa**: nhiều sách coi là cách phát nhanh, có cơ hội bất ngờ, nhưng cũng đi nhanh nếu thiếu cát tinh.
- **Lưu ý**: vị trí Hỏa Tinh, Linh Tinh khác nhau giữa lasotuvi và iztro (33 trên 62 lá số lệch Hỏa Tinh). Bắt buộc nói "vị trí Hỏa, Linh tùy sách, cách này chỉ tham khảo".

### 10. Lộc Mã giao trì
- **Điều kiện**: Thiên Mã cùng cung với Lộc Tồn hoặc với sao có Hóa Lộc (xem `cung[].tu_hoa`), tại Mệnh, Thiên Di, Tài Bạch hoặc Quan Lộc.
- **Ý nghĩa**: tiền bạc gắn với đi lại, giao thương, thay đổi; hợp kinh doanh, làm xa.
- **Lưu ý**: một số sách tính cả khi Lộc và Mã ở hai cung xung chiếu hoặc tam hợp; skill chỉ gọi tên cách khi cùng cung, các trường hợp khác nói "Lộc và Mã có liên hệ".

### 11. Song Lộc
- **Điều kiện**: Lộc Tồn và Hóa Lộc cùng cung, hoặc cả hai đều nằm trong tam phương tứ chính Mệnh.
- **Ý nghĩa**: tài lộc dồi dào hơn mức thường, có nguồn thu ổn định.

### 12. Khoa Quyền Lộc hội Mệnh
- **Điều kiện**: Hóa Lộc, Hóa Quyền, Hóa Khoa (Tứ Hóa gốc trong `tu_hoa`) đều nằm trong tam phương tứ chính Mệnh.
- **Ý nghĩa**: có danh, có quyền, có lộc; thuận lợi trong học hành và sự nghiệp. Có Hóa Kỵ cùng nằm trong tam phương tứ chính thì giảm.

### 13. Tả Hữu, Xương Khúc, Khôi Việt hội Mệnh
- **Điều kiện** (xét từng cặp riêng): cả hai sao của cặp cùng ở Mệnh, hoặc giáp Mệnh (mỗi sao một cung kề), hoặc một ở Mệnh một ở Thiên Di.
- **Ý nghĩa**: Tả Hữu: được giúp, có người hợp tác; Xương Khúc: học giỏi, văn chương, khéo léo; Khôi Việt: được bề trên nâng đỡ.
- **Lưu ý**: Khôi Việt đảo vị trí ở can Đinh, Mậu, Canh, Nhâm giữa các nguồn; với cặp này kèm câu "vị trí tùy sách".

### 14. Thất Sát ở Dần hoặc Thân đối Tử Phủ
- **Điều kiện**: cung Mệnh ở Dần hoặc Thân có Thất Sát; cung Thiên Di có Tử Vi và Thiên Phủ.
- **Ý nghĩa**: sách thường coi là Thất Sát được chế hóa, người có chí lớn, dám làm và có tổ chức.
- **Lưu ý**: sách gọi là "Thất Sát triều đẩu" hoặc "ngưỡng đẩu"; tên gọi theo vị trí không thống nhất, nên chỉ mô tả cấu trúc, không khẳng định tên.

### 15. Không Kiếp tại hoặc giáp Mệnh
- **Điều kiện**: Địa Không hoặc Địa Kiếp trong `phu_tinh` cung Mệnh; hoặc Địa Không và Địa Kiếp ở hai cung giáp Mệnh.
- **Ý nghĩa**: dễ hao tán, đời có lúc thăng trầm bất ngờ, suy nghĩ khác thường. Sao đắc địa (`do_sang` đắc trở lên) thì có thể thành sáng tạo, liều mà được.
- **Cách nói**: "nên thận trọng với quyết định tiền bạc lớn", không phán phá sản.

### 16. Lộc Tồn ở Mệnh, Kình Đà giáp
- **Điều kiện**: Lộc Tồn trong `phu_tinh` cung Mệnh (khi đó Kình Dương và Đà La luôn ở hai cung kề).
- **Ý nghĩa**: biết giữ của, cẩn thận; sách phổ biến nói cũng dễ bị bó buộc, khó bứt phá, hay lo.

## Không dùng

- Các cách cục chỉ có trong một trường phái (ví dụ cách dựa trên phi hóa can cung) vì JSON không có dữ liệu.
- Các cách đặt tên theo năm sinh cụ thể kết hợp nhiều điều kiện mà skill không kiểm được hết.
- Không suy ra cách cục từ phương án phụ (`phuong_an_phu`) vì phương án phụ không có phụ tinh.
