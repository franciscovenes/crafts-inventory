import type { AppLoaderArgs } from "../../app/routerContext";
import { requireActiveUser } from "../../app/routerGuards";
import { parseSearchPayload } from "../../features/inventory/components/SearchItems/searchSchema";
import { searchItems } from "../../features/inventory/components/SearchItems/searchService";
import { getItems } from "../../features/inventory/inventoryService";
import { getMasterDataPromise } from "../../features/master-data/masterDataLoaders";

const INVENTORY_PAGE_SIZE = 5;

export function inventoryLoader({ request, context }: AppLoaderArgs) {
  requireActiveUser(context);

  const url = new URL(request.url);
  const page = Number(url.searchParams.get("page")) || 1;

  const searchPayload = parseSearchPayload(url.searchParams);

  const dataPromise = searchPayload
    ? searchItems({
        searchPayload,
        page,
        pageSize: INVENTORY_PAGE_SIZE,
      })
    : getItems({
        page,
        pageSize: INVENTORY_PAGE_SIZE,
      });
  return {
    pageSize: INVENTORY_PAGE_SIZE,
    dataPromise,
    masterDataPromise: getMasterDataPromise(),
  };
}
