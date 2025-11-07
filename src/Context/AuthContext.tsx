import React, { useState, useContext } from "react";
import type { ReactNode } from "react";

interface AuthContextType {
  isLoggedIn: boolean | null;
  setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean | null>>;
  authUser: unknown | null;
  setAuthUser: React.Dispatch<React.SetStateAction<unknown | null>>;
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within ProviderContext");
  }
  return context;
}

interface ProviderProps {
  children: ReactNode;
}

export function ProviderContext({ children }: ProviderProps) {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [authUser, setAuthUser] = useState<unknown | null>(null);

  const value: AuthContextType = { isLoggedIn, setIsLoggedIn, authUser, setAuthUser };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
 