import PageSkeleton from "@/components/ui/PageSkeleton";

export default function Loading() {
  return (
    <div role="status" aria-live="polite">
      <PageSkeleton />
      <span className="sr-only">Loading</span>
    </div>
  );
}
