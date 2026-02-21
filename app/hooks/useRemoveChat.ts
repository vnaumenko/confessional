import { useEffect, useRef } from 'react'
import { href, useBlocker } from 'react-router'

type UseRemoveChat = (args: { id: string; enabled: boolean }) => void

export const useRemoveChat: UseRemoveChat = ({ id, enabled }) => {
  const blocker = useBlocker(enabled)
  const runningRef = useRef<Promise<void> | null>(null)
  const endpoint = href('/__api/delete-conversation/:id?', {
    id,
  })

  // SPA-переход: блокируем, шлём fetch, потом пускаем
  useEffect(() => {
    if (blocker.state !== 'blocked') return
    if (runningRef.current) return

    runningRef.current = (async () => {
      try {
        await fetch(endpoint, {
          method: 'POST',
          keepalive: true,
        })
      } finally {
        blocker.proceed() // продолжаем переход в любом случае
        runningRef.current = null
      }
    })()
  }, [blocker])

  // Жёсткий уход (reload/close): отправляем beacon (без ожидания)
  useEffect(() => {
    const abortController = new AbortController()

    window.addEventListener(
      'pagehide',
      () => {
        navigator.sendBeacon(endpoint)
      },
      {
        signal: abortController.signal,
      },
    )
    return () => {
      abortController.abort()
    }
  }, [])
}
