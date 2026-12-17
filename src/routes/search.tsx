import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Shell } from "@/components/Shell";
import { anilistSearch, type MangaType } from "@/lib/anilist";
import { MangaCard } from "@/components/MangaCard";
import { Button } from "@/components/ui/button";
import { searchManga } from "@/lib/mangadex.functions";

export const Route = createFileRoute("/search")({
  validateSearch: (s: Record<string, unknown>): { q: string; type?: MangaType | undefined } => ({
    q: typeof s["q"] === "string" ? s["q"] : "",
    type: ["manga", "manhwa", "manhua"].includes(s["type"] as string) ? (s["type"] as MangaType) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Browse Manga, Manhwa & Manhua — Ritxx Read" },
      { name: "description", content: "Search and browse MangaDex manga, manhwa and manhua with available English chapters." },
      { property: "og:title", content: "Browse Manga, Manhwa & Manhua — Ritxx Read" },
      { property: "og:description", content: "Search real MangaDex titles and open their manga pages." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q, type = "" } = Route.useSearch();
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["md", "search", q, type],
    queryFn: () => searchManga({ data: { q, limit: 36, ...(type ? { type } : {}) } }),
    retry: 1,
  });
  return (
    <Shell>
      <div className="mx-auto max-w-7xl px-4 pt-8">
        <h1 className="mb-4 font-display text-4xl">{q ? `Results for “${q}”` : `Most Popular ${type ? type.charAt(0).toUpperCase() + type.slice(1) : "Manga"}`}</h1>
        <div className="mb-6 flex flex-wrap gap-2">
          {(["", "manga", "manhwa", "manhua"] as const).map((t) => (
            <Link key={t || "all"} to="/search" search={t ? { q, type: t } : { q }} className={`rounded-md px-4 py-2 text-sm font-semibold ${type === t ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>
              {t ? t.charAt(0).toUpperCase() + t.slice(1) : "All"}
            </Link>
          ))}
        </div>
        {isPending && <p className="mb-4 text-sm text-muted-foreground">Loading manga…</p>}
        {isError && <div className="mb-6 flex flex-wrap items-center gap-3 border border-border p-4" role="alert"><p className="text-sm text-muted-foreground">Manga couldn’t load right now.</p><Button variant="outline" size="sm" onClick={() => void refetch()}>Try again</Button></div>}
        {!isPending && !isError && data?.length === 0 && <p className="mb-4 text-sm text-muted-foreground">No manga found.</p>}
        <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6">
          {data?.map((m) => <MangaCard key={m.id} manga={m} />)}
        </div>
      </div>
    </Shell>
  );
}
