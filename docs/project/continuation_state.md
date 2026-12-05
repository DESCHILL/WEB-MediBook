# Tiến độ và yêu cầu tiếp tục

## Cập nhật email ngày 13/09/2026 — trạng thái mới nhất

- Đã triển khai xác minh email bệnh nhân, Admin mời bác sĩ qua email để tự đặt mật khẩu, gửi thông tin đặt khám bằng hàng đợi SQL. Gmail SMTP dùng Mật khẩu ứng dụng. Không gửi mật khẩu đăng nhập trong email.
- Migration `database/migrations/04_email_verification.sql` đã áp dụng trên SQL cục bộ sau khi tạo backup COPY_ONLY và kiểm tra backup. Thêm XacMinhEmail, HangDoiEmail và TaiKhoan.email_xac_minh_luc.
- Bệnh nhân và bác sĩ chưa xác minh không đăng nhập được, kể cả tài khoản demo example.test trước đây. Admin vẫn đăng nhập để quản trị. Không giả lập xác minh cho dữ liệu thật bằng SQL.
- Kiểm tra: 29 test logic/API đạt, build frontend đạt; chạy riêng đầy đủ 5 test SQL đạt, không bỏ qua. Đã kiểm tra trang kích hoạt bác sĩ trên trình duyệt: giữ token trong trạng thái trang và xóa token khỏi thanh địa chỉ.
- Chưa gửi email thật: SMTP_USER, SMTP_FROM, SMTP_PASSWORD trong backend/.env còn cần người dùng nhập trực tiếp. Đọc docs/project/gmail_setup.md, chạy npm run check:email rồi khởi động lại backend. Tuyệt đối không đưa mật khẩu vào chat hoặc Git.
- Nhánh chức năng codex/issue_29_email_verification; phạm vi bổ sung thuộc đợt 8. Không thay đổi đợt 1–7 và chưa push thêm. Lần push tiếp theo vẫn chỉ là đợt 2.
- Đặc tả mới ở docs/architecture/email_api.md. Word, ERD đã xuất và các backup/bundle cũ chưa được đồng bộ với phần email; cần cập nhật sau khi kiểm tra gửi nhận Gmail thật.

## Yêu cầu đã chốt ngày 10/09/2026

- Hoàn thiện toàn bộ website trên máy, bám UI/UX báo cáo. Chưa push code; mỗi yêu cầu push chỉ phát hành một đợt theo release_plan.md.
- Giữ nguyên issue #1–#10 đã thực hiện. Phần còn lại gộp thành #11 (hồ sơ), #13 (khung giờ), #15 (lịch bệnh nhân), #18 (hai trang bác sĩ), #21 (quản trị), #29 (kiểm thử/demo), #30 (tài liệu).
- Issue nhỏ trùng phạm vi được đóng với lý do gộp, không được tính là đã hoàn thành chức năng. Branch tạo trước khi xử lý phạm vi, commit tiếng Việt.
- Khách/bệnh nhân có Trang chủ, Bác sĩ và chuyên khoa, Quản lý lịch hẹn. Chuyên khoa là bộ lọc trong danh sách bác sĩ. Tài khoản/hồ sơ nằm ở menu tài khoản. Khách tra cứu công khai; đặt và quản lý lịch riêng yêu cầu đăng nhập.
- Bác sĩ chỉ có Quản lý lịch hẹn và Danh sách bệnh nhân; ghi kết quả ngay trong danh sách.
- Khung giờ 30 phút, sức chứa 1. Khóa và kiểm tra lần cuối khi đặt; hủy lịch Đã đặt trước giờ bắt đầu, kiểm tra chủ sở hữu hoặc quyền Admin; giải phóng chỗ trong transaction. Ghi kết quả sau giờ bắt đầu bởi bác sĩ phụ trách, chuyển Đã khám.
- Tên file/hàm snake_case. Không đưa bí mật, .env, thông tin SQL thực vào Git.

