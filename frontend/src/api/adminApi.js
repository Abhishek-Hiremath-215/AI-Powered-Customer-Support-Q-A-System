import { api } from "./client";

// 🔑 Admin login (form-data, backend expects Form(...))
export const adminLogin = (email, password) => {
  const form = new FormData();
  form.append("username", email);
  form.append("password", password);
  return api("/admin/login", { method: "POST", body: form });
};

// 👥 Users & sessions
export const listUsers = (token) =>
  api("/admin/users", { token });

export const userSessions = (userId, token) =>
  api(`/admin/users/${userId}/sessions`, { token });

export const sessionMessages = (sessionId, token) =>
  api(`/admin/sessions/${sessionId}/messages`, { token });

// ❓ FAQ CRUD (JSON body)
export const createFAQ = (data, token) =>
  api("/admin/faq", { method: "POST", body: data, token });

export const updateFAQ = (id, data, token) =>
  api(`/admin/faq/${id}`, { method: "PUT", body: data, token });

export const deleteFAQ = (id, token) =>
  api(`/admin/faq/${id}`, { method: "DELETE", token });

export const getQAs = (token) => {
  return api("/admin/faq", { token });
};

// 📂 File Management
export const uploadFile = (file, token) => {
  const form = new FormData();
  form.append("f", file);
  return api("/admin/files", { method: "POST", body: form, token });
};
// --- NEW ---
export const getFiles = (token) => api("/admin/files", { token });

// 🔗 URL Management
export const addUrl = (url, token) =>
  api("/admin/urls", { method: "POST", body: { url }, token });
// --- NEW ---
export const getUrls = (token) => api("/admin/urls", { token });

// ❓ Q&A Management Helper Functions
export const addQA = (qaData, token) => {
  const faqData = {
    question: qaData.question,
    answer: qaData.answer
  };
  return createFAQ(faqData, token);
};

export const deleteQA = (qaId, token) => {
  return deleteFAQ(qaId, token);
};

export const updateQA = (qaId, qaData, token) => {
  const faqData = {
    question: qaData.question,
    answer: qaData.answer
  };
  return updateFAQ(qaId, faqData, token);
};
