export function describeChecksumCheck(cipherChecksum: string, keyChecksum: string) {
  if (cipherChecksum && keyChecksum) return 'The key and cipher match their checksums.';
  if (cipherChecksum) return 'No key checksum entered, so copying mistakes in the key were not checked.';
  if (keyChecksum) return 'No cipher checksum entered, so copying mistakes in the cipher were not checked.';
  return 'No checksums entered, so copying mistakes were not checked.';
}
