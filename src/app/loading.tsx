export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="grid min-h-[70vh] place-items-center px-5">
      <div className="flex flex-col items-center">
        <span className="load-mark brand-grad grid h-16 w-16 place-items-center rounded-2xl font-mono text-xl font-bold">
          {"</>"}
        </span>
        <p className="mt-6 font-heading text-lg font-semibold">Mohammad Raka Saputra</p>
        <p className="mt-1 font-mono text-xs text-muted">loading...</p>
        <div className="mt-6 h-1 w-44 overflow-hidden rounded-full bg-line">
          <div className="load-bar h-full w-2/5 rounded-full bg-gradient-to-r from-primary to-cyan" />
        </div>
        <span className="sr-only">Loading</span>
      </div>
    </div>
  );
}
