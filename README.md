# MCDono Việt Nam — Fast Food Ordering & Admin Web App

Trang web đặt món trực tuyến **MCDono Việt Nam** kèm **Backend Python SQLite** và **Trang Quản Trị (Admin Portal)**, không cần cài đặt framework hay thư viện ngoài.

## Tính năng nổi bật

- **Trang bán hàng (`index.html`)**:
  - Giao diện thương hiệu MCDono, mega-menu danh mục món ăn, carousel khuyến mãi, chuyển đổi **Giao hàng tận nơi / Đặt đến lấy**, tìm cửa hàng theo Tỉnh/Quận và đa ngôn ngữ `VN | EN`.
  - Thực đơn tương tác, giỏ hàng dạng ngăn kéo, **bắt buộc đăng nhập khi đặt hàng**, đăng ký & đăng nhập tài khoản.
  - **Thanh toán sáng tạo & VietQR**: Áp dụng mã giảm giá (`MCDONO20`, `FREESHIP`, `GIONRUM15`), quét mã **QR (VietQR / MoMo QR)** cập nhật tự động theo tổng tiền, theo dõi đơn hàng 4 bước và xem lịch sử đơn.
- **Backend & Cơ sở dữ liệu (`server.py` + SQLite)**:
  - Cung cấp REST API (`/api/auth/*`, `/api/menu`, `/api/orders`, `/api/stats`, `/api/users`, `/api/feedbacks`) lưu trữ trong `mcdono.db`.
  - Tự động fallback sang `localStorage` khi chạy dạng web tĩnh trên GitHub Pages.
- **Trang Quản Trị (`admin.html`)**:
  - Thống kê doanh thu, tổng đơn, đơn đang xử lý, khách hàng và món ăn.
  - Quản lý & cập nhật trạng thái đơn hàng, thêm/sửa/ẩn/xóa món trong thực đơn, xem danh sách khách hàng và góp ý.

## Cách chạy trên máy cá nhân

Chạy đầy đủ cả Trang bán hàng, Backend SQLite và Trang Quản Trị:

```bash
python3 server.py
```

- Trang bán hàng: `http://localhost:8787/`
- Trang quản trị Admin: `http://localhost:8787/admin.html` (mặc định: `admin@mcdono.vn` / `admin123`)
