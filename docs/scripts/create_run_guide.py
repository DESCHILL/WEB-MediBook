from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor


PROJECT_ROOT = Path(__file__).resolve().parents[2]
OUTPUT_PATH = PROJECT_ROOT / 'docs' / 'reports' / 'huong_dan_chay_va_tai_khoan_medibook.docx'


def set_run_font(run, name='Aptos', size=10.5, bold=None, color=None):
    run.font.name = name
    run._element.get_or_add_rPr().rFonts.set(qn('w:eastAsia'), name)
    run._element.get_or_add_rPr().rFonts.set(qn('w:ascii'), name)
    run.font.size = Pt(size)
    if bold is not None:
        run.bold = bold
    if color:
        run.font.color.rgb = RGBColor(*color)


def shade_paragraph(paragraph, fill='F1F5F9'):
    properties = paragraph._p.get_or_add_pPr()
    shading = OxmlElement('w:shd')
    shading.set(qn('w:fill'), fill)
    properties.append(shading)


def add_text(document, text, bold_prefix=None):
    paragraph = document.add_paragraph()
    paragraph.paragraph_format.space_after = Pt(5)
    if bold_prefix and text.startswith(bold_prefix):
        set_run_font(paragraph.add_run(bold_prefix), bold=True)
        set_run_font(paragraph.add_run(text[len(bold_prefix):]))
    else:
        set_run_font(paragraph.add_run(text))
    return paragraph


def add_bullet(document, text):
    paragraph = document.add_paragraph(style='List Bullet')
    paragraph.paragraph_format.space_after = Pt(3)
    set_run_font(paragraph.add_run(text))


def add_step(document, text):
    paragraph = document.add_paragraph(style='List Number')
    paragraph.paragraph_format.space_after = Pt(4)
    set_run_font(paragraph.add_run(text))


def add_code(document, text):
    paragraph = document.add_paragraph()
    paragraph.paragraph_format.left_indent = Cm(0.35)
    paragraph.paragraph_format.right_indent = Cm(0.25)
    paragraph.paragraph_format.space_before = Pt(3)
    paragraph.paragraph_format.space_after = Pt(8)
    paragraph.paragraph_format.keep_together = True
    shade_paragraph(paragraph)
    for index, line in enumerate(text.splitlines()):
        if index:
            paragraph.add_run().add_break()
        set_run_font(paragraph.add_run(line), name='Consolas', size=9)


def add_heading(document, text, level=1):
    paragraph = document.add_paragraph(style=f'Heading {level}')
    paragraph.paragraph_format.keep_with_next = True
    paragraph.paragraph_format.space_before = Pt(12 if level == 1 else 8)
    paragraph.paragraph_format.space_after = Pt(5)
    set_run_font(paragraph.add_run(text), size=15 if level == 1 else 12, bold=True, color=(31, 78, 121))


def add_table(document, headers, rows):
    table = document.add_table(rows=1, cols=len(headers))
    table.style = 'Table Grid'
    for index, value in enumerate(headers):
        cell = table.rows[0].cells[index]
        cell.text = value
        for run in cell.paragraphs[0].runs:
            set_run_font(run, size=9.5, bold=True, color=(255, 255, 255))
        shd = OxmlElement('w:shd')
        shd.set(qn('w:fill'), '1F4E79')
        cell._tc.get_or_add_tcPr().append(shd)
    repeat = OxmlElement('w:tblHeader')
    repeat.set(qn('w:val'), 'true')
    table.rows[0]._tr.get_or_add_trPr().append(repeat)
    for row in rows:
        cells = table.add_row().cells
        for index, value in enumerate(row):
            cells[index].text = value
            for run in cells[index].paragraphs[0].runs:
                set_run_font(run, size=9.5)
    document.add_paragraph().paragraph_format.space_after = Pt(1)


