// Google Sheets API via Apps Script

export async function apiGet(url, params) {
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(`${url}?${qs}`, { redirect: "follow" });
  return res.json();
}

export async function apiPost(url, payload) {
  const res = await fetch(url, {
    method: "POST",
    redirect: "follow",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function pingApi(url) {
  return apiGet(url, { action: "ping" });
}

export async function listMentees(url) {
  return apiGet(url, { action: "listMentees" });
}

export async function getMentee(url, email) {
  return apiGet(url, { action: "getMentee", email });
}

export async function saveMentee(url, { email, nome, escritorio }) {
  return apiPost(url, { action: "saveMentee", email, nome, escritorio });
}

export async function saveDiagnostic(url, { email, round, scores, meta, data, metrics_summary }) {
  return apiPost(url, { action: "saveDiagnostic", email, round, scores, meta, data, metrics_summary });
}

export async function getDiagnostics(url, email) {
  return apiGet(url, { action: "getDiagnostics", email });
}
