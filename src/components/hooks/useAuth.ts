import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import { supabase } from "@/lib/supabaseClient";

type User = {
  id: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  roles: string[];
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [roles, setRoles] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch roles from DB
  const fetchRoles = async (userId: string) => {
    const { data, error } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .single();

    if (error) {
      console.error("Error fetching roles:", error);
      return [];
    }

    return data?.role ? [data.role] : [];
  };

  // ✅ Restore session on load
  useEffect(() => {
    const initAuth = async () => {
      setLoading(true);

      const { data } = await supabase.auth.getSession();

      const sessionUser = data.session?.user;

      if (sessionUser) {
        setUser({
          id: sessionUser.id,
          email: sessionUser.email || "",
        });

        const userRoles = await fetchRoles(sessionUser.id);
        setRoles(userRoles);
      }

      setLoading(false);
    };

    initAuth();

    // ✅ Listen for auth changes
    const { data: listener } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        const sessionUser = session?.user;

        if (sessionUser) {
          setUser({
            id: sessionUser.id,
            email: sessionUser.email || "",
          });

          const userRoles = await fetchRoles(sessionUser.id);
          setRoles(userRoles);
        } else {
          setUser(null);
          setRoles([]);
        }
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  // ✅ LOGIN
  const login = async (email: string, password: string) => {
    setLoading(true);

    const { error, data } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setLoading(false);
      throw error;
    }

    const sessionUser = data.user;

    if (sessionUser) {
      setUser({
        id: sessionUser.id,
        email: sessionUser.email || "",
      });

      const userRoles = await fetchRoles(sessionUser.id);
      setRoles(userRoles);
    }

    setLoading(false);
  };

  // ✅ LOGOUT
  const logout = async () => {
    setLoading(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout error:", error);
    }

    setUser(null);
    setRoles([]);

    setLoading(false);
  };

  return (
    <AuthContext.Provider
      value={{ user, roles, loading, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// ✅ Hook
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};