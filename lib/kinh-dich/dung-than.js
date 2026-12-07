// Bảng gợi ý dụng thần theo loại câu hỏi và hệ Dụng, Nguyên, Kỵ, Cừu, Nhàn thần.
// Nguồn: bộ quy tắc V10 mục V, VI, IX, XXVIII của repo luan-que-kinh-dich
// (src/ai/reasoning-protocol.ts, commit dd29def; đối chiếu src/ai/agents/prompts/dung-than-su.ts).
// Đây là gợi ý tra cứu: người luận có thể chọn khác nhưng phải nêu lý do.

import { LUC_THAN, NGU_HANH } from './du-lieu.js';
import { lucThanCua } from './bat-cung.js';

const pt = (than, y_nghia) => ({ than, y_nghia });

// dung_than: dụng thần chính (một giá trị), hoặc danh sách ứng viên khi can_chon_nhanh là true.
// Giá trị: một trong 5 lục thân, hoặc 'Thế', 'Ứng'.
// phu_tro: các thần xét kèm và ý nghĩa trong loại câu hỏi đó. stt: số thứ tự trong bảng 18 loại của V10 mục VI.
export const BANG_DUNG_THAN = {
  // ----- 18 loại câu hỏi theo V10 mục VI -----
  'cong-viec': {
    stt: 1, mo_ta: 'Công việc, sự nghiệp', dung_than: ['Quan Quỷ'],
    phu_tro: [pt('Thế', 'bản thân người hỏi'), pt('Ứng', 'đối phương, hoàn cảnh bên ngoài'),
      pt('Phụ Mẫu', 'hợp đồng, thư mời nhận việc, giấy tờ, quy trình'), pt('Thê Tài', 'lương, thưởng, lợi ích vật chất'),
      pt('Huynh Đệ', 'cạnh tranh, đồng nghiệp, người tranh vị trí'), pt('Tử Tôn', 'tâm lý muốn nghỉ, chống áp lực, làm giảm Quan Quỷ')],
    ghi_chu: 'Quan Quỷ là công việc, chức vụ, cấp trên, cơ hội nghề nghiệp.',
  },
  'tim-viec': {
    stt: 2, mo_ta: 'Tìm việc, phỏng vấn', dung_than: ['Quan Quỷ'],
    phu_tro: [pt('Phụ Mẫu', 'hồ sơ xin việc, thư mời nhận việc, hợp đồng, thư chính thức'),
      pt('Ứng', 'công ty, nhà tuyển dụng'), pt('Thế', 'bản thân người hỏi')],
    ghi_chu: 'Hỏi "có nhận được thư mời nhận việc không" thì Quan Quỷ và Phụ Mẫu đều quan trọng.',
  },
  'luong-thuong': {
    stt: 3, mo_ta: 'Lương thưởng, thu nhập', dung_than: ['Thê Tài'],
    phu_tro: [pt('Quan Quỷ', 'công việc tạo ra tiền'), pt('Phụ Mẫu', 'giấy tờ lương, hợp đồng'),
      pt('Huynh Đệ', 'hao tài, bị chia phần, cạnh tranh')],
  },
  'kinh-doanh': {
    stt: 4, mo_ta: 'Kinh doanh, buôn bán', dung_than: ['Thê Tài'],
    phu_tro: [pt('Tử Tôn', 'nguồn sinh tài, khách hàng, sản phẩm, tiếp thị'), pt('Huynh Đệ', 'đối thủ, chi phí, hao tài'),
      pt('Phụ Mẫu', 'mặt bằng, giấy phép, hợp đồng'), pt('Quan Quỷ', 'rủi ro pháp lý, áp lực, quản lý nhà nước')],
    ghi_chu: 'Thê Tài là dụng thần chính khi hỏi lợi nhuận.',
  },
  'tinh-cam': {
    stt: 5, mo_ta: 'Tình cảm (chưa rõ giới người hỏi, hoặc hỏi quan hệ hai bên)', dung_than: ['Thế', 'Ứng', 'Thê Tài', 'Quan Quỷ'],
    can_chon_nhanh: true, nhanh: ['tinh-cam-nam', 'tinh-cam-nu'],
    phu_tro: [pt('Phụ Mẫu', 'hôn thú, gia đình, giấy tờ cưới hỏi, sự bảo thủ'), pt('Huynh Đệ', 'người cạnh tranh, bạn bè xen vào'),
      pt('Tử Tôn', 'vui vẻ, ham chơi, con cái, yếu tố làm giảm áp lực Quan Quỷ')],
    ghi_chu: 'Nam hỏi về người nữ: Thê Tài (nhánh tinh-cam-nam). Nữ hỏi về người nam: Quan Quỷ (nhánh tinh-cam-nu). Không rõ giới hoặc hỏi quan hệ hai bên: trục Thế và Ứng là chính, dùng thêm Thê Tài, Quan Quỷ nếu xác định được vai.',
  },
  'tinh-cam-nam': {
    stt: 5, thuoc: 'tinh-cam', mo_ta: 'Tình cảm: nam hỏi về người nữ', dung_than: ['Thê Tài'],
    phu_tro: [pt('Thế', 'bản thân người hỏi'), pt('Ứng', 'đối phương'), pt('Phụ Mẫu', 'hôn thú, gia đình, giấy tờ cưới hỏi, sự bảo thủ'),
      pt('Huynh Đệ', 'người cạnh tranh, bạn bè xen vào'), pt('Tử Tôn', 'vui vẻ, ham chơi, con cái')],
  },
  'tinh-cam-nu': {
    stt: 5, thuoc: 'tinh-cam', mo_ta: 'Tình cảm: nữ hỏi về người nam', dung_than: ['Quan Quỷ'],
    phu_tro: [pt('Thế', 'bản thân người hỏi'), pt('Ứng', 'đối phương'), pt('Phụ Mẫu', 'hôn thú, gia đình, giấy tờ cưới hỏi, sự bảo thủ'),
      pt('Huynh Đệ', 'người cạnh tranh, bạn bè xen vào'), pt('Tử Tôn', 'vui vẻ, ham chơi, con cái, yếu tố làm giảm áp lực Quan Quỷ')],
  },
  'hon-nhan': {
    stt: 6, mo_ta: 'Hôn nhân (chưa rõ giới người hỏi)', dung_than: ['Thê Tài', 'Quan Quỷ'],
    can_chon_nhanh: true, nhanh: ['hon-nhan-nam', 'hon-nhan-nu'],
    phu_tro: [pt('Thế', 'bản thân người hỏi (bắt buộc xét)'), pt('Ứng', 'đối phương (bắt buộc xét)'),
      pt('Phụ Mẫu', 'hôn thú, cha mẹ hai bên, nhà cửa'), pt('Huynh Đệ', 'người thứ ba, cạnh tranh, hao tài')],
    ghi_chu: 'Dụng thần theo giới và tình huống: nam hỏi vợ là Thê Tài (hon-nhan-nam), nữ hỏi chồng là Quan Quỷ (hon-nhan-nu). Bắt buộc xét Thế và Ứng. Quan Quỷ hoặc Thê Tài gặp Không, Phá, Mộ, Tuyệt cần luận kỹ.',
  },
  'hon-nhan-nam': {
    stt: 6, thuoc: 'hon-nhan', mo_ta: 'Hôn nhân: nam hỏi về vợ, người yêu', dung_than: ['Thê Tài'],
    phu_tro: [pt('Thế', 'bản thân người hỏi (bắt buộc xét)'), pt('Ứng', 'đối phương (bắt buộc xét)'),
      pt('Phụ Mẫu', 'hôn thú, cha mẹ hai bên, nhà cửa'), pt('Huynh Đệ', 'người thứ ba, cạnh tranh, hao tài')],
    ghi_chu: 'Thê Tài gặp Không, Phá, Mộ, Tuyệt cần luận kỹ.',
  },
  'hon-nhan-nu': {
    stt: 6, thuoc: 'hon-nhan', mo_ta: 'Hôn nhân: nữ hỏi về chồng, người yêu', dung_than: ['Quan Quỷ'],
    phu_tro: [pt('Thế', 'bản thân người hỏi (bắt buộc xét)'), pt('Ứng', 'đối phương (bắt buộc xét)'),
      pt('Phụ Mẫu', 'hôn thú, cha mẹ hai bên, nhà cửa'), pt('Huynh Đệ', 'người thứ ba, cạnh tranh, hao tài')],
    ghi_chu: 'Quan Quỷ gặp Không, Phá, Mộ, Tuyệt cần luận kỹ.',
  },
  'tien-bac': {
    stt: 7, mo_ta: 'Tiền bạc, tài sản', dung_than: ['Thê Tài'],
    phu_tro: [pt('Tử Tôn', 'nguyên thần của Tài'), pt('Huynh Đệ', 'kỵ thần của Tài'),
      pt('Quan Quỷ', 'áp lực, nợ, pháp lý'), pt('Phụ Mẫu', 'giấy tờ tài sản, hợp đồng')],
  },
  'no-nan': {
    stt: 8, mo_ta: 'Nợ nần, đòi tiền', dung_than: ['Thê Tài'],
    phu_tro: [pt('Ứng', 'người nợ, bên giữ tiền'), pt('Huynh Đệ', 'hao tổn, bị giữ lại, bị chia mất'),
      pt('Phụ Mẫu', 'giấy vay nợ, chứng từ')],
    ghi_chu: 'Thê Tài phục tàng hoặc Tuần Không thì tiền khó thấy ngay.',
  },
  'thi-cu': {
    stt: 9, mo_ta: 'Thi cử, học tập (chưa rõ trọng tâm)', dung_than: ['Phụ Mẫu', 'Quan Quỷ'],
    can_chon_nhanh: true, nhanh: ['thi-cu-bai-vo', 'thi-cu-do-dat'],
    phu_tro: [pt('Tử Tôn', 'năng lực thể hiện, sự thoải mái; cũng có thể khắc Quan Quỷ làm giảm danh vị'), pt('Thế', 'trạng thái người thi')],
    ghi_chu: 'Hỏi học lực, bài vở, chứng chỉ: Phụ Mẫu chính (thi-cu-bai-vo). Hỏi đỗ đạt, danh vị, được nhận vào trường hoặc cơ quan: Quan Quỷ chính (thi-cu-do-dat).',
  },
  'thi-cu-bai-vo': {
    stt: 9, thuoc: 'thi-cu', mo_ta: 'Thi cử: học lực, bài vở, chứng chỉ', dung_than: ['Phụ Mẫu'],
    phu_tro: [pt('Quan Quỷ', 'đỗ đạt, danh vị'), pt('Tử Tôn', 'năng lực thể hiện, sự thoải mái'), pt('Thế', 'trạng thái người thi')],
  },
  'thi-cu-do-dat': {
    stt: 9, thuoc: 'thi-cu', mo_ta: 'Thi cử: đỗ đạt, danh vị, được nhận vào trường hoặc cơ quan', dung_than: ['Quan Quỷ'],
    phu_tro: [pt('Phụ Mẫu', 'bài vở, chứng chỉ'), pt('Tử Tôn', 'năng lực thể hiện; cũng có thể khắc Quan Quỷ làm giảm danh vị'), pt('Thế', 'trạng thái người thi')],
  },
  'giay-to': {
    stt: 10, mo_ta: 'Giấy tờ, visa, hợp đồng', dung_than: ['Phụ Mẫu'],
    phu_tro: [pt('Quan Quỷ', 'cơ quan xét duyệt, quyền lực pháp lý'), pt('Ứng', 'bên đối diện, cơ quan'), pt('Thê Tài', 'phí, tiền, lợi ích')],
    ghi_chu: 'Phụ Mẫu gặp Tuần Không, Phá, Mộ cần đặc biệt chú ý.',
  },
  'benh-tat': {
    stt: 11, mo_ta: 'Sức khỏe, bệnh tật (chưa rõ trọng tâm)', dung_than: ['Quan Quỷ', 'Tử Tôn', 'Thế'],
    can_chon_nhanh: true, nhanh: ['benh-nang-khong', 'chua-khoi-khong'],
    phu_tro: [],
    ghi_chu: 'Quan Quỷ là bệnh, tác nhân gây bệnh; Tử Tôn là thuốc, bác sĩ, phương pháp chữa, khả năng khỏi; Thế là thân thể người hỏi. Hỏi "bệnh nặng không": Quan Quỷ là trọng tâm (benh-nang-khong). Hỏi "chữa có khỏi không": Tử Tôn và Thế rất quan trọng, Quan Quỷ là đối tượng bị khắc (chua-khoi-khong). Bạch Hổ, Đằng Xà, Mộ, Tuyệt, Phá, Không cần xét kỹ.',
  },
  'benh-nang-khong': {
    stt: 11, thuoc: 'benh-tat', mo_ta: 'Bệnh tật: hỏi bệnh nặng hay không', dung_than: ['Quan Quỷ'],
    phu_tro: [pt('Tử Tôn', 'thuốc, bác sĩ, phương pháp chữa, khả năng khỏi'), pt('Thế', 'thân thể người hỏi')],
    ghi_chu: 'Quan Quỷ (bệnh) là trọng tâm. Bạch Hổ, Đằng Xà, Mộ, Tuyệt, Phá, Không cần xét kỹ.',
  },
  'chua-khoi-khong': {
    stt: 11, thuoc: 'benh-tat', mo_ta: 'Bệnh tật: hỏi chữa có khỏi không', dung_than: ['Tử Tôn'],
    phu_tro: [pt('Thế', 'thân thể người hỏi (rất quan trọng)'), pt('Quan Quỷ', 'bệnh, đối tượng bị khắc')],
    ghi_chu: 'Tử Tôn và Thế rất quan trọng, Quan Quỷ là đối tượng bị khắc. Bạch Hổ, Đằng Xà, Mộ, Tuyệt, Phá, Không cần xét kỹ.',
  },
  'kien-tung': {
    stt: 12, mo_ta: 'Kiện tụng, pháp lý', dung_than: ['Quan Quỷ'],
    phu_tro: [pt('Phụ Mẫu', 'hồ sơ, bằng chứng, văn bản'), pt('Tử Tôn', 'người hoặc bằng chứng giải cứu, khả năng thoát nạn'),
      pt('Ứng', 'đối phương, cơ quan'), pt('Huynh Đệ', 'người tranh chấp, phe nhóm'), pt('Thế', 'bản thân người hỏi')],
    ghi_chu: 'Quan Quỷ là kiện tụng, pháp luật, áp lực, tội lỗi, quan quyền. V10 mục VI không ghi chữ "dụng thần chính" cho loại này; engine lấy Quan Quỷ (việc kiện) làm trục.',
  },
  'tim-do': {
    stt: 13, mo_ta: 'Mất đồ, tìm đồ: tiền, tài sản, đồ dùng có giá trị', dung_than: ['Thê Tài'],
    nhanh: ['tim-do-giay-to', 'tim-do-xe', 'tim-do-thu-cung'],
    phu_tro: [],
    ghi_chu: 'Dụng thần tùy vật: tiền, tài sản, đồ dùng giá trị là Thê Tài; giấy tờ là Phụ Mẫu (tim-do-giay-to); xe cộ, phương tiện là Phụ Mẫu (tim-do-xe); thú cưng là Tử Tôn (tim-do-thu-cung). Hào vị, địa chi, lục thần dùng để định vị. Phục tàng, Tuần Không, Huyền Vũ rất quan trọng.',
  },
  'tim-do-giay-to': {
    stt: 13, thuoc: 'tim-do', mo_ta: 'Tìm đồ: giấy tờ', dung_than: ['Phụ Mẫu'], phu_tro: [],
    ghi_chu: 'Hào vị, địa chi, lục thần dùng để định vị. Phục tàng, Tuần Không, Huyền Vũ rất quan trọng.',
  },
  'tim-do-xe': {
    stt: 13, thuoc: 'tim-do', mo_ta: 'Tìm đồ: xe cộ, phương tiện', dung_than: ['Phụ Mẫu'], phu_tro: [],
    ghi_chu: 'Hào vị, địa chi, lục thần dùng để định vị. Phục tàng, Tuần Không, Huyền Vũ rất quan trọng.',
  },
  'tim-do-thu-cung': {
    stt: 13, thuoc: 'tim-do', mo_ta: 'Tìm đồ: thú cưng', dung_than: ['Tử Tôn'], phu_tro: [],
    ghi_chu: 'Hào vị, địa chi, lục thần dùng để định vị. Phục tàng, Tuần Không, Huyền Vũ rất quan trọng.',
  },
  'nha-dat': {
    stt: 14, mo_ta: 'Nhà cửa, đất đai (chưa rõ trọng tâm)', dung_than: ['Phụ Mẫu', 'Thê Tài'],
    can_chon_nhanh: true, nhanh: ['nha-dat-giay-to', 'nha-dat-mua-ban', 'nha-dat-noi-o'],
    phu_tro: [],
    ghi_chu: 'Hỏi giấy tờ nhà đất: Phụ Mẫu (nha-dat-giay-to). Hỏi giá trị, lợi nhuận mua bán: Thê Tài (nha-dat-mua-ban). Hỏi nơi ở có tốt không: Phụ Mẫu cùng hào Thế, hào 2, hào 4 (nha-dat-noi-o). Câu Trần, hành Thổ, Mộ khố, nguyệt kiến rất quan trọng.',
  },
  'nha-dat-giay-to': {
    stt: 14, thuoc: 'nha-dat', mo_ta: 'Nhà đất: giấy tờ', dung_than: ['Phụ Mẫu'], phu_tro: [],
    ghi_chu: 'Câu Trần, hành Thổ, Mộ khố, nguyệt kiến rất quan trọng.',
  },
  'nha-dat-mua-ban': {
    stt: 14, thuoc: 'nha-dat', mo_ta: 'Nhà đất: giá trị, lợi nhuận mua bán', dung_than: ['Thê Tài'],
    phu_tro: [pt('Phụ Mẫu', 'giấy tờ nhà đất')],
    ghi_chu: 'Câu Trần, hành Thổ, Mộ khố, nguyệt kiến rất quan trọng.',
  },
  'nha-dat-noi-o': {
    stt: 14, thuoc: 'nha-dat', mo_ta: 'Nhà đất: nơi ở có tốt không', dung_than: ['Phụ Mẫu'],
    phu_tro: [pt('Thế', 'bản thân người hỏi'), pt('Hào 2', 'xét kèm theo V10 mục VI.14'), pt('Hào 4', 'xét kèm theo V10 mục VI.14')],
    ghi_chu: 'Câu Trần, hành Thổ, Mộ khố, nguyệt kiến rất quan trọng.',
  },
  'xuat-hanh': {
    stt: 15, mo_ta: 'Đi xa, xuất hành, chuyển chỗ (chưa rõ mục tiêu)', dung_than: ['Thế', 'Quan Quỷ', 'Thê Tài', 'Phụ Mẫu'],
    can_chon_nhanh: true, nhanh: ['xuat-hanh-cong-viec', 'xuat-hanh-kiem-tien', 'xuat-hanh-hoc-giay-to', 'xuat-hanh-an-toan'],
    phu_tro: [],
    ghi_chu: 'Dụng thần tùy mục tiêu: đi vì công việc là Quan Quỷ; đi kiếm tiền là Thê Tài; đi học, visa, giấy tờ là Phụ Mẫu; hỏi chuyến đi an toàn không thì xét hào Thế, Ứng, Phụ Mẫu (phương tiện), Quan Quỷ (tai họa). Dịch Mã, xung, hào động, quẻ Du hồn rất quan trọng.',
  },
  'xuat-hanh-cong-viec': {
    stt: 15, thuoc: 'xuat-hanh', mo_ta: 'Xuất hành: đi vì công việc', dung_than: ['Quan Quỷ'],
    phu_tro: [pt('Thế', 'bản thân người hỏi'), pt('Ứng', 'nơi đến')],
    ghi_chu: 'Dịch Mã, xung, hào động, quẻ Du hồn rất quan trọng.',
  },
  'xuat-hanh-kiem-tien': {
    stt: 15, thuoc: 'xuat-hanh', mo_ta: 'Xuất hành: đi kiếm tiền', dung_than: ['Thê Tài'],
    phu_tro: [pt('Thế', 'bản thân người hỏi'), pt('Ứng', 'nơi đến')],
    ghi_chu: 'Dịch Mã, xung, hào động, quẻ Du hồn rất quan trọng.',
  },
  'xuat-hanh-hoc-giay-to': {
    stt: 15, thuoc: 'xuat-hanh', mo_ta: 'Xuất hành: đi học, visa, giấy tờ', dung_than: ['Phụ Mẫu'],
    phu_tro: [pt('Thế', 'bản thân người hỏi'), pt('Ứng', 'nơi đến')],
    ghi_chu: 'Dịch Mã, xung, hào động, quẻ Du hồn rất quan trọng.',
  },
  'xuat-hanh-an-toan': {
    stt: 15, thuoc: 'xuat-hanh', mo_ta: 'Xuất hành: chuyến đi có an toàn không', dung_than: ['Thế'],
    phu_tro: [pt('Ứng', 'nơi đến'), pt('Phụ Mẫu', 'phương tiện'), pt('Quan Quỷ', 'tai họa')],
    ghi_chu: 'Dịch Mã, xung, hào động, quẻ Du hồn rất quan trọng.',
  },
  'hop-tac': {
    stt: 16, mo_ta: 'Hợp tác, đối tác (chưa rõ mục tiêu)', dung_than: ['Ứng', 'Thê Tài', 'Phụ Mẫu', 'Quan Quỷ'],
    can_chon_nhanh: true, nhanh: ['hop-tac-kiem-tien', 'hop-tac-hop-dong', 'hop-tac-cong-viec'],
    phu_tro: [pt('Thế', 'bản thân người hỏi'), pt('Huynh Đệ', 'vượng thì dễ tranh lợi')],
    ghi_chu: 'Hào Ứng là đối phương. Dụng thần phụ thuộc mục tiêu: kiếm tiền là Thê Tài; ký hợp đồng là Phụ Mẫu; công việc, chức vụ là Quan Quỷ. Thế và Ứng sinh hợp là tốt, xung khắc là bất lợi.',
  },
  'hop-tac-kiem-tien': {
    stt: 16, thuoc: 'hop-tac', mo_ta: 'Hợp tác: mục tiêu kiếm tiền', dung_than: ['Thê Tài'],
    phu_tro: [pt('Ứng', 'đối phương'), pt('Thế', 'bản thân người hỏi'), pt('Huynh Đệ', 'vượng thì dễ tranh lợi')],
    ghi_chu: 'Thế và Ứng sinh hợp là tốt, xung khắc là bất lợi.',
  },
  'hop-tac-hop-dong': {
    stt: 16, thuoc: 'hop-tac', mo_ta: 'Hợp tác: ký hợp đồng', dung_than: ['Phụ Mẫu'],
    phu_tro: [pt('Ứng', 'đối phương'), pt('Thế', 'bản thân người hỏi'), pt('Huynh Đệ', 'vượng thì dễ tranh lợi')],
    ghi_chu: 'Thế và Ứng sinh hợp là tốt, xung khắc là bất lợi.',
  },
  'hop-tac-cong-viec': {
    stt: 16, thuoc: 'hop-tac', mo_ta: 'Hợp tác: công việc, chức vụ', dung_than: ['Quan Quỷ'],
    phu_tro: [pt('Ứng', 'đối phương'), pt('Thế', 'bản thân người hỏi'), pt('Huynh Đệ', 'vượng thì dễ tranh lợi')],
    ghi_chu: 'Thế và Ứng sinh hợp là tốt, xung khắc là bất lợi.',
  },
  'tin-tuc': {
    stt: 17, mo_ta: 'Tin tức, người đi xa (chưa rõ hỏi về ai)', dung_than: ['Phụ Mẫu', 'Ứng'],
    can_chon_nhanh: true, nhanh: ['tin-tuc-cha-me', 'tin-tuc-anh-em', 'tin-tuc-con-cai', 'tin-tuc-chong', 'tin-tuc-vo'],
    phu_tro: [],
    ghi_chu: 'Phụ Mẫu là tin tức, thư tín; Ứng là người hoặc nơi ở xa. Dụng thần theo người được hỏi: cha mẹ là Phụ Mẫu; anh em, bạn bè là Huynh Đệ; con cái là Tử Tôn; chồng, người nam trong tình cảm là Quan Quỷ; vợ, người nữ trong tình cảm là Thê Tài. Dịch Mã, Du hồn, Quy hồn, Tuần Không, xung hợp quyết định thời điểm.',
  },
  'tin-tuc-cha-me': {
    stt: 17, thuoc: 'tin-tuc', mo_ta: 'Tin tức người đi xa: cha mẹ', dung_than: ['Phụ Mẫu'],
    phu_tro: [pt('Ứng', 'người hoặc nơi ở xa')],
    ghi_chu: 'Phụ Mẫu đồng thời là tin tức, thư tín. Dịch Mã, Du hồn, Quy hồn, Tuần Không, xung hợp quyết định thời điểm.',
  },
  'tin-tuc-anh-em': {
    stt: 17, thuoc: 'tin-tuc', mo_ta: 'Tin tức người đi xa: anh em, bạn bè', dung_than: ['Huynh Đệ'],
    phu_tro: [pt('Phụ Mẫu', 'tin tức, thư tín'), pt('Ứng', 'người hoặc nơi ở xa')],
    ghi_chu: 'Dịch Mã, Du hồn, Quy hồn, Tuần Không, xung hợp quyết định thời điểm.',
  },
  'tin-tuc-con-cai': {
    stt: 17, thuoc: 'tin-tuc', mo_ta: 'Tin tức người đi xa: con cái', dung_than: ['Tử Tôn'],
    phu_tro: [pt('Phụ Mẫu', 'tin tức, thư tín'), pt('Ứng', 'người hoặc nơi ở xa')],
    ghi_chu: 'Dịch Mã, Du hồn, Quy hồn, Tuần Không, xung hợp quyết định thời điểm.',
  },
  'tin-tuc-chong': {
    stt: 17, thuoc: 'tin-tuc', mo_ta: 'Tin tức người đi xa: chồng, người nam trong tình cảm', dung_than: ['Quan Quỷ'],
    phu_tro: [pt('Phụ Mẫu', 'tin tức, thư tín'), pt('Ứng', 'người hoặc nơi ở xa')],
    ghi_chu: 'Dịch Mã, Du hồn, Quy hồn, Tuần Không, xung hợp quyết định thời điểm.',
  },
  'tin-tuc-vo': {
    stt: 17, thuoc: 'tin-tuc', mo_ta: 'Tin tức người đi xa: vợ, người nữ trong tình cảm', dung_than: ['Thê Tài'],
    phu_tro: [pt('Phụ Mẫu', 'tin tức, thư tín'), pt('Ứng', 'người hoặc nơi ở xa')],
    ghi_chu: 'Dịch Mã, Du hồn, Quy hồn, Tuần Không, xung hợp quyết định thời điểm.',
  },
  'nhieu-muc-tieu': {
    stt: 18, mo_ta: 'Nhiều mục tiêu trong một câu hỏi', dung_than: [], can_chon_nhanh: true, phu_tro: [],
    ghi_chu: 'Tách câu hỏi thành từng khối, mỗi khối một dụng thần riêng; không dùng một dụng thần cho tất cả. Chạy lại cùng quẻ với --cau-hoi của từng khối.',
  },
  // ----- Ngoài bảng 18 loại: người thân và bản thân (V10 mục V; giữ từ bảng kinh-dich/1) -----
  'cha-me': { stt: null, mo_ta: 'Cha mẹ, ông bà, người lớn tuổi, thầy cô', dung_than: ['Phụ Mẫu'], phu_tro: [pt('Thế', 'bản thân người hỏi')] },
  'con-cai': { stt: null, mo_ta: 'Con cái, cháu, học trò, vật nuôi', dung_than: ['Tử Tôn'], phu_tro: [pt('Thế', 'bản thân người hỏi')] },
  'anh-em': { stt: null, mo_ta: 'Anh chị em, bạn bè, đồng nghiệp ngang hàng', dung_than: ['Huynh Đệ'], phu_tro: [pt('Thế', 'bản thân người hỏi')] },
  'ban-than': { stt: null, mo_ta: 'Việc của bản thân, bình an', dung_than: ['Thế'], phu_tro: [] },
};