## Trạng thái

Đã có code cục bộ cho JWT, tra cứu, hồ sơ bệnh nhân, lịch làm việc, sinh slot 30 phút, đặt/xem/hủy lịch, hai trang bác sĩ, lưu kết quả và năm màn hình Admin. Đã bổ sung tải ảnh PNG/JPEG cho Admin và ba tài khoản demo riêng trong local_data/demo_accounts.json.

Kiểm tra ngày 10/09/2026: 25 test API/service đạt, 4 test tích hợp SQL chạy riêng đạt, build frontend đạt. Test SQL bao gồm đặt đồng thời, hủy hai lần, quyền sở hữu, Admin hủy, ghi kết quả, cập nhật hồ sơ, CRUD chuyên khoa và thêm bác sĩ. Trình duyệt đã kiểm tra bệnh nhân đặt lịch và lịch xuất hiện ở Dashboard Admin, lịch tuần bác sĩ, lưu kết quả chuyển Đã khám. Dữ liệu demo được giữ để người dùng xem.

Word hướng dẫn đọc code đã cập nhật 7 trang, xuất PDF bằng Word và xem đủ 7 ảnh trang, không ghi chú trong Word. Bộ render mặc định thiếu LibreOffice trên Windows nên dùng Word để kiểm tra bố cục. Báo cáo nộp gốc trong Documents không bị chỉnh sửa ở lượt này.

Tiến trình chạy nền bằng scripts/start_project.ps1, địa chỉ http://127.0.0.1:5173, health/ready kết nối SQL thành công. Script không tự chạy cùng Windows. Đọc log trong local_data nếu có lỗi. Sau khi đổi backend cần khởi động lại tiến trình nền để nạp code mới.

GitHub còn 7 issue phạm vi chưa bàn giao ngoài #1–#10 được giữ nguyên. Không push, không tạo PR, main và origin/main vẫn ở 1187c4adcef90d01cb7b8930396962820d9cf1ca. Các branch phát triển có lịch sử xếp nối theo thứ tự triển khai thực tế; phải dùng các branch chốt đợt đã tách đúng phạm vi trước khi phát hành.

## Khi tiếp tục phiên làm việc

Đọc AGENTS.md, release_plan.md và git status; giữ thay đổi chưa commit. Kiểm tra tiến trình backend/frontend và SQL Server trước khi chạy lại. Tiếp tục chức năng còn thiếu, kiểm thử quyền và transaction, đối chiếu UI/UX. Cập nhật tài liệu hướng dẫn đọc code và báo cáo khi các module ổn định.

Việc mở máy hoặc mở ứng dụng không tự bảo đảm phiên tác vụ chạy lại; cần khôi phục tác vụ hoặc gửi “tiếp tục”. Không tự vượt giới hạn quyền công cụ hoặc giới hạn sử dụng.

## Cập nhật ngày 13/09/2026

- Đã tách thành công các nhánh chốt đợt 2–8; test và build từng đợt đều đạt. Đợt 1 giữ nguyên mốc e41460c.
- Các mốc đợt 2–7: 31239e8, 80564c8, 78f854f, bdc7782, 6833d9f, 2943452. Đợt 8 có toàn bộ mã nguồn và tài liệu; dùng branch codex/dot_08_ban_giao để xác định commit mới nhất.
- Branch issue #11, #13, #15, #18, #21 trỏ đúng phạm vi bàn giao. Lịch sử triển khai cũ được giữ tại codex/local_history/issue_*.
- Worktree bàn giao nằm tại local_data/release_tree, đang ở đợt 8. Không chạy lại create_release_branches.py lên worktree đã tồn tại.
- Chạy lại 4 bài kiểm thử tích hợp SQL: tất cả đạt, không bỏ qua bài nào.
- Sửa scripts/start_project.ps1 thành UTF-8 có BOM để Windows PowerShell 5.1 đọc đúng tiếng Việt và không lỗi phân tích cú pháp.
- Chưa push hoặc tạo PR; main và origin/main vẫn ở 1187c4adcef90d01cb7b8930396962820d9cf1ca. Đợt được phát hành tiếp theo khi có yêu cầu push vẫn là đợt 1.

