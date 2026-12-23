import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  getCurrentUser,
  loginUser,
  logoutUser,
} from "../services/auth.service";

import type { User } from "../types/auth.types";

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Tracks newer authentication operations.
  const authGeneration = useRef(0);

  // Restore existing session
  useEffect(() => {
    const restoreSession = async () => {
      const generation = authGeneration.current;

      try {
        const currentUser = await getCurrentUser();

        if (generation === authGeneration.current) {
          setUser(currentUser);
        }
      } catch {
        if (generation === authGeneration.current) {
          setUser(null);
        }
      } finally {
        if (generation === authGeneration.current) {
          setIsLoading(false);
        }
      }
    };

    restoreSession();
  }, []);

  // Login
  const login = async (email: string, password: string) => {
    const generation = ++authGeneration.current;

    try {
      await loginUser({ email, password });

      const currentUser = await getCurrentUser();

      if (generation === authGeneration.current) {
        setUser(currentUser);
      }
    } finally {
      if (generation === authGeneration.current) {
        setIsLoading(false);
      }
    }
  };

  // Logout
  const logout = async () => {
    const generation = ++authGeneration.current;

    await logoutUser();

    if (generation === authGeneration.current) {
      setUser(null);
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: user !== null,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};
