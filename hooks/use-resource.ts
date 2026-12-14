"use client"

import { toast } from "@/components/ui/toast"
import { useCallback, useEffect, useState } from "react"

export function useResource<T>(
  fetcher: (signal?: AbortSignal) => Promise<T>,
  initial: T,
  enabled = true
) {
  const [data, setData] = useState(initial)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const load = useCallback(
    (signal?: AbortSignal) => {
      return fetcher(signal)
        .then((result) => {
          if (!signal?.aborted) {
            setData(result)
            setError("")
          }
        })
        .catch((err) => {
          if (!signal?.aborted) {
            const message = err instanceof Error ? err.message : "載入失敗"
            setError(message)
            toast.add({ title: message, type: "error", timeout: 7000 })
          }
        })
        .finally(() => {
          if (!signal?.aborted) setLoading(false)
        })
    },
    [fetcher]
  )
  useEffect(() => {
    if (!enabled) return
    const controller = new AbortController()
    void load(controller.signal)
    return () => controller.abort()
  }, [enabled, load])
  return { data, setData, loading, error, load }
}
