import { Suspense } from "react";
import prisma from "@/server/db";
import { formatDistanceToNow } from "date-fns";

async function DashboardSummary() {
  const [quotesCount, contactsCount, mediaCount, publishedPages] = await Promise.all([
    prisma.formSubmission.count({ where: { type: "QUOTE" } }),
    prisma.formSubmission.count({ where: { type: "CONTACT" } }),
    prisma.media.count(),
    prisma.page.count({ where: { status: "PUBLISHED" } }),
  ]);

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <SummaryCard label="Published pages" value={publishedPages} />
      <SummaryCard label="Quote requests" value={quotesCount} />
      <SummaryCard label="Contact messages" value={contactsCount} />
      <SummaryCard label="Media assets" value={mediaCount} />
    </div>
  );
}

async function RecentQuotes() {
  const submissions = await prisma.formSubmission.findMany({
    where: { type: "QUOTE" },
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  if (submissions.length === 0) {
    return <EmptyState title="No quote requests yet" />;
  }

  return (
    <div className="space-y-3">
      {submissions.map((submission) => {
        const data = submission.data as Record<string, unknown>;
        return (
          <div
            key={submission.id}
            className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-100">
                {data.fullName as string}
              </p>
              <span className="text-xs text-slate-400">
                {formatDistanceToNow(new Date(submission.createdAt), { addSuffix: true })}
              </span>
            </div>
            <p className="text-xs text-slate-300">{data.company as string}</p>
            <p className="mt-2 text-xs text-slate-400">
              {data.productSpecs as string}
            </p>
          </div>
        );
      })}
    </div>
  );
}

async function RecentMessages() {
  const submissions = await prisma.formSubmission.findMany({
    where: { type: "CONTACT" },
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  if (submissions.length === 0) {
    return <EmptyState title="No messages" />;
  }

  return (
    <div className="space-y-3">
      {submissions.map((submission) => {
        const data = submission.data as Record<string, unknown>;
        return (
          <div
            key={submission.id}
            className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-100">
                {data.fullName as string}
              </p>
              <span className="text-xs text-slate-400">
                {formatDistanceToNow(new Date(submission.createdAt), { addSuffix: true })}
              </span>
            </div>
            <p className="text-xs text-slate-300">{data.email as string}</p>
            <p className="mt-2 text-xs text-slate-400">
              {data.message as string}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function SummaryCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
      <div className="text-xs uppercase tracking-wide text-slate-400">{label}</div>
      <div className="mt-2 text-3xl font-semibold text-white">{value}</div>
    </div>
  );
}

function EmptyState({ title }: { title: string }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-center text-sm text-slate-400">
      {title}
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-semibold text-white">Dashboard</h1>
        <p className="text-sm text-slate-400">
          Monitor site content, engagement, and workflows at a glance.
        </p>
      </div>
      <Suspense fallback={<div className="text-sm text-slate-400">Loading metrics…</div>}>
        <DashboardSummary />
      </Suspense>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Recent quote requests</h2>
          <Suspense fallback={<EmptyState title="Loading data…" />}>
            <RecentQuotes />
          </Suspense>
        </section>
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Latest contact messages</h2>
          <Suspense fallback={<EmptyState title="Loading data…" />}>
            <RecentMessages />
          </Suspense>
        </section>
      </div>
    </div>
  );
}
