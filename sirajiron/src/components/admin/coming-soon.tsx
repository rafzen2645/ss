export default function ComingSoon({ feature }: { feature: string }) {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center rounded-3xl border border-slate-800 bg-slate-900/60 p-8 text-center">
      <h2 className="font-display text-2xl font-semibold text-white">{feature}</h2>
      <p className="mt-3 max-w-md text-sm text-slate-400">
        This section is scaffolding the upcoming experience. Content modeling, inline editing, and workflow automation will live here.
      </p>
    </div>
  );
}
