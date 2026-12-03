export default function StatCard({ label, value, hint }) {
  return (
    <div className="card relative overflow-hidden p-5">
      <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-brand-500/20 blur-2xl" />
      <p className="text-sm font-medium text-white/75">{label}</p>
      <p className="mt-2 font-display text-3xl text-white">{value ?? 0}</p>
      {hint ? <p className="mt-1 text-xs text-white/60">{hint}</p> : null}
    </div>
  );
}
