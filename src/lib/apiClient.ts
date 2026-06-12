const BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000').replace(/\/$/, '');

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

function messageForStatus(status: number): string {
  switch (status) {
    case 404:
      return '找不到資料（可能尚未抓取或不存在）。';
    case 429:
      return '請求過於頻繁，請稍後再試。';
    case 500:
    case 502:
    case 503:
      return '伺服器暫時無法回應，請稍後再試。';
    default:
      return `請求失敗（HTTP ${status}）。`;
  }
}

export async function apiGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${BASE_URL}${path}`, { signal, headers: { Accept: 'application/json' } });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') throw err;
    throw new ApiError(0, '無法連線到後端服務，請確認 API 是否啟動。');
  }
  if (!res.ok) {
    throw new ApiError(res.status, messageForStatus(res.status));
  }
  return (await res.json()) as T;
}

export async function apiPost<T>(path: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    signal,
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) {
    throw new ApiError(res.status, messageForStatus(res.status));
  }
  return (await res.json()) as T;
}
