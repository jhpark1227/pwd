import { apiFetch } from './index'

export type ChatResponse = {
  content: string
}

/** GET /chat?prompt={질문내용} */
export async function fetchChatAnswer(
  prompt: string,
  signal?: AbortSignal
): Promise<string> {
  const query = new URLSearchParams({ prompt }).toString()
  const res = await apiFetch<ChatResponse>(`/chat?${query}`, { signal })
  return res.content
}
