export function pickRandomIndex(length: number) {
  const limit = 256 - (256 % length);
  const byte = new Uint8Array(1);
  do crypto.getRandomValues(byte);
  while (byte[0] >= limit);
  return byte[0] % length;
}
