"use client";

import { useState } from "react";
import { cases, workFilters } from "@/content/site";
import { WorkRow } from "./WorkRow";

export function WorkList() {
  const [f, setF] = useState<string>("all");
  return (
    <>
      <div className="filters" role="group" aria-label="Filter work">
        {workFilters.map((x) => {
          const n = x.key === "all" ? cases.length : cases.filter((c) => c.filter === x.key).length;
          return (
            <button key={x.key} className="filter" aria-pressed={f === x.key} onClick={() => setF(x.key)}>
              {x.label} <small>{n}</small>
            </button>
          );
        })}
      </div>
      <div className="work-list">
        {cases.map((c, i) => (f === "all" || c.filter === f ? <WorkRow c={c} i={i} key={c.slug} /> : null))}
      </div>
    </>
  );
}
