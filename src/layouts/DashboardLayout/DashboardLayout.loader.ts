import type { AppLoaderArgs } from "../../app/routerContext";
import { requireActiveUser } from "../../app/routerGuards";

export function dashboardLayoutLoader({ context }: AppLoaderArgs) {
  requireActiveUser(context);
}
