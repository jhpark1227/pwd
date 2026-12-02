import { useCallback, useEffect, useRef, useState } from 'react'

const DURATION_MS = 2000

/** 화면 위 가운데에 잠깐 떴다 사라지는 성공 토스트. */
const useToast = () => {
  const [message, setMessage] = useState<string | null>(null)
  const timer = useRef<number | undefined>(undefined)

  const show = useCallback((text: string) => {
    window.clearTimeout(timer.current)
    setMessage(text)
    timer.current = window.setTimeout(() => setMessage(null), DURATION_MS)
  }, [])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  return { message, show }
}

export default useToast
