import type { AppLoaderArgs } from "../../app/routerContext";
import { requireActiveUser, requireAdmin } from "../../app/routerGuards";
import { getMasterDataPromise } from "../../features/master-data/masterDataLoaders";

export async function masterDataPageLoader({ context }: AppLoaderArgs) {
  const user = requireActiveUser(context);

  requireAdmin(user);

  return {
    masterData: await getMasterDataPromise(),
  };
}
