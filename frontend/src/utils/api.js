const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export function apiUrl(path) {
  return `${API_BASE}${path}`;
}

export async function fetchProjects() {
  const response = await fetch(apiUrl('/api/projects'));
  if (!response.ok) {
    throw new Error(`Failed to fetch projects (${response.status})`);
  }
  return response.json();
}

export async function fetchGitHubActivity() {
  const response = await fetch(apiUrl('/api/github'));
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || `GitHub API error (${response.status})`);
  }
  return response.json();
}

export async function submitContactMessage(payload) {
  const response = await fetch(apiUrl('/api/contact'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to send message (${response.status})`);
  }
  return data;
}
