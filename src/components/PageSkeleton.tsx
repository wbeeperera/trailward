/** Placeholder shown for a split second while a dynamic tour page resolves its URL. */
export default function PageSkeleton() {
  return (
    <main aria-busy="true">
      <div className="flex min-h-[72svh] items-end bg-deep px-6 pb-14 pt-36 md:px-12">
        <div className="w-full max-w-4xl animate-pulse space-y-6">
          <div className="h-4 w-48 rounded bg-white/15" />
          <div className="h-16 w-3/4 rounded bg-white/15" />
          <div className="h-5 w-1/2 rounded bg-white/10" />
        </div>
      </div>
    </main>
  );
}
