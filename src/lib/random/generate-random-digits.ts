import { pickRandomIndex } from './pick-random-index';

export const generateRandomDigits = (length: number) => Array.from({ length }, () => pickRandomIndex(10)).join('');
