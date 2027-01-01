import Link from "next/link";
import { cache } from "react";
import { notFound } from "next/navigation";
import { PublicShell, publicStyles as s } from "@/app/components/public/shell";
import ShareBar from "@/app/components/public/share-bar";
import { createClient } from "@/lib/supabase/server";
import { absolute, breadcrumb, jsonLd, pageMeta } from "@/lib/site";
import CopyTrip from "./copy-trip";

type Props = { params: Promise<{ id: string }> };
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const loadTrip = cache(async (id: string) => {
  if (!UUID.test(id)) return null;
  const { data } = await (await createClient()).from("trips").select("id,user_id,title,description,cover_url,start_date,end_date").eq("id", id).eq("is_public", true).maybeSingle();
  return data;
});
const br = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("pt-BR", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" });

export async function generateMetadata({ params }: Props) {
  const trip = await loadTrip((await params).id);
  if (!trip) return { title: "Roteiro não encontrado", robots: { index: false } };
  return pageMeta({ title: trip.title, description: trip.description || "Roteiro de viagem publicado no NaBagagem.", path: "/viagem/" + trip.id, image: trip.cover_url || "/og?t=home", type: "article" });
}

export default async function PublicTrip({ params }: Props) {
  const trip = await loadTrip((await params).id); if (!trip) notFound();
  const db = await createClient();
  // Mostra só o que a cópia pública já entrega: título, dia e horário. Reservas e endereços ficam de fora.
  const [{ data: profile }, { data: locations }, { data: events }] = await Promise.all([
    db.from("profiles").select("display_name,username").eq("id", trip.user_id).maybeSingle(),
    db.from("trip_locations").select("id,name,city,country,notes,order_index").eq("trip_id", trip.id).order("order_index", { ascending: true }),
    db.from("trip_events").select("id,title,start_time,day_index,order_index").eq("trip_id", trip.id).order("day_index", { ascending: true }).order("order_index", { ascending: true }),
  ]);
  const days = new Map<number, any[]>();
  for (const e of events || []) days.set(e.day_index, [...(days.get(e.day_index) || []), e]);
  const author = profile?.display_name || "Viajante", path = "/viagem/" + trip.id;
  return <PublicShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd([breadcrumb([["Início", "/"], ["Comunidade", "/descoberta"], [trip.title, path]]), { "@context": "https://schema.org", "@type": "TouristTrip", name: trip.title, ...(trip.description ? { description: trip.description } : {}), url: absolute(path), itinerary: { "@type": "ItemList", itemListElement: (locations || []).map((l: any, i: number) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Place", name: l.name } })) } }])} />
    <article className={s.wrap} style={{ paddingBottom: 80 }}>
      <nav className={s.crumbs} aria-label="Você está em" style={{ paddingTop: 14 }}><Link href="/descoberta">Comunidade</Link> / {trip.title}</nav>
      <header style={{ maxWidth: 820, paddingBottom: 44 }}>
        <h1>{trip.title}</h1>
        <p style={{ margin: "18px 0" }}>Por <Link href={"/perfil/" + (profile?.username || trip.user_id)}>{author}</Link>{trip.start_date && `, ${br(trip.start_date)}`}{trip.end_date && trip.end_date !== trip.start_date && ` a ${br(trip.end_date)}`}</p>
        {trip.description && <p className={s.lead}>{trip.description}</p>}
        <div className={s.actions} style={{ margin: "26px 0 14px" }}><CopyTrip id={trip.id} /></div>
        <ShareBar url={path} text={`Olha esse roteiro: ${trip.title}`} />
      </header>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {trip.cover_url && <img src={trip.cover_url} alt="" className={s.cover} style={{ aspectRatio: "21/9" }} />}
      {[...days].map(([day, list]) => <section key={day} className={s.day}><h2>Dia {day}</h2><ol>{list.map((e) => <li key={e.id}><time>{e.start_time?.slice(0, 5) || ""}</time><h3>{e.title}</h3></li>)}</ol></section>)}
      <section className={s.day}><h2>Lugares do roteiro</h2>{locations?.length ? <ol>{locations.map((l: any, i: number) => <li key={l.id}><span>{i + 1}</span><div><h3>{l.name}</h3><p>{[l.city, l.country].filter(Boolean).join(", ")}</p>{l.notes && <p>{l.notes}</p>}</div></li>)}</ol> : <p>Este roteiro ainda não tem lugares publicados.</p>}</section>
    </article>
  </PublicShell>;
}
