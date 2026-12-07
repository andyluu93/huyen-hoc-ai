# -*- coding: utf-8 -*-
"""Sinh bảng kỳ vọng an sao từ thư viện lasotuvi (doanguyen, MIT).

Nguồn: https://github.com/doanguyen/lasotuvi, commit ace8379a3ea033674e8a9096f5b98a9e2041eace
(06/08/2021), tra ngày 07/12/2026. Không cài vào repo: clone ra thư mục tạm rồi trỏ tới.

Cách chạy:
    python -I tao-ky-vong-lasotuvi.py <thư mục clone lasotuvi> ky-vong-lasotuvi.json

Mỗi ca gọi lasotuvi.App.lapDiaBan với ngày âm lịch (duongLich=False), nên không phụ thuộc
bộ đổi lịch của lasotuvi. Giới tính: 1 nam, -1 nữ. Giờ: 1 Tý ... 12 Hợi.
Lưu ý: lasotuvi dùng đối tượng Sao dùng chung giữa các lần lập lá số và chỉ gán độ sáng khi
bảng có giá trị, nên script đặt lại saoDacTinh = None trước mỗi ca để không mang độ sáng cũ.
"""
import json
import sys

sys.path.insert(0, sys.argv[1])

from lasotuvi import Sao as SaoMod  # noqa: E402
from lasotuvi.App import lapDiaBan  # noqa: E402
from lasotuvi.DiaBan import diaBan  # noqa: E402
from lasotuvi.ThienBan import lapThienBan  # noqa: E402

# (năm âm, tháng âm, ngày âm, giờ 1..12, giới tính 1|-1)
CAC_CA = [
    (1985, 1, 5, 1, 1),
    (1990, 5, 23, 5, -1),
    (1992, 9, 7, 12, 1),
    (1964, 3, 15, 7, -1),
    (1977, 12, 29, 8, 1),
    (1988, 7, 2, 3, -1),
    (1999, 11, 18, 10, 1),
    (2001, 4, 9, 4, -1),
    (1983, 8, 27, 9, 1),
    (1956, 2, 11, 2, -1),
    (2010, 10, 5, 11, -1),
    (1972, 6, 20, 6, -1),
    (1987, 6, 29, 1, 1),
    (2024, 1, 30, 7, 1),
    (1995, 8, 16, 2, 1),
    (1966, 11, 1, 12, -1),
]


def mot_ca(nam, thang, ngay, gio, gioi_tinh):
    for v in vars(SaoMod).values():
        if isinstance(v, SaoMod.Sao):
            v.saoDacTinh = None
    db = lapDiaBan(diaBan, ngay, thang, nam, gio, gioi_tinh, False, 7)
    tb = lapThienBan(ngay, thang, nam, gio, gioi_tinh, "", db, False, 7)
    sao = {}
    do_sang = {}
    cung = {}
    for c in db.thapNhiCung[1:]:
        for s in c.cungSao:
            sao[str(s["saoID"])] = c.cungSo
            if s["saoDacTinh"] is not None:
                do_sang[str(s["saoID"])] = s["saoDacTinh"]
        cung[str(c.cungSo)] = {
            "ten_cung": c.cungChu,
            "dai_han": c.cungDaiHan,
            "tieu_han": c.cungTieuHan,
            "tuan": getattr(c, "tuanTrung", False),
            "triet": getattr(c, "trietLo", False),
        }
    return {
        "dau_vao": {"nam_am": nam, "thang_am": thang, "ngay_am": ngay, "gio": gio, "gioi_tinh": gioi_tinh},
        "cung_menh": db.cungMenh,
        "cung_than": db.cungThan,
        "ten_cuc": tb.tenCuc,
        "ban_menh": tb.banMenh,
        "sao": sao,
        "do_sang": do_sang,
        "cung": cung,
    }


ket_qua = {
    "nguon": "lasotuvi commit ace8379a3ea033674e8a9096f5b98a9e2041eace, App.lapDiaBan; sinh bằng tests/tu-vi/fixtures/tao-ky-vong-lasotuvi.py",
    "cac_ca": [mot_ca(*ca) for ca in CAC_CA],
}
with open(sys.argv[2], "w", encoding="utf-8") as f:
    json.dump(ket_qua, f, ensure_ascii=False, indent=1)
print(len(ket_qua["cac_ca"]), "ca")
