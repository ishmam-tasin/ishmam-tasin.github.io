import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Publication, PublicationImage } from "@/content/publications";
import { AuthorList } from "./AuthorList";
import { StatusTag } from "./StatusTag";
import { Thumbnail } from "./Thumbnail";

const linkLabels: Record<keyof NonNullable<Publication["links"]>, string> = {
  paper: "Paper",
  pdf: "PDF",
  doi: "DOI / Publisher",
  scholar: "Google Scholar",
  project: "Project",
};

/**
 * The fixed-size image frame beside a paper. Every paper uses the same frame; each
 * figure is fitted inside it. Two or more figures get previous / next buttons.
 */
function PublicationFigures({ images }: { images: PublicationImage[] }) {
  const [index, setIndex] = useState(0);
  const frame = "aspect-[4/3] w-full md:w-[260px]";

  if (images.length === 0) {
    return <Thumbnail className={frame} />;
  }

  const count = images.length;
  const current = images[index] ?? images[0]!;
  const step = (d: number) => setIndex((i) => (i + d + count) % count);

  return (
    <figure className="m-0 flex flex-col gap-2 md:self-start">
      <div className={`relative overflow-hidden rounded-md border bg-white ${frame}`}>
        <img
          key={current.src}
          src={current.src}
          alt={current.alt}
          loading="lazy"
          className="h-full w-full object-contain p-2"
        />
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous figure"
              className="absolute left-1.5 top-1/2 -translate-y-1/2 rounded-full border bg-background/90 p-1 shadow-sm hover:bg-background focus-visible:outline-2 focus-visible:outline-ring"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next figure"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full border bg-background/90 p-1 shadow-sm hover:bg-background focus-visible:outline-2 focus-visible:outline-ring"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </>
        )}
      </div>
      {count > 1 && (
        <figcaption className="text-center text-xs text-muted-foreground" aria-live="polite">
          Figure {index + 1} of {count}
        </figcaption>
      )}
    </figure>
  );
}

export function PublicationCard({ pub }: { pub: Publication }) {
  const linkEntries = Object.entries(pub.links ?? {}).filter(([, v]) => !!v) as [
    keyof typeof linkLabels,
    string,
  ][];

  return (
    <article className="card-quiet grid gap-5 p-5 md:grid-cols-[minmax(0,1fr)_260px] md:gap-8 md:p-6">
      <div className="min-w-0">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <StatusTag status={pub.status} />
          <span className="tag">{pub.type}</span>
          <span className="text-xs text-muted-foreground">{pub.area}</span>
        </div>

        <h3 className="text-lg font-serif font-semibold leading-snug md:text-xl">{pub.title}</h3>

        <div className="mt-2">
          <AuthorList authors={pub.authors} note={pub.authorNote} />
        </div>

        <p className="mt-2 text-[0.95rem]">
          <span className="italic">{pub.venue}</span>
          <span className="text-muted-foreground">, {pub.year}</span>
        </p>

        {linkEntries.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {linkEntries.map(([key, href]) => (
              <li key={key}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  {linkLabels[key]}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      <PublicationFigures images={pub.images ?? []} />
    </article>
  );
}
