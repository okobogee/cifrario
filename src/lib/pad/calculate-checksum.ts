import { splitIntoGroups } from "./split-into-groups"

export const sumGroups = (digits: string) =>
  splitIntoGroups(digits).reduce((total, group) => total + Number(group), 0)

export const calculateChecksum = (digits: string) =>
  String(sumGroups(digits) % 1000).padStart(3, "0")
