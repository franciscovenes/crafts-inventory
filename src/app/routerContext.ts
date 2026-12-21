import { createContext } from "react-router-dom";
import type { AuthUser } from "../features/auth/authService";

export const authContext = createContext<AuthUser | null>();
