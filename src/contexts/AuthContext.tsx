import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { supabase } from "@/lib/supabaseClient";
import { User } from "@supabase/supabase-js";

type Role = "super_admin" | "school_admin";

interface Profile {
  id: string;
  email: string;
  role: Role;
  school_id?: string;
}

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  roles: Role[];
  loading: boolean;
  login: (email: string, password: string) => Promise<any>; // ✅ ADD
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch profile
const fetchProfile = async (userId: string): Promise<Profile | null> => {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", userId) // ✅ IMPORTANT FIX
    .single(); // 🔥 VERY IMPORTANT

  if (error) {
    console.error(error);
    return null;
  }

  return data as Profile;
};

  // 🔹 Centralized auth handler (DRY)
  const handleUser = async (currentUser: User | null) => {
  setUser(currentUser);

  if (!currentUser) {
    setProfile(null);
    setRoles([]);
    return;
  }

  try {
    const profileData = await fetchProfile(currentUser.id);
    setProfile(profileData);

    if (profileData?.role) {
      setRoles([profileData.role]);
    } else {
      setRoles([]);
    }
  } catch (err) {
    console.error("Profile fetch failed:", err);
    setProfile(null);
    setRoles([]);
  }
};

  // 🔹 Initialize auth (better than getUser)
  const initAuth = async () => {
    try {
      setLoading(true);

      const { data, error } = await supabase.auth.getSession();

      if (error) {
        console.error("Session error:", error);
      }

      const session = data.session;
      await handleUser(session?.user ?? null);
    } catch (err) {
      console.error("Init auth failed:", err);
    } finally {
      setLoading(false); // 🔥 ALWAYS RUNS
    }
  };

  const login = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw error;
  }

  localStorage.setItem("lastEmail", email);

  return data;
};

  // 🔹 Logout
const logout = async () => {
  try {
    setLoading(true);

    // 🔥 Sign out from Supabase
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Supabase logout error:", error);
    }

    // 🔥 Clear local state immediately
    setUser(null);
    setProfile(null);
    setRoles([]);

    // 🔥 Clear any stored data
    localStorage.removeItem("lastEmail");

    // 🔥 Optional: clear all storage if needed
    // localStorage.clear();

    // 🔥 Force redirect to login
    window.location.href = "/login";
  } catch (err) {
    console.error("Logout error:", err);
  } finally {
    setLoading(false);
  }
};

  // 🔹 Refresh profile
  const refreshProfile = async () => {
    if (!user) return;

    const profileData = await fetchProfile(user.id);
    setProfile(profileData);

    if (profileData?.role) {
      setRoles([profileData.role]);
    }
  };

  // 🔹 Auth listener
  useEffect(() => {
    let mounted = true;

    const setup = async () => {
      await initAuth();

      const { data: listener } = supabase.auth.onAuthStateChange(
        async (_event, session) => {
          if (!mounted) return;

          try {
            await handleUser(session?.user ?? null);
          } catch (err) {
            console.error("Auth change error:", err);
          } finally {
            setLoading(false); // 🔥 CRITICAL FIX
          }
        }
      );

      return () => {
        mounted = false;
        listener.subscription.unsubscribe();
      };
    };

    setup();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        roles,
        loading,
        logout,
        refreshProfile,
        login, // ✅ ADD THIS
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// ✅ Hook
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};