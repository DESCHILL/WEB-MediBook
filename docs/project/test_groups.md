# Chạy kiểm thử theo từng phần

Chạy lệnh tại C:\Users\COMPUTER\Downloads\WEB-MediBook. Chỉ cần npm ci khi cài lần đầu hoặc cập nhật dependencies; dừng frontend/backend trước khi cài lại để tránh khóa thư viện native.

## Test case: 7 nhóm nghiệp vụ và 1 nhóm SQL riêng

Test case là tình huống có đầu vào và kết quả mong đợi. Các nhóm dưới đây gồm kiểm thử HTTP bằng Supertest và một số kiểm thử service; không gọi tất cả là unit test. Chúng dùng repository giả lập, không cần chạy server trước.

| Phần | Lệnh | File trong backend/tests | Nội dung |
| --- | --- | --- | --- |
| 1. Xác thực | npm run test:case:auth | auth_test.js | Đăng ký, đăng nhập, token, khóa tài khoản |
| 2. Tra cứu | npm run test:case:catalog | catalog_test.js | Chuyên khoa, bác sĩ, lọc và phân trang |
| 3. Lịch hẹn | npm run test:case:appointments | appointment_test.js | Đặt/hủy lịch, dữ liệu sai, quyền sở hữu |
| 4. Hồ sơ | npm run test:case:profile | profile_test.js | Sửa hồ sơ, chặn gán vai trò |
| 5. Workspace và upload | npm run test:case:workspace | workspace_test.js, upload_test.js | Phân quyền API, lịch làm việc, kết quả, ảnh |
| 6. Email | npm run test:case:email | email_test.js | Token, băm mật khẩu, hàng đợi và lỗi SMTP |
| 7. Hạ tầng API | npm run test:case:health | health_test.js | Health/readiness, lỗi JSON và cấu hình |
| 8. SQL thật, chạy riêng | npm run test:database | *_database_test.js | Giao dịch, truy vấn và cạnh tranh dữ liệu |

Nhóm SQL cần cấu hình database test theo điều kiện trong từng file và backend/.env. SKIP nghĩa là chưa kiểm chứng trong lần chạy. npm test chạy tất cả file; số bài test không bằng số nhóm.

## Unit Test RBAC: 3 phần

Unit test gọi trực tiếp hàm nhỏ, kiểm tra bằng assert, không cần HTTP server hoặc SQL. Bộ unit RBAC nằm ở backend/tests/rbac_test.js; logic được kiểm tra ở backend/src/config/role_permissions.js và backend/src/middleware/auth_middleware.js.

| Phần | Lệnh | Kỳ vọng |
| --- | --- | --- |
| 1. Ma trận quyền | npm run test:unit:permissions | Mỗi quyền chỉ đúng vai trò sở hữu được phép; vai trò lạ bị chặn |
| 2. Xác thực và quyền | npm run test:unit:authentication | Chưa đăng nhập: 401; sai quyền: 403; đúng quyền: next được gọi |
| 3. Mặc định từ chối | npm run test:unit:deny | Vai trò không khai báo và quyền rỗng: 403 |

Chạy cả ba: npm run test:unit. Mỗi test(...) là một bài, bên trong có thể chứa nhiều assert/tình huống. PASS khi kết quả thực tế khớp kỳ vọng; FAIL khi khác. Đây là cách phân nhóm bộ unit RBAC hiện có, không phải khẳng định mọi service đều có unit test độc lập.

## CI/CD: 5 phần trình bày

Nguồn: .github/workflows/ci_cd.yml. Workflow trên GitHub thực thi bản code đã commit và push; sửa local không tự cập nhật GitHub.

| Phần | Chạy/xem ở đâu | Sản phẩm |
| --- | --- | --- |
| 1. Cài môi trường | npm ci; trên Actions: checkout, setup-node, npm ci | Node 24 và dependencies theo lockfile |
| 2. Kiểm thử | npm test; hoặc chạy các nhóm ở trên | PASS/FAIL/SKIP và nhật ký |
| 3. Build | npm run ci:build | frontend/dist chứa HTML/CSS/JS |
| 4. Đóng gói artifact | Actions → run → Artifacts → medibook_frontend | Bản build tải xuống; local xem frontend/dist |
| 5. CD | Job deploy trên main sau verify thành công | POST deploy hook khi có secret; hiện chưa có bằng chứng triển khai production |

Chạy CI kiểm chứng local: npm run ci:verify. Lệnh dừng trước build nếu test lỗi. Đây không phải deploy. Không có lệnh local giả lập thành công việc upload artifact/deploy GitHub.

Lần CI đã kiểm chứng: https://github.com/DESCHILL/WEB-MediBook/actions/runs/49731993117 — verify success, artifact đã tạo, deploy skipped do nhánh chức năng. Test local có thể nhiều hơn test ở run này vì code RBAC còn cục bộ.

## Trình bày trong 3 phút

Mở rbac_test.js → chạy npm run test:unit:authentication → chỉ ra input, assert và PASS. Mở appointment_test.js → chạy npm run test:case:appointments → giải thích đây là kiểm thử request API. Mở ci_cd.yml → mở Actions run → chỉ các bước xanh và artifact tải được. Nêu rõ CD còn chờ hosting và cấu hình deploy hook.
