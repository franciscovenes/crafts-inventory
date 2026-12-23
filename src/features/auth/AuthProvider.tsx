import { useState, useEffect } from "react";
import {
  signInWithEmail,
  signOut,
  subscribeToAuthChanges,
  type AuthUser,
} from "./authService";
import { AuthenticationContext } from "./AuthenticationContext";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges((user) => {
      setCurrentUser(user);
      setIsLoading(false);
    });

    return unsubscribe;
  }, []);

  if (isLoading) return <p>Loading...</p>;

  return (
    <AuthenticationContext
      value={{
        currentUser,
        loginUser: signInWithEmail,
        logoutUser: signOut,
      }}
    >
      {children}
    </AuthenticationContext>
  );
}
