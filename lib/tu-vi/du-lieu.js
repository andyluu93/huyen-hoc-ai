// Bảng dữ liệu an sao Tử Vi trường phái Việt Nam.
// Chuyển từ thư viện lasotuvi (doanguyen, MIT, https://github.com/doanguyen/lasotuvi,
// commit ace8379a3ea033674e8a9096f5b98a9e2041eace), các tệp AmDuong.py, Sao.py, DiaBan.py, App.py.
// Giấy phép gốc giữ ở lib/tu-vi/LICENSE-lasotuvi.txt.
// Quy ước chỉ số cung trên địa bàn giữ như lasotuvi: 1 = Tý, 2 = Sửu, ..., 12 = Hợi.
// Can năm: 1 = Giáp, ..., 10 = Quý.

export const TEN_CHI = [null, 'Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
export const TEN_CAN = [null, 'Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];

// Âm dương của can: 1 dương, -1 âm (AmDuong.py, thienCan).
export const AM_DUONG_CAN = [null, 1, -1, 1, -1, 1, -1, 1, -1, 1, -1];
// Vị trí Lộc Tồn theo can năm (AmDuong.py, thienCan.vitriDiaBan).
export const LOC_TON_THEO_CAN = [null, 3, 4, 6, 7, 6, 7, 9, 10, 12, 1];

export const HANH = { K: 'Kim', M: 'Mộc', T: 'Thủy', H: 'Hỏa', O: 'Thổ' };

// Hành của cung địa bàn (DiaBan.py).
export const HANH_CUNG = [null, 'Thủy', 'Thổ', 'Mộc', 'Mộc', 'Thổ', 'Hỏa', 'Hỏa', 'Thổ', 'Kim', 'Kim', 'Thổ', 'Thủy'];

// Tên 12 cung chức, đếm thuận từ cung Mệnh (DiaBan.py, cungChu).
export const TEN_CUNG_CHUC = ['Mệnh', 'Phụ Mẫu', 'Phúc Đức', 'Điền Trạch', 'Quan Lộc', 'Nô Bộc', 'Thiên Di', 'Tật Ách', 'Tài Bạch', 'Tử Tức', 'Phu Thê', 'Huynh Đệ'];

// Cục theo hành nạp âm của cung Mệnh (AmDuong.py, nguHanh).
export const CUC = {
  K: { so: 4, ten: 'Kim tứ cục', hanh: 'Kim' },
  M: { so: 3, ten: 'Mộc tam cục', hanh: 'Mộc' },
  T: { so: 2, ten: 'Thủy nhị cục', hanh: 'Thủy' },
  H: { so: 6, ten: 'Hỏa lục cục', hanh: 'Hỏa' },
  O: { so: 5, ten: 'Thổ ngũ cục', hanh: 'Thổ' },
};

// Ngũ hành nạp âm: khóa "<hành><nhóm>" (AmDuong.py, nguHanhNapAm); giữ cách viết của lasotuvi, chỉ đổi sang chữ hoa đầu từ.
export const TEN_NAP_AM = {
  K1: 'Hải Trung Kim', T1: 'Giáng Hạ Thủy', H1: 'Tích Lịch Hỏa', O1: 'Bích Thượng Thổ', M1: 'Tang Đố Mộc',
  T2: 'Đại Khê Thủy', H2: 'Lư Trung Hỏa', O2: 'Thành Đầu Thổ', M2: 'Tòng Bá Mộc', K2: 'Kim Bạch Kim',
  H3: 'Phú Đăng Hỏa', O3: 'Sa Trung Thổ', M3: 'Đại Lâm Mộc', K3: 'Bạch Lạp Kim', T3: 'Trường Lưu Thủy',
  K4: 'Sa Trung Kim', T4: 'Thiên Hà Thủy', H4: 'Thiên Thượng Hỏa', O4: 'Lộ Bàn Thổ', M4: 'Dương Liễu Mộc',
  T5: 'Truyền Trung Thủy', H5: 'Sơn Hạ Hỏa', O5: 'Đại Trạch Thổ', M5: 'Thạch Lựu Mộc', K5: 'Kiếm Phong Kim',
  H6: 'Sơn Đầu Hỏa', O6: 'Ốc Thượng Thổ', M6: 'Bình Địa Mộc', K6: 'Xoa Xuyến Kim', T6: 'Đại Hải Thủy',
};

// Ma trận nạp âm [chi][can] (AmDuong.py, matranNapAm); null là tổ hợp can chi không tồn tại.
const N = null;
export const MA_TRAN_NAP_AM = [
  null,
  [null, 'K1', N, 'T1', N, 'H1', N, 'O1', N, 'M1', N],
  [null, N, 'K1', N, 'T1', N, 'H1', N, 'O1', N, 'M1'],
  [null, 'T2', N, 'H2', N, 'O2', N, 'M2', N, 'K2', N],
  [null, N, 'T2', N, 'H2', N, 'O2', N, 'M2', N, 'K2'],
  [null, 'H3', N, 'O3', N, 'M3', N, 'K3', N, 'T3', N],
  [null, N, 'H3', N, 'O3', N, 'M3', N, 'K3', N, 'T3'],
  [null, 'K4', N, 'T4', N, 'H4', N, 'O4', N, 'M4', N],
  [null, N, 'K4', N, 'T4', N, 'H4', N, 'O4', N, 'M4'],
  [null, 'T5', N, 'H5', N, 'O5', N, 'M5', N, 'K5', N],
  [null, N, 'T5', N, 'H5', N, 'O5', N, 'M5', N, 'K5'],
  [null, 'H6', N, 'O6', N, 'M6', N, 'K6', N, 'T6', N],
  [null, N, 'H6', N, 'O6', N, 'M6', N, 'K6', N, 'T6'],
];

// Danh mục sao. id giữ đúng saoID của lasotuvi (Sao.py) để đối chiếu.
// nhom: chinh_tinh | phu_tinh | trang_sinh | bac_si | thai_tue | tu_hoa
export const SAO = [
  // Tử Vi tinh hệ và Thiên Phủ tinh hệ
  { id: 1, ma: 'tu-vi', ten: 'Tử Vi', hanh: 'O', nhom: 'chinh_tinh' },
  { id: 2, ma: 'liem-trinh', ten: 'Liêm Trinh', hanh: 'H', nhom: 'chinh_tinh' },
  { id: 3, ma: 'thien-dong', ten: 'Thiên Đồng', hanh: 'T', nhom: 'chinh_tinh' },
  { id: 4, ma: 'vu-khuc', ten: 'Vũ Khúc', hanh: 'K', nhom: 'chinh_tinh' },
  { id: 5, ma: 'thai-duong', ten: 'Thái Dương', hanh: 'H', nhom: 'chinh_tinh' },
  { id: 6, ma: 'thien-co', ten: 'Thiên Cơ', hanh: 'M', nhom: 'chinh_tinh' },
  { id: 7, ma: 'thien-phu', ten: 'Thiên Phủ', hanh: 'O', nhom: 'chinh_tinh' },
  { id: 8, ma: 'thai-am', ten: 'Thái Âm', hanh: 'T', nhom: 'chinh_tinh' },
  { id: 9, ma: 'tham-lang', ten: 'Tham Lang', hanh: 'T', nhom: 'chinh_tinh' },
  { id: 10, ma: 'cu-mon', ten: 'Cự Môn', hanh: 'T', nhom: 'chinh_tinh' },
  { id: 11, ma: 'thien-tuong', ten: 'Thiên Tướng', hanh: 'T', nhom: 'chinh_tinh' },
  { id: 12, ma: 'thien-luong', ten: 'Thiên Lương', hanh: 'M', nhom: 'chinh_tinh' },
  { id: 13, ma: 'that-sat', ten: 'Thất Sát', hanh: 'K', nhom: 'chinh_tinh' },
  { id: 14, ma: 'pha-quan', ten: 'Phá Quân', hanh: 'T', nhom: 'chinh_tinh' },
  // Vòng Thái Tuế
  { id: 15, ma: 'thai-tue', ten: 'Thái Tuế', hanh: 'H', nhom: 'thai_tue' },
  { id: 16, ma: 'thieu-duong', ten: 'Thiếu Dương', hanh: 'H', nhom: 'thai_tue' },
  { id: 17, ma: 'tang-mon', ten: 'Tang Môn', hanh: 'M', nhom: 'thai_tue' },
  { id: 18, ma: 'thieu-am', ten: 'Thiếu Âm', hanh: 'T', nhom: 'thai_tue' },
  { id: 19, ma: 'quan-phu-thai-tue', ten: 'Quan Phù', hanh: 'H', nhom: 'thai_tue' },
  { id: 20, ma: 'tu-phu', ten: 'Tử Phù', hanh: 'K', nhom: 'thai_tue' },
  { id: 21, ma: 'tue-pha', ten: 'Tuế Phá', hanh: 'H', nhom: 'thai_tue' },
  { id: 22, ma: 'long-duc', ten: 'Long Đức', hanh: 'T', nhom: 'thai_tue' },
  { id: 23, ma: 'bach-ho', ten: 'Bạch Hổ', hanh: 'K', nhom: 'thai_tue' },
  { id: 24, ma: 'phuc-duc', ten: 'Phúc Đức', hanh: 'O', nhom: 'thai_tue' },
  { id: 25, ma: 'dieu-khach', ten: 'Điếu Khách', hanh: 'H', nhom: 'thai_tue' },
  { id: 26, ma: 'truc-phu', ten: 'Trực Phù', hanh: 'K', nhom: 'thai_tue' },
  // Lộc Tồn và vòng Bác Sĩ
  { id: 27, ma: 'loc-ton', ten: 'Lộc Tồn', hanh: 'O', nhom: 'phu_tinh' },
  { id: 109, ma: 'bac-si', ten: 'Bác Sĩ', hanh: 'T', nhom: 'bac_si' },
  { id: 28, ma: 'luc-si', ten: 'Lực Sĩ', hanh: 'H', nhom: 'bac_si' },
  { id: 29, ma: 'thanh-long', ten: 'Thanh Long', hanh: 'T', nhom: 'bac_si' },
  { id: 30, ma: 'tieu-hao', ten: 'Tiểu Hao', hanh: 'H', nhom: 'bac_si' },
  { id: 31, ma: 'tuong-quan', ten: 'Tướng Quân', hanh: 'M', nhom: 'bac_si' },
  { id: 32, ma: 'tau-thu', ten: 'Tấu Thư', hanh: 'K', nhom: 'bac_si' },
  { id: 33, ma: 'phi-liem', ten: 'Phi Liêm', hanh: 'H', nhom: 'bac_si' },
  { id: 34, ma: 'hy-than', ten: 'Hỷ Thần', hanh: 'H', nhom: 'bac_si' },
  { id: 35, ma: 'benh-phu', ten: 'Bệnh Phù', hanh: 'O', nhom: 'bac_si' },
  { id: 36, ma: 'dai-hao', ten: 'Đại Hao', hanh: 'H', nhom: 'bac_si' },
  { id: 37, ma: 'phuc-binh', ten: 'Phục Binh', hanh: 'H', nhom: 'bac_si' },
  { id: 38, ma: 'quan-phu-bac-si', ten: 'Quan Phù', hanh: 'H', nhom: 'bac_si' },
  // Vòng Tràng Sinh
  { id: 39, ma: 'trang-sinh', ten: 'Tràng Sinh', hanh: 'T', nhom: 'trang_sinh' },
  { id: 40, ma: 'moc-duc', ten: 'Mộc Dục', hanh: 'T', nhom: 'trang_sinh' },
  { id: 41, ma: 'quan-doi', ten: 'Quan Đới', hanh: 'K', nhom: 'trang_sinh' },
  { id: 42, ma: 'lam-quan', ten: 'Lâm Quan', hanh: 'K', nhom: 'trang_sinh' },
  { id: 43, ma: 'de-vuong', ten: 'Đế Vượng', hanh: 'K', nhom: 'trang_sinh' },
  { id: 44, ma: 'suy', ten: 'Suy', hanh: 'T', nhom: 'trang_sinh' },
  { id: 45, ma: 'benh', ten: 'Bệnh', hanh: 'H', nhom: 'trang_sinh' },
  { id: 46, ma: 'tu', ten: 'Tử', hanh: 'H', nhom: 'trang_sinh' },
  { id: 47, ma: 'mo', ten: 'Mộ', hanh: 'O', nhom: 'trang_sinh' },
  { id: 48, ma: 'tuyet', ten: 'Tuyệt', hanh: 'O', nhom: 'trang_sinh' },
  { id: 49, ma: 'thai', ten: 'Thai', hanh: 'O', nhom: 'trang_sinh' },
  { id: 50, ma: 'duong', ten: 'Dưỡng', hanh: 'M', nhom: 'trang_sinh' },
  // Lục sát, sao đôi và các phụ tinh khác
  { id: 51, ma: 'da-la', ten: 'Đà La', hanh: 'K', nhom: 'phu_tinh' },
  { id: 52, ma: 'kinh-duong', ten: 'Kình Dương', hanh: 'K', nhom: 'phu_tinh' },
  { id: 53, ma: 'dia-khong', ten: 'Địa Không', hanh: 'H', nhom: 'phu_tinh' },
  { id: 54, ma: 'dia-kiep', ten: 'Địa Kiếp', hanh: 'H', nhom: 'phu_tinh' },
  { id: 55, ma: 'linh-tinh', ten: 'Linh Tinh', hanh: 'H', nhom: 'phu_tinh' },
  { id: 56, ma: 'hoa-tinh', ten: 'Hỏa Tinh', hanh: 'H', nhom: 'phu_tinh' },
  { id: 57, ma: 'van-xuong', ten: 'Văn Xương', hanh: 'K', nhom: 'phu_tinh' },
  { id: 58, ma: 'van-khuc', ten: 'Văn Khúc', hanh: 'T', nhom: 'phu_tinh' },
  { id: 59, ma: 'thien-khoi', ten: 'Thiên Khôi', hanh: 'H', nhom: 'phu_tinh' },
  { id: 60, ma: 'thien-viet', ten: 'Thiên Việt', hanh: 'H', nhom: 'phu_tinh' },
  { id: 61, ma: 'ta-phu', ten: 'Tả Phù', hanh: 'O', nhom: 'phu_tinh' },
  { id: 62, ma: 'huu-bat', ten: 'Hữu Bật', hanh: 'O', nhom: 'phu_tinh' },
  { id: 63, ma: 'long-tri', ten: 'Long Trì', hanh: 'T', nhom: 'phu_tinh' },
  { id: 64, ma: 'phuong-cac', ten: 'Phượng Các', hanh: 'O', nhom: 'phu_tinh' },
  { id: 65, ma: 'tam-thai', ten: 'Tam Thai', hanh: 'M', nhom: 'phu_tinh' },
  { id: 66, ma: 'bat-toa', ten: 'Bát Tọa', hanh: 'T', nhom: 'phu_tinh' },
  { id: 67, ma: 'an-quang', ten: 'Ân Quang', hanh: 'M', nhom: 'phu_tinh', do_tin_cay: 'thap' },
  { id: 68, ma: 'thien-quy', ten: 'Thiên Quý', hanh: 'O', nhom: 'phu_tinh', do_tin_cay: 'thap' },
  { id: 69, ma: 'thien-khoc', ten: 'Thiên Khốc', hanh: 'T', nhom: 'phu_tinh' },
  { id: 70, ma: 'thien-hu', ten: 'Thiên Hư', hanh: 'T', nhom: 'phu_tinh' },
  { id: 71, ma: 'thien-duc', ten: 'Thiên Đức', hanh: 'H', nhom: 'phu_tinh' },
  { id: 72, ma: 'nguyet-duc', ten: 'Nguyệt Đức', hanh: 'H', nhom: 'phu_tinh' },
  { id: 73, ma: 'thien-hinh', ten: 'Thiên Hình', hanh: 'H', nhom: 'phu_tinh' },
  { id: 74, ma: 'thien-rieu', ten: 'Thiên Riêu', hanh: 'T', nhom: 'phu_tinh' },
  { id: 75, ma: 'thien-y', ten: 'Thiên Y', hanh: 'T', nhom: 'phu_tinh' },
  { id: 76, ma: 'quoc-an', ten: 'Quốc Ấn', hanh: 'O', nhom: 'phu_tinh' },
  { id: 77, ma: 'duong-phu', ten: 'Đường Phù', hanh: 'M', nhom: 'phu_tinh' },
  { id: 78, ma: 'dao-hoa', ten: 'Đào Hoa', hanh: 'M', nhom: 'phu_tinh' },
  { id: 79, ma: 'hong-loan', ten: 'Hồng Loan', hanh: 'T', nhom: 'phu_tinh' },
  { id: 80, ma: 'thien-hy', ten: 'Thiên Hỷ', hanh: 'T', nhom: 'phu_tinh' },
  { id: 81, ma: 'thien-giai', ten: 'Thiên Giải', hanh: 'H', nhom: 'phu_tinh', do_tin_cay: 'thap' },
  { id: 82, ma: 'dia-giai', ten: 'Địa Giải', hanh: 'O', nhom: 'phu_tinh' },
  { id: 83, ma: 'giai-than', ten: 'Giải Thần', hanh: 'M', nhom: 'phu_tinh' },
  { id: 84, ma: 'thai-phu', ten: 'Thai Phụ', hanh: 'K', nhom: 'phu_tinh' },
  { id: 85, ma: 'phong-cao', ten: 'Phong Cáo', hanh: 'O', nhom: 'phu_tinh' },
  { id: 86, ma: 'thien-tai', ten: 'Thiên Tài', hanh: 'O', nhom: 'phu_tinh' },
  { id: 87, ma: 'thien-tho', ten: 'Thiên Thọ', hanh: 'O', nhom: 'phu_tinh' },
  { id: 88, ma: 'thien-thuong', ten: 'Thiên Thương', hanh: 'O', nhom: 'phu_tinh' },
  { id: 89, ma: 'thien-su', ten: 'Thiên Sứ', hanh: 'T', nhom: 'phu_tinh' },
  { id: 90, ma: 'thien-la', ten: 'Thiên La', hanh: 'O', nhom: 'phu_tinh' },
  { id: 91, ma: 'dia-vong', ten: 'Địa Võng', hanh: 'O', nhom: 'phu_tinh' },
  { id: 92, ma: 'hoa-khoa', ten: 'Hóa Khoa', hanh: 'T', nhom: 'tu_hoa' },
  { id: 93, ma: 'hoa-quyen', ten: 'Hóa Quyền', hanh: 'T', nhom: 'tu_hoa' },
  { id: 94, ma: 'hoa-loc', ten: 'Hóa Lộc', hanh: 'M', nhom: 'tu_hoa' },
  { id: 95, ma: 'hoa-ky', ten: 'Hóa Kỵ', hanh: 'T', nhom: 'tu_hoa' },
  { id: 96, ma: 'co-than', ten: 'Cô Thần', hanh: 'O', nhom: 'phu_tinh' },
  { id: 97, ma: 'qua-tu', ten: 'Quả Tú', hanh: 'O', nhom: 'phu_tinh' },
  { id: 98, ma: 'thien-ma', ten: 'Thiên Mã', hanh: 'H', nhom: 'phu_tinh' },
  { id: 99, ma: 'pha-toai', ten: 'Phá Toái', hanh: 'H', nhom: 'phu_tinh' },
  { id: 100, ma: 'thien-quan', ten: 'Thiên Quan', hanh: 'H', nhom: 'phu_tinh' },
  { id: 101, ma: 'thien-phuc', ten: 'Thiên Phúc', hanh: 'H', nhom: 'phu_tinh' },
  { id: 102, ma: 'luu-ha', ten: 'Lưu Hà', hanh: 'T', nhom: 'phu_tinh', do_tin_cay: 'thap' },
  { id: 103, ma: 'thien-tru', ten: 'Thiên Trù', hanh: 'O', nhom: 'phu_tinh', do_tin_cay: 'thap' },
  { id: 104, ma: 'kiep-sat', ten: 'Kiếp Sát', hanh: 'H', nhom: 'phu_tinh' },
  { id: 105, ma: 'hoa-cai', ten: 'Hoa Cái', hanh: 'K', nhom: 'phu_tinh' },
  { id: 106, ma: 'van-tinh', ten: 'Văn Tinh', hanh: 'H', nhom: 'phu_tinh' },
  { id: 107, ma: 'dau-quan', ten: 'Đẩu Quân', hanh: 'H', nhom: 'phu_tinh' },
  { id: 108, ma: 'thien-khong', ten: 'Thiên Không', hanh: 'T', nhom: 'phu_tinh' },
];

export const SAO_THEO_MA = Object.fromEntries(SAO.map((s) => [s.ma, s]));

// Ghi chú độ tin cậy thấp (theo chú thích trong App.py của lasotuvi).
export const GHI_CHU_TIN_CAY = {
  'an-quang': 'lasotuvi ghi còn băn khoăn về cách an Ân Quang, Thiên Quý (theo Xương Khúc hay theo cách cụ Vu Thiên).',
  'thien-quy': 'lasotuvi ghi còn băn khoăn Thiên Quý an đối Ân Quang qua trục Sửu Mùi có chính xác không.',
  'thien-giai': 'lasotuvi ghi còn băn khoăn: đếm từ Thân, nhảy cung (theo cụ Thiên Lương) hay không nhảy cung.',
  'luu-ha': 'lasotuvi ghi sách cụ Thiên Lương không đề cập sao này; cần kiểm chứng.',
  'thien-tru': 'lasotuvi ghi sách cụ Thiên Lương không đề cập sao này; cần kiểm chứng.',
};

// Độ sáng theo cung Tý..Hợi (DiaBan.py, dacTinhSao). M miếu, V vượng, Đ đắc, B bình, H hãm; null là không ghi.
export const DO_SANG = {
  1: ['B', 'Đ', 'M', 'B', 'V', 'M', 'M', 'Đ', 'M', 'B', 'V', 'B'],
  2: ['V', 'Đ', 'V', 'H', 'M', 'H', 'V', 'Đ', 'V', 'H', 'M', 'H'],
  3: ['V', 'H', 'M', 'Đ', 'H', 'Đ', 'H', 'H', 'M', 'H', 'H', 'Đ'],
  4: ['V', 'M', 'V', 'Đ', 'M', 'H', 'V', 'M', 'V', 'Đ', 'M', 'H'],
  5: ['H', 'Đ', 'V', 'V', 'V', 'M', 'M', 'Đ', 'H', 'H', 'H', 'H'],
  6: ['Đ', 'Đ', 'H', 'M', 'M', 'V', 'Đ', 'Đ', 'V', 'M', 'M', 'H'],
  8: ['V', 'Đ', 'H', 'H', 'H', 'H', 'H', 'Đ', 'V', 'M', 'M', 'M'],
  9: ['H', 'M', 'Đ', 'H', 'V', 'H', 'H', 'M', 'Đ', 'H', 'V', 'H'],
  10: ['V', 'H', 'V', 'M', 'H', 'H', 'V', 'H', 'Đ', 'M', 'H', 'Đ'],
  11: ['V', 'Đ', 'M', 'H', 'V', 'Đ', 'V', 'Đ', 'M', 'H', 'V', 'Đ'],
  12: ['V', 'Đ', 'V', 'V', 'M', 'H', 'M', 'Đ', 'V', 'H', 'M', 'H'],
  13: ['M', 'Đ', 'M', 'H', 'H', 'V', 'M', 'Đ', 'M', 'H', 'H', 'V'],
  14: ['M', 'V', 'H', 'H', 'Đ', 'H', 'M', 'V', 'H', 'H', 'Đ', 'H'],
  51: ['H', 'Đ', 'H', 'H', 'Đ', 'H', 'H', 'Đ', 'H', 'H', 'Đ', 'H'],
  52: ['H', 'Đ', 'H', 'H', 'Đ', 'H', 'H', 'Đ', 'H', 'H', 'Đ', 'H'],
  55: ['H', 'H', 'Đ', 'Đ', 'Đ', 'Đ', 'Đ', 'H', 'H', 'H', 'H', 'H'],
  56: ['H', 'H', 'Đ', 'Đ', 'Đ', 'Đ', 'Đ', 'H', 'H', 'H', 'H', 'H'],
  57: ['H', 'Đ', 'H', 'Đ', 'H', 'Đ', 'H', 'Đ', 'H', 'H', 'Đ', 'Đ'],
  58: ['H', 'Đ', 'H', 'Đ', 'H', 'Đ', 'H', 'Đ', 'H', 'H', 'Đ', 'Đ'],
  53: ['H', 'H', 'Đ', 'H', 'H', 'Đ', 'H', 'H', 'Đ', 'H', 'H', 'Đ'],
  54: ['H', 'H', 'Đ', 'H', 'H', 'Đ', 'H', 'H', 'Đ', 'H', 'H', 'Đ'],
  95: [N, 'Đ', N, N, 'Đ', N, N, 'Đ', N, N, 'Đ', N],
  36: [N, N, 'Đ', 'Đ', N, N, N, N, 'Đ', 'Đ', N, N],
  30: [N, N, 'Đ', 'Đ', N, N, N, N, 'Đ', 'Đ', N, N],
  69: ['Đ', 'Đ', N, 'Đ', N, N, 'Đ', 'Đ', N, 'Đ', N, N],
  70: ['Đ', 'Đ', N, 'Đ', N, N, 'Đ', 'Đ', N, 'Đ', N, N],
  98: [N, N, 'Đ', N, N, 'Đ', N, N, N, N, N, N],
  73: [N, N, 'Đ', 'Đ', N, N, N, N, 'Đ', 'Đ', N, N],
  74: [N, N, 'Đ', 'Đ', N, N, N, N, N, 'Đ', 'Đ', N],
};

export const TEN_DO_SANG = { M: 'miếu', V: 'vượng', Đ: 'đắc', B: 'bình', H: 'hãm' };

// Tứ Hóa theo can năm: [Hóa Lộc, Hóa Quyền, Hóa Khoa, Hóa Kỵ] (mã sao).
// "viet": App.py của lasotuvi, ghi "an theo 10 câu của cụ Thiên Lương" (Số tử vi dưới mắt khoa học).
// "trung-chau": khác "viet" ở can Canh và can Nhâm; lấy theo bảng mặc định của iztro 2.6.5
// (tệp lib/data/heavenlyStems.js của gói npm). Gọi là Trung Châu theo yêu cầu dự án; cần chuyên gia xác nhận tên phái.
const TU_HOA_VIET = {
  1: ['liem-trinh', 'pha-quan', 'vu-khuc', 'thai-duong'],
  2: ['thien-co', 'thien-luong', 'tu-vi', 'thai-am'],
  3: ['thien-dong', 'thien-co', 'van-xuong', 'liem-trinh'],
  4: ['thai-am', 'thien-dong', 'thien-co', 'cu-mon'],
  5: ['tham-lang', 'thai-am', 'huu-bat', 'thien-co'],
  6: ['vu-khuc', 'tham-lang', 'thien-luong', 'van-khuc'],
  7: ['thai-duong', 'vu-khuc', 'thien-dong', 'thai-am'],
  8: ['cu-mon', 'thai-duong', 'van-khuc', 'van-xuong'],
  9: ['thien-luong', 'tu-vi', 'thien-phu', 'vu-khuc'],
  10: ['pha-quan', 'cu-mon', 'thai-am', 'tham-lang'],
};
export const BANG_TU_HOA = {
  viet: TU_HOA_VIET,
  'trung-chau': {
    ...TU_HOA_VIET,
    7: ['thai-duong', 'vu-khuc', 'thai-am', 'thien-dong'],
    9: ['thien-luong', 'tu-vi', 'ta-phu', 'vu-khuc'],
  },
};
export const TEN_HOA = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'];
export const MA_HOA = ['hoa-loc', 'hoa-quyen', 'hoa-khoa', 'hoa-ky'];

// Các bảng tra theo can năm (AmDuong.py).
export const THIEN_KHOI = [null, 2, 1, 12, 10, 8, 1, 8, 7, 6, 4];
export const THIEN_QUAN = [null, 8, 5, 6, 3, 4, 10, 12, 10, 11, 7];
export const THIEN_PHUC = [null, 10, 9, 1, 12, 4, 3, 7, 6, 7, 6];
export const LUU_HA = [null, 10, 11, 8, 5, 6, 7, 9, 4, 12, 3];
export const THIEN_TRU = [null, 6, 7, 1, 6, 7, 9, 3, 7, 10, 11];
export const TRIET = [null, [9, 10], [7, 8], [5, 6], [3, 4], [1, 2], [9, 10], [7, 8], [5, 6], [3, 4], [1, 2]];
