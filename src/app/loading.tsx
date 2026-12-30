export default function Loading() {
  return (
    <div className="min-h-screen bg-surface px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-10 animate-pulse">
        <div className="h-[65vh] w-full rounded-3xl bg-surface-subtle" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="h-72 rounded-2xl bg-surface-subtle" />
          <div className="h-72 rounded-2xl bg-surface-subtle" />
          <div className="h-72 rounded-2xl bg-surface-subtle" />
        </div>
      </div>
    </div>
  );
}
