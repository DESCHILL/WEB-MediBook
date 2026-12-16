from pathlib import Path
from docx import Document
from docx.shared import Inches, Pt
from docx.oxml.ns import qn

root = Path(__file__).resolve().parents[1]
source = root / 'docs/project/speech_project_process.md'
document = Document()
section = document.sections[0]
section.top_margin = section.bottom_margin = Inches(0.8)
section.left_margin = section.right_margin = Inches(0.9)
for name in ['Normal', 'Title', 'Heading 1']:
    style = document.styles[name]
    style.font.name = 'Times New Roman'
    style.font.size = Pt(13 if name == 'Normal' else 16)
    style.element.get_or_add_rPr().rFonts.set(qn('w:eastAsia'), 'Times New Roman')
document.styles['Normal'].paragraph_format.line_spacing = 1.1
document.styles['Normal'].paragraph_format.space_after = Pt(6)
for line in source.read_text(encoding='utf-8').splitlines():
    if not line.strip():
        continue
    if line.startswith('# '):
        document.add_paragraph(line[2:], 'Title')
    elif line.startswith('## '):
        document.add_paragraph(line[3:], 'Heading 1')
    else:
        document.add_paragraph(line)
output = root / 'docs/reports/bai_phat_bieu_quy_trinh_ai_8_10_phut.docx'
document.save(output)
print(output)
print('So tu tach boi khoang trang:', len(source.read_text(encoding='utf-8').split()))
