function SkeletonBlock({ className = '' }) {
  return (
    <div className={`relative overflow-hidden rounded-lg bg-slate-200 dark:bg-zinc-800 ${className}`}>
      <span className="absolute inset-y-0 left-0 w-1/2 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent animate-shimmer dark:via-white/10" />
    </div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="surface rounded-lg p-3">
      <SkeletonBlock className="aspect-square w-full" />
      <SkeletonBlock className="mt-4 h-4 w-2/3" />
      <SkeletonBlock className="mt-3 h-3 w-full" />
      <SkeletonBlock className="mt-2 h-3 w-3/4" />
      <div className="mt-5 flex items-center justify-between">
        <SkeletonBlock className="h-5 w-20" />
        <SkeletonBlock className="h-10 w-10" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <SkeletonBlock className="aspect-square" />
      <div>
        <SkeletonBlock className="h-8 w-3/4" />
        <SkeletonBlock className="mt-4 h-5 w-40" />
        <SkeletonBlock className="mt-8 h-24 w-full" />
        <SkeletonBlock className="mt-8 h-12 w-48" />
      </div>
    </div>
  );
}
