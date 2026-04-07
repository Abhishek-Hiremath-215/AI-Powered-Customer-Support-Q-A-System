const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

/**
 * Wrapper around fetch that:
 * - Sends FormData correctly (no JSON.stringify, no forced Content-Type)
 * - Sends JSON if body is plain object
 * - Attaches Authorization token if provided
 * - Parses JSON safely
 * - Throws on HTTP errors
 */
export async function api(path, options = {}) {

  const url = `${API_BASE}${path}`;


  const headers = { ...(options.headers || {}) };

  // Attach token if provided
  if (options.token) {
    headers["Authorization"] = `Bearer ${options.token}`;
  }

  let body = options.body;

  if (body instanceof FormData) {
    // Browser sets Content-Type automatically for FormData
  } else if (body && typeof body === "object") {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(body);
  }

  const res = await fetch(url, {
    method: options.method || "GET",
    headers,
    body,
    credentials: "include", // allow cookies/session if backend uses them
  });

  if (!res.ok) {
    let errorText = "";
    try {
      const errData = await res.json();
      errorText = errData?.detail || JSON.stringify(errData);
    } catch {
      errorText = await res.text();
    }
    throw new Error(errorText || `API error: ${res.status}`);
  }

  try {
    return await res.json();
  } catch {
    return null; // no JSON body
  }
}
