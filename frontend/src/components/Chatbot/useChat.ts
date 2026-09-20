import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchChatAnswer } from 'src/libs/api/chat'
import {
  clearConversationId,
  getConversationId,
  setConversationId,
} from 'src/libs/chatSession'
import type { ChatMessage } from './types'

export const formatTime = (date: Date) => {
  const hours = date.getHours()
  const minutes = date.getMinutes()
  const meridiem = hours < 12 ? '오전' : '오후'
  const hour12 = hours % 12 === 0 ? 12 : hours % 12
  return `${meridiem} ${hour12}:${String(minutes).padStart(2, '0')}`
}

const ERROR_TEXT = '답변을 가져오지 못했어요.\n잠시 후 다시 시도해 주세요.'

let messageId = 0
const nextId = () => `msg-${(messageId += 1)}`

export const useChat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const controllerRef = useRef<AbortController | null>(null)
  const isTypingRef = useRef(false)

  const abort = useCallback(() => {
    controllerRef.current?.abort()
    controllerRef.current = null
    isTypingRef.current = false
  }, [])

  useEffect(() => abort, [abort])

  const sendMessage = useCallback((text: string) => {
    const prompt = text.trim()
    // 이전 요청이 아직 진행 중이면 무시한다. 입력창도 함께 비활성화된다.
    if (!prompt || isTypingRef.current) return

    setMessages((prev) => [
      ...prev,
      { id: nextId(), role: 'user', text: prompt, time: formatTime(new Date()) },
    ])

    isTypingRef.current = true
    setIsTyping(true)

    const controller = new AbortController()
    controllerRef.current = controller

    fetchChatAnswer(prompt, getConversationId(), controller.signal)
      .then(({ conversationId, content }) => {
        if (conversationId) setConversationId(conversationId)
        setMessages((prev) => [
          ...prev,
          { id: nextId(), role: 'bot', text: content, time: formatTime(new Date()) },
        ])
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        console.error(error)
        setMessages((prev) => [
          ...prev,
          {
            id: nextId(),
            role: 'bot',
            text: ERROR_TEXT,
            time: formatTime(new Date()),
            isError: true,
          },
        ])
      })
      .finally(() => {
        if (controller.signal.aborted) return
        controllerRef.current = null
        isTypingRef.current = false
        setIsTyping(false)
      })
  }, [])

  const reset = useCallback(() => {
    abort()
    clearConversationId()
    setMessages([])
    setIsTyping(false)
  }, [abort])

  return { messages, isTyping, sendMessage, reset }
}
