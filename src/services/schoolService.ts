import { supabase } from "@/lib/supabaseClient";

export const createSchool = async (data: {
  name: string;
  address: string;
  phone: string;
}) => {
  const { data: result, error } = await supabase
    .from("schools")
    .insert([data])
    .select();

  if (error) throw error;
  return result;
};