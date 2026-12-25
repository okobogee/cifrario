import { useState } from 'react';

export type Confirmation = {
  title: string;
  description: string;
  action: string;
  onConfirm: () => void;
};

export function useConfirmation() {
  const [confirmation, setConfirmation] = useState<Confirmation>();
  const [open, setOpen] = useState(false);

  function confirmIf(needed: boolean, request: Confirmation) {
    if (!needed) return request.onConfirm();
    setConfirmation(request);
    setOpen(true);
  }

  return { confirmation, open, setOpen, confirmIf };
}
