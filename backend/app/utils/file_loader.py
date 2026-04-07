# backend/app/utils/file_loader.py
import fitz  # PyMuPDF
import os

def load(filepath: str) -> list[str]:
    """
    Load text content from various file formats.
    Supports PDF and plain text files.
    Returns list of text content from each page/section.
    
    :param filepath: Path to the uploaded file
    :return: List of strings (one per page for PDF, single item for text files)
    """
    ext = os.path.splitext(filepath)[1].lower()
    
    if ext == ".pdf":
        # Extract text from PDF using PyMuPDF
        doc = fitz.open(filepath)
        texts = []
        for page_num in range(doc.page_count):
            page = doc[page_num]
            page_text = page.get_text()
            if page_text.strip():  # Only add non-empty pages
                texts.append(page_text)
        doc.close()
        
        print(f"✅ Extracted text from {len(texts)} pages of PDF: {os.path.basename(filepath)}")
        return texts
    
    elif ext in [".txt", ".md"]:
        # Handle plain text files
        with open(filepath, "r", encoding="utf-8") as f:
            content = f.read().strip()
            if content:
                print(f"✅ Loaded text file: {os.path.basename(filepath)}")
                return [content]
            else:
                print(f"⚠️ Text file is empty: {os.path.basename(filepath)}")
                return []
    
    else:
        raise ValueError(f"Unsupported file type: {ext}. Supported: .pdf, .txt, .md")
