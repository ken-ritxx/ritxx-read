import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Shell } from "@/components/Shell";
import { MangaCard } from "@/components/MangaCard";
import { Button } from "@/components/ui/button";
import { searchManga, type MangaCard as MangaCardData } from "@/lib/mangadex.functions";
import type { MangaType } from "@/lib/anilist";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Explore Manga, Manhwa & Manhua — Ritxx Read" },
      { name: "description", content: "Browse real MangaDex manga, manhwa and manhua, open manga pages and read available English chapters." },
      { property: "og:title", content: "Explore Manga, Manhwa & Manhua — Ritxx Read" },
      { property: "og:description", content: "Browse manga pages and available English chapters on Ritxx Read." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const manga = useQuery({
    queryKey: ["md", "catalog", "manga"],
    queryFn: () => searchManga({ data: { type: "manga", limit: 12 } }),
    retry: 1,
  });
  const manhwa = useQuery({
    queryKey: ["md", "catalog", "manhwa"],
    queryFn: () => searchManga({ data: { type: "manhwa", limit: 12 } }),
    retry: 1,
  });
  const manhua = useQuery({
    queryKey: ["md", "catalog", "manhua"],
    queryFn: () => searchManga({ data: { type: "manhua", limit: 12 } }),
    retry: 1,
  });
  const recent = useQuery({
    queryKey: ["md", "catalog", "recent"],
    queryFn: () => searchManga({ data: { order: "latestUploadedChapter", limit: 12 } }),
    retry: 1,
  });

  return (
    <Shell>
      <div className="mx-auto max-w-7xl space-y-10 px-4 pt-8">
        <header className="border-b border-border pb-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Ritxx Read · MangaDex</p>
          <h1 className="mt-2 font-display text-4xl">Explore manga</h1>
          <p className="mt-2 text-sm text-muted-foreground">Manga, manhwa and manhua with English chapters available.</p>
        </header>
        <div className="space-y-12 pb-4">
          <CatalogRow title="Manga" type="manga" data={manga.data} isPending={manga.isPending} isError={manga.isError} onRetry={manga.refetch} />
          <CatalogRow title="Manhwa" type="manhwa" data={manhwa.data} isPending={manhwa.isPending} isError={manhwa.isError} onRetry={manhwa.refetch} />
          <CatalogRow title="Manhua" type="manhua" data={manhua.data} isPending={manhua.isPending} isError={manhua.isError} onRetry={manhua.refetch} />
          <CatalogRow title="Recently updated" data={recent.data} isPending={recent.isPending} isError={recent.isError} onRetry={recent.refetch} />
        </div>
      </div>
    </Shell>
  );
}

function CatalogRow({
  title,
  type,
  data,
  isPending,
  isError,
  onRetry,
}: {
  title: string;
  type?: Exclude<MangaType, "">;
  data: MangaCardData[] | undefined;
  isPending: boolean;
  isError: boolean;
  onRetry: () => Promise<unknown>;
}) {
  const search = type ? { q: "", type } : { q: "" };
  return (
    <section>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="border-l-4 border-primary pl-3 font-display text-3xl">{title}</h2>
        <Link to="/search" search={search} className="shrink-0 text-sm text-primary hover:underline">Browse all</Link>
      </div>
      {isError ? (
        <div className="flex flex-wrap items-center gap-3 border border-border p-4">
          <p className="text-sm text-muted-foreground">Manga couldn’t load right now.</p>
          <Button variant="outline" size="sm" onClick={() => void onRetry()}>Try again</Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-6">
          {data?.map((m) => <MangaCard key={m.id} manga={m} />)}
          {isPending && <Skel n={12} />}
          {!isPending && data?.length === 0 && <p className="col-span-full text-sm text-muted-foreground">No manga found.</p>}
        </div>
      )}
    </section>
  );
}

function Skel({ n }: { n: number }) {
  return <>{Array.from({ length: n }).map((_, i) => <div key={i} className="aspect-[2/3] animate-pulse rounded-md bg-muted" />)}</>;
}
