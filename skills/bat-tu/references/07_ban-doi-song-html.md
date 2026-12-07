# 07. Bản đời sống xuất tệp HTML (đầu ra mặc định)

## Nguồn gốc

- Chuyển từ `references/08-ung-dung-doi-song-va-html.md` của repo `bat-tu-manh-phai` (repo riêng của chủ repo này) theo yêu cầu ngày 07/12/2026: kết quả xem Bát Tự phải là một tệp HTML, không chỉ là bài trả lời ngắn trong chat.
- Đã sửa so với bản cũ:
  - Mốc quá khứ: không tự kể sự kiện. Lấy các năm có dẫn động "Đủ điều kiện ứng kỳ lớn" từ engine, nêu lĩnh vực bị chạm, để người dùng tự đối chiếu.
  - Lịch 12 tháng: bỏ, vì CLI chưa xuất lưu nguyệt. Ghi rõ trong mục Giới hạn.
  - Màu sắc: giữ, có ô màu và mã màu, nhưng ghi "tham khảo, độ tin cậy thấp". Bỏ hướng ngồi, chất liệu, vật phẩm.
  - Bỏ câu "giữ ví dụ trung tính để ai đọc cũng thấy đúng".

## 1. Khi nào dùng

Mặc định cho mọi yêu cầu "xem Bát Tự", "xem lá số". Chỉ trả bản ngắn trong chat khi người dùng nói rõ muốn ngắn, hoặc chỉ hỏi một câu chuyên đề (khung bản ngắn và bản chuyên sâu: `06_mau-bao-cao-va-kiem-tra.md`).

## 2. Lấy dữ liệu

1. Chạy lá số với năm xem (mục 2 của `SKILL.md`).
2. Chạy lại với `--nam-xem` cho từng năm của hai khoảng sau:
   - **Mốc quá khứ:** từ năm người dùng 17 tuổi mụ tới năm liền trước năm xem. Năm 17 tuổi mụ là năm sinh dương lịch cộng 16 (kiểm lại bằng `luu_nien.tuoi_mu` bằng 17). Người dùng chưa tới 18 tuổi mụ vào năm xem thì bỏ bảng mốc quá khứ.
   - **Nhịp sắp tới:** từ năm xem tới năm xem cộng 5, tính cả hai đầu, tổng cộng 6 năm.
3. Mỗi năm ghi lại: `luu_nien.can_chi`, `luu_nien.giai_doan`, `luu_nien.nam_giao_van`, `phan_ban.tue_van.hieu_ung`, các `dan_dong` có `pham_vi` "Đủ điều kiện ứng kỳ lớn", các `dan_dong` tầng Lưu niên, `tai_hien_trang_thai.giai_doan`.
4. **Năm nào có `phan_ban.tue_van.dan_dong_bi_cat: true`** thì danh sách `dan_dong` của bản gọn chưa đủ (bản gọn giữ tối đa 8 mục, ưu tiên mục "Đủ điều kiện ứng kỳ lớn", rồi tầng Lưu niên). Chạy lại riêng năm đó với `--json-day-du` để lấy đủ. Bản đầy đủ dài hơn giới hạn hiển thị của công cụ, nên ghi ra tệp tạm rồi chỉ in phần cần:

```bash
node "<thư mục skill>/chay.js" <các cờ như cũ> --nam-xem 2031 --json-day-du > "<thư mục tạm>/2031.json"
node -e "const j=JSON.parse(require('fs').readFileSync(process.argv[1],'utf8'));console.log(JSON.stringify(j.phan_ban.tue_van.dan_dong,null,1))" "<thư mục tạm>/2031.json"
```

5. Đọc thêm `03`, `04`, `05` để diễn giải.

## 3. Bố cục (11 mục, mỗi mục là một `<section>` có `id` và `data-muc="Tên ngắn"`)

