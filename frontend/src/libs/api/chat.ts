import { apiFetch } from './index'

export type ChatResponse = {
  conversationId: string
  content: string
}

/** POST /chat — 첫 요청에는 conversationId가 없고, 이후 요청부터 포함한다. */
export async function fetchChatAnswer(
  prompt: string,
  conversationId?: string | null,
  signal?: AbortSignal
): Promise<ChatResponse> {
  return apiFetch<ChatResponse>('/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(conversationId ? { conversationId, prompt } : { prompt }),
    signal,
  })
}
