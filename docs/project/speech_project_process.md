# Bài phát biểu quy trình MediBook từ báo cáo đến kiểm thử

Thời lượng dự kiến: 8–10 phút khi đọc có ngắt nghỉ và chuyển màn hình. Các tiêu đề và chỉ dẫn mở file không cần đọc thành lời. Đây là trình bày trung thực quá trình đã làm và cách đã cải tiến; không khẳng định dự án đã thực hiện TDD từ đầu.

## 0:00–1:00 — Mục tiêu và xuất phát từ báo cáo

Em xin trình bày quy trình thực hiện đồ án MediBook và cách em sử dụng AI để hỗ trợ phát triển. Sản phẩm là website đặt lịch khám với ba vai trò: quản trị viên, bác sĩ và bệnh nhân. Điều em muốn làm rõ không chỉ là website có chạy hay không, mà là từ yêu cầu ban đầu, em chuyển thành thiết kế, mã nguồn và bằng chứng kiểm thử như thế nào.

Đầu vào của em là báo cáo đồ án, trong đó có mô tả chức năng, các tác nhân, giao diện dự kiến và các sơ đồ. Em dùng AI hỗ trợ đọc, hệ thống hóa nội dung và chỉ ra những chỗ cần làm rõ. Sau đó em đối chiếu với nghiệp vụ mong muốn để xác định phạm vi. Ví dụ, khách được tra cứu bác sĩ nhưng muốn quản lý lịch cá nhân phải đăng nhập bệnh nhân. Một yêu cầu khác là quản trị viên chỉ được xóa lịch làm việc trong ngày khi chưa có bệnh nhân nào đặt lịch ngày đó. Những quy tắc này phải trở thành điều kiện kiểm tra cụ thể, chứ không chỉ nằm trong phần mô tả báo cáo.

## 1:00–2:00 — Chuyển yêu cầu thành thiết kế và test case

Từ báo cáo, em xây dựng các yêu cầu có thể nghiệm thu. Mỗi yêu cầu cần làm rõ người thực hiện, điều kiện ban đầu, thao tác và kết quả mong đợi. Chẳng hạn, khi một người chưa đăng nhập gọi API quản trị, kết quả mong đợi là lỗi 401. Khi một bệnh nhân đăng nhập nhưng truy cập quyền quản trị, kết quả mong đợi là lỗi 403. Hai tình huống khác nhau vì một bên chưa xác thực, còn một bên đã xác thực nhưng thiếu quyền.

Đó chính là test case. Test case không nhất thiết là một file code; trước hết nó là một tình huống dùng để đánh giá sản phẩm. Em chia nhỏ thành nhóm quyền truy cập, tra cứu, hồ sơ, lịch hẹn, lịch làm việc, bác sĩ và vận hành. Trong bộ mới, em tự động hóa trước những tình huống đã chốt rõ và có thể chạy độc lập. Những ca cần dữ liệu database hoặc còn mâu thuẫn yêu cầu được ghi trạng thái chờ, không tính vào số ca đạt. AI hỗ trợ đề xuất ca biên và ca sai, nhưng kết quả mong đợi phải được đối chiếu với yêu cầu, không suy ra đơn thuần từ code đang có.

## 2:00–3:00 — UI/UX, prototype và sequence dẫn đến code

Ở phần giao diện, em dùng thiết kế và prototype để mô tả người dùng sẽ đi qua các màn hình như thế nào: tra cứu bác sĩ, chọn ngày khám, đặt lịch rồi xem danh sách lịch cá nhân. Prototype giúp đánh giá hướng di chuyển, bố cục và trạng thái giao diện. Tuy nhiên, prototype không chứng minh nghiệp vụ phía server đã đúng. Vì vậy em nối mỗi màn hình với API và luồng xử lý tương ứng.

Sequence giúp em giải thích thứ tự tương tác. Ví dụ bệnh nhân đặt lịch: giao diện gửi request, backend xác thực tài khoản, kiểm tra vai trò, kiểm tra dữ liệu, thực hiện nghiệp vụ rồi lưu database và trả kết quả. Trong code, luồng đi qua route, controller, service và repository. Route xác định API; controller nhận và trả dữ liệu; service xử lý quy tắc; repository làm việc với SQL. AI hỗ trợ chuyển thiết kế thành các component React và khung xử lý backend. Em kiểm tra lại bằng cách lần từ thao tác trên giao diện đến API, rồi đến đoạn code thực thi, thay vì chỉ kiểm tra hình thức giống thiết kế.

