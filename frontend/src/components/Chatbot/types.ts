export type ChatRole = 'user' | 'bot'

export type ChatMessage = {
  id: string
  role: ChatRole
  /** 줄바꿈(\n)이 그대로 렌더링된다. */
  text: string
  /** 표시용 시각 문자열. 예: '오전 10:30' */
  time: string
  /** 요청 실패로 대신 표시하는 안내 메시지인지 */
  isError?: boolean
}
