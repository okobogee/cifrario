const replacements = [
  [/[‘’‚]/g, "'"],
  [/[“”„]/g, '"'],
  [/[–—]/g, '-'],
  [/…/g, '...'],
] as const;

export const replaceSmartPunctuation = (text: string) =>
  replacements.reduce((plain, [pattern, replacement]) => plain.replace(pattern, replacement), text);
