import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

// Reuse your components
import SchoolHero from "@/components/schools/SchoolHero";
import SchoolFeaturesSection from "@/components/schools/SchoolFeaturesSection";
import SchoolCTASection from "@/components/schools/SchoolCTASection";
import SchoolFooter from "@/components/schools/SchoolFooter";

// ✅ Define proper type
type School = {
  id: string;
  name: string;
  address: string;
  phone: string;
  type: string;
  hero_image?: string;
  state?: string;
  slug?: string;
};

const SchoolWebsite = () => {
  const { slug } = useParams<{ slug: string }>();

  const [school, setSchool] = useState<School | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSchool = async () => {
      if (!slug) return;

      setLoading(true);

      const { data, error } = await supabase
        .from("schools")
        .select("*")
        .eq("slug", slug)
        .single();

      if (error) {
        console.error("Fetch school error:", error);
        setSchool(null);
      } else {
        setSchool(data as School);
      }

      setLoading(false);
    };

    fetchSchool();
  }, [slug]);

  if (loading) return <div className="p-6">Loading...</div>;

  if (!school) return <div className="p-6">School not found</div>;

  return (
    <div>
      <SchoolHero school={school} />
      <SchoolFeaturesSection school={school} />
      <SchoolCTASection school={school} />
      <SchoolFooter school={school} />
    </div>
  );
};

export default SchoolWebsite;