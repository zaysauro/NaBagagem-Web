import type { TripImport } from "@/lib/trip-import";
import type { Roteiro } from "./roteiros";

const addDays = (date: string, days: number) => new Date(Date.parse(date + "T00:00:00Z") + days * 864e5).toISOString().slice(0, 10);
/** Converte um roteiro editorial no mesmo formato validado do importador de viagens. */
export function roteiroToTrip(r: Roteiro, start: string | null): TripImport {
  return {
    trip: { title: r.title, description: r.summary, start_date: start, end_date: start && addDays(start, r.days.length - 1), budget_amount: null, budget_currency: "BRL", status: "planned", country: r.country, city: r.places[0].city },
    locations: r.places.map((p, i) => ({ source_id: String(i), name: p.name, city: p.city, country: r.country, latitude: p.lat, longitude: p.lng, visited_at: null, notes: null, order_index: i })),
    events: r.days.flatMap((day, d) => day.stops.map(([time, title, text, place], i) => ({
      source_location_id: place === undefined ? null : String(place), title, description: text, event_date: start && addDays(start, d), start_time: /^\d\d:\d\d$/.test(time) ? time : null, end_time: null,
      latitude: place === undefined ? null : r.places[place].lat, longitude: place === undefined ? null : r.places[place].lng, day_index: d + 1, order_index: i, status: "future", color: "#0a6b58",
      reservation_name: null, confirmation_code: null, reservation_url: null, reminder_minutes: null, activity_type: "activity", duration_minutes: null, address: null, cost: null,
    }))),
    expenses: [],
    checklist: r.packing.map((title, i) => ({ title, completed: false, order_index: i, category: "general", description: null, due_date: null, priority: "normal" })),
  };
}
