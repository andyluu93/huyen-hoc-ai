// Bảng dữ liệu nền cho engine Kinh Dịch (Lục Hào, Mai Hoa).
// Quy ước chỉ số: hào 1 là hào dưới cùng; mã quái, mã quẻ là chuỗi '0'/'1' từ dưới lên, '1' = dương.

export const THIEN_CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
export const DIA_CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];

// Cách viết khác được chấp nhận ở đầu vào.
export const BIET_DANH_CHI = { 'Tị': 'Tỵ' };

export const NGU_HANH = ['Kim', 'Mộc', 'Thủy', 'Hỏa', 'Thổ'];

// Ngũ hành của 12 chi theo thứ tự DIA_CHI.
export const HANH_CUA_CHI = ['Thủy', 'Thổ', 'Mộc', 'Mộc', 'Thổ', 'Hỏa', 'Hỏa', 'Thổ', 'Kim', 'Kim', 'Thổ', 'Thủy'];

// Tương sinh: khóa sinh giá trị. Tương khắc: khóa khắc giá trị.
export const SINH = { Mộc: 'Hỏa', Hỏa: 'Thổ', Thổ: 'Kim', Kim: 'Thủy', Thủy: 'Mộc' };
export const KHAC = { Mộc: 'Thổ', Thổ: 'Thủy', Thủy: 'Hỏa', Hỏa: 'Kim', Kim: 'Mộc' };

// Bát quái: mã từ dưới lên, số Tiên Thiên (Mai Hoa), ngũ hành.
export const BAT_QUAI = {
  'Càn': { ma: '111', so: 1, hanh: 'Kim' },
  'Đoài': { ma: '110', so: 2, hanh: 'Kim' },
  'Ly': { ma: '101', so: 3, hanh: 'Hỏa' },
  'Chấn': { ma: '100', so: 4, hanh: 'Mộc' },
  'Tốn': { ma: '011', so: 5, hanh: 'Mộc' },
  'Khảm': { ma: '010', so: 6, hanh: 'Thủy' },
  'Cấn': { ma: '001', so: 7, hanh: 'Thổ' },
  'Khôn': { ma: '000', so: 8, hanh: 'Thổ' },
};
export const QUAI_THEO_SO = ['', 'Càn', 'Đoài', 'Ly', 'Chấn', 'Tốn', 'Khảm', 'Cấn', 'Khôn'];
export const QUAI_THEO_MA = Object.fromEntries(Object.entries(BAT_QUAI).map(([ten, q]) => [q.ma, ten]));

// Nạp giáp Kinh Phòng: can và 3 chi khi quái ở nội (hào 1-3) và ở ngoại (hào 4-6), từ dưới lên.
export const NAP_GIAP = {
  'Càn': { noi: ['Giáp', ['Tý', 'Dần', 'Thìn']], ngoai: ['Nhâm', ['Ngọ', 'Thân', 'Tuất']] },
  'Khôn': { noi: ['Ất', ['Mùi', 'Tỵ', 'Mão']], ngoai: ['Quý', ['Sửu', 'Hợi', 'Dậu']] },
  'Chấn': { noi: ['Canh', ['Tý', 'Dần', 'Thìn']], ngoai: ['Canh', ['Ngọ', 'Thân', 'Tuất']] },
  'Tốn': { noi: ['Tân', ['Sửu', 'Hợi', 'Dậu']], ngoai: ['Tân', ['Mùi', 'Tỵ', 'Mão']] },
  'Khảm': { noi: ['Mậu', ['Dần', 'Thìn', 'Ngọ']], ngoai: ['Mậu', ['Thân', 'Tuất', 'Tý']] },
  'Ly': { noi: ['Kỷ', ['Mão', 'Sửu', 'Hợi']], ngoai: ['Kỷ', ['Dậu', 'Mùi', 'Tỵ']] },
  'Cấn': { noi: ['Bính', ['Thìn', 'Ngọ', 'Thân']], ngoai: ['Bính', ['Tuất', 'Tý', 'Dần']] },
  'Đoài': { noi: ['Đinh', ['Tỵ', 'Mão', 'Sửu']], ngoai: ['Đinh', ['Hợi', 'Dậu', 'Mùi']] },
};

