# Ăn Vặt Nhà Tí — Tính giá sỉ & CTV · V2

Website tĩnh HTML, CSS, JavaScript thuần, không cần npm, backend, API key, CDN hay cơ sở dữ liệu. Hotline: 0879921590. Tối ưu giao diện điện thoại và máy tính.

## Cập nhật website đang chạy (V1 → V2)

1. Trong website hiện tại, vào Cài đặt → Tải bản sao lưu (lưu riêng, không đưa JSON lên GitHub).
2. Giải nén ZIP V2, upload các file bên trong vào **thư mục gốc** repository `thuhang543/tinh-tien` ở nhánh `main`, ghi đè file cùng tên. Không cần tạo repository mới hay thay đổi Pages. Commit changes.
3. Khi Actions báo triển khai thành công, mở lại `https://thuhang543.github.io/tinh-tien/`. Nếu vẫn là V1, tải lại trang (Ctrl+F5 trên máy tính). Tiêu đề thương hiệu có chữ V2.

V2 giữ nguyên khóa LocalStorage cũ, dữ liệu bảng giá, đơn nháp và lịch sử; không tự xóa. Chỉ khi mở cùng trình duyệt và cùng địa chỉ website thì dữ liệu cũ mới có sẵn. Chính sách giảm tự động mặc định tắt khi nâng cấp; mức giảm cũ vẫn lưu trong Cài đặt và có thể bật lại.

## Chỉnh giá từng món

- **Đơn giá:** để trống để dùng bảng giá; nhập tay bằng đồng (420000 = 420.000đ). Dưới 1kg là giá cả gói, từ 1kg trở lên là giá mỗi kg. Khi đổi từ giá gói sang giá/kg hoặc ngược lại, ô đơn giá nhập tay được xóa để tránh nhầm đơn vị.
- **Giảm giá (đ/kg):** số tiền giảm = mức giảm × kg thực tế (ví dụ 500g, giảm 10.000đ/kg → giảm 5.000đ). Các nút 0K, 5K, 10K, 15K, 20K, 30K điền nhanh. Nhập 0 để chủ động không giảm; xóa ô để về chế độ tự động nếu đã bật.
- **Giảm cả dòng:** trừ thêm một lần trên dòng. Không cộng thêm mức giảm/kg tự động nếu đã nhập mức giảm/kg riêng. Không cho phép thành tiền âm.
- **Nhập thành tiền trực tiếp:** thay thế toàn bộ giá và các mức giảm của dòng; khôi phục giá gốc để tính lại. Khi đổi trọng lượng, thành tiền nhập tay được xóa vì không còn đúng quy cách; đơn giá nhập tay theo kg vẫn giữ nếu cùng đơn vị.
- **Lưu giá vào bảng:** lưu đơn giá nhập tay của đúng quy cách có cột giá vào bảng sỉ (không lưu mức giảm; không áp dụng cho CTV). Có xác nhận trước khi thay đổi.
- Đơn đủ mốc 10kg chỉ nhắc để nhập giảm riêng. Tự động giảm toàn bộ mã đủ điều kiện chỉ khi chủ shop bật Cài đặt. Có thể giảm riêng cả đơn dưới 10kg nếu muốn.
- Đơn có quy cách chưa xác định hoặc CTV chưa có chính sách tự động: phải nhập đơn giá hoặc thành tiền; không tự lấy giá thiếu thành 0.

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

