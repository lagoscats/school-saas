import { supabase } from "@/lib/supabaseClient";

// 📊 Get dashboard stats
export const getDashboardStats = async () => {
  const [{ count: schools }, { count: users }] = await Promise.all([
    supabase.from("schools").select("*", { count: "exact", head: true }),
    supabase.from("profiles").select("*", { count: "exact", head: true }),
  ]);

  return {
    schools: schools || 0,
    users: users || 0,
  };
};

// 🏫 Get recent schools
export const getRecentSchools = async () => {
  const { data, error } = await supabase
    .from("schools")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(5);

  if (error) {
    console.error(error);
    return [];
  }

  return data;
};

// 👥 Get recent users
export const getRecentUsers = async () => {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(5);

  if (error) {
    console.error(error);
    return [];
  }

  return data;
};