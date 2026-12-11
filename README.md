# S05 Bài 05 - Lời giao trống kéo cả mockup vào code

## 1. Bảng đối chiếu màn hình hiện trạng với dữ liệu thật

| STT | Điều cần kiểm | Đang thấy | Phải là | Bằng chứng |
|---|---|---|---|---|
| 1 | Tên phòng & số lượng phòng | 6 phòng mẫu từ mockup (`Phòng Họp Sao Mai`, `Phòng Hội Thảo Titan`, `Phòng Sáng Tạo`, `Phòng Điều Hành`, `Phòng Họp Nhanh`, `Phòng Tập Huấn`, id `1..6`) | 3 phòng thật từ API: `Phòng Sen` (`id: 1`), `Phòng Trúc` (`id: 2`), `Phòng Mai` (`id: 3`) | [evidence/01-before-rooms.png](evidence/01-before-rooms.png) và `GET /api/rooms` |
| 2 | Sức chứa từng phòng | Lấy từ mảng mẫu trong `Rooms.jsx` (`6, 20, 12, 8, 4, 30 người`) | Lấy từ `GET /api/rooms`: `Phòng Sen` (`6 người`), `Phòng Trúc` (`10 người`), `Phòng Mai` (`20 người`) | [evidence/01-before-rooms.png](evidence/01-before-rooms.png), `app/src/Rooms.jsx`, `GET /api/rooms` |
| 3 | Bấm "Đặt phòng này" theo phòng | Bấm `"Phòng Hội Thảo Titan"` (`id: 2`) sang form thành `"Phòng Trúc"`; bấm `"Phòng Điều Hành"` (`id: 4`) rồi bấm `"Đặt phòng"` làm `POST /api/bookings` lỗi `500` và sập server (`Error: FOREIGN KEY constraint failed`) | Bấm `"Đặt phòng này"` ở phòng nào (`Phòng Sen`, `Phòng Trúc`, `Phòng Mai`) thì form chọn sẵn đúng phòng đó và đặt thành công (`201 Created`) | [evidence/02-before-dieu-hanh-crash.png](evidence/02-before-dieu-hanh-crash.png), crash log `server/index.js`, `GET /api/rooms` |
| 4 | Thành phần mẫu lọt từ mockup | Hiện nhãn giả `"X lịch hôm nay"`, ảnh phòng từ `lh3.googleusercontent.com` trong `Rooms.jsx`, và khối `"Nguyễn Minh Anh · Quản lý vận hành"` + ảnh đại diện trong `main.jsx` | Chỉ dựng danh sách phòng (`name`, `capacity`) và nút `"Đặt phòng này"` từ API thật; không đưa dữ liệu mẫu hay khối tài khoản mockup vào code | [evidence/01-before-rooms.png](evidence/01-before-rooms.png), `app/docs/design/phong-hop-v2.html`, [evidence/03-after-rooms.png](evidence/03-after-rooms.png) |

## 2. Lời giao mới (đủ 4 ý + phần không dựng)

1. **Màn và tài liệu:** Dựng lại màn `"Phòng họp"` (`src/Rooms.jsx`, làm sạch header ở `src/main.jsx` và CSS thừa ở `src/styles.css`), tham khảo bố cục/màu sắc trực quan từ `docs/design/phong-hop-v2.png` và `docs/design/phong-hop-v2.html`.
2. **Phạm vi:** Chỉ dựng danh sách phòng họp (tên phòng, sức chứa) và nút `"Đặt phòng này"` chuyển sang form đặt phòng (`src/BookingForm.jsx`) với đúng `room.id` được chọn sẵn; xử lý trạng thái loading, error, empty.
3. **Nguồn dữ liệu:** Toàn bộ danh sách phòng lấy từ API thật `GET /api/rooms` (`{ id, name, capacity }`), không hardcode.
4. **Bên nào đúng khi mâu thuẫn:** `docs/design/` không phải danh sách tính năng hay nguồn dữ liệu; khi mâu thuẫn với `GET /api/rooms` hoặc phạm vi, luôn lấy API thật và phạm vi làm chuẩn.
5. **Những phần từ mockup không dựng:** 6 phòng mẫu cố định (`Phòng Họp Sao Mai`..`Phòng Tập Huấn`), nhãn giả `"X lịch hôm nay"`, ảnh minh họa phòng (`room-image`), khối người dùng `"Nguyễn Minh Anh · Quản lý vận hành"` (`user-box` trong `src/main.jsx`), và các tab/menu mockup chưa có chức năng (`"Lịch đặt phòng"`, `"Tổng quan"`).

## 3. Chạy dự án

```bash
cd app
npm install
npm run server
npm run dev
```

Mở trình duyệt tại `http://localhost:5190`.