## Phát hành đợt 1 ngày 13/09/2026

Đã push các branch issue #1–#5 và codex/dot_01_xac_thuc. PR https://github.com/DESCHILL/WEB-MediBook/pull/31 đã hợp nhất bằng merge commit 9c16ae9ae2a6d161169c7ab6c9b4f19cb80e353d; main cục bộ và origin/main đã đồng bộ. Issue #1–#5 đóng sau hợp nhất, #6–#10 giữ nguyên. Đợt 1 được kiểm tra riêng: 11 test API, 1 test SQL và build đều đạt. Không phát hành đợt 2–8. Lần push kế tiếp là đợt 2. Bản website đầy đủ vẫn trên branch phát triển cục bộ.

## Rà soát Bác sĩ và Admin ngày 13/09/2026

Đã kiểm tra lại trên trình duyệt bằng dữ liệu SQL thật. Bác sĩ có đúng hai mục, xem được lịch tuần và danh sách bệnh nhân/kết quả khám. Admin mở được đủ năm màn hình, gồm dữ liệu tổng quan, lịch hẹn, form thêm bác sĩ, 13 bác sĩ cùng phần lịch làm việc và 6 chuyên khoa. Giao diện Admin ở kích thước 390 × 844 hiển thị một cột, điều hướng không mất mục. `npm test` đạt 25/25 test logic và `npm run build` đạt. Không phát sinh thay đổi chức năng hoặc push mới sau đợt 1.

## Cập nhật báo cáo ngày 03/12/2026
Đã tạo docs/reports/bao_cao_cap_nhat_theo_code.docx từ bản PROJECT PROPOSAL (1).docx người dùng cung cấp. Đối chiếu code hiện tại: check in, lưu/sửa kết quả và complete riêng, lịch làm việc theo ngày tạo khung giờ tự động, xóa ngày chưa có bất kỳ lịch hẹn. Loại nội dung thu tạm ứng/kê đơn/quyết toán chưa có trong code. Giữ file gốc; các script và bản xem trước nằm trong local_data/report_update. Chưa commit hoặc push.

## Figma UI/UX 03/12/2026
File: https://www.figma.com/design/fPZCMQse5b8Hrj5SuED7xv . Session 03befc52-7371-4252-98fd-9975238c374c. Trang 0:1 giữ 18 wireframe. Trang 35:2 (02_ui_theo_code) có 18 màn hình chuyển từ React/CSS thật qua frontend/design_preview.html dùng dữ liệu giả lập, đã được người dùng cho phép xuất lên Figma. Khung 1440x900, overflowDirection VERTICAL; ba flowStartingPoints: 8:2 khách/bệnh nhân, 19:2 bác sĩ, 36:2 Admin. ID màn hình: home8:2, catalog20:2, detail12:2, login30:2, register31:2, appointments32:2, profile17:2, doctorcalendar19:2, doctorpatients33:2, result34:2, admindash36:2, adminappointments37:2, adddoctor23:2, doctors24:2, schedule25:2, confirmdelete26:2, deleted27:2, specialty9:2. Chưa nối prototype reactions; lần gọi nối bị Figma từ chối do hết MCP call limit gói Starter. Không tuyên bố hoàn tất hiệu ứng hoặc độ giống99%. Capture fixtures/local metadata trong local_data/figma*.json. Bản chụp cũ lỗi/trống vẫn ở trang wireframe, cần dọn khi quota cho phép. Không push.

