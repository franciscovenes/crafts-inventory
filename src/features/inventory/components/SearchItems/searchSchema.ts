import * as z from "zod";
import {
  CATEGORY_TO_FIELD,
  OPERATORS,
  PRIMITIVE_FIELDS,
} from "./parser/constants";

export const searchPayloadSchema = z.object({
  hardFilters: z.array(
    z.discriminatedUnion("type", [
      z.object({
        operator: z.enum(OPERATORS),
        type: z.literal("primitive"),
        field: z.enum(
          Object.keys(PRIMITIVE_FIELDS) as [
            keyof typeof PRIMITIVE_FIELDS,
            ...(keyof typeof PRIMITIVE_FIELDS)[],
          ],
        ),
        value: z.number(),
      }),
      z.object({
        type: z.literal("masterData"),
        field: z.enum(CATEGORY_TO_FIELD),
        value: z.string(),
      }),
    ]),
  ),
  keywords: z.array(z.string()),
});

export type SearchPayload = z.infer<typeof searchPayloadSchema>;
export type HardFilter = SearchPayload["hardFilters"][number];
export type SearchField = HardFilter["field"];

export function parseSearchPayload(
  searchParams: URLSearchParams,
): SearchPayload | null {
  const rawSearch = searchParams.get("search");

  if (rawSearch === null) return null;

  let searchPayload: unknown;

  try {
    searchPayload = JSON.parse(rawSearch);
  } catch (error) {
    console.error(error);
    return null;
  }

  const { success, data, error } = searchPayloadSchema.safeParse(searchPayload);

  if (success) return data;

  console.error(error);
  return null;
}
