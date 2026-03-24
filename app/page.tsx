import { supabase, type Item } from "@/lib/supabase";
import MainContent from "@/components/MainContent";

async function getItems(): Promise<Item[]> {
  try {
    const { data, error } = await supabase
      .from("items")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Supabase error:", error);
      return [];
    }

    return data || [];
  } catch {
    return [];
  }
}

export default async function Home() {
  const items = await getItems();

  return <MainContent initialItems={items} />;
}

export const revalidate = 60; // revalidate every 60s