## 3:00–4:00 — Hai nhánh và sự độc lập của kiểm thử

Theo góp ý của thầy, em đã tổ chức lại thành hai nhánh: nhánh application_code quản lý mã nguồn ứng dụng, và nhánh independent_testing quản lý bộ đặc tả cùng kiểm thử mới. Hai nhánh vẫn có chung lịch sử trước khi tách; em không nói rằng chúng hoàn toàn không có code chung. Điểm thay đổi là từ mốc này, code chức năng và tiêu chí đánh giá được quản lý riêng, có thể xem từng commit và biết bản nào đang được kiểm thử.

Em hiểu rằng chỉ chia nhánh chưa đủ. Nếu người viết test đọc code rồi lấy chính kết quả code làm đáp án thì vẫn có thể bỏ sót cùng một lỗi. Vì vậy bộ acceptance mới đọc đầu vào và expected từ file đặc tả, gửi HTTP đến ứng dụng rồi so sánh kết quả. Nó không import hàm xử lý để tính đáp án. Unit test thì cần gọi hàm thật để kiểm tra từng đơn vị, nhưng expected vẫn được ghi rõ từ quy tắc. Khi có lỗi, em kiểm tra yêu cầu trước, không sửa expected cho giống code chỉ để báo xanh. Trong phiên này AI vẫn hỗ trợ cả hai phía, nên em gọi đây là tách quản lý và tách tiêu chí, không tuyên bố có hai nhóm kiểm định độc lập.

## 4:00–5:00 — Unit test và ví dụ trực tiếp

Unit test kiểm tra một đơn vị nhỏ, thường là một hàm. Em mở file verification/unit/permissions_test.js. Ở đây, em gọi hàm has_permission của bản code cần kiểm tra, sau đó dùng assert để so sánh với kết quả mong đợi. ADMIN được quản lý lịch; bác sĩ và bệnh nhân không được dùng quyền đó. Ngược lại, quyền ghi kết quả thuộc bác sĩ, không tự động cấp cho ADMIN. Vai trò lạ hoặc quyền không tồn tại phải bị từ chối.

Em chạy nhóm permissions riêng để thầy thấy kết quả từng tình huống. Ngoài ra còn nhóm catalog kiểm tra mã dữ liệu hợp lệ, mã sai, giá trị biên và dữ liệu công khai không lộ thông tin tài khoản. Tổng bộ unit mới có 19 bài và lần chạy vừa thực hiện đều đạt. Con số này là số bài đã chạy, không phải bằng chứng mọi hàm trong hệ thống đều đã được kiểm thử. Những unit test cũ vẫn được giữ để kiểm tra hồi quy, nhưng bộ mới được đặt riêng và có nguồn yêu cầu rõ hơn.

## 5:00–6:00 — Test HTTP và chứng minh test bắt được lỗi

Tiếp theo, em mở acceptance_cases.json và api_contract_test.js. File đặc tả ghi từng mã tình huống, đường dẫn và HTTP status mong đợi. Bộ acceptance mới có tám tình huống tự động: bốn tình huống truy cập riêng khi chưa đăng nhập và bốn tình huống dữ liệu tra cứu không hợp lệ. Khi chạy, test gửi request HTTP thật đến Express. Với nhóm này, em khởi tạo server trên cổng tạm và không cấu hình SQL, vì các request phải bị từ chối trước khi truy vấn database. Đây là kiểm thử HTTP có phạm vi xác định, chưa phải kiểm thử toàn hệ thống production.

Để trả lời câu hỏi test có thực sự hữu ích không, em tạo một fixture cố ý sai: hàm kiểm tra quyền luôn trả true. Em dùng nguyên bộ test đã có, không đổi expected và cũng không sửa code production. Kết quả là sáu tình huống bị FAIL. Như vậy bộ test phát hiện được mẫu lỗi cấp quyền quá rộng. Đây mới là một phép thử độ nhạy, không phải mutation coverage của toàn project. Còn các ca đặt đồng thời, xóa ngày có lịch và quy trình khám cần dữ liệu hoặc xác nhận nghiệp vụ riêng; em trình bày đúng trạng thái, không cộng chúng vào kết quả PASS.

