import { createContext, useContext } from "react";
import type { AuthUser, LoginResult } from "./authService";
import type { LoginPayload } from "./validation/loginSchema";

export const AuthenticationContext = createContext<{
  currentUser: AuthUser | null;
  loginUser: (payload: LoginPayload) => Promise<LoginResult>;
  logoutUser: () => Promise<void>;
} | null>(null);

export function useAuth() {
  const authContext = useContext(AuthenticationContext);

  if (authContext === null) {
    throw new Error(
      "useAuth was called outside AuthProvider. Make sure the component is rendered inside AuthProvider, which is added in AppProviders (src/app/providers.tsx).",
    );
  }
  return authContext;
}
