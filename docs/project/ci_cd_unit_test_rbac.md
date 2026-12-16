# Hướng dẫn CI/CD, Unit Test và RBAC MediBook

## 1. Mở và tìm kiếm code

Mở cả thư mục WEB-MediBook trong VS Code. Nhấn Ctrl+P rồi nhập các đường dẫn dưới đây. Ctrl+Shift+F để tìm tên hàm trong toàn project.

| Nội dung | File |
| --- | --- |
| Pipeline CI/CD | .github/workflows/ci_cd.yml |
| Ma trận vai trò và quyền | backend/src/config/role_permissions.js |
| Middleware xác thực và phân quyền | backend/src/middleware/auth_middleware.js |
| API admin sử dụng quyền nghiệp vụ | backend/src/routes/admin_routes.js |
| Unit Test RBAC | backend/tests/rbac_test.js |
| Test đăng nhập và token | backend/tests/auth_test.js |
| Test cách ly vai trò ở API | backend/tests/workspace_test.js |
| Test đặt và hủy lịch | backend/tests/appointment_test.js |

## 2. RBAC: logic và cách trình bày

RBAC gán quyền theo vai trò. ADMIN quản trị, quản lý lịch và tải ảnh; BAC_SI sử dụng workspace và ghi kết quả; BENH_NHAN quản lý lịch, hồ sơ và xem kết quả của mình. ADMIN không tự động được dùng API bác sĩ hoặc bệnh nhân.

Luồng request: client gửi Bearer token hoặc cookie → create_auth_middleware xác thực phiên → đọc vai trò tài khoản → require_roles hoặc require_permissions kiểm tra → controller → service → repository → SQL Server.

role_permissions.js là ma trận quyền tập trung. has_permission từ chối vai trò và quyền không được khai báo. require_permissions yêu cầu đủ mọi quyền truyền vào, trả 401 khi chưa đăng nhập, 403 khi thiếu quyền. API admin hiện dùng admin:manage; các nhóm route bác sĩ, bệnh nhân, lịch và upload tiếp tục kiểm tra vai trò bằng require_roles. Các quyền còn lại trong ma trận là cơ sở mở rộng, chưa thay thế toàn bộ guard hiện có.

Quyền theo vai trò và quyền sở hữu là hai bước khác nhau: bệnh nhân đúng vai trò vẫn chỉ được thao tác lịch của mình. ID chủ sở hữu phải lấy từ phiên ở backend. UI ẩn nút chỉ phục vụ trải nghiệm; API mới là nơi quyết định quyền.

## 3. Unit Test và kiểm thử API

Tại terminal ở thư mục project:

```powershell
npm ci
node --test backend/tests/rbac_test.js
npm test
npm run build
```

rbac_test.js kiểm tra mọi quyền với ba vai trò, vai trò lạ, tên __proto__, lỗi 401/403, callback next và cấu hình quyền rỗng. Đây là unit test không cần SQL. auth_test.js và workspace_test.js còn kiểm tra API bằng Supertest với repository giả lập; đó là kiểm thử tích hợp HTTP, không phải tất cả đều là unit test.

Test SQL thật là nhóm riêng, cần SQL Server và backend/.env cấu hình đúng:

```powershell
npm run test:database
```

Chạy trên database kiểm thử theo cấu hình test trong từng file *_database_test.js. Không dùng dữ liệu bệnh nhân thật. npm test bỏ qua nhóm SQL khi thiếu điều kiện chạy; skip không có nghĩa SQL đã được xác minh.

## 4. CI/CD

CI chạy khi push main, codex/** hoặc mở pull request vào main; cũng có thể chạy thủ công trong GitHub Actions. Runner Windows sử dụng Node 24, npm ci theo lockfile, npm test rồi build frontend. Windows phù hợp dependency SQL native hiện có. Nếu test hoặc build lỗi, pipeline dừng. Build thành công được lưu artifact medibook_frontend.

CD phụ thuộc CI thành công, chỉ chạy từ main, dùng environment production. Nếu repository có secret DEPLOY_HOOK_URL, pipeline POST tới hook của hệ thống triển khai. Khi chưa có secret, bước triển khai thông báo bỏ qua. Không xem lần bỏ qua này là đã triển khai thành công. Hook phải do nền tảng hosting cung cấp và được cấu hình triển khai đúng project/nhánh main; hook không tự cấu hình server, SQL hoặc biến môi trường.

Để đưa lên vận hành: chọn hosting hỗ trợ Node và truy cập SQL Server, cấu hình biến môi trường trên hosting, tạo deploy hook, lưu URL vào GitHub Settings → Secrets and variables → Actions → DEPLOY_HOOK_URL. Cấu hình environment production và required reviewers nếu cần duyệt phát hành. Cấu hình branch protection yêu cầu job verify đạt trước merge. Không đưa .env hay secret vào Git.

Hiện workflow mới được tạo cục bộ; chưa push nên chưa có lần chạy GitHub Actions và chưa triển khai production.

## 5. Kịch bản chạy chay khi thuyết trình

1. Mở role_permissions.js và giải thích ba vai trò, quyền được gán và mặc định từ chối.
2. Mở auth_middleware.js: xác thực trước, phân quyền sau; giải thích 401 và 403.
3. Mở admin_routes.js: router.use bảo vệ toàn bộ API quản trị trước controller.
4. Chạy node --test backend/tests/rbac_test.js, đối chiếu từng tình huống với kết quả.
5. Chạy npm test rồi npm run build; giải thích unit test, HTTP test và SQL test khác nhau.
6. Mở ci_cd.yml: sự kiện kích hoạt → cài dependencies → test → build → artifact → deploy hook từ main.
7. Chạy .\scripts\start_project.ps1; mở http://127.0.0.1:5173 và Postman.
8. Trong Postman gọi API bảo vệ khi thiếu token để thấy 401; đăng nhập bệnh nhân rồi gọi API admin để thấy 403; đăng nhập admin và gọi dashboard để thấy 200 khi database sẵn sàng.

Tài khoản nhập trực tiếp trong Postman environment. Dùng request GET để minh họa phân quyền mà không thay đổi dữ liệu. Không dùng kết quả health cũ làm bằng chứng server hiện đang chạy; gửi lại request trước khi trình bày.
