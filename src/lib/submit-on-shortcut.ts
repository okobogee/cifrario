import type { KeyboardEvent } from 'react';

// Only from the text fields, so keys pressed in a dialog don't submit the form behind it.
export const submitOnShortcut = (submit: () => void) => (event: KeyboardEvent) => {
  const inField = event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLInputElement;
  if (inField && event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
    event.preventDefault();
    // Dialogs inside a form still pass their events to it.
    event.stopPropagation();
    submit();
  }
};
