import { redirect, type RouterContextProvider } from "react-router-dom";
import { authContext } from "./routerContext";
import type { AuthUser } from "../features/auth/authService";

export function requireActiveUser(context: RouterContextProvider) {
  const user = context.get(authContext);

  if (!user?.active) {
    throw redirect("/login");
  }

  return user;
}

export function requireAdmin(user: AuthUser): void {
  if (user.role !== "admin") {
    throw redirect("/");
  }
}
