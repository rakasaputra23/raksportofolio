// Skeleton halaman: kerangka judul dan kartu yang berkilau pelan selama halaman dimuat.
export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="skeleton skeleton-block h-4 w-28 rounded-full" />
      <div className="skeleton skeleton-block mt-5 h-12 w-3/4 max-w-xl rounded-2xl sm:h-16" />
      <div className="mt-6 space-y-3">
        <div className="skeleton skeleton-block h-4 w-full max-w-2xl rounded-full" />
        <div className="skeleton skeleton-block h-4 w-5/6 max-w-xl rounded-full" />
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="overflow-hidden rounded-3xl border border-line bg-surface/40">
            <div className="skeleton skeleton-block h-44 w-full rounded-none" />
            <div className="space-y-3 p-6">
              <div className="skeleton skeleton-block h-3 w-1/3 rounded-full" />
              <div className="skeleton skeleton-block h-5 w-2/3 rounded-full" />
              <div className="skeleton skeleton-block h-3 w-full rounded-full" />
              <div className="skeleton skeleton-block h-3 w-4/5 rounded-full" />
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">Loading</span>
    </div>
  );
}