| Mục | Nội dung |
|---|---|
| Tóm tắt | 4 nét riêng nổi bật nhất, mỗi nét một câu đậm và 1 đến 2 câu giải thích. Khi `canh_bao` không rỗng hoặc có `phuong_an_phu` với `khac_mac_dinh: true`: đặt một khung `<div class="luu-y">` ngay trong mục này, nói ngắn bằng lời thường điều gì làm lá số kém chắc (giờ sinh sát ranh, nơi sinh, khẩu kính) và lá số có thể đổi ra sao |
| Lá số | 4 trụ (can chi, thập thần, nạp âm), ngày âm lịch, giờ mặt trời thực, khoảng cách tới ranh canh giờ và tới mốc đổi ngày (`lich.khoang_cach`), khởi vận; nêu đủ từng cảnh báo và phương án phụ bằng lời thường |
| 1. Tính cách và cách làm nên chuyện | Chủ công, thứ công bằng lời đời thường; 2 đến 3 thói quen dễ tự làm khó mình; hướng hợp |
| 2. Cách học, ra quyết định, phản ứng khi áp lực | Từ chi ngày, thập thần sát can ngày, căn khí |
| 3. Tiền bạc | Nguồn thuận (theo chủ công, quy thuộc) và tình huống dễ hụt đặc thù của lá số |
| 4. Ngoài xã hội, khi về nhà, người đồng hành | Trụ năm, tháng so với trụ ngày, giờ; kiểu người nâng đỡ, kiểu người làm hao sức; bạn đời chỉ nói phần đủ căn cứ |
| 5. Sức khỏe | Có khung lưu ý "tham khảo, độ tin cậy thấp"; hành lệch theo `khi_the.diem_ngu_hanh`; gợi ý sinh hoạt gắn với cách làm việc của lá số |
| 6. Thời vận | Bảng mốc quá khứ để tự kiểm giờ sinh; giai đoạn đại vận hiện tại (tách can vận, chi vận); bảng nhịp năm xem và 5 năm tiếp theo, mỗi năm một nhãn |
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

### Cảnh báo và phương án phụ

- Khung lưu ý trong mục Tóm tắt là bắt buộc khi có cảnh báo hoặc phương án phụ khác mặc định; mục Lá số nêu đủ từng cảnh báo (cách nói từng mã: `doc-json.md` mục "canh_bao").
- Trước khi viết phương án phụ khác mặc định ở điểm nào, chạy đầy đủ lệnh ở `phuong_an_phu.<tên>.cach_lap_day_du`. Không suy ra từ tóm tắt.

### Mốc quá khứ

- Đây không phải "kể trước". Bảng chỉ nêu **năm** và **lĩnh vực bị chạm**; không viết sự kiện cụ thể như một khẳng định.
- Mở đầu bảng bằng một câu nói rõ AI không biết việc gì đã xảy ra, ví dụ: "Phần này không biết việc gì đã xảy ra với anh/chị; bảng chỉ liệt kê các năm lá số có tín hiệu mạnh và lĩnh vực có thể liên quan."
- Chỉ liệt kê năm có dẫn động "Đủ điều kiện ứng kỳ lớn". Cột "lĩnh vực" là lĩnh vực của chữ bị chạm (tra tệp 04, 05), viết dạng danh sách khả năng.
- Mời người dùng báo lại năm nào khớp, năm nào không.

### Nhãn năm (bảng nhịp năm xem và 5 năm tiếp theo)

Bốn nhãn: "Mốc đáng chú ý" (lớp `the moc`), "Cẩn trọng" (`the ct`), "Thuận" (`the ok`), "Giữ nhịp" (`the giu`).

Nguyên tắc:

- **Chỉ xét dẫn động tầng Lưu niên** (`dan_dong[i].tang` là "Lưu niên") khi gán nhãn năm. Dẫn động tầng Đại vận lặp lại suốt cả vận, dùng cho đoạn "giai đoạn đại vận hiện tại", không dùng để gán nhãn từng năm.
- **"Tầng Đại vận đã tiếp quản"** nghĩa là phần tử có `tang` "Đại vận" trong `tai_hien_trang_thai.giai_doan` có `da_tiep_quan: true`. Không suy từ `trang_thai`.
- Một năm thỏa nhiều điều kiện thì lấy nhãn đứng trước theo thứ tự ưu tiên: **Mốc đáng chú ý > Cẩn trọng > Thuận > Giữ nhịp**.

