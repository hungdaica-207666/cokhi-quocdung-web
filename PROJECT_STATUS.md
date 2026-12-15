# TRẠNG THÁI DỰ ÁN: WEBSITE CÔNG TY TNHH TM & DV CƠ KHÍ QUỐC DŨNG

## 1. Thông tin doanh nghiệp đã cấu hình
- **Tên công ty:** Công ty Trách nhiệm Hữu hạn Thương mại và Dịch vụ Cơ Khí Quốc Dũng
- **Địa chỉ:** Số 198/3 Lưu Chí Hiếu, Phường Rạch Dừa, TP.HCM
- **Điện thoại:** 0967 046 467 – 0918 532 948
- **Tài sản hình ảnh:** Đã tích hợp logo chính thức (`assets/images/logo.jpg`) lên thanh Topbar và Favicon trên tab trình duyệt.

## 2. Công nghệ sử dụng (Tech Stack)
- **Frontend:** HTML5, CSS3 (tách biến), Vanilla JavaScript.
- **Backend / Database (Chưa triển khai - Bước tiếp theo):** Supabase (PostgreSQL Database + Authentication).
- **Hosting & Deploy (Chưa triển khai):** GitHub + Cloudflare Pages.

## 3. Cấu trúc thư mục hiện tại (Version 1.1)
```text
company-website/
├── PROJECT_STATUS.md       # Tài liệu theo dõi tiến độ & ngữ cảnh dự án
├── index.html              # Giao diện chính (Topbar, Marquee, Giới thiệu, Bản đồ, Tuyển dụng, Modals)
├── css/
│   ├── variables.css       # Biến màu sắc, bo góc, chiều cao Topbar
│   └── style.css           # Toàn bộ định dạng giao diện, logo, responsive
├── js/
│   └── app.js              # Logic đăng nhập giả lập (hr/123456) & CRUD tin tuyển dụng (đang lưu tạm ở localStorage)
└── assets/
    └── images/
        └── logo.jpg        # Logo chính thức của Cơ Khí Quốc Dũng