- Mốc mặc định 10kg để nhắc ưu đãi. V2 không tự giảm; nhập mức giảm trên từng dòng. Nếu bật giảm tự động, mặc định dòng 1kg/2kg giảm 10.000đ/kg khi đủ mốc; có thể đổi sang giảm một lần trên dòng trong Cài đặt.
- Cột 3kg áp dụng đúng 3kg kể cả tổng đơn dưới 10kg (vì có trong bảng giá sỉ thường). Giá thùng 5kg/10kg được áp dụng theo đúng quy cách ngay cả khi tổng đơn chưa đủ 10kg theo mặc định; có thể giới hạn giá thùng chỉ cho đơn đạt mốc trong Cài đặt. Chủ shop cần xác nhận các điều kiện này.
- Gói dưới 1kg chỉ dùng giá có sẵn đúng quy cách. 2kg dùng 2 lần giá 1kg, cộng ưu đãi nếu đủ mốc. Nội suy 1,5kg trong khoảng 1–2kg đang tắt mặc định. Các trọng lượng khác như 2,5kg, 4kg, 6kg chưa có công thức: nhập tay hoặc tách gói theo quy cách thực tế.
- Mỗi dòng là một quy cách. Nếu trùng sản phẩm, website cảnh báo và không tự gộp các gói vì chưa có chính sách xác nhận. Nếu khách lấy chung một gói thì nhập một dòng với tổng cân nặng.
- Chà là nguyên cành Tunisia: bảng gốc cột 3kg ghi 115.000đ/hộp; không biết trọng lượng hộp nên không tự nhân theo kg. Nhập đúng cân nặng và thành tiền thủ công khi bán theo hộp.
- Giá CTV chưa được cung cấp. Mặc định khóa tự động, cho phép nhập tay. Sau khi có chính sách, chọn bằng giá sỉ, điều chỉnh % tăng/giảm trên giá sỉ hoặc nhập riêng từng dòng. Không giả định hoa hồng CTV. Nếu cần bảng CTV độc lập cho từng quy cách, cần bổ sung dữ liệu và logic.
- Giá 0 chỉ khi nhập rõ ràng; không tự coi giá thiếu là 0. Đơn có dòng lỗi không được chốt, lưu, xuất ảnh hay sao chép.

## Kiểm tra với đơn mẫu

Vào Cài đặt → Đơn mẫu. Dùng bảng giá/chính sách gốc để có kết quả dưới đây.

**Chị Hoa**: 3kg gà 675.000đ; 5kg miếng đen 2.250.000đ; 1kg mực 410.000đ; 500g bò sợi nâu 205.000đ; 500g bò vụn to 165.000đ. Tổng **10kg = 3.705.000đ**, chưa tính ship. Đơn mẫu V2 điền sẵn 10.000đ/kg cho mực. Nếu xóa mức giảm riêng, mực trở về 420.000đ và tổng 10kg = 3.715.000đ (khi giảm tự động tắt). Mức giảm nhập tay không tự mất khi tổng cân nặng thay đổi, nên cần kiểm tra khi sửa đơn.

**Chị Huệ**: 500g gà 125.000đ; 300g miếng đen 155.000đ; 200g mực 90.000đ. Tổng **1kg = 370.000đ**.

Kiểm tra logic bằng Node.js (không cần npm): `node tests/pricing.test.js`.

## Dữ liệu và quyền truy cập

- LocalStorage lưu bảng giá đã chỉnh, chính sách, đơn nháp, lịch sử trên trình duyệt cụ thể và địa chỉ website cụ thể. Dữ liệu không tự đồng bộ PC/điện thoại hoặc trình duyệt khác. Chế độ riêng tư/xóa dữ liệu trình duyệt có thể làm mất dữ liệu.
- Dữ liệu đơn hàng không gửi lên máy chủ và không tự commit lên GitHub. Tải JSON sao lưu ở Cài đặt để chuyển thiết bị. Không upload JSON chứa tên/SĐT khách lên repository công khai.
- Giá mặc định nằm trong `data.js`. Các chỉnh sửa tại giao diện sẽ ưu tiên dữ liệu local đã lưu; nếu sửa `data.js` và deploy lại, trình duyệt đã dùng bản cũ sẽ không tự ghi đè. Có thể dùng nút khôi phục bảng giá gốc sau khi sao lưu.
- Lịch sử lưu nội dung báo giá tại thời điểm chốt. Dùng lại đơn cũ sẽ tính lại bằng giá hiện tại; các mức giá và giảm nhập tay giữ nguyên và cần kiểm tra.
- Website chưa có đăng nhập, phân quyền hay đồng bộ cloud. Nếu bảng giá sỉ là thông tin nội bộ cần bảo mật, không triển khai mã nguồn tĩnh công khai; cần hosting có kiểm soát truy cập hoặc backend xác thực.

## Cấu trúc

- `index.html`: giao diện.
- `styles.css`: thiết kế responsive, định dạng in.
- `data.js`: dữ liệu và chính sách mặc định.
- `pricing.js`: công thức tính tiền độc lập.
- `app.js`: tương tác, lưu trữ, báo giá, xuất ảnh.
- `tests/pricing.test.js`: kiểm thử logic.