| Thứ tự | Nhãn | Điều kiện |
|---|---|---|
| 1 | Mốc đáng chú ý | Có ít nhất một dẫn động tầng Lưu niên với `pham_vi` "Đủ điều kiện ứng kỳ lớn", và tầng Đại vận đã tiếp quản (`da_tiep_quan: true`) |
| 2 | Cẩn trọng | Có dẫn động tầng Lưu niên loại Xung, Xuyên, Hình hoặc Phá dẫn động mà `nut` là can ngày hoặc chi ngày; hoặc tầng Lưu niên có `trang_thai` "Có biến động, cần trọng tài ngữ cảnh (ứng viên)" trong khi tầng Đại vận không ở trạng thái đó (biến động do chính năm ấy mang tới) |
| 3 | Thuận | Có dẫn động tầng Lưu niên loại Hợp dẫn động, Thân phận đáo vị hoặc Đáo vị mà `nut` trùng một chữ trong `phan_ban.chu_cong.chu_the` hoặc `phan_ban.chu_cong.doi_tuong` |
| 4 | Giữ nhịp | Các trường hợp còn lại, gồm cả `hieu_ung` "Trung tính" và hai tầng đều "Duy trì nguyên cục" |

Ghi chú khi đọc `tai_hien_trang_thai.giai_doan` (đã đối chiếu mã engine, hàm State Replay của `BlindJudgmentEngine`):

- Engine tái hiện dồn theo tầng: tầng Lưu niên tính gộp mọi thay đổi của tầng Đại vận cộng với của năm đó. Vì vậy trạng thái của tầng Đại vận thường lặp lại ở tầng Lưu niên suốt cả vận.
- Cờ `da_tiep_quan` chỉ được engine tính cho tầng Đại vận. Ở tầng Lưu niên cờ này **luôn là `false`**, không mang nghĩa "chưa tiếp quản".
- Gặp tầng Lưu niên có `trang_thai` "Giai đoạn đã tiếp quản chủ công" với `da_tiep_quan: false`: nghĩa là tính dồn tới năm đó (đại vận cộng lưu niên) đã có chữ đáo vị vào đúng chữ của chủ công, hoặc một phép hợp gặp đúng chữ đang bị xung trong nguyên cục, và không có thay đổi nào nặng hơn. Đây là nhãn trạng thái, không phải điều kiện của nhãn "Mốc đáng chú ý"; muốn biết đại vận đã tiếp quản hay chưa thì chỉ đọc `da_tiep_quan` của tầng Đại vận.
- `pham_vi` "Đủ điều kiện ứng kỳ lớn" chỉ có ở dẫn động tầng Lưu niên; engine gán nhãn này khi đại vận đang hành đã chạm trực tiếp chữ của chủ công, ngược lại gán "Chỉ là manh mối ứng kỳ". Dẫn động tầng Đại vận luôn là "Cấp giai đoạn".

Ghi một dòng dưới bảng: nhãn là diễn giải của AI theo quy tắc trên, không phải nhãn của engine.

### Màu sắc, sức khỏe

- **Màu sắc.** Ưu tiên hành của chữ trong `chu_cong.chu_the` (và hành sinh cho nó khi chữ đó không gốc); trung tính là hành của `doi_tuong`; tiết chế là hành đang mạnh nhất mà rút sức hoặc chế chữ làm công. Hành của thiên can lấy ở `tu_tru.<trụ>.ngu_hanh_can`, hành của địa chi lấy ở `tu_tru.<trụ>.tang_can[0].ngu_hanh`. Không chọn theo nạp âm năm sinh. Không gợi ý hướng, chất liệu, vật phẩm.
- **Sức khỏe, màu sắc** luôn có khung `<div class="luu-y">` ở đầu mục, ghi "tham khảo, độ tin cậy thấp".

## 5. Dựng tệp

Khung giao diện có sẵn: `mau/khung-bao-cao.html` (phông Be Vietnam Pro, nền sáng ấm, nút Chế độ tối, nút In / Lưu PDF, mục lục, thanh tiến độ đọc, bản in mở sẵn các khối căn cứ). Không viết lại CSS, JS.

1. Viết phần nội dung thành một tệp fragment (chỉ gồm các thẻ `<section>`) ở thư mục tạm.
2. Ghép:

```bash
node "<thư mục skill>/mau/ghep-bao-cao.js" --noi-dung <fragment.html> --out "<thư mục báo cáo>/NN_bat-tu-<ten>-<nam-sinh>.html" --tieu-de "Bát Tự của <Tên>" --phu-de "<giới tính, ngày giờ, nơi sinh, tứ trụ, năm xem>"
```

Cờ của script:

