import {
  createBrowserRouter,
  redirect,
  RouterContextProvider,
} from "react-router-dom";
import { authContext } from "./routerContext";
import Home from "../pages/Home/Home";
import DashboardLayout from "../layouts/DashboardLayout/DashboardLayout";
import AppLayout from "../layouts/AppLayout/AppLayout";
import { getItems, getItemById } from "../features/inventory/inventoryService";
import {
  getMasterDataPromise,
  getActiveMasterDataPromise,
  getItemMasterDataPromise,
} from "../features/master-data/masterDataLoaders";
import { searchItems } from "../features/inventory/components/SearchItems/searchService";
import { getAuthMe } from "../features/auth/authService";
import { requireActiveUser } from "./routerGuards";
import { searchPayloadSchema } from "../features/inventory/components/SearchItems/searchSchema";

const INVENTORY_PAGE_SIZE = 5;

type AppLoaderArgs = {
  context: RouterContextProvider;
};

export const router = createBrowserRouter(
  [
    {
      element: <AppLayout />,
      HydrateFallback: () => <p>Loading...</p>,
      children: [
        {
          element: <DashboardLayout />,
          loader: ({ context }: AppLoaderArgs) => {
            requireActiveUser(context);
          },
          children: [
            {
              path: "/",
              Component: Home,
              loader: ({ context }: AppLoaderArgs) => {
                requireActiveUser(context);

                return {
                  recentItemsPromise: getItems({ limit: 5 }),
                };
              },
            },
            {
              path: "inventory",
              lazy: async () => {
                const { default: Inventory } =
                  await import("../pages/Inventory/Inventory");
                return {
                  Component: Inventory,
                };
              },
              loader: ({ request, context }) => {
                requireActiveUser(context);

                const url = new URL(request.url);
                const page = Number(url.searchParams.get("page")) || 1;
                const search = url.searchParams.get("search");

                if (search !== null) {
                  const searchPayload = JSON.parse(search);

                  // Validate payload
                  const { success, data, error } =
                    searchPayloadSchema.safeParse(searchPayload);

                  if (!success) {
                    throw error;
                  }

                  return {
                    pageSize: INVENTORY_PAGE_SIZE,
                    dataPromise: searchItems({
                      data,
                      page,
                      pageSize: INVENTORY_PAGE_SIZE,
                    }),
                    masterDataPromise: getMasterDataPromise(),
                  };
                }

                return {
                  pageSize: INVENTORY_PAGE_SIZE,
                  dataPromise: getItems({
                    page,
                    pageSize: INVENTORY_PAGE_SIZE,
                  }),
                  masterDataPromise: getMasterDataPromise(),
                };
              },
            },
            {
              path: "inventory/:id",
              lazy: async () => {
                const { default: InventoryItem } =
                  await import("../pages/InventoryItem/InventoryItem");
                return { Component: InventoryItem };
              },
              loader: async ({ params, context }) => {
                requireActiveUser(context);

                const { id } = params;

                if (!/^\d+$/.test(id ?? "")) {
                  throw redirect("/not-found");
                }

                const itemPromise = getItemById(Number(id));
                const item = await itemPromise;

                if (!item) {
                  throw redirect("/not-found");
                }
                return {
                  itemPromise,
                  masterDataPromise: getItemMasterDataPromise(item),
                };
              },
            },
            {
              path: "create",
              lazy: async () => {
                const { default: CreateItem } =
                  await import("../pages/CreateItem/CreateItem");
                return {
                  Component: CreateItem,
                };
              },
              loader: async ({ context }: AppLoaderArgs) => {
                requireActiveUser(context);
                return {
                  masterData: await getActiveMasterDataPromise(),
                };
              },
            },
            {
              path: "admin",
              loader: ({ context }: AppLoaderArgs) => {
                const user = requireActiveUser(context);

                if (user.role !== "admin") {
                  throw redirect("/");
                }
              },
              children: [
                {
                  index: true,
                  loader: () => {
                    return redirect("/");
                  },
                },
                {
                  path: "master-data",
                  lazy: async () => {
                    const { default: MasterData } =
                      await import("../pages/MasterData/MasterData");
                    return { Component: MasterData };
                  },
                  loader: async ({ context }: AppLoaderArgs) => {
                    const user = requireActiveUser(context);

                    if (user.role !== "admin") {
                      throw redirect("/");
                    }

                    return {
                      masterData: await getMasterDataPromise(),
                    };
                  },
                },
              ],
            },
            {
              path: "*",
              lazy: async () => {
                const { default: NotFound } =
                  await import("../pages/NotFound/NotFound");

                return {
                  Component: NotFound,
                };
              },
            },
          ],
        },
        {
          path: "/login",
          lazy: async () => {
            const { default: Login } = await import("../pages/Login/Login");

            return {
              Component: Login,
            };
          },
          loader: ({ context }: AppLoaderArgs) => {
            const user = context.get(authContext);

            if (user?.active) {
              throw redirect("/");
            }
          },
        },
      ],
    },
  ],
  {
    async getContext() {
      const context = new RouterContextProvider();
      context.set(authContext, await getAuthMe());
      return context;
    },
  },
);
