# Landing Page — Khóa đào tạo Quay – Dựng video bán hàng bằng điện thoại

Landing page cho khóa Quay – Dựng video bán hàng bằng điện thoại (Video Selling Masterclass, VTV Nam Bộ · VSCN),
dựng lại từ giao diện các landing page trước, đổi tông màu sang nâu – kem theo profile của khóa học.

Nội dung theo script "LandingPage_04_QuayDungVideoBanHangBangDienThoai.docx" (S01–S12). Ảnh minh họa, logo và ảnh
chia sẻ lấy từ profile "PRO FILE QUAY DUNG VIDEO.pdf" (khóa này chưa có poster). Các mục đánh dấu `// ⚑` trong mã
nguồn đang chờ khách hàng cung cấp.

## Giao diện toàn trang

Chụp từ bản đang chạy trên Vercel (ngày 07/12/2026).

| Máy tính (1440px) | Điện thoại (390px) |
| --- | --- |
| <img src="docs/screenshots/full-page-desktop.jpg" alt="Giao diện toàn trang trên máy tính" width="480"> | <img src="docs/screenshots/full-page-mobile.jpg" alt="Giao diện toàn trang trên điện thoại" width="200"> |

## Chạy thử

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # kiểm tra build production
```

## Thứ tự các mục (theo script)

S01 Hero · S02 Dành cho ai · S03 Điểm nổi bật · S04 Chương trình 6 buổi · S05 Thực hành cuối khóa ·
S06 Kết quả · S07 Giấy chứng nhận · S08 Thông tin tuyển sinh · S09 Hỏi đáp · S10 Đăng ký (Google Form) ·
S11 Trang cảm ơn (thông báo xác nhận của Google Form) · S12 Footer.

## Sửa nội dung ở đâu

- `lib/content.ts`: toàn bộ chữ trên trang (tiêu đề, chương trình học, kết quả, hỏi đáp, hotline…).
- `lib/content.ts` → `FORM_ID`: ID Google Form đăng ký tư vấn. Khi để trống, nút đăng ký chuyển thành nút gọi hotline.
- `lib/content.ts` → `thankYou`: nội dung S11, dán vào mục "Thông báo xác nhận" của Google Form.
- `public/images/`: `thuc-hanh/` (ảnh minh họa), `course/` (ảnh hero, ảnh chia sẻ, dấu "Giấy chứng nhận"), `brand/` (logo).
- `app/layout.tsx`: tiêu đề tab, mô tả SEO, ảnh chia sẻ.
- `app/page.tsx`: thứ tự các mục trên trang.
- `app/globals.css`: tông màu (nâu – kem theo profile).

## Biến môi trường

`NEXT_PUBLIC_SITE_URL`: tên miền thật của trang (ví dụ `https://ten-mien.vn`), dùng cho ảnh xem trước khi chia sẻ link và SEO.
Khi chưa đặt, bản build trên Vercel tự dùng tên miền production của Vercel (`VERCEL_PROJECT_PRODUCTION_URL`).

Trang đang chạy: <https://landing-page-quay-dung-video.vercel.app>
