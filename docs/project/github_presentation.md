# Trình bày quy trình hai nhánh trên GitHub

Nhánh code: codex/issue_30_application_code. Nhánh test: codex/issue_30_independent_testing. Đây là tái cấu trúc quy trình sau khi đã có code, không thay đổi lịch sử để giả lập TDD từ đầu.

Mở Actions → Independent requirement verification. Đọc hai SHA được ghi, Unit test, HTTP acceptance và bước sensitivity. Hai artifact independent_test_evidence và independently_verified_frontend là bằng chứng tải xuống. Không có job deploy trong workflow này: không triển khai production từ nhánh test.

Workflow MediBook CI CD cũ vẫn chạy regression trên từng branch. Có bất nhất đã biết: backend/tests/email_test.js bản commit cũ yêu cầu email chưa xác minh bị chặn nhưng code hiện cho đăng nhập; sửa test tương ứng đang ở working tree local, chưa đưa vào nhánh test mới vì cần chốt lại yêu cầu. Nếu regression đỏ ở đó, giữ kết quả như bằng chứng bất nhất, không che lỗi hoặc sửa expected chỉ để CI xanh. SRS auth đợt đầu cũng nói xác minh email ngoài phạm vi. Cần chốt quy tắc email trước khi phát hành.

Quy trình đề xuất sau review: chốt yêu cầu email và check-in → sửa đúng phía code hoặc test → chạy lại hai workflow → duyệt PR → merge main → cấu hình hosting/deploy hook và kiểm tra triển khai. GitHub Actions không thay con người xác nhận nghiệp vụ. Hai nhánh mới không tự áp đặt branch protection.
