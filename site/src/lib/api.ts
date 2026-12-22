/**
 * API 客户端：所有后端调用集中在这里。
 * 换后端地址只改这一处（或用环境变量），业务组件不感知。
 */

// 生产环境走同域相对路径（nginx 转发 /api），本地开发可设 PUBLIC_API_BASE=http://127.0.0.1:5055
// 用 ?? 而非 ||，这样显式设为空字符串时不会被回退到本机地址
export const API_BASE = import.meta.env.PUBLIC_API_BASE ?? 'http://127.0.0.1:5055';

export interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
}

export async function apiPost<T>(path: string, body: unknown): Promise<ApiResponse<T>> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `请求失败 (${res.status})`);
  }
  return res.json();
}

export async function apiGet<T>(path: string): Promise<ApiResponse<T>> {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) throw new Error(`请求失败 (${res.status})`);
  return res.json();
}
