# Sao lưu Tối ưu & Trạng thái Thiết bị (TV Box, Smart TV, Điện thoại)

Kho lưu trữ cấu hình, script tối ưu, snapshot trạng thái thực tế và kịch bản khôi phục cho 5 thiết bị đang sử dụng để tiện theo dõi và tiếp tục triển khai.

## Tổng quan trạng thái các thiết bị

| Thiết bị | Hệ điều hành | Kết nối / Định danh | Trạng thái hiện tại | Thư mục chi tiết |
| :--- | :--- | :--- | :--- | :--- |
| **FPT Play Box H650** | Android TV 11 (`IP940N`) | `192.168.0.120:5555` | TiviKit Launcher mặc định; tắt 51 gói rác + FPT Launcher & `REQUEST_INSTALL_PACKAGES`; đã cài shortcut GetOut VTV1 & VTV3 lên Dock; RAM tối ưu ZRAM `670MB → 8MB` | [devices/h650](devices/h650/README.md) |
| **FPT Play Box T550** | Android TV | `192.168.1.12:5555` | TiviKit Launcher + bộ 7 shortcut kênh GetOut (`VTV1`, `VTV2`, `VTV3`, `VTV5`, `VTV5 Tây Nguyên`, `VTV5 Tây Nam Bộ`, `VTV6`) trên Dock; HDMI-CEC bật | [devices/t550](devices/t550/README.md) |
| **Box DV9135** | Android TV | `192.168.1.15` / `192.168.0.119` | Sao lưu bản gốc đầy đủ + tắt 51 gói rác + cài bộ TiviKit / TizenTube / LocalSend / TVWebBrowser | [devices/dv9135](devices/dv9135/README.md) |
| **LG UK6540PTD** | webOS 4 | `192.168.1.7` (SSH root) | Giao diện Apple TV (`com.gathin.tvhome`, `appletv-glass.css`), GetOut + VTVgo trên Dock & giọng nói, lọc giữ 16 kênh truyền hình chính | [devices/lg-uk6540ptd](devices/lg-uk6540ptd/README.md) |
| **Huawei P30 Pro** | HarmonyOS / Android (`VOG-AL00`) | Serial `MQS7N19412008212` | Tắt 66 gói OEM/telemetry, animation `0.5x`, `wifi_scan=0`, Private DNS AdGuard, Doze whitelist app chat, `bg-dexopt-job`, `MemAvailable 4.27 GB` | [devices/huawei-p30-pro](devices/huawei-p30-pro/README.md) |

## Nguyên tắc bảo toàn
- Không xóa vĩnh viễn gói hệ thống trên Android (`pm disable-user --user 0`), mọi thiết bị đều có script hoàn nguyên kèm theo.
- Không đưa file APK nhị phân, screenshot hoặc khóa SSH/keystore vào repo (đã chặn qua `.gitignore`).
