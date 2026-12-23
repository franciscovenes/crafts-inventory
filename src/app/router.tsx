import {
  createBrowserRouter,
  redirect,
  RouterContextProvider,
} from "react-router-dom";
import { authContext, type AppLoaderArgs } from "./routerContext";
import Home from "../pages/Home/Home";
import DashboardLayout from "../layouts/DashboardLayout/DashboardLayout";
import AppLayout from "../layouts/AppLayout/AppLayout";
import { getAuthMe } from "../features/auth/authService";
import { requireActiveUser, requireAdmin } from "./routerGuards";
import { homePageLoader } from "../pages/Home/Home.loader";
import { masterDataPageLoader } from "../pages/MasterData/MasterData.loader";
import { dashboardLayoutLoader } from "../layouts/DashboardLayout/DashboardLayout.loader";
import { inventoryLoader } from "../pages/Inventory/Inventory.loader";
import { inventoryItemLoader } from "../pages/InventoryItem/InventoryItem.loader";
import { createItemLoader } from "../pages/CreateItem/CreateItem.loader";

export const router = createBrowserRouter(
  [
    {
      element: <AppLayout />,
      HydrateFallback: () => <p>Loading...</p>,
      children: [
        {
          element: <DashboardLayout />,
          loader: dashboardLayoutLoader,
          children: [
            {
              path: "/",
              Component: Home,
              loader: homePageLoader,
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
              loader: inventoryLoader,
            },
            {
              path: "inventory/:id",
              lazy: async () => {
                const { default: InventoryItem } =
                  await import("../pages/InventoryItem/InventoryItem");
                return { Component: InventoryItem };
              },
              loader: inventoryItemLoader,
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
              loader: createItemLoader,
            },
            {
              path: "admin",
              loader: ({ context }: AppLoaderArgs) => {
                const user = requireActiveUser(context);

                requireAdmin(user);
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
                  loader: masterDataPageLoader,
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
