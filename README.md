# Ăn Vặt Nhà Tí — Tính giá sỉ & CTV

Website tĩnh HTML, CSS, JavaScript thuần, không cần npm, backend, API key, CDN hay cơ sở dữ liệu. Hotline: 0879921590. Tối ưu giao diện điện thoại và máy tính.

## Chạy ngay

- Giải nén ZIP. Mở `index.html` bằng Chrome/Edge để dùng thử. Một số trình duyệt giới hạn lưu trữ hoặc sao chép ở đường dẫn `file://`.
- Để chạy local ổn định: mở terminal tại thư mục chứa `index.html`, chạy `python -m http.server 8000` (hoặc `python3 -m http.server 8000`), truy cập `http://localhost:8000`.
- Không cần bước build.

## Đưa lên GitHub Pages

1. Tạo repository mới, ví dụ `an-vat-nha-ti` (Public để dùng Pages miễn phí trên tài khoản GitHub Free). Lưu ý: mã nguồn, bảng giá gốc và trang web sẽ có thể được truy cập công khai. Đây không phải hệ thống có đăng nhập.
2. Upload **các file và thư mục bên trong ZIP** vào thư mục gốc repository. `index.html` phải ở ngay thư mục gốc, không phải nằm trong một thư mục con ngoài ý muốn.
3. Vào **Settings → Pages → Build and deployment**. Chọn **Deploy from a branch**, branch `main`, folder `/ (root)`, rồi Save.
4. Sau khi GitHub báo triển khai thành công, mở địa chỉ được hiển thị trong Pages (thường là `https://TEN-TAI-KHOAN.github.io/an-vat-nha-ti/`). Vợ bạn có thể mở link này trên điện thoại.

Nếu dùng Git CLI, chạy từ thư mục giải nén (repository mới và trống):

```bash
git init
git add .
git commit -m "Initial website"
git branch -M main
git remote add origin https://github.com/TEN-TAI-KHOAN/an-vat-nha-ti.git
git push -u origin main
```

## Tính năng

- Tìm kiếm không dấu, lọc theo 3 nhóm, 46 sản phẩm từ 5 bảng khác nhau trong 7 ảnh (2 ảnh trùng).
- Tự đổi giá theo tổng khối lượng, lựa chọn quy cách, nhập gram, nhân bản dòng, nhập thành tiền thủ công khi chưa có giá.
- Thông tin khách, phí ship, giảm thêm, sao chép báo giá gửi Zalo, in/PDF, xuất ảnh PNG.
- Thêm/sửa/xóa sản phẩm, cập nhật giá, lưu lịch sử, tạo lại đơn đã lưu.
- Cấu hình chính sách sỉ/CTV, sao lưu và khôi phục JSON.

## Quy tắc đang dùng — cần xác nhận trước khi chốt giá thực tế

Dữ liệu gốc được nhập theo ảnh bảng giá do chủ shop cung cấp; 200–1000g là giá gói, 3kg/5kg/10kg là đơn giá mỗi kg. Giá lẻ tham khảo được lưu riêng, không tự coi là giá CTV.

