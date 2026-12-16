# Quy trình kiểm thử, CI/CD và cách áp dụng AI

## Quy trình đầy đủ

Yêu cầu nghiệp vụ → viết test case → viết code và unit test → chạy local → commit/push → GitHub CI → test và build → xem log/artifact → PR và review → hợp nhất main → CI trên main → CD nếu đã cấu hình → kiểm tra website sau triển khai.

Test case không phải một công đoạn triển khai riêng sau Unit Test: đó là mô tả tình huống (đầu vào, thao tác, kết quả mong đợi). Unit Test là một cấp kiểm thử có thể hiện thực các test case đó. Test case cũng có thể được hiện thực bằng test API, test SQL, hoặc kiểm thử thủ công trên UI.

## 1. Test case xuất hiện khi nào?

Khi phân tích yêu cầu, trước hoặc cùng lúc viết chức năng. Ví dụ yêu cầu chỉ ADMIN quản lý lịch: ghi tình huống chưa đăng nhập → 401, bệnh nhân/bác sĩ → 403, ADMIN → được xử lý. Trong backend/tests, các file *_test.js hiện thực các tình huống bằng assert hoặc Supertest. Xem test_groups.md để chạy 7 nhóm API/service. Các test SQL chạy riêng khi có database test.

## 2. Unit Test xuất hiện khi nào?

Trong giai đoạn lập trình, trước khi push và được CI chạy lại sau push. backend/tests/rbac_test.js gọi trực tiếp has_permission, require_permissions và require_roles với dữ liệu giả lập. Có 3 bài: ma trận quyền; 401/403/next; mặc định từ chối. Lệnh npm run test:unit. PASS khi thực tế khớp kỳ vọng, FAIL khi assert không đúng. Không cần mở server hoặc SQL.

## 3. Code đưa lên CI rồi xử lý gì?

Push nhánh codex/** hoặc PR vào main kích hoạt .github/workflows/ci_cd.yml. GitHub cấp máy Windows sạch, checkout đúng commit, cài Node 24, npm ci, chạy unit RBAC và 7 nhóm test case, rồi build frontend. Báo cáo XML được upload thành medibook_test_results cả khi test lỗi; build thành công tạo artifact medibook_frontend. Nếu test thất bại, job verify thất bại và bước build/deploy bị chặn. Sửa code/test rồi push commit mới để có một lần chạy mới. CI không tự sửa code hay tự quyết định kết quả mong đợi.

Các test case API dùng repository giả lập, không chứng minh SQL thật đã chạy. CI hiện không khởi tạo SQL Server và không chạy test SQL/E2E trình duyệt. Chính sách branch protection phải cấu hình riêng nếu muốn bắt buộc CI đạt trước merge.

## 4. Sau CI là CD?

Chỉ khi đạt điều kiện phát hành. Workflow này chỉ cho job deploy chạy sau verify thành công ở main, không chạy deploy trên nhánh chức năng hoặc PR. Production environment có thể yêu cầu duyệt nếu repository đã cấu hình. Khi có secret DEPLOY_HOOK_URL, job POST tới nền tảng hosting; nền tảng đó cần được cấu hình triển khai đúng main. Khi thiếu hook, job chỉ thông báo bỏ qua triển khai, không tạo website production.

Hiện chưa có hosting/hook được xác minh. Vì vậy sản phẩm đã có bằng chứng CI và artifact, chưa có bằng chứng CD production. Nhận HTTP thành công từ hook cũng chỉ chứng minh nền tảng nhận yêu cầu; còn phải xem deployment status và gọi health/kiểm tra UI sau đó. Không nói với thầy rằng website đã tự động deploy nếu chưa thực hiện bước này.

## Em áp dụng AI như thế nào trong bốn phần?

| Phần | AI đã hỗ trợ trong project | Phần em cần hiểu và kiểm chứng |
| --- | --- | --- |
| Test case | Đọc code và quy tắc nghiệp vụ, phân nhóm 7 luồng, đề xuất tình huống đúng/sai quyền, token và dữ liệu đầu vào | Đối chiếu với yêu cầu, xem các nhánh xử lý và kết quả kỳ vọng có đúng không |
| Unit Test | Sinh ma trận quyền, code assert, bổ sung ba bài RBAC, chạy và đọc kết quả | Giải thích input → hàm → expected → assert; kiểm tra test có bắt lỗi thật, không chỉ kiểm tra hằng số |
| CI | Viết workflow Windows/Node 24, tách bước test, xuất XML/artifact, đọc log và xử lý lỗi EPERM do tiến trình khóa thư viện local | Hiểu trigger, dependency, exit code, phạm vi code đã push; kiểm tra run thật trên GitHub |
| CD | Viết điều kiện main, needs verify, production environment và deploy hook | Chọn hosting, cấu hình secret, duyệt phát hành và xác minh website; các bước production này chưa hoàn tất |

Câu trả lời mẫu: Em dùng AI như trợ lý phân tích và lập trình: đề xuất test case, hỗ trợ viết unit test và workflow, chạy lệnh và phân tích lỗi. Em đối chiếu code với yêu cầu và dùng log chạy thật làm bằng chứng. AI không thay thế Node Test Runner hoặc GitHub Actions: assert và runner mới quyết định PASS/FAIL. CI đã chạy thật, CD hiện mới có cấu hình chờ hạ tầng.

## Thực hành và mở code

1. Mở backend/src/config/role_permissions.js và backend/tests/rbac_test.js. Chạy npm run test:unit.
2. Mở backend/tests/appointment_test.js. Chạy npm run test:case:appointments. Giải thích Supertest gửi request vào Express với repository giả lập.
3. Chạy npm run ci:verify để test và build local. Dừng frontend/backend trước npm ci nếu cần cài lại.
4. Mở .github/workflows/ci_cd.yml và GitHub Actions. Chọn run của commit mới nhất, mở bước Unit Test RBAC và các nhóm test case.
5. Tải medibook_test_results để xem XML, tải medibook_frontend để xem HTML/CSS/JS. XML là báo cáo cho công cụ, log step là cách xem trực tiếp.
6. Chỉ ra job deploy bị skipped ở nhánh chức năng và giải thích điều kiện triển khai main.
