# -*- coding: utf-8 -*-
"""Sinh bảng kỳ vọng 64 quẻ Bát cung từ dữ liệu tĩnh của thư viện ichingshifa.

Nguồn: https://github.com/kentang2017/ichingshifa (MIT), tệp src/ichingshifa/data.pkl,
commit 6526fe475b48d5daea99393fb2fa238aff8b9c9e, tra ngày 07/12/2026.

Cách chạy (cần tải data.pkl về trước, KHÔNG nạp bằng pickle.load thường):
    python -I tao-bang-ky-vong.py duong/dan/data.pkl bat-cung-ichingshifa.json

Unpickler bị chặn find_class nên không thực thi mã nào trong tệp pickle.
Script chỉ đọc các bảng tĩnh: 數字排六十四卦, 數字排八卦, 八宮卦, 世應排法,
八宮卦五行, 下卦數, 上卦數, 八卦, 干, 支, 五行, 六親五行.
"""
import json
import pickle
import sys


class KhongNapLop(pickle.Unpickler):
    def find_class(self, module, name):
        raise pickle.UnpicklingError(f"chặn {module}.{name}")


def tra(d, khoa):
    for k, v in d.items():
        ks = k if isinstance(k, tuple) else (k,)
        if khoa in ks:
            return v
    raise KeyError(khoa)


QUAI = {"乾": "Càn", "兌": "Đoài", "離": "Ly", "震": "Chấn", "巽": "Tốn", "坎": "Khảm", "艮": "Cấn", "坤": "Khôn"}
CAN = dict(zip("甲乙丙丁戊己庚辛壬癸", ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"]))
CHI = dict(zip("子丑寅卯辰巳午未申酉戌亥", ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"]))
HANH = {"金": "Kim", "木": "Mộc", "水": "Thủy", "火": "Hỏa", "土": "Thổ"}
THAN = {"父": "Phụ Mẫu", "兄": "Huynh Đệ", "官": "Quan Quỷ", "妻": "Thê Tài", "子": "Tử Tôn"}
THE_HE = {"本宮": "Bát thuần", "一世": "Nhất thế", "二世": "Nhị thế", "三世": "Tam thế", "四世": "Tứ thế",
          "五世": "Ngũ thế", "遊魂": "Du hồn", "歸魂": "Quy hồn"}


def main(src, dst):
    with open(src, "rb") as f:
        d = KhongNapLop(f).load()
    q64 = d["數字排六十四卦"]
    q8 = d["數字排八卦"]
    bat_cung = d["八宮卦"]
    the_ung_list = d["世應排法"]
    the_ung_theo_the_he = dict(zip(list(bat_cung.values()), the_ung_list))
    cung_hanh = d["八宮卦五行"]
    bat_quai = d["八卦"]
    can, chi, hanh = d["干"], d["支"], d["五行"]
    luc_than = d["六親五行"]
    ket_qua = {}
    for n in range(64):
        ma = format(n, "06b")  # ký tự đầu = hào 1 (dưới cùng), "1" = dương
        so = "".join("7" if c == "1" else "8" for c in ma)
        ten = tra(q64, so)
        ha, thuong = tra(q8, so[:3]), tra(q8, so[3:])
        the_he = tra(bat_cung, ten)
        tu = the_ung_theo_the_he[the_he]  # ví dụ "初二應四五世", từ hào 1 lên hào 6
        the = tu.index("世") + 1
        ung = tu.index("應") + 1
        hanh_cung = tra(cung_hanh, ten)
        nhom = next(k for k in cung_hanh if ten in (k if isinstance(k, tuple) else (k,)))
        cung = nhom[0] if isinstance(nhom, tuple) else nhom
        hao = []
        for vi_tri, (quai, bang) in enumerate([(ha, d["下卦數"]), (ha, d["下卦數"]), (ha, d["下卦數"]),
                                               (thuong, d["上卦數"]), (thuong, d["上卦數"]), (thuong, d["上卦數"])]):
            g, z, w = bang[bat_quai.index(quai)][vi_tri % 3].split(",")
            h = hanh[int(w)]
            hao.append({
                "can": CAN[can[int(g)]],
                "chi": CHI[chi[int(z)]],
                "ngu_hanh": HANH[h],
                "luc_than": THAN[tra(luc_than, h + hanh_cung)],
            })
        ket_qua[ma] = {
            "thuong_quai": QUAI[thuong], "ha_quai": QUAI[ha],
            "cung": QUAI[cung], "ngu_hanh_cung": HANH[hanh_cung],
            "the_he": THE_HE[the_he], "the": the, "ung": ung, "hao": hao,
        }
    with open(dst, "w", encoding="utf-8") as f:
        json.dump({
            "nguon": "https://github.com/kentang2017/ichingshifa (MIT), src/ichingshifa/data.pkl, commit 6526fe4, tra 07/12/2026",
            "quy_uoc_ma": "chuỗi 6 ký tự, ký tự đầu là hào 1 (dưới cùng), 1 = dương, 0 = âm",
            "que": ket_qua,
        }, f, ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
