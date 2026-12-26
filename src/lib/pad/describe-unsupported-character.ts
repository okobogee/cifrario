const invisible = /[\p{C}\p{Z}\p{Default_Ignorable_Code_Point}]/u;

export function describeUnsupportedCharacter(character: string, position: number) {
  if (invisible.test(character)) {
    const code = character.codePointAt(0)!.toString(16).toUpperCase().padStart(4, '0');
    return `The invisible character U+${code} at position ${position} is not supported.`;
  }
  return `The character ${character} at position ${position} is not supported. Use printable ASCII, tabs and line breaks only. See the table in How it works.`;
}
