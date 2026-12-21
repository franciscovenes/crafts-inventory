import { createContext } from "react-router-dom";
import type { CurrentUser } from "../features/auth/AuthenticationContext";

export const authContext = createContext<CurrentUser>();
