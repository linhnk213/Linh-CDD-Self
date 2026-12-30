#!/usr/bin/env python3
"""Chạy sau MỖI lần sửa mon-hoc.js:  python3 dong-dau-phien-ban.py

Ghi mã phiên bản (tính từ nội dung mon-hoc.js) vào mọi trang: mon-hoc.js?v=xxxxxxxx.
Nhờ vậy điện thoại không ghép trang mới với file mon-hoc.js cũ còn lưu trong bộ nhớ.
"""
import hashlib, pathlib, re

root = pathlib.Path(__file__).resolve().parent
v = hashlib.sha256((root / "mon-hoc.js").read_bytes()).hexdigest()[:8]
for f in sorted(root.rglob("index.html")):
    old = f.read_bytes()
    new = re.sub(rb'(<script src="(?:\.\./)*mon-hoc\.js)(?:\?v=\w+)?(">)', rb"\g<1>?v=" + v.encode() + rb"\2", old)
    if new != old:
        f.write_bytes(new)
        print("đã cập nhật", f.relative_to(root))
print("phiên bản", v)
