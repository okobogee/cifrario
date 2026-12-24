import { useState } from "react"

export function useCopyFeedback() {
  const [copied, setCopied] = useState(false)
  const [failed, setFailed] = useState(false)

  async function copy(value: string) {
    setFailed(false)
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setFailed(true)
    }
  }

  const dismiss = () => setFailed(false)

  return { copied, failed, copy, dismiss }
}
