type ApiErrorBody = {
  error?: string;
};

async function sendRequest(path: string, init: RequestInit): Promise<Response> {
  return fetch(`/api/v1${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init.headers },
    credentials: "same-origin",
  });
}

async function refreshSession(): Promise<boolean> {
  const response = await sendRequest("/auth/refresh", { method: "POST" });
  return response.ok;
}

// Calls our API. When the access token has expired, refreshes it once and retries.
export async function apiRequest<TResult>(path: string, init: RequestInit = {}): Promise<TResult> {
  let response = await sendRequest(path, init);

  const isAuthCall = path.startsWith("/auth/");
  if (response.status === 401 && !isAuthCall && (await refreshSession())) {
    response = await sendRequest(path, init);
  }

  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as ApiErrorBody;
    throw new Error(body.error ?? "Something went wrong. Please try again.");
  }
  return (await response.json()) as TResult;
}