// Tên 64 quẻ, khóa 'Thượng|Hạ'. Lấy từ bảng Bang64que của repo luan-que-kinh-dich.
export const TEN_QUE = {
  'Càn|Càn': 'Bát Thuần Càn', 'Càn|Tốn': 'Thiên Phong Cấu', 'Càn|Cấn': 'Thiên Sơn Độn',
  'Càn|Khôn': 'Thiên Địa Bĩ', 'Tốn|Khôn': 'Phong Địa Quán', 'Cấn|Khôn': 'Sơn Địa Bác',
  'Ly|Khôn': 'Hỏa Địa Tấn', 'Ly|Càn': 'Hỏa Thiên Đại Hữu',
  'Đoài|Đoài': 'Bát Thuần Đoài', 'Đoài|Khảm': 'Trạch Thủy Khốn', 'Đoài|Khôn': 'Trạch Địa Tụy',
  'Đoài|Cấn': 'Trạch Sơn Hàm', 'Khảm|Cấn': 'Thủy Sơn Kiển', 'Khôn|Cấn': 'Địa Sơn Khiêm',
  'Chấn|Cấn': 'Lôi Sơn Tiểu Quá', 'Chấn|Đoài': 'Lôi Trạch Quy Muội',
  'Ly|Ly': 'Bát Thuần Ly', 'Ly|Cấn': 'Hỏa Sơn Lữ', 'Ly|Tốn': 'Hỏa Phong Đỉnh',
  'Ly|Khảm': 'Hỏa Thủy Vị Tế', 'Cấn|Khảm': 'Sơn Thủy Mông', 'Tốn|Khảm': 'Phong Thủy Hoán',
  'Càn|Khảm': 'Thiên Thủy Tụng', 'Càn|Ly': 'Thiên Hỏa Đồng Nhân',
  'Chấn|Chấn': 'Bát Thuần Chấn', 'Chấn|Khôn': 'Lôi Địa Dự', 'Chấn|Khảm': 'Lôi Thủy Giải',
  'Chấn|Tốn': 'Lôi Phong Hằng', 'Khôn|Tốn': 'Địa Phong Thăng', 'Khảm|Tốn': 'Thủy Phong Tỉnh',
  'Đoài|Tốn': 'Trạch Phong Đại Quá', 'Đoài|Chấn': 'Trạch Lôi Tùy',
  'Tốn|Tốn': 'Bát Thuần Tốn', 'Tốn|Càn': 'Phong Thiên Tiểu Súc', 'Tốn|Ly': 'Phong Hỏa Gia Nhân',
  'Tốn|Chấn': 'Phong Lôi Ích', 'Càn|Chấn': 'Thiên Lôi Vô Vọng', 'Ly|Chấn': 'Hỏa Lôi Phệ Hạp',
  'Cấn|Chấn': 'Sơn Lôi Di', 'Cấn|Tốn': 'Sơn Phong Cổ',
  'Khảm|Khảm': 'Bát Thuần Khảm', 'Khảm|Đoài': 'Thủy Trạch Tiết', 'Khảm|Chấn': 'Thủy Lôi Truân',
  'Khảm|Ly': 'Thủy Hỏa Ký Tế', 'Đoài|Ly': 'Trạch Hỏa Cách', 'Chấn|Ly': 'Lôi Hỏa Phong',
  'Khôn|Ly': 'Địa Hỏa Minh Di', 'Khôn|Khảm': 'Địa Thủy Sư',
  'Cấn|Cấn': 'Bát Thuần Cấn', 'Cấn|Ly': 'Sơn Hỏa Bí', 'Cấn|Càn': 'Sơn Thiên Đại Súc',
  'Cấn|Đoài': 'Sơn Trạch Tổn', 'Ly|Đoài': 'Hỏa Trạch Khuê', 'Càn|Đoài': 'Thiên Trạch Lý',
  'Tốn|Đoài': 'Phong Trạch Trung Phu', 'Tốn|Cấn': 'Phong Sơn Tiệm',
  'Khôn|Khôn': 'Bát Thuần Khôn', 'Khôn|Chấn': 'Địa Lôi Phục', 'Khôn|Đoài': 'Địa Trạch Lâm',
  'Khôn|Càn': 'Địa Thiên Thái', 'Chấn|Càn': 'Lôi Thiên Đại Tráng', 'Đoài|Càn': 'Trạch Thiên Quải',
  'Khảm|Càn': 'Thủy Thiên Nhu', 'Khảm|Khôn': 'Thủy Địa Tỷ',
};

