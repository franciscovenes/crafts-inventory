import { createContext } from "react";
import type { AuthUser, LoginResult } from "./authService";
import type { LoginPayload } from "./validation/loginSchema";

export const AuthenticationContext = createContext<{
  currentUser: AuthUser | null;
  loginUser: (payload: LoginPayload) => Promise<LoginResult>;
  logoutUser: () => Promise<void>;
} | null>(null);
