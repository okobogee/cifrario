export function describeChecksumCheck(cipherChecksum: string, keyChecksum: string) {
  if (cipherChecksum && keyChecksum) return 'The Cipher and Key match their checksums.';
  if (cipherChecksum) return 'Unable to check the Key’s integrity, as its checksum wasn’t provided.';
  if (keyChecksum) return 'Unable to check the Cipher’s integrity, as its checksum wasn’t provided.';
  return 'Unable to check the integrity of the Cipher and Key, as their checksums weren’t provided.';
}