## 6:00–7:00 — CI kiểm tra hai nhánh

Sau khi kiểm tra local, quy trình tiếp theo là commit và đưa các thay đổi lên GitHub khi được phép. CI là việc GitHub tự kiểm tra bản code được push. Workflow độc lập mới checkout nhánh code vào một thư mục và nhánh kiểm thử vào thư mục khác. Nó ghi lại hai commit, cài dependencies của ứng dụng, chạy unit test, chạy HTTP acceptance và kiểm tra khả năng phát hiện fixture lỗi, rồi mới build. Như vậy có thể truy vết chính xác bộ test nào đánh giá bản code nào.

Nếu một bước kiểm thử thật thất bại, CI thất bại và không đi tiếp đến build. Riêng bước thử fixture cố ý sai chỉ đạt khi bắt được đúng lỗi dự kiến; không được hiểu là bỏ qua test FAIL tùy ý. Các lần CI trước của project đã có kết quả thành công trên GitHub, còn workflow hai nhánh mới chỉ được xác nhận local cho đến khi push và chạy trên GitHub. Em phân biệt rõ hai bằng chứng này. AI hỗ trợ viết YAML, đọc log và gợi ý sửa lỗi môi trường; công cụ chạy test và GitHub Actions mới là nơi thực thi và tạo kết quả.

## 7:00–8:00 — CD và cách quyết định phát hành

Sau CI không phải lúc nào cũng triển khai ngay. Nhánh chức năng dùng để kiểm tra và review. Chỉ khi thay đổi được chấp nhận và hợp nhất vào main, CI của bản main đạt, đồng thời có môi trường triển khai phù hợp, CD mới thực hiện phát hành. Trong cấu hình hiện tại, job deploy phụ thuộc verify và giới hạn ở main. Deploy hook được lưu bằng secret, không ghi vào source code.

Hiện project chưa có bằng chứng triển khai production bằng workflow hai nhánh này. Vì vậy em trình bày rằng em đã cấu hình hướng CD, chưa nói đã có sản phẩm production tự động triển khai. Khi có hosting, sau khi hook nhận yêu cầu còn phải kiểm tra trạng thái deployment, health API, kết nối SQL và các thao tác giao diện chính. AI có thể hỗ trợ cấu hình và phân tích log nhưng không tự xác nhận một website chưa được kiểm tra là đã vận hành thành công.

## 8:00–9:30 — Vai trò AI và trách nhiệm của em

Qua toàn bộ quy trình, em dùng AI ở các công việc cụ thể. Từ báo cáo, AI hỗ trợ tổng hợp yêu cầu và phát hiện điểm chưa thống nhất. Ở thiết kế, AI hỗ trợ liên hệ UI, prototype, sequence và cấu trúc code. Khi lập trình, AI hỗ trợ sinh component, service, kiểm tra dữ liệu và tìm lỗi. Ở kiểm thử, AI đề xuất tình huống, viết assert và lệnh chạy; em cần hiểu tình huống nào đang được kiểm tra và nguồn của expected. Ở CI/CD, AI hỗ trợ cấu hình workflow và giải thích lỗi dựa trên nhật ký thực tế.

Giới hạn em rút ra là AI có thể tạo code và test cùng có một giả định sai. Vì vậy không thể lấy việc tất cả test xanh làm kết luận duy nhất. Em cần giữ đặc tả có phiên bản, tách thay đổi code và kiểm thử, xem các tình huống âm, kiểm tra biên và chủ động đưa một lỗi mẫu vào để đánh giá khả năng phát hiện lỗi. Khi tài liệu cũ và quy trình mới mâu thuẫn, em ghi vấn đề chờ xác nhận thay vì tự sửa tiêu chí để đạt.

Nếu thầy yêu cầu xem sản phẩm của quy trình, em mở ba thứ: đặc tả để thấy tiêu chí, code test để thấy cách đo và kết quả chạy để thấy bằng chứng. Sau đó em chỉ commit code và commit test tương ứng, rồi mở GitHub Actions cho những lần đã chạy thực tế. Em chịu trách nhiệm giải thích và kiểm chứng sản phẩm, còn AI đóng vai trò trợ lý hỗ trợ triển khai. Em xin kết thúc phần trình bày và có thể chạy lại từng nhóm test để thầy kiểm tra trực tiếp.
