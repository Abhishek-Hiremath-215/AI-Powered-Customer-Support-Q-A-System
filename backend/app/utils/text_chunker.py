# app/utils/text_chunker.py
def chunk(text: str, max_len: int = 1000, overlap: int = 150) -> list[str]:
    chunks = []
    start = 0
    n = len(text)
    while start < n:
        end = min(start + max_len, n)
        chunks.append(text[start:end])
        if end == n:
            break
        start = end - overlap
        if start < 0:
            start = 0
    return chunks
