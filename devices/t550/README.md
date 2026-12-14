# FPT Play Box T550 (Android TV)

- **IP ghi nhận:** `192.168.1.12:5555`
- **Cập nhật lần cuối:** 13/12/2026

## 1. Trạng thái hiện tại đã tối ưu
1. **Launcher & cấu hình TiviKit:**
   - Dùng `vn.tivikit.launcher` (`1.5.1`) làm giao diện chính (`tivikit_doc_backup.txt` là bản sao lưu trước khi đổi dock GetOut).
   - Thứ tự thanh Dock sau cập nhật (`update_tivikit_dock.py`):
     `Get Out` → `VTV1` → `VTV2` → `VTV3` → `VTV5` → `VTV5 Tây Nguyên` → `VTV5 Tây Nam Bộ` → `VTV6` → `TizenTube` → `TV Bro`.
2. **7 ứng dụng phím tắt kênh GetOut (`build_all.py` + `IconGen.java`):**
   - `vn.t550.getout.vtv1` (`VTV1`)
   - `vn.t550.getout.vtv2` (`VTV2`)
   - `vn.t550.getout.vtv3` (`VTV3`)
   - `vn.t550.getout.vtv5` (`VTV5`)
   - `vn.t550.getout.vtv5tn` (`VTV5 Tây Nguyên`)
   - `vn.t550.getout.vtv5tnb` (`VTV5 Tây Nam Bộ`)
   - `vn.t550.getout.vtv6` (`VTV6`)
   - Cơ chế: mỗi APK có icon + banner riêng sinh bằng `IconGen.java`, mở `com.linor.vn.getout/.MainActivity` kèm extra `--es ch "<tên kênh>"` (đã test khớp 7/7 kênh, phát 1080p).
3. **HDMI-CEC:**
   - Đang bật sẵn (`one_touch_play`, `auto_wakeup`, `auto_device_off`).

## 2. File lưu trữ trong thư mục này
- `build_all.py`, `IconGen.java`: Mã nguồn build bộ 7 APK shortcut kênh GetOut (dùng chung được cho H650/DV9135).
- `update_tivikit_dock.py`: Script cập nhật `dock` cho `vn.tivikit.launcher` qua `content call`.
- `tivikit_doc_backup.txt`: Bản sao lưu cấu hình `vn.tivikit.launcher` trước khi sửa dock.
