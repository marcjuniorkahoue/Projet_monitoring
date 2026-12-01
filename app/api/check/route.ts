import { NextResponse } from "next/server";
import { lancerTests } from "@/lib/probe";

// Évite que la fonction soit coupée trop tôt : le test dure jusqu'à 8 secondes
export const maxDuration = 30;

export async function GET(req: Request) {
  const url = new URL(req.url);

  // La clé peut venir de l'adresse (?key=...) ou d'un en-tête (Authorization: Bearer ...)
  const cle =
    url.searchParams.get("key") ??
    req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ??
    null;

  if (!process.env.API_KEY || cle !== process.env.API_KEY) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const resultats = await lancerTests();
  return NextResponse.json({ ok: true, resultats });
}