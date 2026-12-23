import { supabase } from "../../lib/supabase";
import type { Tables } from "../../lib/database.types";
import type { MasterDataTable, MasterDataCategory } from "./constants";

export async function getAll<T extends MasterDataTable>(table: T) {
  const { data, error } = await supabase.from(table).select("*").order("name");

  if (error) throw new Error(error.message);

  return data;
}

export async function getActive<T extends MasterDataTable>(table: T) {
  const { data, error } = await supabase
    .from(table)
    .select("*")
    .is("active", true)
    .order("name");

  if (error) throw new Error(error.message);

  return data;
}

export async function getActiveIncludingId<T extends MasterDataTable>(
  table: T,
  id: number,
) {
  const { data, error } = await supabase
    .from(table)
    .select("*")
    .or(`active.eq.true, id.eq.${id}`)
    .order("name");

  if (error) throw new Error(error.message);

  return data;
}

export async function getActiveColorsIncludingItemColors(
  itemId: number,
): Promise<Tables<"colors">[]> {
  // Get color ids assigned to the item
  const { data: itemColors, error: itemColorsError } = await supabase
    .from("item_colors")
    .select("color_id")
    .eq("item_id", itemId);

  if (itemColorsError) throw new Error(itemColorsError.message);

  const colorIds = itemColors.map(({ color_id }) => color_id);

  let query = supabase.from("colors").select("*").order("name");

  if (colorIds.length > 0) {
    query = query.or(`active.eq.true, id.in.(${colorIds.join(",")})`);
  } else {
    query = query.eq("active", true);
  }

  const { data, error } = await query;

  if (error) throw new Error(error.message);

  return data;
}

export async function insertMasterData(
  category: MasterDataCategory,
  payload: string,
): Promise<boolean> {
  const { data, error } = await supabase.rpc("create_masterdata", {
    p_category: category,
    p_payload: payload,
  });

  if (error) throw new Error(error.message);
  return data;
}

export async function toggleMasterDataActivation(
  category: MasterDataCategory,
  id: number,
): Promise<void> {
  const { error } = await supabase.rpc("update_masterdata", {
    p_category: category,
    p_id: id,
  });

  if (error) throw new Error(error.message);
}
