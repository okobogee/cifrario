export function describeChecksumCheck(cipherChecksum: string, keyChecksum: string) {
  if (cipherChecksum && keyChecksum) return 'The key and cipher match their checksums.';
  if (cipherChecksum) return 'Unable to check the key’s integrity, as its checksum wasn’t provided.';
  if (keyChecksum) return 'Unable to check the cipher’s integrity, as its checksum wasn’t provided.';
  return 'Unable to check the integrity of the key and cipher, as their checksums weren’t provided.';
}
