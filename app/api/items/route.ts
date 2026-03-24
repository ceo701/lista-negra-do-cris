import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  const { data, error } = await supabase
    .from("items")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { texto, adicionado_por } = body;

  if (!texto || typeof texto !== "string" || texto.trim().length === 0) {
    return NextResponse.json({ error: "Texto é obrigatório." }, { status: 400 });
  }

  if (texto.trim().length > 280) {
    return NextResponse.json(
      { error: "Texto muito longo. Máximo 280 caracteres." },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from("items")
    .insert([
      {
        texto: texto.trim(),
        adicionado_por: adicionado_por?.trim() || null,
        likes: 0,
      },
    ])
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}
