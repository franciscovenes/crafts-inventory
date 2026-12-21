export function normalizeMasterDataValue(value: string): string {
  return value.trim().replace(/\s{2,}/g, " ");
}
