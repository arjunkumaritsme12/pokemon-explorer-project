export function LoadingSkeleton({ count = 10 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rise-in overflow-hidden rounded-2xl bg-[color:var(--color-screen)] p-4 shadow-sm"
          style={{ animationDelay: `${i * 30}ms` }}
        >
          <div className="mx-auto mb-3 size-20 rounded-full skeleton-shimmer" />
          <div className="mx-auto mb-2 h-3 w-14 rounded-full skeleton-shimmer" />
          <div className="mx-auto h-3 w-20 rounded-full skeleton-shimmer" />
          <div className="mx-auto mt-3 h-5 w-16 rounded-full skeleton-shimmer" />
        </div>
      ))}
    </div>
  );
}