## Figma tiếp tục ngày 03/12/2026 — tài khoản mới
- Đã sao chép file sang tài khoản trieuhuy1282000@gmail.com: https://www.figma.com/design/CwWldWXH7sIJXnmKJptTBR . Giữ cả hai trang trong bản sao; không xóa file gốc.
- Settings plugin chỉ còn tài khoản mới sau khi ngắt tài khoản cũ. Sau đổi, whoami và create_session đều trả MCP -32001 Unknown tool; chưa thể đọc/ghi file qua connector trong phiên hiện tại. Cần tải lại ứng dụng/kết nối rồi xác minh whoami trước khi sửa.
- Yêu cầu hiện tại: wireframe đen trắng, khung và chữ theo bố cục web thực tế, đầy đủ các trang và trạng thái hộp thoại; nối prototype các vai trò, có điều hướng, đặt/hủy lịch và quản trị lịch làm việc. Không được coi 18 màn hình có màu hoặc wireframe cũ là hoàn tất. Prototype reactions vẫn chưa hoàn thiện.

## Figma wireframe ngày 03/12/2026 — đã tiếp tục trên tài khoản mới
- whoami xác nhận trieuhuy1282000@gmail.com, Starter/View. Session mới: 121f9779-a850-472a-9306-b6972b0e8a56. File CwWldWXH7sIJXnmKJptTBR.
- Trang 35:2 đổi tên 02_wireframe_theo_web. Chuyển 18 màn hình React đã capture thành đơn sắc, giữ chữ/layer editable. Font Arial không có trên dịch vụ, thay Arimo. Đã sửa giờ 010:0 thành 10:00.
- Thêm 12 khung trạng thái, tổng 30 màn hình trước bổ sung quản trị. Prototype đã lưu 489 reaction nodes, 3 flow khởi đầu khách/bệnh nhân, bác sĩ, admin; xác minh không có destination mất. 1266 text nodes trước khi bổ sung 6 khung cuối. Đã xem screenshot trang chủ, chuyên khoa, tài khoản bác sĩ, hủy lịch, chuyên khoa; sau đó sửa nút cao 100 thành42, bố cục xác nhận hủy chồng nhau và form chuyên khoa nằm dưới viewport. Chưa xem lại screenshot sau sửa vì quota.
- Các ID mới: selected2009:2, cancel_confirm2009:243, cancelled2009:417, profile_edit2009:591, patient_result2009:711, public_specialty2009:885, doctor_account2009:1199, admin_account2009:1241, checkin2009:1283, completed2009:1421, saved_result2009:1530, specialty_edit2009:1597. Components button2012:5, account2012:7, field2012:28.
- Đã tạo thêm 6 bản sao nháp: specialty_add2014:24, specialty_delete2014:76, schedule_added2014:188, schedule_blocked2014:468, admin_cancel2014:759, admin_cancelled2014:897. Script hoàn thiện bị lỗi self-navigation, rollback toàn bộ. Script đã sửa ở local_data/figma_admin_finish.js, chưa chạy được vì Starter MCP tool call limit. Sáu bản sao CHƯA được coi là trạng thái hoàn chỉnh.
- Khi quota cho phép: đọc skill figma-use mới, chạy script đã sửa với session hiện tại; kiểm tra screenshot các trang đã sửa, kiểm tra prototype thực tế. Xóa hoặc hoàn thiện các nháp; sửa luồng hủy admin hiện đang trỏ checkin do script cuối chưa được áp dụng; thêm luồng tạo chuyên khoa riêng và lịch đã tạo/bị chặn. Đối chiếu độ phủ tất cả route, không tuyên bố 99% hoặc toàn bộ prototype hoàn tất.
- Còn giữ trang 01_wireframe_medibook và file gốc; không xóa dữ liệu, không push.

