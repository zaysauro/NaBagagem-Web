"use client";
import { Analytics } from "@vercel/analytics/next";
import { publicVisitUrl } from "@/lib/visit-url";

export default function VisitAnalytics() {
  return <Analytics beforeSend={(event) => { const url = publicVisitUrl(event.url); return url ? { ...event, url } : null; }} />;
}
