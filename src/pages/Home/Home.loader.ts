import type { AppLoaderArgs } from "../../app/routerContext";
import { requireActiveUser } from "../../app/routerGuards";
import { getItems } from "../../features/inventory/inventoryService";

export async function homePageLoader({ context }: AppLoaderArgs) {
  requireActiveUser(context);

  return {
    recentItemsPromise: getItems({ limit: 5 }),
  };
}