// Khóa của bảng kinh-dich/1 đã đổi tên: vẫn nhận, quy về khóa chuẩn.
export const BI_DANH_CAU_HOI = {
  'cau-tai': 'tien-bac',
  'cong-danh': 'cong-viec',
  'van-thu': 'giay-to',
  'tim-do-mat': 'tim-do',
};

/** 18 khóa chính theo thứ tự V10 mục VI. */
export const LOAI_CAU_HOI_18 = Object.entries(BANG_DUNG_THAN)
  .filter(([, v]) => v.stt != null && !v.thuoc)
  .sort((a, b) => a[1].stt - b[1].stt)
  .map(([k]) => k);

/** Tra một khóa --cau-hoi (kể cả bí danh cũ). Trả null nếu không có. */
export function traCauHoi(khoa) {
  const khoa_chuan = BI_DANH_CAU_HOI[khoa] ?? khoa;
  const dong = Object.hasOwn(BANG_DUNG_THAN, khoa_chuan) ? BANG_DUNG_THAN[khoa_chuan] : null;
  return dong ? { khoa_chuan, la_bi_danh: khoa_chuan !== khoa, ...dong } : null;
}

const BO_DAU = { 'phu-mau': 'Phụ Mẫu', 'huynh-de': 'Huynh Đệ', 'tu-ton': 'Tử Tôn', 'the-tai': 'Thê Tài', 'quan-quy': 'Quan Quỷ', 'the': 'Thế', 'ung': 'Ứng' };
export const DUNG_THAN_HOP_LE = [...LUC_THAN, 'Thế', 'Ứng'];