def create_document():
    document = Document()
    section = document.sections[0]
    section.top_margin = Cm(1.9)
    section.bottom_margin = Cm(1.8)
    section.left_margin = Cm(2.1)
    section.right_margin = Cm(2.1)
    document.styles['Normal'].font.name = 'Aptos'
    document.styles['Normal']._element.rPr.rFonts.set(qn('w:eastAsia'), 'Aptos')
    document.styles['Normal'].font.size = Pt(10.5)

    title = document.add_paragraph()
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    title.paragraph_format.space_after = Pt(3)
    set_run_font(title.add_run('HƯỚNG DẪN CHẠY PROJECT MEDIBOOK'), size=21, bold=True, color=(31, 78, 121))
    subtitle = document.add_paragraph()
    subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER
    subtitle.paragraph_format.space_after = Pt(14)
    set_run_font(subtitle.add_run('Chạy cục bộ trên Windows và sử dụng tài khoản demo'), size=11, color=(90, 100, 110))

    add_heading(document, '1. Tổng quan')
    add_text(document, 'MediBook là website đặt lịch khám gồm giao diện React/Vite, API Express và cơ sở dữ liệu Microsoft SQL Server. Chạy website không cần AI hoặc kết nối Internet sau khi đã cài đủ thư viện; SQL Server phải hoạt động trên máy.')
    add_text(document, 'Trong PowerShell, mở thư mục gốc project (thư mục có package.json). Nếu project nằm ở đường dẫn khác, thay đường dẫn mẫu bên dưới bằng đường dẫn thực tế của bạn:')
    add_code(document, 'cd C:\\Users\\COMPUTER\\Downloads\\WEB-MediBook')

    add_heading(document, '2. Yêu cầu cài đặt')
    add_bullet(document, 'Windows 10/11; Node.js 24.x (kèm npm).')
    add_bullet(document, 'Microsoft SQL Server Express, ví dụ instance .\\SQLEXPRESS, và Microsoft ODBC Driver 18 for SQL Server.')
    add_bullet(document, 'SSMS để tạo database/chạy SQL lần đầu (không cần mở SSMS trong lúc sử dụng website).')
    add_bullet(document, 'Mã nguồn đầy đủ của project. Nếu dùng GitHub main, một số chức năng thuộc các đợt phát triển sau có thể chưa có.')

    add_heading(document, '3. Cài đặt và cấu hình lần đầu')
    add_step(document, 'Cài Node.js 24.x, SQL Server Express và ODBC Driver 18; khởi động dịch vụ SQL Server.')
    add_step(document, 'Mở PowerShell ở thư mục gốc project và cài thư viện:')
    add_code(document, 'npm.cmd ci')
    add_step(document, 'Tạo cấu hình backend và khóa phiên đăng nhập cục bộ:')
    add_code(document, 'npm.cmd run setup:auth')
    add_step(document, 'Trong SSMS kết nối đến instance của máy. Với database mới, chạy lần lượt script tạo schema và migration phiên đăng nhập:')
    add_code(document, 'database/schema/01_create_medibook.sql\ndatabase/migrations/03_create_auth_sessions.sql\ndatabase/migrations/04_email_verification.sql\ndatabase/migrations/05_add_checked_in_status.sql')
    add_text(document, 'Chỉ chạy schema lần đầu trên database mới. Nếu database đã có bảng, không chạy lại script tạo schema; chỉ áp dụng migration chưa chạy.')
    add_step(document, 'Mở backend/.env và kiểm tra DB_SERVER, DB_DATABASE, DB_AUTH. Mặc định mẫu là .\\SQLEXPRESS, MediBook, Windows Authentication. Nếu dùng SQL Authentication, nhập DB_USER và DB_PASSWORD của máy đang chạy; không lấy mật khẩu từ máy khác.')
    add_step(document, 'Kiểm tra kết nối database:')
    add_code(document, 'npm.cmd run check:database')

    add_heading(document, '4. Tạo dữ liệu demo')
    add_text(document, 'Chỉ chạy các lệnh seed trên database phát triển hoặc demo, tuyệt đối không chạy production. Lần đầu cần chạy theo thứ tự:')
    add_code(document, 'npm.cmd run seed:catalog\nnpm.cmd run seed:schedules\nnpm.cmd run seed:accounts')
    add_text(document, 'Các lệnh này tạo bác sĩ/chuyên khoa, khung giờ và tài khoản giả lập. Lệnh seed:accounts tạo mật khẩu ngẫu nhiên lần đầu và ghi vào local_data/demo_accounts.json. Mở file đó trên chính máy đã chạy seed để xem email và mật khẩu. Nếu file đã tồn tại, seed giữ nguyên các thông tin trong đó.')
    add_text(document, 'Không gửi hoặc commit local_data/demo_accounts.json. Tài khoản có hậu tố example.test là dữ liệu giả lập. Tài khoản bệnh nhân và bác sĩ demo chưa xác minh email nên không đăng nhập được trực tiếp; email .test không nhận thư thật.')

    add_heading(document, '5. Chạy website')
    add_text(document, 'Mở hai cửa sổ PowerShell tại thư mục gốc, chạy backend ở cửa sổ thứ nhất:')
    add_code(document, 'npm.cmd run dev:backend')
    add_text(document, 'Chạy frontend ở cửa sổ thứ hai:')
    add_code(document, 'npm.cmd run dev:frontend')
    add_table(document, ['Địa chỉ', 'Mục đích'], [
        ('http://127.0.0.1:5173', 'Website MediBook'),
        ('http://127.0.0.1:3000/api/health', 'Kiểm tra API backend'),
        ('http://127.0.0.1:3000/api/health/ready', 'Kiểm tra API và kết nối SQL Server'),
    ])
    add_text(document, 'Giữ cả hai cửa sổ PowerShell mở khi dùng website. Để dừng từng tiến trình, nhấn Ctrl+C trong cửa sổ tương ứng. Tránh khởi động trùng nếu script chạy nền đã mở các cổng 3000 hoặc 5173.')

    add_heading(document, '6. Tài khoản và vai trò người dùng')
    add_table(document, ['Vai trò', 'Email demo', 'Mật khẩu / trạng thái', 'Khu vực sử dụng'], [
        ('Quản trị viên (ADMIN)', 'demo_admin@example.test', 'Xem mật khẩu trong local_data/demo_accounts.json', '/quan_tri'),
        ('Bệnh nhân (BENH_NHAN)', 'demo_benh_nhan@example.test', 'Mật khẩu trong file demo; seed chưa xác minh email', '/lich_hen, /tai_khoan'),
        ('Bác sĩ (BAC_SI)', 'demo_bac_si@example.test', 'Mật khẩu trong file demo; seed chưa xác minh email', '/bac_si/lich_hen, /bac_si/benh_nhan'),
    ])
    add_text(document, 'Tên đăng nhập/mật khẩu là dữ liệu theo từng máy, được sinh ngẫu nhiên; không có một mật khẩu chung cố định để ghi sẵn trong tài liệu. Tài khoản SQL Server dùng cho kết nối database hoàn toàn khác tài khoản đăng nhập website.')
    add_heading(document, 'Tạo tài khoản có thể đăng nhập', 2)
    add_bullet(document, 'Bệnh nhân: đăng ký tại /dang_ky bằng email bạn sử dụng được, sau đó mở email xác minh trước khi đăng nhập.')
    add_bullet(document, 'Bác sĩ: Admin tạo hồ sơ/tài khoản bác sĩ bằng email nhận được thư mời; bác sĩ mở liên kết để xác minh và tự đặt mật khẩu.')
    add_bullet(document, 'Admin demo: lấy thông tin từ file demo_accounts.json trên máy đã chạy seed. Không chia sẻ mật khẩu quản trị ra ngoài.')

    add_heading(document, '7. Đường dẫn chức năng')
    add_table(document, ['Người dùng', 'Một số đường dẫn'], [
        ('Khách', '/, /bac_si, /chuyen_khoa'),
        ('Bệnh nhân', '/lich_hen, /tai_khoan'),
        ('Bác sĩ', '/bac_si/lich_hen, /bac_si/benh_nhan'),
        ('Quản trị viên', '/quan_tri, /quan_tri/bac_si, /quan_tri/chuyen_khoa'),
    ])

    add_heading(document, '8. Xử lý lỗi thường gặp')
    add_bullet(document, 'PowerShell chặn npm.ps1: dùng npm.cmd như các lệnh trong tài liệu.')
    add_bullet(document, 'Không kết nối được database: kiểm tra dịch vụ SQL Server, tên instance, ODBC Driver 18 và backend/.env; chạy lại npm.cmd run check:database.')
    add_bullet(document, 'Trang web không tải: xác nhận cả backend và frontend đang chạy; kiểm tra các cổng 3000 và 5173.')
    add_bullet(document, 'Đăng nhập demo báo lỗi: kiểm tra mật khẩu trong local_data/demo_accounts.json; bệnh nhân/bác sĩ dùng email example.test chưa thể xác minh email.')
    add_bullet(document, 'Không thấy dữ liệu minh họa: chạy seed theo đúng thứ tự ở mục 4 trên database phát triển.')

    add_heading(document, '9. Bảo vệ dữ liệu')
    add_text(document, 'Không đưa backend/.env, local_data/demo_accounts.json, mật khẩu SQL, khóa JWT hoặc dữ liệu bệnh nhân thật lên GitHub. Chỉ sử dụng dữ liệu seed giả lập cho trình diễn. Nếu lộ mật khẩu demo, hãy đổi hoặc tạo lại tài khoản trên database phát triển.')
    add_text(document, 'Tài liệu được tổng hợp từ README và hướng dẫn chạy cục bộ của project. Cập nhật: 03/12/2026.')

    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    document.save(OUTPUT_PATH)
    print(OUTPUT_PATH)


if __name__ == '__main__':
    create_document()
