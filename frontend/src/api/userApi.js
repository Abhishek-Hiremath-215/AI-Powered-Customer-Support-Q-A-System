import { api } from "./client";

export const createSession = (name, email) =>
  api("/sessions", {
    method: "POST",
    body: { name, email },
  });

export const fetchHistory = (session_token) =>
  api(`/messages/${session_token}`);


/**
 * Sends a message and handles the streaming response.
 * @param {string} session_token - The user's session token.
 * @param {string} content - The message content.
 * @param {function(string): void} onChunk - Callback function to handle each received chunk of text.
 * @returns {Promise<string>} A promise that resolves with the full, final message once the stream is complete.
 */
export const sendMessage = async (session_token, content, onChunk) => {
  const response = await fetch(`${import.meta.env.VITE_API_BASE}/messages`, {

    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session_token, content }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    console.error("Server error response:", errorBody);
    throw new Error(`Server error: ${response.status} ${response.statusText}`);
  }
  if (!response.body) {
    throw new Error("Response body is null");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let fullMessage = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    const chunk = decoder.decode(value, { stream: true });
    fullMessage += chunk;
    if (onChunk) {
      onChunk(chunk); // Pass the raw chunk to the callback for live updates
    }
  }
  
  return fullMessage; // Return the final concatenated message
};

/**
 * Calls the backend to enhance a prompt from keywords.
 * @param {string} keywords - The user's input keywords.
 * @returns {Promise<string>} The enhanced prompt string.
 */
export const enhancePrompt = async (keywords) => {
  const res = await api("/messages/enhance-prompt", {
    method: "POST",
    body: { keywords },
  });
  return res.enhanced_prompt || "";
};
