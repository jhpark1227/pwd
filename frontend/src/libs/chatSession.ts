const STORAGE_KEY = 'chat.conversationId'

/** 대화 이어가기용 conversationId를 세션스토리지에 보관한다. */
export const getConversationId = (): string | null => {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

export const setConversationId = (id: string) => {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, id)
  } catch {
    // 세션스토리지를 못 쓰는 환경에서는 대화 이어가기만 비활성화된다.
  }
}

export const clearConversationId = () => {
  try {
    window.sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    // 위와 동일
  }
}
