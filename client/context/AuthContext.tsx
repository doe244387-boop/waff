import { createContext, useContext, useMemo, useState } from "react";

type User = {
  name: string;
  isAdmin: boolean;
};

type AuthContextValue = {
  isAuthed: boolean;
  user: User | null;
  signIn: (user: User) => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({
  children,
  initialAuthed,
}: {
  children: React.ReactNode;
  initialAuthed?: boolean;
}) {
  const [isAuthed, setIsAuthed] = useState<boolean>(Boolean(initialAuthed));
  const [user, setUser] = useState<User | null>(null);

  const signIn = (userData: User) => {
    setUser(userData);
    setIsAuthed(true);
  };
  
  const signOut = () => {
    setUser(null);
    setIsAuthed(false);
  };

  const value = useMemo(() => ({ isAuthed, user, signIn, signOut }), [isAuthed, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
