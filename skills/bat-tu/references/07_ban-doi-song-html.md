# 07. Bản đời sống xuất tệp HTML (đầu ra mặc định)

## Nguồn gốc

- Chuyển từ `references/08-ung-dung-doi-song-va-html.md` của repo `bat-tu-manh-phai` (repo riêng của chủ repo này) theo yêu cầu ngày 07/12/2026: kết quả xem Bát Tự phải là một tệp HTML, không chỉ là bài trả lời ngắn trong chat.
- Đã sửa so với bản cũ:
  - Mốc quá khứ: không tự kể sự kiện. Lấy các năm có dẫn động "Đủ điều kiện ứng kỳ lớn" từ engine, nêu lĩnh vực bị chạm, để người dùng tự đối chiếu.
  - Lịch 12 tháng: bỏ, vì CLI chưa xuất lưu nguyệt. Ghi rõ trong mục Giới hạn.
  - Màu sắc: giữ, có ô màu và mã màu, nhưng ghi "tham khảo, độ tin cậy thấp". Bỏ hướng ngồi, chất liệu, vật phẩm.
  - Bỏ câu "giữ ví dụ trung tính để ai đọc cũng thấy đúng".

## 1. Khi nào dùng

Mặc định cho mọi yêu cầu "xem Bát Tự", "xem lá số". Chỉ trả bản ngắn trong chat khi người dùng nói rõ muốn ngắn, hoặc chỉ hỏi một câu chuyên đề.

## 2. Lấy dữ liệu

1. Chạy lá số với năm xem (mục 2 của `SKILL.md`).
2. Chạy lại với `--nam-xem` cho từng năm: từ năm người dùng khoảng 17 tuổi tới năm trước năm xem (mốc quá khứ), và năm xem cộng 5 năm (nhịp sắp tới). Mỗi năm ghi lại: `luu_nien.can_chi`, `luu_nien.giai_doan`, `luu_nien.nam_giao_van`, `phan_ban.tue_van.hieu_ung`, các `dan_dong` có `pham_vi` "Đủ điều kiện ứng kỳ lớn", các `dan_dong` tầng Lưu niên, `tai_hien_trang_thai.giai_doan`.
3. Đọc thêm `03`, `04`, `05` để diễn giải.

## 3. Bố cục (mỗi mục là một `<section id="..." data-muc="Tên ngắn">`)

| Mục | Nội dung |
|---|---|
| Tóm tắt | 4 nét riêng nổi bật nhất, mỗi nét một câu đậm và 1 đến 2 câu giải thích |
| Lá số | 4 trụ (can chi, thập thần, nạp âm), ngày âm lịch, giờ mặt trời thực, khoảng cách tới ranh canh giờ, khởi vận; cảnh báo và phương án phụ nói bằng lời thường |
| 1. Tính cách và cách làm nên chuyện | Chủ công, thứ công bằng lời đời thường; 2 đến 3 thói quen dễ tự làm khó mình; hướng hợp |
| 2. Cách học, ra quyết định, phản ứng khi áp lực | Từ chi ngày, thập thần sát can ngày, căn khí |
| 3. Tiền bạc | Nguồn thuận (theo chủ công, quy thuộc) và tình huống dễ hụt đặc thù của lá số |
| 4. Ngoài xã hội, khi về nhà, người đồng hành | Trụ năm, tháng so với trụ ngày, giờ; kiểu người nâng đỡ, kiểu người làm hao sức; bạn đời chỉ nói phần đủ căn cứ |
| 5. Sức khỏe | Có khung lưu ý "tham khảo, độ tin cậy thấp"; hành lệch theo `khi_the.diem_ngu_hanh`; gợi ý sinh hoạt gắn với cách làm việc của lá số |
| 6. Thời vận | Bảng mốc quá khứ để tự kiểm giờ sinh; giai đoạn đại vận hiện tại (tách can vận, chi vận); bảng nhịp năm xem và 5 năm tới, mỗi năm một nhãn |
| 7. Màu sắc (tham khảo) | Khung lưu ý; ba nhóm: nên ưu tiên, trung tính, nên tiết chế; mỗi màu một ô màu kèm mã |
| Nên và tránh | 5 việc nên ưu tiên, 5 điều nên tránh, đều gắn với lá số |
| Giới hạn | Giờ sinh, mức chắc chắn, hoàn cảnh đã biết, phần chưa có, nguồn engine, ngày lập, câu miễn trừ |

Dưới mỗi mục có khối căn cứ, đóng mặc định:

