import {
  FIELD_TO_CATEGORY,
  isMasterDataField,
  isOperator,
  masterDataFieldRegex,
  primitiveFieldAliasMap,
  primitiveRegex,
} from "./constants";

import {
  clipMetadataInput,
  insertMetadataToken,
  isSeparator,
  tokenExists,
  type PreparedMasterData,
  type SearchState,
  type SearchToken,
} from "../searchItemsUtils";
import type { HardFilter } from "../searchSchema";

export function parseCurrentInput(
  input: string,
  currentTokens: readonly SearchToken[],
  masterData: PreparedMasterData,
): SearchState {
  const { currentInput: afterPrimitives, tokens: tokensAfterPrimitives } =
    parsePrimitives(input, currentTokens);

  const { currentInput, tokens } = parseMasterData(
    afterPrimitives,
    masterData,
    tokensAfterPrimitives,
  );

  return {
    tokens,
    currentInput,
  };
}

// This is a syntax-driven parser (field + operator + value)
// For fields price, width, length and production_hours
function parsePrimitives(
  input: string,
  currentTokens: readonly SearchToken[],
): SearchState {
  const tokens = [...currentTokens];

  // Get matches from input text
  const matches = [...input.matchAll(primitiveRegex)];

  // Update the primitive tokens array
  matches.forEach((match) => {
    if (match.groups === undefined) return;
    if (!isOperator(match.groups.operator)) return;

    const canonicalField =
      primitiveFieldAliasMap[match.groups.field.toLowerCase()];
    const value = Number(match.groups.value);

    if (canonicalField === undefined) return;

    const candidateToken = {
      type: "primitive",
      field: canonicalField,
      operator: match.groups.operator,
      value,
    } as const satisfies HardFilter;

    if (!tokenExists(tokens, candidateToken))
      tokens.push({
        id: crypto.randomUUID(),
        ...candidateToken,
      });
  });

  // Remove matched patterns from the input text and normalize whitespace
  const currentInput = input
    .replaceAll(primitiveRegex, "")
    .replace(/\s{2,}/g, " ");

  return {
    currentInput,
    tokens,
  };
}

function parseMasterData(
  input: string,
  masterData: PreparedMasterData,
  currentTokens: readonly SearchToken[],
): SearchState {
  let tokens = currentTokens;
  let currentInput = input;

  // Find explicit (category:name) patterns

  const matches = [...input.matchAll(masterDataFieldRegex)];

  for (const match of matches) {
    if (match.groups === undefined) continue;
    const field = match.groups.field.toLowerCase();
    if (!isMasterDataField(field)) continue;

    const valueStart = match.index + match[0].length;
    const remainingText = input.slice(valueStart).toLowerCase();
    const foundValue = masterData[FIELD_TO_CATEGORY[field]].find(
      (obj) =>
        remainingText.startsWith(obj.normalizedName) &&
        isSeparator(remainingText[obj.normalizedName.length]),
    );

    if (foundValue) {
      tokens = insertMetadataToken(tokens, field, foundValue);
      const consumedLength = match[0].length + foundValue.normalizedName.length;
      currentInput = clipMetadataInput(
        currentInput,
        match.index,
        consumedLength,
      );

      // One type: value commit at a time
      break;
    }
  }

  return {
    currentInput,
    tokens,
  };
}
