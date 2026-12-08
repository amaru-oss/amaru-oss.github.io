import type { ReactNode } from 'react';

/**
 * A framed screenshot or diagram with a caption. Put a Markdown image inside,
 * with blank lines around it, so it keeps its size, alt text and zoom:
 *
 * <Figure caption="The Tickets page with two tickets in progress.">
 *
 * ![The Tickets page …](/images/amaru-light/dashboard.webp)
 *
 * </Figure>
 */
export function Figure({ caption, children }: { caption: ReactNode; children: ReactNode }) {
  return (
    <figure className="my-6">
      <div className="overflow-hidden rounded-lg border border-border bg-card shadow-sm [&_img]:m-0 [&_img]:block [&_img]:h-auto [&_img]:w-full [&_p]:m-0">
        {children}
      </div>
      <figcaption className="mt-2 text-center text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}