/** Chuẩn hóa giá trị --dung-than: nhận tên có dấu ("Thê Tài") hoặc dạng không dấu nối gạch ("the-tai"). */
export function chuanDungThan(s) {
  const t = String(s).trim();
  if (DUNG_THAN_HOP_LE.includes(t)) return t;
  const k = t.toLowerCase().replace(/[\s_]+/g, '-');
  if (BO_DAU[k]) return BO_DAU[k];
  throw new Error(`dung_than không hợp lệ "${s}" (dùng ${DUNG_THAN_HOP_LE.join(', ')} hoặc ${Object.keys(BO_DAU).join(', ')})`);
}

/** Nguyên thần (sinh dụng), kỵ thần (khắc dụng), cừu thần (sinh kỵ thần), nhàn thần (được dụng thần sinh) theo vòng lục thân. */
export function vongThan(lucThan) {
  const i = LUC_THAN.indexOf(lucThan);
  return {
    nguyen_than: LUC_THAN[(i + 4) % 5],
    ky_than: LUC_THAN[(i + 3) % 5],
    cuu_than: LUC_THAN[(i + 2) % 5],
    nhan_than: LUC_THAN[(i + 1) % 5],
  };
}

const hanhCuaLucThan = (lt, hanhCung) => NGU_HANH.find((h) => lucThanCua(h, hanhCung) === lt);

