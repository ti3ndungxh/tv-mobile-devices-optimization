# Smart TV LG UK6540PTD (webOS 4)

- **IP nội bộ (SSH root):** `192.168.1.7`
- **Cập nhật lần cuối:** 14/11/2026

## 1. Trạng thái hiện tại đã tối ưu
1. **Giao diện Home & Dock (`com.gathin.tvhome` phong cách Apple TV):**
   - Tùy biến giao diện kính mờ (`appletv-glass.css`).
   - Đã thêm app GetOut Bóng Đá (`com.qoder.iptv`) và dọn dẹp các app thừa trên thanh Dock (`update_dock_getout.js`, `clean_dock_qoder.js`, `add_vtvgo.js`).
2. **Tìm kiếm & điều khiển giọng nói (`/var/lib/webosbrew/gathin-youtube-voice/voice.js`):**
   - Đã vá bổ sung từ khóa giọng nói mở GetOut / Bóng Đá (`patch_voice_getout.js`) và VTVgo (`add_vtvgo_voice.js`).
3. **Lọc danh sách kênh truyền hình DVB/Tuner (`apply_channel_cleanup.js`):**
   - Dùng `luna://com.webos.service.iepg/setChannelSkip` và `releaseChannelSkip` giữ lại đúng **16 kênh** (VTV1–VTV10, VTV5 TNB, VTV5 Tây Nguyên, Hà Nội 1, Hà Nội 2, QPVN HD), ẩn các kênh trùng/rác còn lại.

## 2. Lưu ý khi chạy lại script
- Các script Node (`update_dock_getout.js`, `patch_voice_getout.js`, ...) kết nối qua SSH `root@192.168.1.7` sử dụng khóa `%USERPROFILE%\.ssh\id_rsa` (không lưu khóa SSH trong repo này).
- `apply_channel_cleanup.js` chạy trực tiếp trên TV qua `/usr/bin/luna-send`.