| Cờ | Ý nghĩa |
|---|---|
| `--noi-dung`, `--out`, `--tieu-de`, `--phu-de` | Bắt buộc |
| `--nhan`, `--chan-trang` | Tùy chọn: dòng nhãn trên tiêu đề và câu chân trang (mặc định là câu miễn trừ) |
| `--ghi-de` | Cho phép ghi đè tệp `--out` đã có. Chỉ dùng khi ghép lại chính tệp vừa tạo trong phiên này (ví dụ sửa lỗi nội dung rồi ghép lại). Bản mới của báo cáo đã giao thì làm theo mục 6, không ghi đè |

Script tự sinh mục lục từ `data-muc`; mỗi `<section>` phải có đủ `id` và `data-muc` (thứ tự thuộc tính tùy ý, được thêm thuộc tính khác như `class`), thiếu thì script báo lỗi nêu rõ section nào. Script từ chối nội dung còn chữ Hán hoặc dấu gạch dài, và không ghi đè tệp đã có nếu không có `--ghi-de`.

Lớp CSS dùng trong fragment: `.net` (lưới tóm tắt, mỗi nét một `<div>` con trực tiếp), `.tru` (4 trụ, mỗi trụ một `<div>` con trực tiếp chứa `.ten`, `.cc`, `.tt`), `.hai-cot` + `.khung`, `.luu-y`, `.cuon` bọc `<table>`, `.the ok|giu|ct|moc`, `.mau` (mỗi ô: `<div><i style="background:#..."></i><span>Tên<br><code>#...</code><br>Lý do</span></div>`), `.mo` (chữ phụ), `details.can-cu`.

Fragment mẫu (cấu trúc một `<section>`; nội dung chỉ để minh họa cách đặt thẻ):

```html
<section id="la-so" data-muc="Lá số">
  <h2>Lá số</h2>
  <div class="tru">
    <div><span class="ten">Năm</span><div class="cc">Canh Ngọ</div><div class="tt">Kiếp Tài trên Thất Sát<br>Lộ Bàng Thổ</div></div>
    <div><span class="ten">Tháng</span><div class="cc">Nhâm Ngọ</div><div class="tt">Thương Quan trên Thất Sát<br>Dương Liễu Mộc</div></div>
    <div><span class="ten">Ngày</span><div class="cc">Tân Hợi</div><div class="tt">Bản thân trên Thương Quan<br>Thoa Xuyến Kim</div></div>
    <div><span class="ten">Giờ</span><div class="cc">Ất Mùi</div><div class="tt">Thiên Tài trên Thiên Ấn<br>Sa Trung Kim</div></div>
  </div>
  <p>Đoạn giải thích bằng lời thường.</p>
  <div class="luu-y">Câu lưu ý khi có cảnh báo hoặc phương án phụ.</div>
  <details class="can-cu"><summary>Xem căn cứ lá số</summary><ul>
    <li><strong>Tứ trụ:</strong> lấy từ <code>tu_tru.*.ten</code>, thập thần từ <code>tu_tru.*.thap_than_can</code>, <code>tu_tru.*.thap_than_chi</code>.</li>
  </ul></details>
</section>
```

Mỗi trụ là một `<div>` con trực tiếp của `.tru`; bên trong dùng `.ten`, `.cc`, `.tt`. Thập thần, nạp âm trong fragment thật phải lấy từ JSON vừa chạy, không chép từ mẫu này.

## 6. Nơi lưu

- Mặc định: thư mục `bao_cao/` ở gốc repo (đã nằm trong `.gitignore`, không đưa lên GitHub). Người dùng chỉ nơi khác thì theo người dùng.
- Tên tệp đánh số tăng dần: liệt kê thư mục, lấy số lớn nhất cộng 1. Bản mới của cùng một người: chuyển bản cũ vào `bao_cao/_backup/`, không xóa.
- Sau khi tạo: mở tệp cho người dùng và báo đường dẫn tuyệt đối. Trong chat chỉ tóm tắt 4 nét chính và các điểm cần người dùng xác nhận (giờ sinh, mốc quá khứ).

## 7. Kiểm trước khi giao

- Tệp tồn tại, không còn `{{...}}`, không có "Times New Roman".
- Mở thử: mục lục nhảy đúng, nút Chế độ tối đổi được, không lỗi console.
- Mục Tóm tắt có khung lưu ý khi có cảnh báo hoặc phương án phụ khác mặc định; bảng mốc quá khứ mở đầu bằng câu nói AI không biết việc gì đã xảy ra.
- Chạy bảng tự kiểm ở `06_mau-bao-cao-va-kiem-tra.md` mục 7.
