import { isSupportedCode } from './is-supported-code';

export const formatAsciiCodes = (text: string) =>
  [...text]
    .map((character) => {
      const code = character.charCodeAt(0);
      return isSupportedCode(code) ? String(code).padStart(3, '0') : '???';
    })
    .join(' ');
