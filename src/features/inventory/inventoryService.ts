import type { Tables } from "../../lib/database.types";
import { supabase } from "../../lib/supabase";
import type { ItemPayload } from "./validation/itemSchema";

export type InventoryItem = Omit<Tables<"items">, "search_vector"> & {
  model: Tables<"models">["name"];
  type: Tables<"types">["name"];
  artisan: Tables<"artisans">["name"];
  state: Tables<"states">["name"];
  condition: Tables<"conditions">["name"];
  colors: Tables<"colors">[];
};

export type InventoryListItem = Pick<
  InventoryItem,
  "id" | "price" | "model" | "type" | "artisan" | "state"
>;

export type InventoryPage = {
  items: InventoryListItem[];
  total: number | null;
};

// Get items in the database, with pagination

export async function getItems({
  limit,
  page,
  pageSize,
}: {
  limit?: number;
  page?: number;
  pageSize?: number;
} = {}): Promise<InventoryPage> {
  let query = supabase
    .from("items")
    .select(
      `
      id,
      price,
      models (
      name
      ),
      types (
      name
      ),
      artisans (
      name
      ),
      states (
      name
      )
      `,
      { count: page ? "exact" : undefined },
    )
    .order("created_at", { ascending: false });

  if (page && pageSize) {
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;
    query = query.range(from, to);
  } else if (limit) {
    query = query.limit(limit);
  }

  const { data, error, count: total } = await query;

  if (error) {
    throw new Error(error.message);
  }

  const items = data.map(({ id, models, types, artisans, states, price }) => ({
    id,
    model: models.name,
    type: types.name,
    artisan: artisans.name,
    state: states.name,
    price,
  }));

  return { items, total };
}

// Get item details by id

export async function getItemById(id: number): Promise<InventoryItem | null> {
  const { data, error } = await supabase
    .from("items")
    .select(
      `
      id,
      model_id,
      type_id,
      artisan_id,
      state_id,
      condition_id,
      price,
      length_cm,
      width_cm,
      production_hours,
      location,
      created_at,
      updated_at,
      models(name),
      types(name),
      artisans(name),
      states(name),
      conditions(name),
      item_colors(
        colors(*)
      )
      `,
    )
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    return null;
  }

  const { models, types, artisans, states, conditions, item_colors, ...rest } =
    data;

  return {
    ...rest,
    model: models.name,
    type: types.name,
    artisan: artisans.name,
    state: states.name,
    condition: conditions.name,
    colors: item_colors.map(({ colors }) => colors),
  };
}

// Update item by id

export async function updateItemById(
  id: number,
  validatedData: ItemPayload,
): Promise<void> {
  const { colors, ...itemData } = validatedData;

  const { error } = await supabase.rpc("update_item", {
    p_item_id: id,
    p_item: {
      ...itemData,
      color_ids: colors.map((color) => color.id),
    },
  });

  if (error) {
    throw error;
  }
}

// Insert new item in the database

export async function insertItem(validatedData: ItemPayload): Promise<number> {
  const { colors, ...itemData } = validatedData;
  const { data: insertedId, error } = await supabase.rpc("create_item", {
    p_item: {
      ...itemData,
      color_ids: colors.map((color) => color.id),
    },
  });

  if (error) {
    throw error;
  }

  return insertedId;
}
