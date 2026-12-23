export const PRIMITIVE_FIELDS = {
  price: {
    aliases: ["price"],
  },

  width: {
    aliases: ["width"],
  },

  length: {
    aliases: ["length"],
  },

  production_hours: {
    aliases: ["production_hours", "hours"],
  },
} as const;

type PrimitiveFields = typeof PRIMITIVE_FIELDS;
type PrimitiveField = keyof PrimitiveFields;
type PrimitiveFieldAliasMap = Partial<Record<string, PrimitiveField>>;
type CategoryToField = typeof CATEGORY_TO_FIELD;
type Category = keyof CategoryToField;
export type MasterDataField = CategoryToField[Category];
type FieldToCategory = { [K in Category as CategoryToField[K]]: K };

// Normalization object that maps aliases to their corresponding canonical field

export const primitiveFieldAliasMap: PrimitiveFieldAliasMap =
  Object.fromEntries(
    (Object.keys(PRIMITIVE_FIELDS) as PrimitiveField[]).flatMap((field) =>
      PRIMITIVE_FIELDS[field].aliases.map((alias) => [alias, field]),
    ),
  );

// Create an aliases list for the regex pattern so the user can use different names. Example: hours and production_hours are both matched
const primitiveFieldAliases = Object.keys(primitiveFieldAliasMap);

// Order aliases by decreasing length to avoid partial matches when one alias is a prefix of a longer one

const fieldPattern = primitiveFieldAliases
  .sort((a, b) => b.length - a.length)
  .join("|");

// Order operators from most to least encompassing
export const OPERATORS = [">=", "<=", "<", ">", "="] as const;
export type Operator = (typeof OPERATORS)[number];
const operatorPattern = OPERATORS.join("|");

// Search pattern for primitives
export const primitiveRegex = new RegExp(
  `\\b(?<field>${fieldPattern})` +
    `\\s*` +
    `(?<operator>${operatorPattern})` +
    `\\s*` +
    `(?<value>\\d+(?:\\.\\d+)?)`,
  "gi",
);

// Consumption order for master data categories
export const CATEGORY_PRECEDENCE = [
  "models",
  "types",
  "artisans",
  "conditions",
  "states",
  "colors",
] as const satisfies readonly Category[];

export const CATEGORY_TO_FIELD = {
  models: "model",
  types: "type",
  conditions: "condition",
  states: "state",
  colors: "color",
  artisans: "artisan",
} as const;

export const FIELD_TO_CATEGORY = Object.fromEntries(
  Object.entries(CATEGORY_TO_FIELD).map(([category, field]) => [
    field,
    category,
  ]),
) as FieldToCategory;

const metaDataFieldPattern = CATEGORY_PRECEDENCE.map(
  (category) => CATEGORY_TO_FIELD[category],
).join("|");

export const masterDataFieldRegex = new RegExp(
  `(?<field>${metaDataFieldPattern}):`,
  "gi",
);

export function isOperator(operator: string): operator is Operator {
  const operators: readonly string[] = OPERATORS;
  return operators.includes(operator);
}

export function isMasterDataField(field: string): field is MasterDataField {
  return Object.hasOwn(FIELD_TO_CATEGORY, field);
}
