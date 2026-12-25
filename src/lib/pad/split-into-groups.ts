export const splitIntoGroups = (digits: string) => digits.match(/.{1,3}/g) ?? [];