```html
<details class="can-cu"><summary>Xem căn cứ lá số</summary><ul>
  <li><strong>Tên ý:</strong> chữ nào, trụ nào, cơ chế gì (<code>đường.dẫn.trường</code>).</li>
</ul></details>
```

Phần nội dung chính viết bằng lời đời thường; thuật ngữ và đường dẫn trường JSON chỉ nằm trong khối căn cứ.

## 4. Quy tắc riêng của từng phần

- **Mốc quá khứ.** Chỉ liệt kê năm có dẫn động "Đủ điều kiện ứng kỳ lớn". Cột "chủ đề" là lĩnh vực của chữ bị chạm (tra tệp 04, 05), viết dạng danh sách khả năng, mở đầu bằng câu nói rõ AI không biết việc gì đã xảy ra. Mời người dùng báo lại năm nào khớp.
- **Nhãn năm.** Bốn nhãn: "Thuận" (lớp `the ok`), "Giữ nhịp" (`the giu`), "Cẩn trọng" (`the ct`), "Mốc đáng chú ý" (`the moc`). Cách gán: hiệu ứng "Trung tính" và hai tầng "Duy trì nguyên cục" là Giữ nhịp; có Xung, Xuyên, Hình, Phá dẫn động vào can ngày, chi ngày hoặc trạng thái "Có biến động" là Cẩn trọng; Hợp dẫn động hoặc đáo vị vào đúng `chu_the`, `doi_tuong` của chủ công là Thuận; năm có ứng kỳ lớn khi tầng Đại vận đã tiếp quản là Mốc đáng chú ý. Ghi một dòng dưới bảng: nhãn là diễn giải của AI, không phải nhãn engine.
- **Màu sắc.** Ưu tiên hành của chữ trong `chu_cong.chu_the` (và hành sinh cho nó khi chữ đó không gốc); trung tính là hành của `doi_tuong`; tiết chế là hành đang mạnh nhất mà rút sức hoặc chế chữ làm công. Không chọn theo nạp âm năm sinh. Không gợi ý hướng, chất liệu, vật phẩm.
- **Sức khỏe, màu sắc** luôn có khung `<div class="luu-y">` ở đầu mục.

## 5. Dựng tệp

Khung giao diện có sẵn: `mau/khung-bao-cao.html` (phông Be Vietnam Pro, nền sáng ấm, nút Chế độ tối, nút In / Lưu PDF, mục lục, thanh tiến độ đọc, bản in mở sẵn các khối căn cứ). Không viết lại CSS, JS.

1. Viết phần nội dung thành một tệp fragment (chỉ gồm các thẻ `<section>`) ở thư mục tạm.
2. Ghép:

```bash
node "<thư mục skill>/mau/ghep-bao-cao.js" --noi-dung <fragment.html> --out "<thư mục báo cáo>/NN_bat-tu-<ten>-<nam-sinh>.html" --tieu-de "Bát Tự của <Tên>" --phu-de "<giới tính, ngày giờ, nơi sinh, tứ trụ, năm xem>"
```

Script tự sinh mục lục từ `data-muc`, từ chối nội dung còn chữ Hán hoặc dấu gạch dài, không ghi đè tệp đã có.

Lớp CSS dùng trong fragment: `.net` (lưới tóm tắt), `.tru` (4 trụ: `.ten`, `.cc`, `.tt`), `.hai-cot` + `.khung`, `.luu-y`, `.cuon` bọc `<table>`, `.the ok|giu|ct|moc`, `.mau` (mỗi ô: `<div><i style="background:#..."></i><span>Tên<br><code>#...</code><br>Lý do</span></div>`), `.mo` (chữ phụ), `details.can-cu`.

## 6. Nơi lưu

- Mặc định: thư mục `bao_cao/` ở gốc repo (đã nằm trong `.gitignore`, không đưa lên GitHub). Người dùng chỉ nơi khác thì theo người dùng.
- Tên tệp đánh số tăng dần: liệt kê thư mục, lấy số lớn nhất cộng 1. Bản mới của cùng một người: chuyển bản cũ vào `bao_cao/_backup/`, không xóa.
- Sau khi tạo: mở tệp cho người dùng và báo đường dẫn tuyệt đối. Trong chat chỉ tóm tắt 4 nét chính và các điểm cần người dùng xác nhận (giờ sinh, mốc quá khứ).

## 7. Kiểm trước khi giao

- Tệp tồn tại, không còn `{{...}}`, không có "Times New Roman".
- Mở thử: mục lục nhảy đúng, nút Chế độ tối đổi được, không lỗi console.
- Chạy bảng tự kiểm ở `06_mau-bao-cao-va-kiem-tra.md` mục 7.
