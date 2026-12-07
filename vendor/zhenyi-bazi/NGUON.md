# Nguồn vendor: Zhenyi-bazi v2.0.2

| Mục | Giá trị |
|---|---|
| Tên gói | `zhenyi-bazi-paipan` 2.0.2 (theo `engine/package.json` của bản chép) |
| Tác giả, giấy phép | ZhenYi, MIT (Copyright (c) 2026 ZhenYi), xem `LICENSE` |
| Trang của tác giả | https://www.zhenyi.org/ (ghi trong `README.md`; README không ghi URL kho mã gốc) |
| Lấy từ | Kho `andyluu93/bat-tu-manh-phai` (riêng tư), thư mục `engine/`, bản clone chỉ đọc trên máy ngày 07/12/2026 |
| Commit của kho đó | `95dd6ae88729db8ae37fd386702039198606a8ae` (HEAD, 07/12/2026); `engine/dist` được đưa vào từ commit `66a7aeddf5bc2ede172a42ba12f66e9c1659369c` "initial import of bazi-mangpai skill with Zhenyi-bazi v2.0.2" và không đổi sau đó |

## Đã chép (nguyên văn, không sửa)

- `dist/` gồm JS biên dịch và dữ liệu JSON: `api.js`, `core/*.js`, `core/judgment/*`, `data/eot.json`, `data/nayin.json`, `data/shensha-rules.json`.
- `LICENSE`, `THIRD_PARTY_NOTICES.md`, `README.md`.

## Không chép

- `dist/server.js` (máy chủ giao diện web, phục vụ thư mục `public/`).
- `public/`, `docs/` (ảnh, logo), `licenses/` (giấy phép Lucide, Noto Emoji dùng cho biểu tượng giao diện), `src/` (TypeScript), `tests/`.
- Vì không chép ảnh, liên kết ảnh trong `README.md` sẽ không hiển thị.

## Thêm vào

- `package.json` với `"type": "commonjs"`: repo gốc khai báo `"type": "module"`, tệp này để Node nạp `dist/*.js` đúng kiểu CommonJS.

## Cách dùng trong repo

`lib/bat-tu/zhenyi.js` chỉ gọi `LocalChartAdapter` (chế độ nhập tứ trụ) và `BlindJudgmentEngine.analyze(chart, { now })`. Không gọi `api.js` vì `attachBlindJudgment` ở đó đọc đồng hồ máy. Âm lịch và tiết khí của engine (theo lịch Trung Quốc, giờ Bắc Kinh) không được dùng để quyết định trụ.

## SHA-256 các tệp đã chép

```
ecb6585f8737ceedd205a5508af8304163b2d4559e715389c3f932f2ada70bb3  dist/api.js
307eaa92ad28bba63e333a9882053b29ab6600078c060620a9b9c56a65d426cf  dist/core/LocalChartAdapter.js
cb2df8093c106334d06e898a20f15b870146185a03037d2549cc7fb2c85b3e32  dist/core/LocalPaipan.js
b2db5b9c82e48a2877c8068dd7e0870480cf5da40ca628ffa76c6dc32d1353e4  dist/core/ShenShaMatcher.js
f8ff20694f596963ed33baa364cc1abf2b7d72e1d98cb5038850cbc6aa1e4a78  dist/core/TrueSolarTimeCalculator.js
542e8320542c7634f383e300ebd7583873486d09dd0df2cac3291dfb6432ee3d  dist/core/WuXingScorer.js
54a69b3c04b86fa71540304dc932f84084400c317be2a20b2d002bcc9308a39c  dist/core/judgment/BlindJudgmentEngine.js
26a80324a67e52bd5535b4811631159356927c86d161b15813f3e5a68a48e0dc  dist/core/judgment/rules/governance.json
a8b4d9c90a1545cbf13d878bcaf8f155e8247e470e2c2f52186f78b7330fe745  dist/core/judgment/rules/rule-dsl.schema.json
6ac2b19db3dd76df526e1d5edcb9d399e68f5efb05542b89f4904aa92b8dd30f  dist/core/judgment/rules/source-registry.json
d43aa81f5bc89faa359e0f97c814ba25155591ff078fbb9bfd40f8c7c9683230  dist/core/judgment/types.js
39b2475e9e92b773ab0c0b53e8c238adb8fa4c488543ba2747c7de5aed68d15b  dist/data/eot.json
d835cff7b8d5dbfccf43e67239e4eef7fc442affd0e8da966c972a17e0f5d944  dist/data/nayin.json
0db50cd3b8526b86ffa04941514e1e61ad7e5286b65c0d5028f17e8c75a69613  dist/data/shensha-rules.json
e5b507b7fe430e46cb55028e669f6f54ce17a8f4e6dfdf10652c293a8abb75a9  LICENSE
73ac4c0630c3001e9caf6cc03680a1c7ce915780f22868223f3d2ee6b0e9b079  THIRD_PARTY_NOTICES.md
59a8b17967bfd44c3290b3db8790d3c60ede1c2b3a4d2b8652384edb76b445f5  README.md
```
