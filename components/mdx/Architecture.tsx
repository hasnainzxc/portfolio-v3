import { Fragment } from 'react';

export type ArchNode = { id: string; label: string; sub?: string };
/** `[from, to]` node ids. */
export type ArchEdge = [string, string];

/**
 * Boxes-and-arrows diagram for MDX. Nodes render in the given order as a flow — vertical on small
 * screens, horizontal from 1024px. An arrow is drawn between neighbours that share an edge; any other
 * edges are listed beneath. `frame` wraps everything in a labelled dashed boundary (e.g. "Docker").
 * The whole figure is one `role="img"` with `label` as its accessible description.
 */
export function Architecture({
  nodes,
  edges = [],
  label,
  frame,
  caption,
}: {
  nodes: ArchNode[];
  edges?: ArchEdge[];
  label: string;
  frame?: string;
  caption?: string;
}) {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const linked = (a: string, b: string) =>
    edges.some(([f, t]) => (f === a && t === b) || (f === b && t === a));
  const others = edges.filter(
    ([f, t]) =>
      !nodes.some((n, i) => {
        const next = nodes[i + 1];
        return next && ((n.id === f && next.id === t) || (n.id === t && next.id === f));
      }),
  );

  return (
    <figure className="arch">
      <div role="img" aria-label={label} className={frame ? 'arch-frame' : undefined}>
        {frame && <span className="arch-frame-label">{frame}</span>}
        <div className="arch-flow">
          {nodes.map((n, i) => {
            const next = nodes[i + 1];
            return (
              <Fragment key={n.id}>
                <div className="arch-node">
                  <span className="arch-node-label">{n.label}</span>
                  {n.sub && <span className="arch-node-sub">{n.sub}</span>}
                </div>
                {next &&
                  (linked(n.id, next.id) ? (
                    <span className="arch-arrow" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path d="M12 3v17m0 0-5-5m5 5 5-5" />
                      </svg>
                    </span>
                  ) : (
                    <span className="arch-gap" aria-hidden="true" />
                  ))}
              </Fragment>
            );
          })}
        </div>
        {others.length > 0 && (
          <span className="arch-extra">
            {others
              .map(([f, t]) => `${byId.get(f)?.label ?? f} → ${byId.get(t)?.label ?? t}`)
              .join(' · ')}
          </span>
        )}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
