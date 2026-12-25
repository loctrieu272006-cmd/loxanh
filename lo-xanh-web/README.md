# Lô Xanh, bản mô hình

Trang tĩnh, không cần cài đặt hay build. Mở `index.html` để xem.

- `index.html`: khung trang, đầu trang, chân trang
- `style.css`: màu, chữ, bố cục
- `data.js`: nội dung kể chuyện, bốn mùa, kiến thức, trò chơi, hỏi đáp, chú thích ảnh
- `app.js`: các trang và thao tác
- `so-lo.js`: dữ liệu mẫu và công thức của sổ lô
- `ban-do.js`, `lo-mau.js`: bản đồ, ranh hai xã, 10 lô ở Nghĩa Đô lấy từ bản GitHub trước
- `ngon-ngu.js`, `tieng-anh.js`: nút VI | EN và bản dịch tiếng Anh. Sửa câu tiếng Việt thì sửa luôn câu tương ứng trong `tieng-anh.js`
- `art.js`: tranh minh họa SVG
- `anh/`: ảnh thực địa

Đưa lên GitHub Pages: chép toàn bộ file vào kho, giữ nguyên thư mục `anh/`, rồi bật Pages cho nhánh chính.
Sổ lô lưu trong trình duyệt của từng máy, chưa có đăng nhập và máy chủ.

## Bản đồ

Ảnh nền là Copernicus Sentinel-2 (10 m mỗi điểm ảnh), đã cắt sẵn trong `anh/`. Khi chạy trên web riêng, ảnh Esri World Imagery nét hơn tự phủ lên trên; cần xem điều kiện sử dụng của Esri trước khi dùng rộng rãi.
Nút "Vị trí của tôi" cần trang chạy bằng https, như GitHub Pages.
Ranh xã lấy từ vietnamese-provinces-database (giấy phép MIT), đã giản lược, chỉ để tham khảo.
Tọa độ lô là dữ liệu của hộ. Xin phép chủ hộ trước khi đưa tọa độ thật lên trang công khai.
