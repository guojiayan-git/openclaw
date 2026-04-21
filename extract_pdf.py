import PyPDF2

pdf_path = r'd:\qianduan\OpenClaw目标成果(1).pdf'

with open(pdf_path, 'rb') as file:
    reader = PyPDF2.PdfReader(file)
    print(f'PDF共有 {len(reader.pages)} 页\n')
    print('='*50)
    
    for page_num, page in enumerate(reader.pages, 1):
        print(f'\n--- 第 {page_num} 页 ---\n')
        text = page.extract_text()
        print(text if text else '(该页面无法提取文本)')
        print('\n' + '='*50)
