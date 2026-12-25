const replacements = [
  [/[‘’‚]/g, "'"],
  [/[“”„]/g, '"'],
  [/[–—]/g, '-'],
  [/…/g, '...'],
  [/[\u00a0\u1680\u2000-\u200a\u202f\u205f\u3000]/g, ' '],
] as const;

export const replaceSmartPunctuation = (text: string) =>
  replacements.reduce((plain, [pattern, replacement]) => plain.replace(pattern, replacement), text);