- Tổng đơn mặc định từ 10kg: dòng 1kg hoặc 2kg có giá cột 1kg trừ 10.000đ mỗi kg. Có thể đổi sang giảm 10.000đ một lần trên dòng trong Cài đặt. Chưa xác nhận cách giảm trên mỗi kg hay cả dòng.
- Cột 3kg áp dụng đúng 3kg kể cả tổng đơn dưới 10kg (vì có trong bảng giá sỉ thường). Giá thùng 5kg/10kg được áp dụng theo đúng quy cách ngay cả khi tổng đơn chưa đủ 10kg theo mặc định; có thể giới hạn giá thùng chỉ cho đơn đạt mốc trong Cài đặt. Chủ shop cần xác nhận các điều kiện này.
- Gói dưới 1kg chỉ dùng giá có sẵn đúng quy cách. 2kg dùng 2 lần giá 1kg, cộng ưu đãi nếu đủ mốc. Nội suy 1,5kg trong khoảng 1–2kg đang tắt mặc định. Các trọng lượng khác như 2,5kg, 4kg, 6kg chưa có công thức: nhập tay hoặc tách gói theo quy cách thực tế.
- Mỗi dòng là một quy cách. Nếu trùng sản phẩm, website cảnh báo và không tự gộp các gói vì chưa có chính sách xác nhận. Nếu khách lấy chung một gói thì nhập một dòng với tổng cân nặng.
- Chà là nguyên cành Tunisia: bảng gốc cột 3kg ghi 115.000đ/hộp; không biết trọng lượng hộp nên không tự nhân theo kg. Nhập đúng cân nặng và thành tiền thủ công khi bán theo hộp.
- Giá CTV chưa được cung cấp. Mặc định khóa tự động, cho phép nhập tay. Sau khi có chính sách, chọn bằng giá sỉ, điều chỉnh % tăng/giảm trên giá sỉ hoặc nhập riêng từng dòng. Không giả định hoa hồng CTV. Nếu cần bảng CTV độc lập cho từng quy cách, cần bổ sung dữ liệu và logic.
- Giá 0 chỉ khi nhập rõ ràng; không tự coi giá thiếu là 0. Đơn có dòng lỗi không được chốt, lưu, xuất ảnh hay sao chép.

## Kiểm tra với đơn mẫu

Vào Cài đặt → Đơn mẫu. Dùng bảng giá/chính sách gốc để có kết quả dưới đây.

**Chị Hoa**: 3kg gà 675.000đ; 5kg miếng đen 2.250.000đ; 1kg mực 410.000đ; 500g bò sợi nâu 205.000đ; 500g bò vụn to 165.000đ. Tổng **10kg = 3.705.000đ**, chưa tính ship. Nếu bỏ dòng 500g bò vụn to, tổng 9,5kg và mực trở lại 420.000đ.

**Chị Huệ**: 500g gà 125.000đ; 300g miếng đen 155.000đ; 200g mực 90.000đ. Tổng **1kg = 370.000đ**.

Kiểm tra logic bằng Node.js (không cần npm): `node tests/pricing.test.js`.

## Dữ liệu và quyền truy cập

- LocalStorage lưu bảng giá đã chỉnh, chính sách, đơn nháp, lịch sử trên trình duyệt cụ thể và địa chỉ website cụ thể. Dữ liệu không tự đồng bộ PC/điện thoại hoặc trình duyệt khác. Chế độ riêng tư/xóa dữ liệu trình duyệt có thể làm mất dữ liệu.
- Dữ liệu đơn hàng không gửi lên máy chủ và không tự commit lên GitHub. Tải JSON sao lưu ở Cài đặt để chuyển thiết bị. Không upload JSON chứa tên/SĐT khách lên repository công khai.
- Giá mặc định nằm trong `data.js`. Các chỉnh sửa tại giao diện sẽ ưu tiên dữ liệu local đã lưu; nếu sửa `data.js` và deploy lại, trình duyệt đã dùng bản cũ sẽ không tự ghi đè. Có thể dùng nút khôi phục bảng giá gốc sau khi sao lưu.
- Lịch sử lưu nội dung báo giá tại thời điểm chốt. Dùng lại đơn cũ sẽ tính lại bằng giá hiện tại; dòng nhập tay giữ nguyên và cần kiểm tra.
- Website chưa có đăng nhập, phân quyền hay đồng bộ cloud. Nếu bảng giá sỉ là thông tin nội bộ cần bảo mật, không triển khai mã nguồn tĩnh công khai; cần hosting có kiểm soát truy cập hoặc backend xác thực.

## Cấu trúc

- `index.html`: giao diện.
- `styles.css`: thiết kế responsive, định dạng in.
- `data.js`: dữ liệu và chính sách mặc định.
- `pricing.js`: công thức tính tiền độc lập.
- `app.js`: tương tác, lưu trữ, báo giá, xuất ảnh.
- `tests/pricing.test.js`: kiểm thử logic.