export const THE_HE = ['Bát thuần', 'Nhất thế', 'Nhị thế', 'Tam thế', 'Tứ thế', 'Ngũ thế', 'Du hồn', 'Quy hồn'];

export const LUC_THAN = ['Phụ Mẫu', 'Huynh Đệ', 'Tử Tôn', 'Thê Tài', 'Quan Quỷ']; // vòng tương sinh

// Lục thần (lục thú) theo can ngày, bắt đầu từ hào 1.
export const LUC_THAN_THU = ['Thanh Long', 'Chu Tước', 'Câu Trần', 'Đằng Xà', 'Bạch Hổ', 'Huyền Vũ'];
export const LUC_THU_KHOI = {
  'Giáp': 0, 'Ất': 0, 'Bính': 1, 'Đinh': 1, 'Mậu': 2, 'Kỷ': 3, 'Canh': 4, 'Tân': 4, 'Nhâm': 5, 'Quý': 5,
};

// Vòng Trường Sinh 12 cung; Lục Hào chỉ xét ngũ hành, Thổ theo Thủy (sinh tại Thân).
export const TRUONG_SINH_12 = ['Trường Sinh', 'Mộc Dục', 'Quan Đới', 'Lâm Quan', 'Đế Vượng', 'Suy',
  'Bệnh', 'Tử', 'Mộ', 'Tuyệt', 'Thai', 'Dưỡng'];
export const TRUONG_SINH_KHOI = { Kim: 'Tỵ', Mộc: 'Hợi', Thủy: 'Thân', Hỏa: 'Dần', Thổ: 'Thân' };

// Tam hợp cục: [sinh, vượng, mộ] và hành của cục.
export const TAM_HOP = [
  { chi: ['Thân', 'Tý', 'Thìn'], hanh: 'Thủy' },
  { chi: ['Dần', 'Ngọ', 'Tuất'], hanh: 'Hỏa' },
  { chi: ['Tỵ', 'Dậu', 'Sửu'], hanh: 'Kim' },
  { chi: ['Hợi', 'Mão', 'Mùi'], hanh: 'Mộc' },
];

// Hóa tiến: chi gốc tiến lên chi biến cùng hành. Hóa thoái là chiều ngược lại.
export const HOA_TIEN = {
  'Hợi': 'Tý', 'Dần': 'Mão', 'Tỵ': 'Ngọ', 'Thân': 'Dậu',
  'Sửu': 'Thìn', 'Thìn': 'Mùi', 'Mùi': 'Tuất', 'Tuất': 'Sửu',
};

// Phản ngâm cấp quái: các cặp quái đối xung theo phương vị Hậu Thiên.
export const QUAI_DOI_XUNG = {
  'Càn': 'Tốn', 'Tốn': 'Càn', 'Khảm': 'Ly', 'Ly': 'Khảm',
  'Chấn': 'Đoài', 'Đoài': 'Chấn', 'Cấn': 'Khôn', 'Khôn': 'Cấn',
};

// Tam hình, tương hình, tự hình. Nhóm và tên gọi chép từ src/engine/tam-hinh-luc-hai-calculator.ts
// của repo luan-que-kinh-dich (commit dd29def), đổi cách viết "Tị" thành "Tỵ".
export const TAM_HINH_NHOM = [
  { chi: ['Dần', 'Tỵ', 'Thân'], ten: 'Dần-Tỵ-Thân (Trì thế hình)' },
  { chi: ['Sửu', 'Mùi', 'Tuất'], ten: 'Sửu-Mùi-Tuất (Đặc thế / Vong ân hình)' },
];
export const TUONG_HINH = [{ chi: ['Tý', 'Mão'], ten: 'Tý-Mão (Vô lễ hình)' }];
export const TU_HINH = ['Thìn', 'Ngọ', 'Dậu', 'Hợi'];

// Lục hại: 6 cặp chi tương hại (cùng nguồn).
export const LUC_HAI = [
  ['Tý', 'Mùi'], ['Sửu', 'Ngọ'], ['Dần', 'Tỵ'], ['Mão', 'Thìn'], ['Thân', 'Hợi'], ['Dậu', 'Tuất'],
];

// Tên gọi hào khi in văn bản (theo HAO_NAMES của repo cũ).
export const TEN_HAO = ['Hào Sơ', 'Hào 2', 'Hào 3', 'Hào 4', 'Hào 5', 'Hào Thượng'];
