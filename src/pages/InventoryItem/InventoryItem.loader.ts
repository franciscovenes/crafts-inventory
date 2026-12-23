import { redirect } from "react-router-dom";
import type { AppLoaderArgs } from "../../app/routerContext";
import { requireActiveUser } from "../../app/routerGuards";
import { getItemById } from "../../features/inventory/inventoryService";
import { getItemMasterDataPromise } from "../../features/master-data/masterDataLoaders";

export async function inventoryItemLoader({ params, context }: AppLoaderArgs) {
  requireActiveUser(context);

  const { id } = params;

  if (!/^\d+$/.test(id ?? "")) {
    throw redirect("/not-found");
  }

  const numberId = Number(id);
  const item = await getItemById(numberId);

  if (!item) {
    throw redirect("/not-found");
  }
  return {
    item,
    masterDataPromise: getItemMasterDataPromise(item),
    id: numberId,
  };
}
