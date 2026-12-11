"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cases, workFilters } from "@/content/site";

/** Work index: filterable, staggered two-column portfolio of large covers */
export function WorkList() {
  const [f, setF] = useState<string>("all");
  const shown = cases.filter((c) => f === "all" || c.filter === f).length;
  const label = workFilters.find((x) => x.key === f)?.label;
  return (
    <>
      <div className="filters" role="group" aria-label="Filter work by industry">
        {workFilters.map((x) => {
          const n = x.key === "all" ? cases.length : cases.filter((c) => c.filter === x.key).length;
          return (
            <button key={x.key} type="button" className="filter" aria-pressed={f === x.key} onClick={() => setF(x.key)}>
              {x.label} <small>{n}</small>
            </button>
          );
        })}
      </div>
      <p className="sr-only" role="status">
        Showing {shown} {shown === 1 ? "project" : "projects"}{f !== "all" && label ? ` in ${label}` : ""}
      </p>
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
            </Link>
          ) : null,
        )}
      </div>
    </>
  );
}
