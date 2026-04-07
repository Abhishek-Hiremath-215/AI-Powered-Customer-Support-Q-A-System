import requests
from requests.exceptions import ConnectionError
from app.config import settings

def chat_ollama(
    messages: list[dict],
    temperature: float = 0.2,
    max_tokens: int | None = None
) -> str:
    url = f"{settings.OLLAMA_BASE_URL}/api/chat"
    model = getattr(settings, "OLLAMA_MODEL", "llama3.1:8b-instruct-q4_K_M")
    payload = {
        "model": model,
        "messages": messages,
        "stream": False,
        "options": {
            "temperature": temperature,
            **({"num_predict": max_tokens} if max_tokens else {})
        }
    }
    try:
        # Removed timeout parameter here to wait indefinitely for response
        r = requests.post(url, json=payload)
        r.raise_for_status()
        data = r.json()
        return data.get("message", {}).get("content", "")
    except ConnectionError as e:
        raise RuntimeError(
            f"Ollama client connection error: Could not connect to {url}. "
            "Is the Ollama server running and accessible from this service?"
        ) from e
    except requests.exceptions.HTTPError as e:
        raise RuntimeError(
            f"Ollama chat API failed: {e.response.status_code} {e.response.text}"
        ) from e
    except Exception as e:
        raise RuntimeError(f"Ollama client error: {e}") from e
