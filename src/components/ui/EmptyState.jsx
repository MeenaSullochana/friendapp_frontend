export default function EmptyState({ title = 'Nothing here yet', description }) {
  return (
    <div className="rounded-2xl border border-dashed border-white/15 bg-night-800/40 px-6 py-12 text-center">
      <h3 className="font-display text-xl text-white">{title}</h3>
      {description ? <p className="mt-2 text-sm text-white/70">{description}</p> : null}
    </div>
  );
}
