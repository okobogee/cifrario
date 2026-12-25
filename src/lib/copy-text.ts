// execCommand is deprecated, but unlike the Clipboard API it also works on plain http.
export function copyText(text: string) {
  const previousFocus = document.activeElement;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.readOnly = true;
  textarea.className = 'fixed top-0 left-0 opacity-0';
  document.body.append(textarea);
  textarea.focus();
  textarea.setSelectionRange(0, text.length);
  const copied = document.execCommand('copy');
  textarea.remove();
  if (previousFocus instanceof HTMLElement) previousFocus.focus();
  return copied;
}
