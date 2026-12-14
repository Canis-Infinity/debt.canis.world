"use client"

import { toast } from "@/components/ui/toast"

export async function mutation<T>(
  pending: string,
  success: string,
  action: () => Promise<T>
): Promise<T> {
  return toast.promise(Promise.resolve().then(action), {
    loading: { title: pending },
    success: { title: success, timeout: 4000 },
    error: (error: unknown) => ({
      title: error instanceof Error ? error.message : "操作失敗",
      timeout: 7000,
    }),
  })
}
