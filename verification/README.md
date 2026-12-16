# Kiểm thử từ yêu cầu, tách quyền sở hữu khỏi code

Hai nhánh mới: codex/issue_30_application_code (code), codex/issue_30_independent_testing (đặc tả và test mới trong verification). Cùng chung lịch sử Git nên test cũ/code cũ vẫn có trong cả hai; không tuyên bố hai repository hoặc hai người viết độc lập. Kể từ mốc này, thay đổi production ở nhánh code, thay đổi expected/test ở nhánh testing. Đưa test sang CI bằng checkout nhánh testing vào thư mục verification_source, checkout code vào application; đặt APPLICATION_ROOT tới application. Không merge toàn nhánh test vào code nếu chỉ cần chạy đánh giá.

Expected được cố định ở specification/acceptance_cases.json trước khi chạy, dựa vào SRS và yêu cầu người dùng. Đây là tái cấu trúc sau khi code đã tồn tại, không phải bằng chứng dự án đã làm TDD từ đầu. SRS bác sĩ có mâu thuẫn với quy trình check-in mới: giữ trạng thái REQUIREMENT_CONFLICT để xác nhận, không đổi expected theo code. PENDING là chưa chạy, không tính PASS.

Tại nhánh testing, PowerShell:

```powershell
$env:APPLICATION_ROOT='C:\Users\COMPUTER\Downloads\WEB-MediBook'
node verification/run_verification.js unit permissions
node verification/run_verification.js unit catalog
$env:ACCEPTANCE_BASE_URL='http://127.0.0.1:3000'
node verification/run_verification.js acceptance access
node verification/run_verification.js acceptance catalog
```

Không có backend đang chạy vẫn có thể chạy hai nhóm validation/access bằng server tạm trên cổng ngẫu nhiên:

```powershell
node verification/run_acceptance.js access
node verification/run_acceptance.js catalog
node verification/check_test_sensitivity.js
```

Kết quả đã chạy local: unit 19 PASS, HTTP 8 PASS. Fixture sai luôn cho phép mọi quyền tạo 6 FAIL như dự kiến, nên bước sensitivity kết luận PASS. Bốn ca pending/conflict trong đặc tả chưa được chạy. Workflow independent_verification.yml checkout hai nhánh và ghi SHA; chưa push hai nhánh nên chưa có run GitHub cho workflow này. Hiện chỉ push nhánh testing mới kích hoạt workflow mới; khi code thay đổi cần kích hoạt lại kiểm thử bằng commit nhánh testing hoặc tích hợp workflow vào nhánh code/default sau review. Không tự có bảo vệ merge/branch protection.

Unit gọi hàm thật ở checkout code được chỉ định; không sao chép logic vào test. Acceptance chỉ gửi HTTP và đọc đặc tả, không import source ứng dụng, không mock kết quả HTTP. Nhóm hiện tự động hóa phạm vi kiểm tra đầu vào và khách chưa đăng nhập; chưa thay thế kiểm thử SQL, đăng nhập ba vai trò hay UI. Test cũ vẫn giữ làm regression và chưa được coi là bộ acceptance độc lập mới.

Hai nhánh không đủ để đảm bảo chất lượng: cần người duyệt expected, truy vết yêu cầu, dữ liệu kiểm thử và thử lỗi chủ động. Nếu test FAIL: kiểm tra yêu cầu đã chốt trước; sửa code khi code sai, chỉ sửa đặc tả khi có thay đổi yêu cầu được chấp thuận. AI hỗ trợ cả hai nhánh trong phiên này nên không được gọi là kiểm định độc lập bởi một nhóm khác.
