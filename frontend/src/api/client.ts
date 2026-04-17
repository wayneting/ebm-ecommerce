/**
 * EBMECAPI v1 client — 最小 fetch wrapper
 *
 * 特性：
 * - baseURL 預設為 /ECAPI（與 vite.config.ts 的 proxy 對齊）
 * - 所有端點都是 POST（符合 EBMECAPI 設計）
 * - 自動 JSON encode/decode
 * - 401 自動重導到 /login
 *
 * 未來強化方向：
 * - 補上 openapi-typescript 產的完整 API client
 * - 加 axios/ky 做 retry、cancel
 * - 加 token refresh flow
 */

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/ECAPI'

export class ApiError extends Error {
  constructor(
    public status: number,
    public body: unknown,
    message?: string,
  ) {
    super(message ?? `API error ${status}`)
    this.name = 'ApiError'
  }
}

async function request<TResponse = unknown>(
  path: string,
  body: unknown = {},
): Promise<TResponse> {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  if (res.status === 401) {
    // 未登入 → 導回 /login
    if (typeof window !== 'undefined' && !window.location.pathname.startsWith('/login')) {
      window.location.href = '/login'
    }
  }

  const text = await res.text()
  const data = text ? (JSON.parse(text) as TResponse) : (null as TResponse)

  if (!res.ok) {
    throw new ApiError(res.status, data, `${path} failed (${res.status})`)
  }

  return data
}

export const apiClient = {
  post: request,
}
