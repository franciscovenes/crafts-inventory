import {
  createContext,
  type LoaderFunctionArgs,
  type RouterContextProvider,
} from "react-router-dom";
import type { AuthUser } from "../features/auth/authService";

export const authContext = createContext<AuthUser | null>();

export type AppLoaderArgs = LoaderFunctionArgs<RouterContextProvider>;
