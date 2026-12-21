import * as z from "zod";
import { CATEGORY_TO_FIELD, PRIMITIVE_FIELDS } from "./parser/constants";

export const searchPayloadSchema = z.object({
  hardFilters: z.array(
    z.discriminatedUnion("type", [
      z.object({
        operator: z.enum([">=", "<=", "<", ">", "="]),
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
