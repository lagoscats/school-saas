// hooks/useSchool.ts
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export const useSchool = (slug: string | undefined) => {
  const [school, setSchool] = useState(null);

  useEffect(() => {
    const fetchSchool = async () => {
      const { data } = await supabase
        .from("schools")
        .select("*")
        .eq("slug", slug)
        .single();

      setSchool(data);
    };

    if (slug) fetchSchool();
  }, [slug]);

  return school;
};