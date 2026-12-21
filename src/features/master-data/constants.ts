import type { TableName } from "../../lib/database.helpers";
import type { Tables } from "../../lib/database.types";

export const CATEGORY_TO_DISPLAY = {
  models: { plural: "Models", singular: "model" },
  types: { plural: "Types", singular: "type" },
  artisans: { plural: "Artisans", singular: "artisan" },
  states: { plural: "Status", singular: "status" },
  conditions: { plural: "Conditions", singular: "condition" },
} as const satisfies Partial<
  Record<TableName, { plural: string; singular: string }>
>;

export type MasterDataCategory = keyof typeof CATEGORY_TO_DISPLAY;
export type MasterDataTable = MasterDataCategory | "colors";
export type MasterData = { [Property in MasterDataTable]: Tables<Property>[] };
