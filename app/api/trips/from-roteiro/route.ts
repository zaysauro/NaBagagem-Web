import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/neon/auth";
import { transaction } from "@/lib/neon/db";
import { persistTripImport } from "@/lib/trip-import";
import { getRoteiro } from "@/lib/content/roteiros";
import { roteiroToTrip } from "@/lib/content/roteiro-trip";

const validDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && Number.isFinite(Date.parse(v)) && new Date(v).toISOString().slice(0, 10) === v;
export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Entre na sua conta para usar o roteiro." }, { status: 401 });
  const body = await request.json().catch(() => null);
  const roteiro = typeof body?.slug === "string" ? getRoteiro(body.slug) : undefined;
  if (!roteiro) return NextResponse.json({ error: "Roteiro não encontrado." }, { status: 404 });
  const start = body.start_date || null;
  if (start !== null && (typeof start !== "string" || !validDate(start))) return NextResponse.json({ error: "Informe uma data válida." }, { status: 400 });
  try {
    const trip = await transaction((client) => persistTripImport(client, user.id, roteiroToTrip(roteiro, start)));
    return NextResponse.json({ trip_id: trip.id }, { status: 201 });
  } catch { return NextResponse.json({ error: "Não foi possível salvar o roteiro. Tente de novo." }, { status: 500 }); }
}
