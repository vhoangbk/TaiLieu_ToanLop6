#!/usr/bin/env python3
"""Tải các PDF trong manifest.json có điền 'url'.

Cách dùng:
  1. Tự tìm sách trên trang chính thống (Hành Trang Số - NXBGDVN, Hoc10.vn, Sách Mềm),
     dán URL PDF vào trường "url" của từng mục trong manifest.json.
  2. python3 tai_tai_lieu.py            # tải các mục đã có url
  3. python3 tai_tai_lieu.py --tim      # in từ khóa Google cho từng đầu sách
Chỉ tải tệp bạn có quyền sử dụng; kiểm tra bản quyền trước khi tải.
"""
import json, sys, pathlib, urllib.parse

import requests

BASE = pathlib.Path(__file__).resolve().parent
MANIFEST = BASE / "manifest.json"


def tim_kiem(items):
    for it in items:
        q = f'filetype:pdf "{it["ten"]}"'
        print(f'{it["id"]:12} https://www.google.com/search?q={urllib.parse.quote(q)}')


def tai(items):
    for it in items:
        url = it.get("url", "").strip()
        if not url:
            continue
        dest = BASE / it["file"]
        dest.parent.mkdir(parents=True, exist_ok=True)
        try:
            r = requests.get(url, timeout=60, stream=True)
            r.raise_for_status()
            if "pdf" not in r.headers.get("Content-Type", "").lower():
                it["trang_thai"] = "loi: khong phai PDF"
                continue
            with open(dest, "wb") as f:
                for chunk in r.iter_content(1 << 16):
                    f.write(chunk)
            it["trang_thai"] = "da_tai"
        except requests.RequestException as e:
            it["trang_thai"] = f"loi: {e}"
        print(it["id"], it["trang_thai"])


if __name__ == "__main__":
    data = json.loads(MANIFEST.read_text(encoding="utf-8"))
    if "--tim" in sys.argv:
        tim_kiem(data["items"])
    else:
        tai(data["items"])
        MANIFEST.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
