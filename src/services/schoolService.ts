import { supabase } from "@/lib/supabaseClient";

export const getSchools = async () => {
  const { data, error } = await supabase.from("schools").select("*");

  if (error) throw error;
  return data;
};

export const createSchool = async (school: any) => {
  const { data, error } = await supabase
    .from("schools")
    .insert([school])
    .select();

  if (error) throw error;
  return data;
};

export const updateSchool = async (id: string, updates: any) => {
  const { data, error } = await supabase
    .from("schools")
    .update(updates)
    .eq("id", id)
    .select();

  if (error) throw error;
  return data;
};

export const deleteSchool = async (id: string) => {
  const { error } = await supabase.from("schools").delete().eq("id", id);

  if (error) throw error;
};