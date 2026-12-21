import type { User } from "@supabase/supabase-js";
import type { Tables } from "../../lib/database.types";
import { supabase } from "../../lib/supabase";
import type { LoginPayload } from "./validation/loginSchema";

export type AuthUser = Pick<Tables<"profiles">, "role" | "active"> & {
  displayName: Tables<"profiles">["display_name"];
  id: User["id"];
};

export async function getAuthMe(): Promise<AuthUser | null> {
  // check if an authenticated user session exists
  const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();

  if (sessionError) {
    throw sessionError;
  }

  if (sessionData.session) {
    const { id } = sessionData.session.user;

    const { data: profileData, error: profileError } = await supabase
      .from("profiles")
      .select(
        `
        display_name,
        role,
        active
        `,
      )
      .eq("id", id)
      .maybeSingle();

    if (profileError) {
      throw profileError;
    }

    if (profileData) {
      const { role, active, display_name } = profileData;
      return {
        id,
        role,
        active,
        displayName: display_name,
      };
    }
  }

  return null;
}

export type LoginError =
  | "invalid_credentials"
  | "invalid_account"
  | "inactive_account";

export type LoginResult =
  | { success: true }
  | { success: false; error: LoginError };

export async function signInWithEmail(
  payload: LoginPayload,
): Promise<LoginResult> {
  const { error } = await supabase.auth.signInWithPassword(payload);

  if (error) {
    if (error.code === "invalid_credentials") {
      return {
        success: false,
        error: "invalid_credentials",
      };
    }

    throw error;
  }

  const currentUser = await getAuthMe();

  if (!currentUser)
    return {
      success: false,
      error: "invalid_account",
    };

  if (!currentUser.active)
    return {
      success: false,
      error: "inactive_account",
    };

  return {
    success: true,
  };
}

export async function signOut(): Promise<void> {
  const { error } = await supabase.auth.signOut({ scope: "local" });

  if (error) {
    throw error;
  }
}

export function subscribeToAuthChanges(
  callback: (user: AuthUser | null) => void,
): () => void {
  const { data } = supabase.auth.onAuthStateChange((_event, _session) => {
    setTimeout(async () => {
      try {
        const result = await getAuthMe();
        callback(result);
      } catch (error) {
        console.error(error);
        callback(null);
      }
    }, 0);
  });

  return () => data.subscription.unsubscribe();
}
