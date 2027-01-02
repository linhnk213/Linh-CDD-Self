# Linh-CDD-Self

Web tự học các môn Cao đẳng Dược của Linh, chạy trên GitHub Pages.

- `index.html` – trang chủ, các môn xếp thành thẻ dọc.
- `mon-hoc.js` – danh sách môn (mảng `SUBJECTS`) dùng chung cho trang chủ và danh sách xổ xuống "Chọn môn" ở đầu mọi trang.
- `sinh-hoc-di-truyen/` – hub Sinh học và Di truyền (200 câu).
- `vi-sinh-ky-sinh-trung/` – hub Vi Sinh – Ký Sinh Trùng (bộ câu hỏi bài 4, 6, 7, 8, 10, 11 + phần thực hành TH1–TH2; audio bài giảng ở `audio/`).
- `hoa-phan-tich/` – hub Hoá phân tích, chia 2 phần: lý thuyết (bộ câu hỏi chương 2–6, 250 câu) và thực hành (`hoa-phan-tich/thuc-hanh/`: Bài 1–4, báo cáo, hình minh hoạ, video, giải thích từng bước).
- `duoc-lieu/` – hub Dược liệu (lý thuyết Bài 2, 4, 5, 6, 8 có hình SVG, khai trong `lt` và `con` của `HUB`; bộ câu hỏi Bài 1, 2, 4, 5, 6, 8, 393 câu, có tab Thẻ học và hai trang trộn chung `#the`, `#tron` và trang tra cứu `#az` chỉ lấy các bài khai trong `MIX`: 2, 4, 5, 6, 8 + mục tra cứu theo alphabet A–Z + phần thực hành Bài 1–4, mỗi bài có 5 thẻ: bài soạn, vị thuốc, lượng giá, video thực hành, báo cáo thực hành; Bài 1 có 3 video: sấy, máy đo hàm ẩm, bột Ích mẫu; Bài 4 (định tính glycosid tim trong lá Trúc đào, 11 vị) chưa có video; danh sách vị thuốc gập sẵn sau heading nhóm (`vtg`), mỗi vị có hình nhỏ cạnh tên: ảnh mẫu thật khai trong `ANH` (Bài 1 trừ Trạch tả, Bài 2), hình vẽ khai trong `HV`; Bài 3, 4 là hình vẽ vị khô trên đĩa, khai trong `DIA`; có ảnh thật thì thêm `hinh/anh-<tên>.webp` và một mục trong `ANH`, ảnh tự lên trước hình vẽ; mỗi cây trong Kiến thức nền có hình vẽ `duoc-lieu/hinh/cay/<mã con>.svg`, khai trong `CAY`, chạm để phóng to có chú thích).
  - Bài soạn thực hành Bài 1–3 có phần "Tập vẽ từng đặc điểm": 31 hình nét `duoc-lieu/hinh/ve/<mã bột><số>.svg` (`im` Ích mẫu, `dh` Đại hoàng, `ht` Hà thủ ô đỏ, `hh` Hòe hoa), tên và 3 bước vẽ khai trong `VE`.
  - Nhớ chỗ đang học: `dl-last` (màn đang mở), `dl-pos`, `dl-spot-*`, `dl-ltpos` (câu/mục đang đọc). Mở lại trang không có `#` thì vào thẳng chỗ cũ; bấm Đóng thì lần sau mở ra danh sách.
- `duoc-lieu/vi-thuoc/` – hub Nhận biết dược liệu, 2 phần: **Lý thuyết thực hành** (heading Bài 1, 2, 3, bấm bài nào xổ ra vị thuốc bài đó; `?bai=N` mở sẵn bài N; có thẻ học và danh sách; nhãn nam/bắc trên từng vị theo Thông tư 05/2015/TT-BYT) và **Nhận biết thực tế** (`#tt`: thẻ lật cả bàn khai trong `BAN`, mặt trước `hinh/ban-N-truoc.webp`, đáp án `hinh/ban-N-sau.webp` cùng khung hình; dưới là ảnh chụp mẫu thật gom theo bài). Ảnh thật để ở `duoc-lieu/hinh/anh-<id>.webp` và khai trong `ANH`, sẽ tự hiện cả trên thẻ học, danh sách và Nhận biết thực tế; hiện có Bài 1 (thiếu Trạch tả) và Bài 2. Thêm bài mới: thêm mảng `V4`, các dòng `NB` và một mục trong `BAI`. Hình vẽ bộ phận dùng (`duoc-lieu/hinh/vi-<id>.webp`, khung cam) có ở Bài 1, 2; khi vị có ảnh thật, hình vẽ là ô nhỏ cạnh tên vị, chạm để phóng to; không đặt gì đè lên ảnh thật. Đặc điểm Dược điển hiện chỉ có ở Bài 1.
- `hoa-duoc-duoc-li-1/` – hub Hoá dược – Dược lí 1: lý thuyết bài 1–3 (61 mục, 45 hình SVG) và bộ câu hỏi bài 1–3 (166 câu).

Thêm môn mới: tạo thư mục `ten-mon/index.html`, đặt `<script src="../mon-hoc.js"></script>` ngay sau `<body>` của trang đó, rồi thêm một dòng vào `SUBJECTS` trong `mon-hoc.js`.

Mỗi lần sửa `mon-hoc.js` hoặc thêm trang mới, chạy `python3 dong-dau-phien-ban.py` rồi mới commit. Lệnh này ghi mã phiên bản vào các trang để trình duyệt không dùng lại `mon-hoc.js` cũ.
