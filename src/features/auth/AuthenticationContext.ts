import { createContext } from "react";
import type { getAuthMe, signInWithEmail } from "./authService";
import type { LoginPayload } from "./validation/loginSchema";

export type CurrentUser = Awaited<ReturnType<typeof getAuthMe>>;
type LoginError = Awaited<ReturnType<typeof signInWithEmail>>["error"];
type LoginUser = { success: true } | { success: false; error: LoginError };
type LoginUserFunction = (payload: LoginPayload) => Promise<LoginUser>;

export const AuthenticationContext = createContext<{
  currentUser: CurrentUser;
  loginUser: LoginUserFunction;
  logoutUser: () => Promise<void>;
  isLoading: boolean;
} | null>(null);
