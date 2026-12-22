export const isSupportedCode = (code: number) =>
  code === 9 || code === 10 || (code >= 32 && code <= 126)
