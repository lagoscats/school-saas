export type School = {
  id: string;
  name: string;
  address: string;
  phone: string;
  type: string;

  hero_image?: string;
  hero_title?: string;
  hero_subtitle?: string;

  state?: string;
  slug?: string;

  // 🔥 Optional UI fields (very powerful)
  logo_url?: string;
  primary_color?: string;
};