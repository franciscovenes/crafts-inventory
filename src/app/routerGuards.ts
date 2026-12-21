import { redirect, RouterContextProvider } from "react-router-dom";
import { authContext } from "./routerContext";

export function requireActiveUser(context: RouterContextProvider) {
  const user = context.get(authContext);

  if (!user?.active) {
    throw redirect("/login");
  }

  return user;
}
