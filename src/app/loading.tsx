import PageSkeleton from "@/components/ui/PageSkeleton";
import LottieIcon from "@/components/ui/LottieIcon";
import loader from "@/lottie/loader.json";

export default function Loading() {
  return (
    <div role="status" aria-live="polite">
      <PageSkeleton />
      <LottieIcon data={loader} className="fixed bottom-8 left-1/2 h-16 w-16 -translate-x-1/2" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
