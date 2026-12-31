import { notFound, redirect } from "next/navigation";
import SiteHeader from "@/app/components/site-header";
import { isModerator, moderatorEmails, reportedPosts } from "@/lib/moderation";
import { getCurrentUser } from "@/lib/neon/auth";
import { ownerTransaction } from "@/lib/neon/storage-cleanup";
import ReportActions from "./report-actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Denúncias", robots: { index: false } };
const when = (value: string | Date) => new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short", timeZone: "America/Sao_Paulo" }).format(new Date(value));

export default async function ReportsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/dashboard/denuncias");
  if (!moderatorEmails().length) notFound();
  const posts = await ownerTransaction(user.id, async client => await isModerator(client, user.id) ? reportedPosts(client) : null);
  if (!posts) notFound();
  return <main className="min-h-screen bg-neutral-50 px-4 pb-8 pt-24 sm:px-6"><SiteHeader />
    <div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold">Denúncias</h1>
      {!posts.length && <p className="mt-6 text-neutral-600">Nenhuma denúncia aberta.</p>}
      <ul className="mt-6 space-y-4">{posts.map(post => <li key={post.id} className="rounded-3xl border bg-white p-6 shadow-sm">
        <p className="text-sm text-neutral-600">{post.author}, {when(post.created_at)}</p>
        <h2 className="mt-1 break-words font-bold">{post.title || "Publicação sem título"}</h2>
        {post.body && <p className="mt-2 whitespace-pre-wrap break-words">{post.body}</p>}
        {post.media_ids.length > 0 && <p className="mt-2 text-sm">{post.media_ids.map((id, i) => <a key={id} href={`/api/media/${id}`} target="_blank" rel="noreferrer" className="mr-3 underline">Foto {i + 1}</a>)}</p>}
        <h3 className="mt-4 text-sm font-semibold">{post.reports.length === 1 ? "1 denúncia" : `${post.reports.length} denúncias`}</h3>
        <ul className="mt-1 list-disc pl-5 text-sm text-neutral-700">{post.reports.map((report, i) => <li key={i} className="break-words">{report.reason || "Sem motivo"} ({when(report.created_at)})</li>)}</ul>
        <ReportActions postId={post.id} />
      </li>)}</ul>
    </div>
  </main>;
}
