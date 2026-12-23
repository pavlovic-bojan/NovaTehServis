import { clusterLabels } from "@/lib/blog";

// Header slika saveta/vodica. Generise se iz naslova i klastera, pa svaki clanak ima
// brendovani cover bez rucnog dizajna. Uvek tamna (hero izgled), nezavisno od teme.
export function PostCover({
  title,
  cluster,
}: {
  title: string;
  cluster: string;
}) {
  return (
    <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-border bg-[#0d1826] sm:aspect-[5/2]">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(#e7ecf3 1px, transparent 1px), linear-gradient(90deg, #e7ecf3 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 24 24"
        className="pointer-events-none absolute -right-6 -top-6 hidden h-48 w-48 text-[#2563eb] opacity-30 sm:block"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>

      <div className="relative flex h-full flex-col justify-between gap-3 p-6 sm:p-9">
        <div className="min-h-0">
          {cluster && (
            <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#7cb0f8] backdrop-blur">
              {clusterLabels[cluster] || cluster}
            </span>
          )}
          <h2 className="mt-4 line-clamp-3 max-w-3xl text-2xl font-bold leading-tight text-white sm:max-w-[62%] sm:text-3xl lg:text-4xl">
            {title}
          </h2>
        </div>
        <div className="flex shrink-0 items-center gap-2 text-sm font-semibold text-[#9aa7ba]">
          <span className="text-base font-bold text-white">NovaTeh</span>
          <span className="text-[#2563eb]">|</span>
          <span>Saveti i Vodiči</span>
        </div>
      </div>
    </div>
  );
}
