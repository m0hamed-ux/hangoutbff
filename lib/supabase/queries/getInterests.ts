import { supabase } from "../supabase";

const getInterests = async (): Promise<string[]> => {
  const { data, error } = await supabase
    .from("interests")
    .select("category_name")
    .order("category_name", { ascending: true });

  if (error) {
    console.error("Error fetching interests:", error);
    return [];
  }

  return data?.map((i) => i.category_name) ?? [];
};

export default getInterests;