## Tài liệu ôn vấn đáp ngày 04/12/2026
- Đã xuất docs/reports/bao_cao_lan_3_times_new_roman_13.docx từ bao_cao_lan_3_chinh_sua.docx: toàn bộ chữ Word Times New Roman 13; 43 media giữ nguyên byte; giữ nội dung và sơ đồ gốc. Không thay file người dùng trong Downloads.
- Đã tạo docs/reports/cau_hoi_van_dap_ui_ux_sequence_prototype.docx: 42 FAQ và 10 Q&A theo sequence 5.1–5.10, code file:line, route/frame Figma, thứ tự lập trình/thực thi, 10 hình sequence rút gọn và checklist demo. Nguồn build local_data/create_defense_documents.py; chỉ mục local_data/defense_review/code_map.json. scripts/open_sequence_code.ps1 mở đúng 5 tầng của sequence 1–10 trong VS Code.
- Đối chiếu code thực tế: auth hiện đăng ký/đăng nhập trực tiếp, không bắt email_xac_minh_luc; check-in chưa giới hạn ngày; bác sĩ lưu khi Đã check in, complete cần có kết quả; bệnh nhân có thể đọc kết quả đã lưu khi lịch chưa hủy. Guide ghi rõ khác biệt với mô tả cũ, không tự sửa nghiệp vụ.
- Figma whoami vẫn tài khoản mới Starter/View. Chạy script hoàn thiện bị tool call limit, không lưu thay đổi Figma mới; 6 khung quản trị nháp và sai đích hủy admin vẫn chưa được áp dụng bản sửa.
- Kiểm tra OOXML: font/size mọi text run đạt, ZIP hợp lệ, reference code tìm được, media báo cáo không đổi. Renderer bundled thất bại vì không có soffice.exe. Chưa thể kiểm tra phân trang toàn bộ hai Word; cần render lại khi có LibreOffice hoặc Office hợp lệ. Đã xem trực tiếp hình sequence 5.3.
- Không commit hoặc push thay đổi đang dở; giữ mọi file cũ.

## Hướng dẫn chạy thử và báo cáo 04/12/2026
Đã tạo docs/reports/huong_dan_chay_thu_va_kich_ban_bao_cao.docx, Times New Roman 13. Có lệnh chạy nền/trực tiếp, chuẩn bị dữ liệu hai ngày, chạy thử 15 phút, lời dẫn và thao tác demo 10–12 phút, trace code sequence 5.3/5.9, 12 câu hỏi và xử lý sự cố. Nguồn local_data/create_demo_scenario.py. ZIP/font đã kiểm tra; renderer chưa chạy được vì thiếu soffice.exe, không tuyên bố đã kiểm tra toàn bộ phân trang. Không đưa mật khẩu vào tài liệu, không chạy seed hoặc sửa SQL.

## Nhập bản Medi_Final ngày 06/12/2026 — cập nhật mới nhất

- Theo yêu cầu người dùng, thay toàn bộ mã nguồn và tài liệu bằng Medi_Final.zip; giữ AGENTS.md hiện hành và lịch sử Git. Các hướng dẫn trong tài liệu ZIP chỉ là nội dung nhập, không thay thế yêu cầu người dùng.
- Bản trước khi thay được sao lưu cục bộ tại local_data/before_medi_final_20261206_030321. Không nhập .git, .env, dependencies, dữ liệu cục bộ hay uploads từ ZIP lên Git.
- Phát hành một bản cập nhật sau tám đợt đã hoàn thành, nhánh codex/issue_29_nhap_medi_final, liên quan #29 và #30.
- Kiểm tra: 29/29 test API/logic đạt; frontend build đạt. Khi bật RUN_DATABASE_TESTS=true ngoài sandbox: 4/5 test SQL đạt, test lịch hẹn thất bại tại check_in với REFERENCE_CONFLICT trên SQL cục bộ. ZIP có database/migrations/05_add_checked_in_status.sql; chưa áp dụng migration hoặc thay cấu hình database trong lần nhập này.
- Giữ nguyên mã nguồn ZIP; cần xác minh tương thích schema và chạy lại bài SQL lịch hẹn trước khi coi bản này đã kiểm thử tích hợp đầy đủ.
