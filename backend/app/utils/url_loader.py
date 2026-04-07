# app/utils/url_loader.py
import requests
from bs4 import BeautifulSoup

def load(url: str) -> list[str]:
    try:
        r = requests.get(url, timeout=15)
        r.raise_for_status()
        soup = BeautifulSoup(r.text, "html.parser")
        for s in soup(["script","style","noscript"]):
            s.extract()
        text = " ".join(soup.get_text(separator=" ").split())
        return [text]
    except Exception:
        return []
