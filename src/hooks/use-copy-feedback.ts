import { useState } from 'react';
import { copyText } from '@/lib/copy-text';

export function useCopyFeedback() {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  function copy(value: string) {
    if (!copyText(value)) {
      setFailed(true);
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const dismiss = () => setFailed(false);

  return { copied, failed, copy, dismiss };
}
