import { afterEach, describe, expect, it, vi } from 'vitest';
import { generateRandomDigits } from './generate-random-digits';
import { pickRandomIndex } from './pick-random-index';

function fakeRandomBytes(...bytes: number[]) {
  return vi.spyOn(crypto, 'getRandomValues').mockImplementation((array) => {
    (array as Uint8Array)[0] = bytes.shift()!;
    return array;
  });
}

describe('randomness', () => {
  afterEach(() => vi.restoreAllMocks());

  it('discards bytes that would bias the result', () => {
    const random = fakeRandomBytes(255, 250, 249);
    expect(pickRandomIndex(10)).toBe(9);
    expect(random).toHaveBeenCalledTimes(3);
  });

  it('makes one digit per requested position', () => {
    fakeRandomBytes(0, 11, 22, 33);
    expect(generateRandomDigits(4)).toBe('0123');
  });
});
