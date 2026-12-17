import { Link } from "@tanstack/react-router";
import { Cover } from "@/components/Shell";
import type { MangaCard as MangaCardData } from "@/lib/mangadex.functions";

export function MangaCard({ manga }: { manga: MangaCardData }) {
  return (
    <Link
      to="/manga/$id"
      params={{ id: manga.id }}
      className="group min-w-0 text-left"
      aria-label={`Open ${manga.title}`}
    >
      <Cover src={manga.cover} title={manga.title} />
      <p className="mt-2 line-clamp-2 text-sm font-semibold group-hover:text-primary">
        {manga.title}
      </p>
      {(manga.status || manga.year) && (
        <p className="mt-1 text-xs capitalize text-muted-foreground">
          {[manga.status, manga.year].filter(Boolean).join(" · ")}
        </p>
      )}
    </Link>
  );
}