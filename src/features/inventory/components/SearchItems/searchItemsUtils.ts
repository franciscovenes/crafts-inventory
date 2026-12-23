import type { Tables } from "../../../../lib/database.types";
import type {
  MasterData,
  MasterDataCategory,
} from "../../../master-data/constants";
import type { MasterDataField } from "./parser/constants";
import type { HardFilter, SearchPayload } from "./searchSchema";

export type Normalized<T extends { name: string }> = T & {
  normalizedName: string;
};

export type PreparedColor = Normalized<Tables<"colors">> & { isLight: boolean };

export type PreparedMasterData = {
  [K in MasterDataCategory]: Normalized<Tables<K>>[];
} & { colors: PreparedColor[] };

export type PreparedEntry =
  PreparedMasterData[keyof PreparedMasterData][number];

export type SearchToken = HardFilter & { id: string } & Partial<
    Pick<PreparedColor, "hex_code" | "isLight">
  >;

export type SearchState = {
  tokens: readonly SearchToken[];
  currentInput: string;
};

export function prepareMasterData(masterData: MasterData): PreparedMasterData {
  return {
    models: prepareCategory(masterData.models),
    types: prepareCategory(masterData.types),
    artisans: prepareCategory(masterData.artisans),
    states: prepareCategory(masterData.states),
    conditions: prepareCategory(masterData.conditions),
    colors: prepareColors(masterData.colors),
  };
}

function prepareCategory<T extends { name: string }>(
  values: T[],
): Normalized<T>[] {
  return values
    .map((value) => ({
      ...value,
      normalizedName: value.name.trim().toLowerCase(),
    }))
    .sort((a, b) => b.normalizedName.length - a.normalizedName.length);
}

function prepareColors(colors: MasterData["colors"]): PreparedColor[] {
  return prepareCategory(colors).map((color) => ({
    ...color,
    isLight: isLightColor(color.hex_code),
  }));
}

function isLightColor(hex_code: string): boolean {
  const red = parseInt(hex_code.slice(1, 3), 16);
  const green = parseInt(hex_code.slice(3, 5), 16);
  const blue = parseInt(hex_code.slice(5, 7), 16);

  const luminance = 0.299 * red + 0.587 * green + 0.114 * blue;

  return luminance > 220;
}

export function isSeparator(character: string | undefined): boolean {
  return character === undefined || /[\s\p{P}\p{S}]/u.test(character);
}

export function tokenExists(
  tokens: readonly SearchToken[],
  candidateToken: HardFilter,
): boolean {
  return tokens.some((token) => {
    // If type, field or value differ, not the same token

    if (
      token.field !== candidateToken.field ||
      token.value !== candidateToken.value ||
      token.type !== candidateToken.type
    )
      return false;

    // If the fields are the same and both tokens are primitive types, compare operator
    if (candidateToken.type === "primitive" && token.type === "primitive")
      return token.operator === candidateToken.operator;

    // They are equal otherwise
    return true;
  });
}

export function shouldCommitInput(text: string): boolean {
  return /[\s,;]$/.test(text);
}

export function insertMetadataToken(
  tokens: readonly SearchToken[],
  field: MasterDataField,
  entry: PreparedEntry,
): readonly SearchToken[] {
  const candidateToken = {
    type: "masterData",
    field,
    value: entry.name,
  } as const satisfies HardFilter;

  if (tokenExists(tokens, candidateToken)) return tokens;

  return [
    ...tokens,
    {
      id: crypto.randomUUID(),
      ...candidateToken,
      ...("hex_code" in entry && {
        hex_code: entry.hex_code,
        isLight: entry.isLight,
      }),
    },
  ];
}

export function clipMetadataInput(
  input: string,
  start: number,
  length: number,
): string {
  return (input.slice(0, start) + input.slice(start + length)).replace(
    /\s{2,}/g,
    " ",
  );
}

export function deserializeSearchState(
  searchPayload: SearchPayload,
  preparedMasterData: PreparedMasterData,
): SearchState {
  const tokens: SearchToken[] = [];

  searchPayload.hardFilters.forEach((filter) => {
    if (filter.type === "masterData") {
      const color =
        filter.field === "color"
          ? preparedMasterData.colors.find((c) => c.name === filter.value)
          : undefined;

      tokens.push({
        id: crypto.randomUUID(),
        type: filter.type,
        field: filter.field,
        value: filter.value,
        ...(color && {
          hex_code: color.hex_code,
          isLight: color.isLight,
        }),
      });
    } else {
      tokens.push({
        id: crypto.randomUUID(),
        type: filter.type,
        field: filter.field,
        operator: filter.operator,
        value: filter.value,
      });
    }
  });

  return {
    tokens,
    currentInput: searchPayload.keywords.join(" "),
  };
}
