export default function Loading() {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero skeleton */}
      <section className="relative flex min-h-[90vh] items-center justify-center">
        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          {/* Badge skeleton */}
          <div className="mb-8 flex justify-center">
            <div className="h-10 w-40 animate-pulse rounded-full bg-white/5" />
          </div>

          {/* Title skeleton */}
          <div className="mb-6 space-y-4">
            <div className="mx-auto h-12 w-3/4 animate-pulse rounded-lg bg-white/5 sm:h-16 md:h-20" />
            <div className="mx-auto h-12 w-1/2 animate-pulse rounded-lg bg-white/5 sm:h-16 md:h-20" />
          </div>

          {/* Subtitle skeleton */}
          <div className="mx-auto mt-6 max-w-2xl space-y-3">
            <div className="h-5 w-full animate-pulse rounded bg-white/5" />
            <div className="mx-auto h-5 w-4/5 animate-pulse rounded bg-white/5" />
          </div>

          {/* CTA skeleton */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <div className="h-12 w-40 animate-pulse rounded-full bg-white/10" />
            <div className="h-12 w-36 animate-pulse rounded-full bg-white/5" />
          </div>
        </div>
      </section>

      {/* Content sections skeleton */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Section header */}
          <div className="mb-16">
            <div className="mb-4 h-10 w-64 animate-pulse rounded-lg bg-white/5" />
            <div className="h-5 w-96 max-w-full animate-pulse rounded bg-white/5" />
          </div>

          {/* Cards grid skeleton */}
          <div className="grid gap-8 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-white/5 bg-white/[0.02] p-8"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="mb-6 h-14 w-14 animate-pulse rounded-xl bg-white/5" />
                <div className="mb-3 h-6 w-32 animate-pulse rounded bg-white/5" />
                <div className="space-y-2">
                  <div className="h-4 w-full animate-pulse rounded bg-white/5" />
                  <div className="h-4 w-5/6 animate-pulse rounded bg-white/5" />
                  <div className="h-4 w-4/6 animate-pulse rounded bg-white/5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
