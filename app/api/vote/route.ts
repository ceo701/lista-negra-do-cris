import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { id } = body;

  if (!id) {
    return NextResponse.json({ error: "ID é obrigatório." }, { status: 400 });
  }

  // Busca o item atual
  const { data: item, error: fetchError } = await supabase
    .from("items")
    .select("likes")
    .eq("id", id)
    .single();

  if (fetchError || !item) {
    return NextResponse.json({ error: "Item não encontrado." }, { status: 404 });
  }

  // Incrementa os likes
  const { data, error } = await supabase
    .from("items")
    .update({ likes: item.likes + 1 })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}