/**
 * Hệ Dụng, Nguyên, Kỵ, Cừu, Nhàn thần (V10 mục IX, XXVIII) cho một dụng thần đã chọn.
 * dung: lục thân, hoặc 'Thế', 'Ứng' (khi đó hệ lập theo lục thân của hào Thế, hào Ứng).
 */
export function heDungThan(dung, { chu, hao, phuc_than }) {
  const theoHao = dung === 'Thế' ? chu.the : dung === 'Ứng' ? chu.ung : null;
  const ltDung = theoHao ? hao[theoHao - 1].luc_than : dung;
  const vong = vongThan(ltDung);
  const vai = (lt, viTriCoDinh) => {
    const hien = viTriCoDinh ? [viTriCoDinh] : hao.filter((h) => h.luc_than === lt).map((h) => h.vi_tri);
    const phuc = phuc_than.filter((p) => p.luc_than === lt).map((p) => ({ chi: p.chi, duoi_hao: p.duoi_hao, muc: p.vuong_suy.muc }));
    return {
      luc_than: lt,
      ngu_hanh: hanhCuaLucThan(lt, chu.ngu_hanh_cung),
      hao: hien,
      hao_dong: hien.filter((v) => hao[v - 1].dong),
      hao_bien: hao.filter((h) => h.bien && h.bien.luc_than === lt).map((h) => h.vi_tri),
      phuc: hien.length === 0 && phuc.length > 0 ? phuc : null,
    };
  };
  const dungThan = vai(ltDung, theoHao);
  if (theoHao) {
    dungThan.theo_hao = dung;
    dungThan.cung_luc_than_o_hao = hao.filter((h) => h.luc_than === ltDung && h.vi_tri !== theoHao).map((h) => h.vi_tri);
  }
  return {
    dung_than: dungThan,
    nguyen_than: { ...vai(vong.nguyen_than), quan_he: 'sinh dụng thần' },
    ky_than: { ...vai(vong.ky_than), quan_he: 'khắc dụng thần' },
    cuu_than: { ...vai(vong.cuu_than), quan_he: 'sinh kỵ thần, khắc nguyên thần' },
    nhan_than: { ...vai(vong.nhan_than), quan_he: 'được dụng thần sinh, làm dụng thần bị tiết khí' },
  };
}
