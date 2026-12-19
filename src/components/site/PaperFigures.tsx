import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PublicationImage } from "@/content/publications";
import { Thumbnail } from "./Thumbnail";

/**
 * The fixed-size image frame beside a paper or ongoing item. Every item uses the same
 * frame; each figure is fitted inside it. Two or more figures get previous / next buttons.
 */
export function PaperFigures({ images }: { images: PublicationImage[] }) {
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
