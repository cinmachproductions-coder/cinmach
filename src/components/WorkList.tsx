"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cases, workFilters } from "@/content/site";

const keys = new Set<string>(workFilters.map((x) => x.key));

/**
 * Work index: filterable, staggered two-column portfolio of large covers.
 * The chosen industry is kept in the address (?industry=…), so a filtered view can be shared
 * and project pages can link straight to their industry.
 */
export function WorkList() {
  const [f, setF] = useState<string>("all");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("industry");
    if (q && keys.has(q)) setF(q);
  }, []);

  const choose = (key: string) => {
    setF(key);
    const url = new URL(window.location.href);
    if (key === "all") url.searchParams.delete("industry");
    else url.searchParams.set("industry", key);
    window.history.replaceState(window.history.state, "", url);
  };

  const shown = cases.filter((c) => f === "all" || c.filter === f);
  const label = workFilters.find((x) => x.key === f)?.label;
  return (
    <>
      <div className="filters" role="group" aria-label="Filter work by industry">
        {workFilters.map((x) => {
          const n = x.key === "all" ? cases.length : cases.filter((c) => c.filter === x.key).length;
          return (
            <button key={x.key} type="button" className="filter" aria-pressed={f === x.key} onClick={() => choose(x.key)}>
              {x.label} <small>{n}</small>
            </button>
          );
        })}
      </div>
      <p className="sr-only" role="status">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}{f !== "all" && label ? ` in ${label}` : ""}
      </p>
      {shown.length === 0 ? (
        <div className="work-empty">
          <p className="h4">No published projects in this industry yet.</p>
          <button type="button" className="btn btn-secondary" onClick={() => choose("all")}>Show all work</button>
        </div>
      ) : (
        <div className="work-grid">
          {cases.map((c, i) =>
            f === "all" || c.filter === f ? (
              <Link className="wc" href={`/work/${c.slug}`} key={c.slug} data-cursor="View">
                <span className="wc-img mask">
                  <Image src={`/img/work/${c.slug}-1.jpg`} alt={`${c.name}: ${c.short}`} fill sizes="(min-width:900px) 45vw, 100vw" />
                </span>
                <span className="wc-meta">
                  <span className="n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="cat">{c.cat}</span>
                </span>
                <h3>{c.name}</h3>
                <p>{c.short}</p>
                <span className="chips">{c.services.map((s) => <span className="badge" key={s}>{s}</span>)}</span>
                <span className="link-arrow wc-go"><span className="u">View project</span></span>
              </Link>
            ) : null,
          )}
        </div>
      )}
    </>
  );
}
