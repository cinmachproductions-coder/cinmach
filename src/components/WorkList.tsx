"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { cases, workFilters } from "@/content/site";

import { Icon } from "./Icon";

const keys = new Set<string>(workFilters.map((x) => x.key));

/**
 * Work index: filterable, staggered two-column portfolio of large covers.
 * The chosen industry is kept in the address (?industry=…), so a filtered view can be shared
 * and project pages can link straight to their industry.
 */
export function WorkList() {
  const [index, setIndex] = useState(false);
  const [f, setF] = useState<string>("all");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setIndex(params.get("view") === "index");
    const q = params.get("industry");
    if (q && keys.has(q)) setF(q);
  }, []);

  const choose = (key: string) => {
    setF(key);
    const url = new URL(window.location.href);
    if (key === "all") url.searchParams.delete("industry");
    else url.searchParams.set("industry", key);
    window.history.replaceState(window.history.state, "", url);
  };

  const changeLayout = (list: boolean) => {
    setIndex(list);
    const url = new URL(window.location.href);
    if (list) url.searchParams.set("view", "index");
    else url.searchParams.delete("view");
    window.history.replaceState(window.history.state, "", url);
  };

  const shown = cases.filter((c) => f === "all" || c.filter === f);
  const label = workFilters.find((x) => x.key === f)?.label;
  return (
    <>
      <div className="work-tools">
      <div className="filters" role="group" aria-label="Filter work by industry">
        {workFilters.map((x) => {
          const n = x.key === "all" ? cases.length : cases.filter((c) => c.filter === x.key).length;
          return (
            <button key={x.key} type="button" className="filter" aria-pressed={f === x.key} onClick={() => choose(x.key)}>
              {x.label}{x.key === "all" && <small>{n}</small>}
            </button>
          );
        })}
      </div>
      <div className="layout-switch" role="group" aria-label="Portfolio layout">
        <button type="button" aria-pressed={!index} onClick={() => changeLayout(false)}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z" /></svg>Gallery
        </button>
        <button type="button" aria-pressed={index} onClick={() => changeLayout(true)}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 2h14v2H1zM1 7h14v2H1zM1 12h14v2H1z" /></svg>Index
        </button>
      </div>
      </div>
      <p className="sr-only" role="status">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}{f !== "all" && label ? ` in ${label}` : ""}
      </p>
      {shown.length === 0 ? (
        <div className="work-empty">
          <p className="h4">No published projects in this industry yet.</p>
          <button type="button" className="btn btn-secondary" onClick={() => choose("all")}>Show all work</button>
        </div>
      ) : index ? (
        <div className="work-index">
          {shown.map(c => (
            <Link key={c.slug} className="project-row" href={`/work/${c.slug}`}>
              <span className="timecode">{String(cases.indexOf(c) + 1).padStart(2,"0")}</span>
              <strong>{c.name}</strong>
              <span className="project-cat">{c.cat}</span>
              <Icon name="ne" />
            </Link>
          ))}
        </div>
      ) : (
        <div className="work-grid" key={f}>
          {cases.map((c, i) =>
            f === "all" || c.filter === f ? (
              <Link className="wc" href={`/work/${c.slug}`} key={c.slug} data-cursor="View">
                <span className="wc-img mask" style={{ "--cover": c.ratios?.[0] ?? (c.landscape ? 1.25 : .8), aspectRatio: "var(--cover)" } as CSSProperties}>
                  <Image src={`/img/work/${c.slug}-1.jpg`} alt={c.shotAlts?.[0] ?? c.name} fill sizes="(min-width:900px) 45vw, 100vw" />
                </span>
                <span className="wc-meta">
                  <span className="n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="cat">{c.cat}</span>
                </span>
                <h2>{c.name}</h2>

                <p>{c.services.slice(0, 2).join(" · ")}</p>
                <span className="link-arrow wc-go"><span className="u">View project</span><Icon name="ne" /></span>
              </Link>
            ) : null,
          )}
        </div>
      )}
    </>
  );
}
