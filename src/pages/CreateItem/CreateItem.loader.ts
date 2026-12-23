import type { AppLoaderArgs } from "../../app/routerContext";
import { requireActiveUser } from "../../app/routerGuards";
import { getActiveMasterDataPromise } from "../../features/master-data/masterDataLoaders";

export async function createItemLoader({ context }: AppLoaderArgs) {
  requireActiveUser(context);
  return {
    masterData: await getActiveMasterDataPromise(),
  };
}
