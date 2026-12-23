import {
  CATEGORY_PRECEDENCE,
  CATEGORY_TO_FIELD,
  type MasterDataField,
} from "../parser/constants";
import {
  tokenExists,
  type PreparedEntry,
  type PreparedMasterData,
  type SearchToken,
} from "../searchItemsUtils";
import type { HardFilter } from "../searchSchema";

export type Suggestion = {
  field: MasterDataField;
  value: PreparedEntry;
  candidateSequence: string;
};

export function findSuggestions(
  input: string,
  masterData: PreparedMasterData,
  tokens: readonly SearchToken[],
): Suggestion[] {
  const normalizedInput = input.toLowerCase();

  const suggestions: Suggestion[] = [];

  const words = normalizedInput.split(/[\s\p{P}]+/u).filter(Boolean);

  for (const categoryName of CATEGORY_PRECEDENCE) {
    const field = CATEGORY_TO_FIELD[categoryName];
    for (const categoryObject of masterData[categoryName]) {
      const { normalizedName, name } = categoryObject;

      const normalizedNameWords = normalizedName.split(" ");
      const candidateToken = {
        field,
        value: name,
        type: "masterData",
      } as const satisfies HardFilter;

      if (tokenExists(tokens, candidateToken)) continue;

      for (let i = 0; i < words.length; i++) {
        const candidateSequence = words.slice(i).join(" ");
        if (
          candidateSequence.length > 1 &&
          ((words.length === 1 &&
            normalizedNameWords.some((word) =>
              word.startsWith(candidateSequence),
            )) ||
            normalizedName.startsWith(candidateSequence))
        ) {
          suggestions.push({
            field,
            value: categoryObject,
            candidateSequence,
          });
        }
      }
    }
  }
  return suggestions;
}
